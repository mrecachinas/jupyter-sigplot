jupyter-sigplot
===============================
|Pip|_ |Prs|_ |Apache2|_ |Binder|_

.. |Pip| image:: https://badge.fury.io/py/jupyter-sigplot.svg
.. _Pip: https://badge.fury.io/py/jupyter-sigplot

.. |Prs| image:: https://img.shields.io/badge/PRs-welcome-brightgreen.svg
.. _Prs: `Development Installation`_

.. |Apache2| image:: https://img.shields.io/badge/license-Apache%202.0-orange.svg
.. _Apache2: https://opensource.org/licenses/Apache-2.0

.. |Binder| image:: https://mybinder.org/badge_logo.svg
.. _Binder: https://mybinder.org/v2/gh/spectriclabs/jupyter-sigplot/HEAD?labpath=example%2FJupyterSigplot.ipynb

A Jupyter widget for the `SigPlot <https://github.com/spectriclabs/sigplot>`_
plotting library. Works with JupyterLab 3 or later, Jupyter Notebook 5.7 or
later, VS Code, Google Colab, and marimo.

.. image:: https://github.com/spectriclabs/jupyter-sigplot/blob/master/docs/jupyter_sigplot_example.gif?raw=true
   :alt: Plotting two arrays in JupyterLab, then zooming in with the mouse

Installation
------------

To install use ``pip``::

    $ pip install jupyter-sigplot

That's it — no extra ``nbextension`` or ``labextension`` commands needed.

The exception is Jupyter Notebook 5.2, which works if you also run::

    $ jupyter nbextension enable --py --sys-prefix widgetsnbextension
    $ jupyter nbextension enable --py --sys-prefix anywidget

Usage
-----

.. code-block:: python

    from jupyter_sigplot import Plot

    # Create a plot (displays immediately)
    plot = Plot(autol=100, noyaxis=True)

    # Overlay data from a local file or URL
    plot.overlay_href("https://github.com/spectriclabs/jupyter-sigplot/raw/HEAD/example/data/sin.tmp")

    # Overlay a NumPy array
    import numpy as np
    plot.overlay_array(np.sin(np.arange(0, 10, 0.01)))

    # Change plot settings
    plot.change_settings({"autol": 500})

The arguments are those of the methods of the same names in SigPlot, so options
go in dictionaries: ``plot.overlay_array(data, {"xdelta": 0.5}, {"name": "x"})``.
Two-dimensional arrays are drawn as rasters, and complex ones as complex data.
Files have to be type 1000 or 2000 BLUE files, or uncompressed MATLAB ones.

Good to know:

* Click a plot to use the keyboard and mouse wheel on it. ``m`` opens SigPlot's
  menu, for example. Until then, they work on the notebook as usual.
* ``Plot(layout={"height": "600px"})`` makes a taller plot.
* Remote files are downloaded by the kernel, and can then be plotted again by
  name. They last until the kernel exits, or for good in ``Plot(data_dir="...")``.
* Once a plot has been drawn, a picture of it is saved with the notebook. You'll
  see that when there's no kernel to draw it: in a PDF or on GitHub, for example,
  or the next time you open the notebook.
* The kernel keeps the data in case it has to draw the plot again. If there's a
  lot of it, ``plot.close()`` frees it and leaves the picture.

Development Installation
------------------------

Requires `uv <https://docs.astral.sh/uv/>`_, and Node.js (for building the
JavaScript bundle).

Clone the repository::

    $ git clone https://github.com/spectriclabs/jupyter-sigplot.git
    $ cd jupyter-sigplot

Install the Python package in editable mode with dev dependencies::

    $ uv sync --group dev

Run the tests. Those in ``test/test_browser.py`` run notebooks in Chrome, and
``-m "not browser"`` leaves them out::

    $ uv run pytest

After changing ``js/src``, build the JavaScript bundle and commit it too::

    $ cd js
    $ npm ci
    $ npm run build
    $ cd ..

Launch JupyterLab::

    $ uv run jupyter lab

Then open ``example/JupyterSigplot.ipynb`` to try it out.
