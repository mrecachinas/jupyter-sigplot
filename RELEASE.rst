To release a new version of jupyter-sigplot on PyPI:

Update the version in both ``pyproject.toml`` and
``jupyter_sigplot/_version.py``, and make sure that the JavaScript bundle, which
is part of the package, is up to date::

    $ uv lock
    $ (cd js && npm ci && npm run build)
    $ uv run pytest
    $ git commit -a

Then build it, publish it and tag it::

    $ rm -rf dist
    $ uv build
    $ uv publish
    $ git tag -a X.X.X -m 'comment'
    $ git push origin master
    $ git push --tags
