"""Run cells in the real Jupyter and look at the plots they draw.

SigPlot announces every layer it draws with a ``lyradd`` DOM event that carries
the layer. Watching for it gives the tests the live plot, and exactly the data
SigPlot was given, without the widget needing any hooks for testing.
"""
import json
import os
import secrets
import socket
import subprocess
import sys
import textwrap
import time
import urllib.request

import nbformat
from selenium import webdriver
from selenium.webdriver.common.by import By

TIMEOUT = 30  # Seconds

# Patches dispatchEvent, as a plot may be drawn before it is in the document,
# where its events would not reach a listener. Also notes any errors that come
# from the widget, whose code is in a blob, rather than from Jupyter.
SET_UP_PAGE = """
window.allPlots = new Set();
const { dispatchEvent } = EventTarget.prototype;
EventTarget.prototype.dispatchEvent = function (event) {
    if (event.type === "lyradd") allPlots.add(event.layer.plot);
    return dispatchEvent.call(this, event);
};

// In the order that they are on the page
window.shownPlots = () => [...allPlots]
    .filter((plot) => plot._Mx.root.isConnected)
    .sort(({ _Mx: a }, { _Mx: b }) =>
        a.root.compareDocumentPosition(b.root)
            & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

window.widgetErrors = [];
const note = (error) => {
    if (error?.stack?.includes("blob:")) widgetErrors.push(error.stack);
};
addEventListener("error", (event) => note(event.error));
addEventListener("unhandledrejection", (event) => note(event.reason));
"""

READ_PLOTS = """
return shownPlots().map((plot) => plot._Gx.lyr.map(({ name, hcb }) => ({
    name,
    format: hcb.format,
    subsize: hcb.subsize,
    data: Array.from(hcb.dview),
})));
"""

KERNEL_IS_IDLE = """
const kernel =
    window.jupyterapp?.shell.currentWidget?.sessionContext?.session?.kernel;
return kernel?.status === "idle";
"""

RUN_CELL = """
const [source, done] = arguments;
const { content } = jupyterapp.shell.currentWidget;
const notebook = content.model.sharedModel;
notebook.insertCell(notebook.cells.length, { cell_type: "code", source });
content.activeCellIndex = notebook.cells.length - 1;
const { outputs } = content.activeCell.model;
jupyterapp.commands
    .execute("notebook:run-cell")
    .then(() => done(outputs.toJSON()));
"""


def wait_until(condition, message):
    """Poll ``condition`` until it is truthy, and return its value."""
    deadline = time.monotonic() + TIMEOUT
    while True:
        value = condition()
        if value:
            return value
        if time.monotonic() > deadline:
            raise AssertionError(message() if callable(message) else message)
        time.sleep(0.05)


def start_chrome():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    options.add_argument("--window-size=1300,1600")
    browser = webdriver.Chrome(options=options)
    browser.set_script_timeout(TIMEOUT)
    browser.execute_cdp_cmd(
        "Page.addScriptToEvaluateOnNewDocument", {"source": SET_UP_PAGE}
    )
    return browser


class Jupyter:
    """A server for one of ``APPS`` that ignores the user's own settings."""

    # What to run, how to have its page provide ``jupyterapp``, and the
    # address of a notebook
    APPS = {
        "lab": ("jupyterlab", "LabApp", "lab/tree/{}?reset"),
        "notebook": ("notebook", "JupyterNotebookApp", "notebooks/{}?"),
    }

    def __init__(self, app, directory):
        module, config, self.notebook_url = self.APPS[app]
        self.notebook_dir = directory / "notebooks"
        self.notebook_dir.mkdir()
        self.token = secrets.token_hex()
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            port = s.getsockname()[1]
        self.url = f"http://127.0.0.1:{port}"

        # Otherwise a notification asks about these, on top of the notebook
        settings = directory / "settings" / "@jupyterlab/apputils-extension"
        settings.mkdir(parents=True)
        (settings / "notification.jupyterlab-settings").write_text(
            json.dumps({"checkForUpdates": False, "fetchNews": "false"})
        )

        self.log_path = directory / "log.txt"
        with open(self.log_path, "w") as log:
            self.process = subprocess.Popen(
                [
                    sys.executable, "-m", module, "--no-browser",
                    f"--port={port}",
                    "--ServerApp.port_retries=0",
                    f"--ServerApp.root_dir={self.notebook_dir}",
                    f"--IdentityProvider.token={self.token}",
                    f"--{config}.expose_app_in_browser=True",
                    "--LanguageServerManager.autodetect=False",
                ],
                env={
                    **os.environ,
                    "IPYTHONDIR": str(directory / "ipython"),
                    "JUPYTER_CONFIG_DIR": str(directory / "config"),
                    "JUPYTER_DATA_DIR": str(directory / "data"),
                    "JUPYTER_RUNTIME_DIR": str(directory / "runtime"),
                    "JUPYTERLAB_SETTINGS_DIR": str(directory / "settings"),
                    "JUPYTERLAB_WORKSPACES_DIR": str(directory / "workspaces"),
                },
                stdout=log,
                stderr=subprocess.STDOUT,
            )
        wait_until(self._responds, self.log_path.read_text)

    def _responds(self):
        if self.process.poll() is not None:
            raise RuntimeError(self.log_path.read_text())
        try:
            return self.request("/api")
        except OSError:
            return False

    def url_of(self, notebook):
        return "{}/{}&token={}".format(
            self.url, self.notebook_url.format(notebook), self.token
        )

    def request(self, path, method="GET"):
        return urllib.request.urlopen(urllib.request.Request(
            self.url + path,
            method=method,
            headers={"Authorization": f"token {self.token}"},
        ), timeout=TIMEOUT)

    def stop(self):
        self.process.terminate()
        self.process.wait(TIMEOUT)


