import sigplot from "sigplot";

/**
 * anywidget ESM render function for jupyter-sigplot.
 *
 * Receives a model (synced traitlets) and a DOM element,
 * creates a sigplot.Plot, and dispatches commands from Python.
 */
function render({ model, el }) {
  // Create an inner container with explicit dimensions.
  // sigplot.Plot reads its container's clientWidth/clientHeight at
  // construction time, so the container must have real pixel dimensions.
  const container = document.createElement("div");
  container.style.width = "100%";
  container.style.minHeight = "350px";
  container.style.height = "350px";
  container.style.position = "relative";
  container.style.display = "block";
  el.appendChild(container);

  // Prevent JupyterLab from intercepting right-click (sigplot uses it to zoom out)
  container.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  let plot = null;
  let observer = null;

  // Double rAF ensures the browser has completed layout before we
  // construct the plot (single rAF can fire before paint).
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      plot = new sigplot.Plot(container, model.get("plot_options"));
      plot.checkresize();
      captureScreenshot();

      observer = new ResizeObserver(() => {
        plot.checkresize();
      });
      observer.observe(container);

      // Process any command that arrived before the plot was ready
      handleCommand();
    });
  });

  // Capture the plot canvas as PNG and send to Python for static fallback.
  // Uses a short delay to let sigplot finish rendering.
  let screenshotTimer = null;
  function captureScreenshot() {
    if (screenshotTimer) clearTimeout(screenshotTimer);
    screenshotTimer = setTimeout(() => {
      if (!plot || !plot._Mx || !plot._Mx.active_canvas) return;
      try {
        const canvas = plot._Mx.active_canvas;
        canvas.toBlob((blob) => {
          if (!blob) return;
          blob.arrayBuffer().then((buf) => {
            model.set("_screenshot", new DataView(buf));
            model.save_changes();
          });
        }, "image/png");
      } catch (e) {
        // Ignore screenshot errors (e.g., tainted canvas)
      }
    }, 500);
  }

  // Handle commands dispatched from Python
  function handleCommand() {
    if (!plot) return;

    const cmd = model.get("command_and_arguments");
    if (!cmd || !cmd.command) return;

    const command = cmd.command;
    const args = [...(cmd.arguments || [])];

    if (command === "overlay_array" && args[0]) {
      // Convert binary buffer back to Float32Array for overlay_array
      if (args[0].buffer) {
        args[0] = new Float32Array(args[0].buffer);
      } else if (args[0] instanceof ArrayBuffer) {
        args[0] = new Float32Array(args[0]);
      }
      plot[command].apply(plot, args);
      captureScreenshot();
    } else if (command === "overlay_href") {
      // File contents are sent as binary via href_data traitlet.
      // Create a Blob URL so sigplot can fetch it locally without
      // depending on the Jupyter server's file-serving paths.
      const hrefData = model.get("href_data");
      if (hrefData && hrefData.byteLength > 0) {
        const filename = args[0];
        const blob = new Blob([hrefData], { type: "application/octet-stream" });
        const blobUrl = URL.createObjectURL(blob);
        // Use filename as second part of URL so sigplot can detect
        // the file extension for header parsing
        args[0] = blobUrl + "#" + filename;
        plot.overlay_href.apply(plot, args);
        captureScreenshot();
      }
    } else if (typeof plot[command] === "function") {
      plot[command].apply(plot, args);
      captureScreenshot();
    }
  }

  model.on("change:command_and_arguments", handleCommand);

  // Handle progress updates
  model.on("change:progress", () => {
    const progress = model.get("progress");
    console.debug("jupyter-sigplot download progress:", progress);
  });

  // Handle done signal
  model.on("change:done", () => {
    if (model.get("done")) {
      // Plot finalization — future: could export canvas as PNG
      console.debug("jupyter-sigplot: plot done");
    }
  });

  // Cleanup on widget removal
  return () => {
    if (observer) observer.disconnect();
  };
}

export default { render };
