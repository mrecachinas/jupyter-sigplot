import sigplot from "sigplot";

// The keys that SigPlot's keypress handler responds to
const SIGPLOT_KEYS = "abcfgklmprstxyz?";

// How long after a plot was last drawn to take a snapshot of it
const SNAPSHOT_DELAY_MS = 500;

/** Binary state arrives as a DataView, perhaps of part of a larger buffer. */
function toArrayBuffer({ buffer, byteOffset, byteLength }) {
  return byteLength === buffer.byteLength
    ? buffer
    : buffer.slice(byteOffset, byteOffset + byteLength);
}

function overlayArray(plot, buffer, overrides, layerOptions) {
  // SigPlot uses an ArrayBuffer as it is, but copies a typed array in order to
  // convert it. The points are float32s, so that only matters for other formats.
  const isFloat32 = !overrides.format || overrides.format.endsWith("F");
  const points = isFloat32 ? buffer : new Float32Array(buffer);
  plot.overlay_array(points, overrides, layerOptions);
}

/**
 * Does what sigplot.Plot's overlay_href() does once it has fetched the file,
 * which we already have. Fetching it from a blob URL would name the layer after
 * the blob, and let whatever is plotted next overtake it.
 */
function overlayFile(plot, buffer, name, layerOptions, overrides) {
  if (name.endsWith(".mat")) {
    const { dview } = new sigplot.matfile.MatHeader(buffer);
    const layerName = name.slice(0, -".mat".length);
    plot.overlay_array(dview, overrides, { name: layerName, ...layerOptions });
    return;
  }
  if (new TextDecoder().decode(buffer.slice(0, 4)) !== "BLUE") {
    throw new Error("not a BLUE file or MATLAB file");
  }
  const file = new sigplot.bluefile.BlueHeader(buffer);
  Object.assign(file, { file_name: name }, overrides);
  if (file.class !== 1 && file.class !== 2) {
    throw new Error(`type ${file.type} BLUE files are not supported`);
  }
  plot.overlay_bluefile(file, layerOptions);
}

function run(plot, model, { command, arguments: args, data, name }) {
  // SigPlot alters the options it's given, which other views will need as well
  const options = structuredClone(args);
  if (command === "overlay_array") {
    overlayArray(plot, toArrayBuffer(model.get(data)), ...options);
  } else if (command === "overlay_href") {
    overlayFile(plot, toArrayBuffer(model.get(data)), name, ...options);
  } else {
    plot[command](...options);
  }
}

/**
 * Makes a key or the mouse wheel do one thing: something to the plot if that
 * has the focus, which it gets by being clicked, or otherwise something to the
 * notebook.
 *
 * SigPlot itself goes by whether the pointer is over the plot, wherever the
 * keys are meant to go. Typing in a cell can change the plot, and pressing "m"
 * for SigPlot's menu also has Jupyter turn the cell into Markdown. It also
 * keeps the notebook from being scrolled, even if it has no use for the wheel.
 */
function shareInput(plot, container, signal) {
  const hasShortcuts = Boolean(plot.onkeypress); // See SigPlot's nokeypress

  const goByFocus = (target, property, type) => {
    const handler = target[property];
    window.removeEventListener(type, handler);
    // SigPlot adds and removes its listeners by looking up these properties
    target[property] = (event) => {
      if (!container.matches(":focus-within")) return;
      const { mouseOnCanvas } = plot;
      plot.mouseOnCanvas = true;
      try {
        handler?.(event);
      } finally {
        plot.mouseOnCanvas = mouseOnCanvas;
      }
    };
    window.addEventListener(type, target[property]);
  };
  goByFocus(plot, "onkeypress", "keypress");
  goByFocus(plot._Mx, "onkeydown", "keydown");

  const { wheelHandler } = plot;
  window.removeEventListener("wheel", wheelHandler);
  plot.wheelHandler = null; // So that SigPlot doesn't add it again
  container.addEventListener(
    "wheel",
    (event) => {
      const isTaken = container.matches(":focus-within") && !plot._Mx.prompt;
      if (isTaken) wheelHandler(event);
    },
    { signal, passive: false },
  );

  container.tabIndex = 0;
  const takeFocus = () => container.focus({ preventScroll: true });
  container.addEventListener("mousedown", takeFocus, { signal });

  const claimKey = ({ key, ctrlKey, metaKey, altKey }) => {
    const isShortcut =
      hasShortcuts &&
      SIGPLOT_KEYS.includes(key) &&
      !(ctrlKey || metaKey || altKey);
    // While there's a menu, say, or a prompt, it takes every key
    const isTaken = isShortcut || plot._Mx.widget || plot._Mx.prompt;
    // Jupyter ignores keys pressed in an element that has this attribute
    container.toggleAttribute("data-lm-suppress-shortcuts", Boolean(isTaken));
  };
  // Has to come before Jupyter's own listener. That's on the document and, in
  // Jupyter Notebook, for the capture phase.
  window.addEventListener("keydown", claimKey, { signal, capture: true });
}