class Notebook:
    """A notebook, open in the browser.

    Without any ``content``, it's a new one that has ``np`` and ``Plot``.
    """

    def __init__(self, browser, jupyter, content=None):
        self.browser = browser
        self.jupyter = jupyter
        self.path = jupyter.notebook_dir / f"{secrets.token_hex(4)}.ipynb"
        nbformat.write(
            content or nbformat.v4.new_notebook(
                metadata={"kernelspec": {"name": "python3",
                                         "display_name": "Python 3"}}
            ),
            self.path,
        )
        self.load()
        if content is None:
            self.run("""
                import numpy as np
                from jupyter_sigplot import Plot
            """)

    def load(self):
        """Load the page or, if it is already open, reload it."""
        self.browser.get(self.jupyter.url_of(self.path.name))
        wait_until(
            lambda: self.browser.execute_script(KERNEL_IS_IDLE),
            "the notebook's kernel never became idle",
        )

    def run(self, source):
        """Run ``source`` in a new cell and wait for it to finish."""
        outputs = self.browser.execute_async_script(
            RUN_CELL, textwrap.dedent(source).strip()
        )
        for output in outputs:
            if output["output_type"] == "error":
                raise AssertionError("\n".join(output["traceback"]))
        return outputs

    def plots(self, *layer_counts):
        """Wait for plots with these many layers, and return their layers."""
        def read():
            return self.browser.execute_script(READ_PLOTS)

        wait_until(
            lambda: [len(layers) for layers in read()] == list(layer_counts),
            lambda: f"expected plots with {layer_counts} layers, got {read()}",
        )
        return read()

    def canvas(self):
        """The newest plot's top canvas, the one that takes mouse events."""
        return self.browser.find_elements(
            By.CSS_SELECTOR, ".jp-OutputArea-output canvas"
        )[-1]

    def cells(self):
        """The (type, source) of each cell."""
        return [tuple(cell) for cell in self.browser.execute_script("""
            return jupyterapp.shell.currentWidget.content.widgets
                .map(({ model }) => [model.type, model.sharedModel.source]);
        """)]

    def active_cell(self):
        return self.browser.execute_script("""
            return jupyterapp.shell.currentWidget.content.activeCellIndex;
        """)

    def edit_new_cell(self):
        """Put the cursor in a new cell at the end."""
        self.browser.execute_script("""
            const { content } = jupyterapp.shell.currentWidget;
            const notebook = content.model.sharedModel;
            notebook.insertCell(notebook.cells.length, { cell_type: "code" });
            content.activeCellIndex = notebook.cells.length - 1;
        """)
        self.command("notebook:enter-edit-mode")

    def command(self, name):
        """Do something from Jupyter's command palette."""
        self.browser.execute_async_script("""
            const [name, done] = arguments;
            jupyterapp.commands.execute(name).then(() => done());
        """, name)

    def input_listeners(self):
        """How many listeners the whole page's mouse and key events have."""
        return self.browser.execute_cdp_cmd("Runtime.evaluate", {
            "expression": """
                [window, document].flatMap((target) =>
                    Object.entries(getEventListeners(target))
                        .filter(([type]) => /^(mouse|key|wheel)/.test(type))
                        .flatMap(([, listeners]) => listeners)
                ).length
            """,
            "includeCommandLineAPI": True,  # For getEventListeners()
        })["result"]["value"]

    def save(self):
        """Save the notebook and return what was written."""
        self.command("docmanager:save")
        return nbformat.read(self.path, as_version=4)

    def shut_down(self):
        """Stop the kernel."""
        for session in json.load(self.jupyter.request("/api/sessions")):
            self.jupyter.request(f"/api/sessions/{session['id']}", "DELETE")

    def close(self):
        errors = self.browser.execute_script("return widgetErrors")
        assert not errors, errors
        self.shut_down()
