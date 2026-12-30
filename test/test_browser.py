"""What people see in Jupyter: do the plots show what the cells asked for?

These need Chrome. Leave them out with ``pytest -m "not browser"``.
"""
import base64
import functools
import http.server
import pathlib
import shutil
import subprocess
import sys
import threading
import time

import nbformat
import pytest
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.common.actions.wheel_input import ScrollOrigin
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from browserutil import Jupyter, Notebook, start_chrome, wait_until

pytestmark = pytest.mark.browser

EXAMPLE = pathlib.Path(__file__).parents[1] / "example"
# The example downloads its data from here, as Binder blocks most other sites
EXAMPLE_DATA_URL = (
    "https://raw.githubusercontent.com/spectriclabs/jupyter-sigplot/HEAD/"
    "example/data"
)

# What SciPy saves for {"x": [1, 2, 3]}, without compression
MAT_FILE = b"MATLAB 5.0 MAT-file".ljust(124) + base64.b64decode(
    "AAFJTQ4AAABIAAAABgAAAAgAAAAGAAAAAAAAAAUAAAAIAAAAAQAAAAMAAAABAAEAeAAA"
    "AAkAAAAYAAAAAAAAAAAA8D8AAAAAAAAAQAAAAAAAAAhA"
)


@pytest.fixture(scope="session", params=["lab"])
def jupyter(request, tmp_path_factory):
    server = Jupyter(request.param, tmp_path_factory.mktemp("jupyter"))
    shutil.copytree(EXAMPLE / "data", server.notebook_dir / "data")
    yield server
    server.stop()


@pytest.fixture(scope="session")
def browser():
    chrome = start_chrome()
    yield chrome
    chrome.quit()


@pytest.fixture
def notebook(browser, jupyter):
    new = Notebook(browser, jupyter)
    yield new
    new.close()


def pictures_in(notebook):
    return [
        output.data["image/png"]
        for cell in notebook.cells
        for output in cell.get("outputs", [])
        if "image/png" in output.get("data", {})
    ]


###########################################################################
# Data
###########################################################################


def test_every_overlay_in_a_cell_is_drawn(notebook):
    notebook.run("""
        plot = Plot()
        plot.overlay_array([1, 2, 3])
        plot.overlay_array([1, 2, 3])
        plot.overlay_array([3, 2, 1])
    """)
    [layers] = notebook.plots(3)
    assert [layer["data"] for layer in layers] == [
        [1, 2, 3], [1, 2, 3], [3, 2, 1]
    ]


def test_files_are_named_and_drawn_in_order(notebook):
    (notebook.path.parent / "ramp.mat").write_bytes(MAT_FILE)
    notebook.run("""
        plot = Plot()
        plot.overlay_href("data/sin.tmp|data/pulse.tmp")
        plot.overlay_array([4, 5, 6])
        plot.overlay_href("ramp.mat")
        plot.overlay_href("data/penny.prm", None, {"name": "cent"})
    """)
    [[sin, pulse, array, ramp, penny]] = notebook.plots(5)
    assert (sin["name"], pulse["name"]) == ("sin", "pulse")
    assert (len(sin["data"]), sin["data"][0]) == (4096, 1)
    assert (len(pulse["data"]), pulse["data"][0]) == (4096, 0)
    assert array["data"] == [4, 5, 6]
    assert (ramp["name"], ramp["data"]) == ("ramp", [1, 2, 3])
    assert (penny["name"], penny["subsize"]) == ("cent", 128)


def test_arrays_reach_sigplot_intact(notebook):
    notebook.run("""
        rows = np.array([[0, 1, 2], [3, 4, 5]])
        for args in [
            (rows,),
            (np.asfortranarray(rows),),
            (np.arange(10)[::4],),
            (rows[:1],),
            (np.array([1 + 2j, 3 - 4j]),),
            ([1, 2, 3, 4], {"subsize": 2}),
            ([1, 2, 3], {"format": "SD"}),
        ]:
            Plot().overlay_array(*args)
    """)
    drawn = [
        (layer["format"], layer["subsize"], layer["data"])
        for [layer] in notebook.plots(1, 1, 1, 1, 1, 1, 1)
    ]
    assert drawn == [
        ("SF", 3, [0, 1, 2, 3, 4, 5]),
        ("SF", 3, [0, 1, 2, 3, 4, 5]),
        ("SF", 1, [0, 4, 8]),
        ("SF", 1, [0, 1, 2]),
        ("CF", 1, [1, 2, 3, -4]),
        ("SF", 2, [1, 2, 3, 4]),
        ("SD", 1, [1, 2, 3]),
    ]