/**
 * Keeps the kernel supplied with a picture of the plot as it was last drawn, to
 * save with the notebook. Hides that picture while there's a plot to look at.
 */
function takeSnapshots(model, el, plot, signal) {
  const id = model.get("_snapshot_id");
  if (!id) return;

  const style = document.createElement("style");
  style.textContent = `#${id} { display: none !important; }`;
  el.append(style);

  let latest;
  const takeSnapshot = (timer) => {
    plot._Mx.canvas.toBlob(async (png) => {
      // There isn't one if the plot has no size, as when it's yet to be
      // scrolled into view. It'll be drawn again when it has.
      const buffer = await png?.arrayBuffer();
      if (buffer && timer === latest && !signal.aborted) {
        model.send({ type: "snapshot" }, undefined, [buffer]);
      }
    });
  };
  plot.refresh = () => {
    sigplot.Plot.prototype.refresh.call(plot);
    clearTimeout(latest);
    // SigPlot draws in the next animation frame, which waits until the page is
    // visible, so take the picture in a later one
    const timer = setTimeout(
      () => requestAnimationFrame(() => takeSnapshot(timer)),
      SNAPSHOT_DELAY_MS,
    );
    latest = timer;
  };
  signal.addEventListener("abort", () => {
    clearTimeout(latest);
    delete plot.refresh;
  });
}

function render({ model, el }) {
  const removal = new AbortController();
  const { signal } = removal;

  el.classList.add("jupyter-sigplot");
  const container = document.createElement("div");
  container.className = "jupyter-sigplot-plot";
  el.append(container);

  // Right-clicking unzooms the plot, rather than opening Jupyter's menu
  const keepRightClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  container.addEventListener("contextmenu", keepRightClick, { signal });

  const options = structuredClone(model.get("plot_options"));
  const plot = new sigplot.Plot(container, options);
  shareInput(plot, container, signal);
  takeSnapshots(model, el, plot, signal);

  const report = ({ command, name }, error) => {
    console.error(error);
    const message = document.createElement("div");
    message.setAttribute("role", "alert");
    message.textContent =
      `SigPlot: ${command} failed` +
      (name ? ` for ${name}` : "") +
      `: ${error.message ?? error}`;
    el.append(message);
  };

  let done = 0;
  const runNewCommandsOn = (event) => {
    model.on(event, runNewCommands);
    signal.addEventListener("abort", () => model.off(event, runNewCommands));
  };
  const runNewCommands = () => {
    const commands = model.get("_commands");
    for (; done < commands.length; done++) {
      const command = commands[done];
      if (command.data && !model.get(command.data)) {
        // Some front ends restore a widget's state one item at a time
        runNewCommandsOn(`change:${command.data}`);
        return;
      }
      const count = plot._Gx.HCB.length;
      try {
        run(plot, model, command);
      } catch (error) {
        report(command, error);
        // SigPlot might have got as far as making room for it on the axes
        if (plot._Gx.HCB.length > count) plot.deoverlay(-1);
      }
    }
  };
  runNewCommands();
  runNewCommandsOn("change:_commands");

  return () => {
    removal.abort();
    const { _Gx, _Mx } = plot;
    _Mx.prompt?.input.cleanup(); // It has listeners of its own
    plot.disable_listeners();
    // SigPlot has a ResizeObserver that refers to the plot, and JupyterLab (as
    // of 4.7) never lets go of those. Free what takes up the memory, at least.
    _Gx.hold = true; // Don't draw any more
    plot.deoverlay();
    for (const canvas of [_Mx.canvas, _Mx.wid_canvas, _Mx._renderCanvas]) {
      canvas.width = 0;
    }
  };
}

export default { render };
