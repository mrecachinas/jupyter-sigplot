jupyter-sigplot
===============================
|Pip|_ |Prs|_ |Apache2|_

.. |Pip| image:: https://badge.fury.io/py/jupyter-sigplot.svg
.. _Pip: https://badge.fury.io/py/jupyter-sigplot

.. |Prs| image:: https://img.shields.io/badge/PRs-welcome-brightgreen.svg
.. _Prs: .github/CONTRIBUTING.md#pull-requests

.. |Apache2| image:: https://img.shields.io/badge/license-Apache%202.0-orange.svg
.. _Apache2: https://opensource.org/licenses/Apache-2.0

A Jupyter widget for the `SigPlot <https://github.com/LGSInnovations/sigplot>`_
plotting library. Works with JupyterLab, Jupyter Notebook, VS Code, Google Colab,
and marimo.

.. image:: https://github.com/LGSInnovations/jupyter-sigplot/blob/master/docs/jupyter_sigplot_example.gif?raw=true

Installation
------------

To install use ``pip``::

    $ pip install jupyter-sigplot

That's it — no extra ``nbextension`` or ``labextension`` commands needed.

Usage
-----

.. code-block:: python

    from jupyter_sigplot import Plot

    # Create a plot (displays immediately)
    plot = Plot(autol=100, noyaxis=True)

    # Overlay data from a local file or URL
    plot.overlay_href("data/signal.tmp")

    # Overlay a NumPy array
    import numpy as np
    plot.overlay_array(np.sin(np.arange(0, 10, 0.01)))

    # Change plot settings
    plot.change_settings({"autol": 500})

Development Installation
------------------------

Requires `uv <https://docs.astral.sh/uv/>`_, and Node.js (for building the
JavaScript bundle).

Clone the repository::

    $ git clone https://github.com/LGSInnovations/jupyter-sigplot.git
    $ cd jupyter-sigplot

Build the JavaScript bundle::

    $ cd js
    $ npm install
    $ npm run build
    $ cd ..

Install the Python package in editable mode with dev dependencies::

    $ uv sync --group dev

Run the tests::

    $ uv run pytest

Launch JupyterLab::

    $ uv run jupyter lab

Then open ``example/JupyterSigplot.ipynb`` to try it out.