def test_plot_survives_redisplay_and_page_reload(notebook):
    def grids():
        return notebook.browser.execute_script(
            "return shownPlots().map((plot) => plot._Gx.grid)"
        )

    notebook.run("""
        plot = Plot()
        plot.overlay_array([1, 2, 3], None, {"name": "ramp"})
        plot.change_settings({"grid": False})
        plot.overlay_href("data/sin.tmp")
    """)
    [original] = notebook.plots(2)
    assert [layer["name"] for layer in original] == ["ramp", "sin"]
    assert grids() == [False]

    notebook.run("plot")
    assert notebook.plots(2, 2) == [original, original]
    assert grids() == [False, False]

    notebook.save()
    notebook.load()
    assert notebook.plots(2, 2) == [original, original]
    assert grids() == [False, False]

    notebook.run("""
        plot.change_settings({"grid": True})
        plot.overlay_array([4, 5, 6])
    """)
    for layers in notebook.plots(3, 3):
        assert layers[:2] == original
        assert layers[2]["data"] == [4, 5, 6]
    assert grids() == [True, True]


def test_failures_are_reported_and_skipped(notebook):
    (notebook.path.parent / "junk.tmp").write_bytes(b"not a signal " * 99)
    notebook.run("""
        plot = Plot()
        plot.overlay_href("junk.tmp")
        plot.overlay_array([1, 2], None, {"layerType": "none such"})
        plot.overlay_array([10, 20, 30])
    """)
    [[layer]] = notebook.plots(1)
    assert layer["data"] == [10, 20, 30]
    # SigPlot fits the axes to the first thing plotted, even if that failed
    bottom, top = notebook.browser.execute_script("""
        const [{ ymin, ymax }] = shownPlots()[0]._Mx.stk;
        return [ymin, ymax];
    """)
    assert bottom < 10 and top > 30
    messages = notebook.browser.find_elements(By.CSS_SELECTOR, "[role=alert]")
    assert [
        "overlay_href failed for junk.tmp" in messages[0].text,
        "overlay_array failed" in messages[1].text,
    ] == [True, True]


def test_data_can_arrive_after_its_command(notebook):
    """marimo can restore a widget's state in any order"""
    notebook.run("""
        plot = Plot()
        plot._commands = [
            {"command": "overlay_array", "arguments": [{}], "data": "_data_0"}
        ]
        plot._data = {"_data_0": np.array([1, 2, 3], dtype=np.float32).data}
        plot.send_state("_data_0")
        plot.overlay_array([4, 5, 6])
    """)
    [layers] = notebook.plots(2)
    assert [layer["data"] for layer in layers] == [[1, 2, 3], [4, 5, 6]]


def test_plots_on_a_page_that_uses_requirejs(notebook):
    """As exported notebooks do. Some of what SigPlot depends on would
    register itself with RequireJS instead of going to SigPlot."""
    notebook.browser.execute_script("""
        window.define = Object.assign(() => {}, { amd: {} });
    """)
    notebook.run("Plot().overlay_array([1, 2, 3])")
    notebook.plots(1)


@pytest.fixture
def local_data_url():
    """Has the example's data too, for use without the internet"""
    handler = functools.partial(
        http.server.SimpleHTTPRequestHandler, directory=EXAMPLE / "data"
    )
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        yield "http://127.0.0.1:%d" % server.server_port
        server.shutdown()


def test_example_notebook_works(browser, jupyter, local_data_url):
    path = EXAMPLE / "JupyterSigplot.ipynb"
    assert EXAMPLE_DATA_URL in path.read_text(encoding="utf-8")
    example = nbformat.read(path, as_version=4)
    for cell in example.cells:
        cell.source = cell.source.replace(EXAMPLE_DATA_URL, local_data_url)
    notebook = Notebook(browser, jupyter, example)
    notebook.command("notebook:run-all-cells")

    def layer_counts():
        return browser.execute_script(
            "return shownPlots().map((plot) => plot._Gx.lyr.length)"
        )

    expected = [2, 1, 2, 3, 1, 1, 1, 1, 2]
    wait_until(
        lambda: layer_counts() == expected,
        lambda: f"its plots have {layer_counts()} layers",
    )
    notebook.close()
    # For those who only read it, on GitHub for example
    assert len(pictures_in(example)) == len(expected)


###########################################################################
# Living in a notebook
###########################################################################


@pytest.fixture
def plotted(notebook):
    """A notebook with one plot in it."""
    notebook.run("""
        plot = Plot()
        plot.overlay_array([1, 2, 3])
    """)
    notebook.plots(1)
    return notebook


def test_typing_in_a_cell_does_not_reach_the_plot(plotted):
    """SigPlot obeys keys whenever the pointer is over a plot, and its menu
    then swallows them, so typing "import" used to stop after "im"."""
    state = """
        const { _Gx, _Mx } = shownPlots()[0];
        return [_Gx.grid, _Gx.legend, _Gx.show_readout, !!_Mx.menu];
    """
    before = plotted.browser.execute_script(state)
    plotted.edit_new_cell()
    ActionChains(plotted.browser).move_to_element(
        plotted.canvas()
    ).send_keys("import glob").perform()
    assert plotted.cells()[-1] == ("code", "import glob")
    assert plotted.browser.execute_script(state) == before


# They differ as to when, on its way through the page, they look at a key
both_apps = pytest.mark.parametrize(
    "jupyter", ["lab", "notebook"], indirect=True
)


@both_apps
@pytest.mark.parametrize("mode", ["command", "edit"])
def test_keys_go_to_a_plot_once_it_is_clicked(plotted, mode):
    """In command mode "x" cuts the cell, and "m" turns it into Markdown, so
    the plot goes too. In edit mode they end up in the cell's source."""
    plotted.command(f"notebook:enter-{mode}-mode")
    cells = plotted.cells()
    ActionChains(plotted.browser).click(
        plotted.canvas()
    ).move_by_offset(0, 300).send_keys("x", "m").perform()
    assert plotted.cells() == cells
    assert plotted.browser.execute_script("return !!shownPlots()[0]._Mx.menu")


@both_apps
def test_keys_the_plot_does_not_use_still_reach_the_notebook(plotted):
    before = plotted.active_cell()
    ActionChains(plotted.browser).click(
        plotted.canvas()
    ).send_keys(Keys.ARROW_UP).perform()
    assert plotted.active_cell() == before - 1


@both_apps
def test_wheel_scrolls_the_notebook_until_a_plot_is_clicked(plotted):
    plotted.run("""
        plot.change_settings({"wheelZoom": True, "ymin": 1.5, "ymax": 2.5})
        print("\\n" * 100)
    """)
    canvas = plotted.canvas()
    text = plotted.browser.find_element(By.CSS_SELECTOR, ".jp-RenderedText")
    plotted.browser.execute_script(
        "arguments[0].scrollIntoView({ block: 'center' })", canvas
    )

    def turn_wheel(over):
        """Did that scroll the notebook, and did it zoom the plot?"""
        def state():
            return plotted.browser.execute_script("""
                const { top } = arguments[0].getBoundingClientRect();
                const { level, stk } = shownPlots()[0]._Mx;
                return [top, stk[level].ymax];
            """, canvas)

        # Not in one go, as they would happen at the same time
        ActionChains(plotted.browser).move_to_element(over).perform()
        before = state()
        ActionChains(plotted.browser).scroll_from_origin(
            ScrollOrigin.from_element(over), 0, 100
        ).perform()
        time.sleep(0.5)
        return [now != then for now, then in zip(state(), before)]

    assert turn_wheel(canvas) == [True, False]
    ActionChains(plotted.browser).click(canvas).perform()
    assert turn_wheel(canvas) == [False, True]
    assert turn_wheel(text) == [True, False]
    # Answer a prompt, under "Scaling", as SigPlot stops listening meanwhile
    ActionChains(plotted.browser).send_keys(
        "m", "sc", "p", Keys.ENTER, Keys.ENTER, Keys.ENTER
    ).perform()
    assert turn_wheel(canvas) == [False, True]


def test_drag_zooms_and_right_click_unzooms(plotted):
    def zoom_level():
        return plotted.browser.execute_script(
            "return shownPlots()[0]._Mx.level"
        )

    mouse = ActionChains(plotted.browser)
    mouse.move_to_element_with_offset(plotted.canvas(), -200, -50)
    mouse.click_and_hold().move_by_offset(200, 80).release().perform()
    assert zoom_level() == 1

    mouse.reset_actions()
    mouse.context_click(plotted.canvas()).perform()
    assert zoom_level() == 0
    assert not plotted.browser.find_elements(By.CSS_SELECTOR, ".lm-Menu")


def test_layout_sets_the_size(notebook):
    notebook.run("""
        Plot().overlay_array([1, 2, 3])
        Plot(layout={"height": "600px"}).overlay_array([1, 2, 3])
    """)
    notebook.plots(1, 1)
    wait_until(
        lambda: notebook.browser.execute_script("""
            return shownPlots().map((plot) => plot._Mx.canvas.height);
        """) == [350, 600],
        "the plots are not the right heights",
    )


@pytest.mark.parametrize("in_use", [False, True])
def test_rerunning_a_cell_cleans_up_the_old_plot(notebook, in_use):
    before = notebook.input_listeners()
    notebook.run("""
        plot = Plot()
        plot.overlay_array([[1, 2], [3, 4]])
        plot.change_settings({"lg_colorbar": True})
    """)
    notebook.plots(1)
    one_plot = notebook.input_listeners()
    assert one_plot > before

    if in_use:
        # Leave it asking for an axis's limits, which is under "Scaling"
        ActionChains(notebook.browser).click(
            notebook.canvas()
        ).send_keys("m", "sc", "p", Keys.ENTER).perform()
        assert notebook.browser.execute_script(
            "return !!shownPlots()[0]._Mx.prompt"
        )

    notebook.command("notebook:run-cell")
    notebook.plots(1)
    wait_until(
        lambda: notebook.input_listeners() == one_plot,
        "the old plot still listens to the mouse and keyboard",
    )
    [old, _] = notebook.browser.execute_script("""
        return [...allPlots].map(({ _Gx, _Mx }) => [
            _Gx.lyr.length, _Mx.canvas.width, _Mx._renderCanvas.width
        ]);
    """)
    assert old == [0, 0, 0]


def picture(notebook):
    return notebook.browser.find_element(
        By.CSS_SELECTOR, "[alt='SigPlot plot']"
    )


def save_with_picture(notebook):
    return wait_until(
        lambda: pictures_in(notebook.save()), "no picture was saved"
    )


def test_saved_notebook_has_a_picture_of_the_plot(plotted):
    first = save_with_picture(plotted)
    plotted.run("plot.overlay_array([3, 2, 1])")
    wait_until(
        lambda: pictures_in(plotted.save()) != first,
        "the picture is out of date",
    )
    # There's no need for it while the plot itself is there
    assert not picture(plotted).is_displayed()

    subprocess.run(
        [sys.executable, "-m", "nbconvert", "--to", "html", plotted.path],
        check=True,
    )
    plotted.browser.get(plotted.path.with_suffix(".html").as_uri())
    assert picture(plotted).is_displayed()
    assert int(picture(plotted).get_property("naturalHeight")) == 350


@both_apps
def test_reopened_notebook_only_shows_the_picture(plotted):
    save_with_picture(plotted)
    plotted.shut_down()
    plotted.load()
    [error] = wait_until(
        lambda: plotted.browser.find_elements(
            By.CSS_SELECTOR, ".jp-OutputArea-output.jupyter-widgets"
        ),
        "Jupyter has nothing to say about the plot having gone",
    )
    assert error.get_property("textContent")
    assert not error.is_displayed()
    assert picture(plotted).is_displayed()


def test_picture_is_shown_to_other_people(plotted):
    """Jupyter doesn't trust the HTML in notebooks that you didn't run"""
    save_with_picture(plotted)
    plotted.shut_down()
    notebook = nbformat.read(plotted.path, as_version=4)
    notebook.metadata["from"] = "somebody else"
    nbformat.write(notebook, plotted.path)
    plotted.load()
    assert picture(plotted).is_displayed()
    assert int(picture(plotted).get_property("naturalHeight")) == 350
    outputs = plotted.browser.find_element(By.CSS_SELECTOR, ".jp-Notebook")
    assert "display:" not in outputs.text  # Our CSS
