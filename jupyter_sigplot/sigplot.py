import base64
import errno
import functools
import json
import os
import pathlib
import tempfile
import uuid
from urllib.parse import urlsplit

import anywidget
import numpy as np
import requests
import traitlets
from IPython import get_ipython
from IPython.display import HTML, display


class Plot(anywidget.AnyWidget):
    """Jupyter widget wrapping the SigPlot plotting library.

    :param data_dir: Directory in which to look for files, and to keep
                     downloads so that they can be plotted again by name.
                     They replace any files there that have the same names.
                     Without one, downloads last until the kernel exits.
    :param path_resolvers: See ``_unravel_path``
    :param layout: Size and position, e.g., ``{"height": "600px"}``, as for
                   any other Jupyter widget
    :param kwargs: Options for sigplot.js's ``sigplot.Plot``

    The kernel keeps what it plots, to draw it again if the page is reloaded.
    Call ``close()`` to free the memory when done with a large plot.
    """

    _esm = pathlib.Path(__file__).parent / "static" / "widget.js"
    _css = """
    .jupyter-sigplot {
        display: flex;
        flex-direction: column;
        height: 350px;
    }
    .jupyter-sigplot-plot {
        flex: 1;
        min-height: 0;
        position: relative;
    }
    /* SigPlot's canvases would cover an ordinary outline */
    .jupyter-sigplot-plot:focus::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        border: 2px solid var(--jp-brand-color1, #1976d2);
        pointer-events: none;
    }
    """

    plot_options = traitlets.Dict().tag(sync=True)
    progress = traitlets.Float().tag(sync=True)
    done = traitlets.Bool(False).tag(sync=True)

    # Everything asked of the plot so far, so that any view of it, whenever it
    # is created, can catch up. The whole list is sent whenever it grows, so
    # commands only have the name of their data, which is kept separately.
    _commands = traitlets.List().tag(sync=True)
    _data = traitlets.Dict()

    # The HTML id of the plot's snapshot, or empty if it doesn't have one
    _snapshot_id = traitlets.Unicode().tag(sync=True)

    path_resolvers = []

    def __init__(self, **kwargs):
        # Note that changing the kernel's current directory affects data_dir
        # if it is set as a relative path.
        self.data_dir = os.fspath(kwargs.pop('data_dir', ''))

        if 'path_resolvers' in kwargs:
            # Don't use pop()+default because we don't want to override class-
            # level values when not specified here, and we do want to allow
            # specifying None to remove any resolvers.
            #
            # Note that instance-level resolvers will override class-level
            # resolvers per Python semantics.
            self.path_resolvers = kwargs.pop('path_resolvers')

        widget_options = {
            name: kwargs.pop(name)
            for name in ('layout', 'tabbable', 'tooltip')
            if name in kwargs
        }
        # Widgets are blank without a kernel, so for the sake of saved and
        # exported notebooks, follow the plot with a snapshot of it. Each hides
        # the other: views do so for as long as they are there to be seen, and
        # otherwise the snapshot hides the error that Jupyter shows instead.
        has_kernel = getattr(get_ipython(), 'kernel', None) is not None

        # Whatever's left is meant for sigplot.js's ``sigplot.Plot``
        super().__init__(
            plot_options=_as_sent(kwargs),
            _snapshot_id='sigplot-' + uuid.uuid4().hex if has_kernel else '',
            **widget_options,
        )
        display(self)
        if has_kernel:
            self._snapshot = display(HTML(''), display_id=True)
            self.on_msg(self._save_snapshot)

    def _save_snapshot(self, _, content, buffers):
        if content.get('type') != 'snapshot':
            return
        png = base64.b64encode(buffers[0]).decode()
        # Whatever JupyterLab, or the classic Notebook, has put in place of the
        # view just before this, unless that says why there isn't one
        missing_view = (
            ':is(.jp-OutputArea-child:has(> .jupyter-widgets),'
            ' .output_area:has(> .jupyter-widgets-view))'
            f':has(+ * #{self._snapshot_id})'
            ':not(:has(.jupyter-sigplot, .jupyter-widgets-error-widget))'
        )
        self._snapshot.update({
            'image/png': png,
            'text/html': f'<style>{missing_view} {{ display: none; }}</style>'
                         f'<img id="{self._snapshot_id}" alt="SigPlot plot"'
                         f' src="data:image/png;base64,{png}">',
        }, raw=True)

    def close(self):
        """Frees the memory that the plot takes up, leaving its snapshot"""
        # JupyterLab hangs on to widgets that have been closed, so leave
        # nothing in this one
        for name in self._data:
            self._data[name] = b''
            self.send_state(name)
        self._commands = []
        super().close()
        self._data = {}

    def get_state(self, key=None, drop_defaults=False):
        """Counts the data as part of the widget's state, one item at a time,
        so that each is sent just once but is there for any later view"""
        if isinstance(key, str) and key in self._data:
            return {key: self._data[key]}
        state = super().get_state(key, drop_defaults)
        if key is None:
            state.update(self._data)
        return state

    def __getattr__(self, attr):
        """Enables a "thin-wrapper" around sigplot.Plot (JS)
        methods

        Note: ``__getattr__`` is only called if ``attr`` is not
        an attribute of ``self``

        :param attr: An attribute or method
        :type attr: str

        :return: A function wrapper around ``self.send_command``
        :rtype: function
        :raises AttributeError: if ``attr`` is not an attribute of
                                ``self`` or in ``available_commands``
        """
        if attr in self.available_commands:
            # if it doesn't have the attribute,
            # but ``attr`` exists as sigplot.Plot methods
            # that we've whitelisted in ``self.available_commands``,
            # send that command (``attr``) and the arguments
            # provded to the client to handle (via ``send_command``)
            def wrapper(*args):
                self.send_command(attr, list(args))
        else:
            # if ``attr`` is not an attribute of ``self``
            # AND does not exist on the client, throw the standard
            # ``AttributeError``
            raise AttributeError(attr)
        return wrapper

    def __dir__(self):
        """Includes the commands, for the sake of tab completion"""
        return [*super().__dir__(), *self.available_commands]

    @property
    def available_commands(self):
        """Available commands from Sigplot.js that Jupyter-SigPlot can call"""
        return [
            'change_settings',
            'overlay_href',
            'overlay_array',
        ]

    def send_command(self, command, arguments):
        """Sends the Notebook client (JS) the SigPlot.js
        command and relevant arguments.

        :param command: Command for the ``sigplot.Plot`` JS
                        object to run
        :type command: str

        :param arguments: The tuple of the positional arguments and
                          keyword arguments for SigPlot to run
        :type arguments: list(Any)

        :Example:
        >>> from jupyter_sigplot.sigplot import Plot
        >>> plt = Plot()
        >>> plt.send_command('overlay_href', ['foo.tmp'])
        """
        # lower the command, just so we're normalized
        command = command.lower()

        if command == 'overlay_array':
            self._overlay_array(*arguments)
        elif command == 'overlay_href':
            self._overlay_href(*arguments)
        else:
            self._add_command(command, arguments)

    def _overlay_array(self, data, overrides=None, *layer_options):
        """
        :param data: The points to plot, or the rows of a raster. An array with
                     only one row or column is a line.
        :type data: array_like

        :param overrides: Header fields, e.g., ``{"xdelta": 0.5}``
        :type overrides: Optional[dict]
        """
        array = np.asarray(data)
        # make sure np.dtype is something sigplot can plot
        if not np.issubdtype(array.dtype, np.number):
            raise TypeError(
                'Array passed to overlay_array must be numeric type'
            )
        if array.ndim > 2:
            raise ValueError(
                'Array passed to overlay_array must have one or two '
                'dimensions, not %d' % array.ndim
            )

        if not array.size:
            # SigPlot would draw nothing, but still fit the axes to it, so that
            # anything else that's plotted would be out of sight
            return

        overrides = dict(overrides or {})
        if array.ndim == 2 and min(array.shape) > 1:
            overrides.setdefault('subsize', array.shape[1])
        dtype = np.float32
        if np.iscomplexobj(array):
            overrides.setdefault('format', 'CF')
            dtype = np.complex64

        # A copy, as the caller may go on to change the array
        points = np.array(array, dtype=dtype, order='C').ravel()
        self._add_command(
            'overlay_array',
            [overrides, *layer_options],
            data=points.view(np.float32).data,
        )

    def _overlay_href(self, hrefs, callback=None, *options):
        """
        :param hrefs: One or more filesystem paths and/or
                      URIs separated by '|'
        :type hrefs: str or Path

        :param callback: Always ``None``. It's where SigPlot expects a function
                         to call after loading the file.
        :type callback: None

        :param options: Layer options, e.g., ``{"name": "x"}``, then header
                        fields, e.g., ``{"xdelta": 0.5}``
        """
        if callback is not None:
            raise TypeError(
                'The second argument of overlay_href must be None. Options '
                'come after it.'
            )

        # The kernel reads the file, wherever it is, because the client may not
        # be able to: it doesn't share our filesystem and is subject to CORS
        scratch_dir = _scratch_dir().name
        for href in _split_inputs(hrefs):
            if href.startswith(('http://', 'https://')):
                path = _download(
                    href,
                    self.data_dir or scratch_dir,
                    functools.partial(self.set_trait, 'progress'),
                )
            else:
                path = _find_file(
                    _unravel_path(href, self.path_resolvers),
                    [self.data_dir, '', scratch_dir],
                )
            with open(path, 'rb') as f:
                self._add_command(
                    'overlay_href',
                    options,
                    data=f.read(),
                    name=os.path.basename(path),
                )

    def _add_command(self, command, arguments, data=None, **details):
        """Has every view of the plot, now and in future, run ``command``

        :param command: Command for the ``sigplot.Plot`` JS object to run
        :type command: str

        :param arguments: What to pass it, apart from any ``data``
        :type arguments: Iterable[Any]

        :param data: Binary data to pass it
        :type data: Optional[bytes-like]

        :param details: Anything else the client needs to know
        """
        if self.comm is None:
            raise RuntimeError('This plot has been closed')

        entry = {
            'command': command, 'arguments': _as_sent(arguments), **details
        }
        if data is not None:
            # Goes first, so that it's there by the time the command is
            entry['data'] = '_data_%d' % len(self._commands)
            self._data[entry['data']] = data
            self.send_state(entry['data'])
        self._commands = [*self._commands, entry]


# End of class Plot
###########################################################################


def _as_sent(options):
    """Makes the copy of ``options`` that the client will get. The caller can
    go on to change the original, and finds out now if it can't be sent.

    :param options: Settings for SigPlot, which may include NumPy values
    :type options: Union[dict, list, tuple]

    :rtype: Union[dict, list]
    :raises TypeError: if there's something in it that JSON can't represent
    :raises ValueError: if there's an infinity or NaN in it
    """
    def encode(value):
        if isinstance(value, (np.generic, np.ndarray)):
            return value.tolist()
        raise TypeError('Cannot send %r to SigPlot' % (value,))

    return json.loads(json.dumps(options, default=encode, allow_nan=False))


@functools.cache
def _scratch_dir():
    """A place for downloads that is shared by all plots, and cleaned up when
    the kernel exits"""
    return tempfile.TemporaryDirectory(prefix='jupyter-sigplot-')


def _require_dir(d):
    """Creates the path ``d`` similar to ``mkdir -p``

    :param d: Path to create
    :type d: Union[str, Path]

    :raises: OSError if an error occurs (aside from
             the path already existing)

    :Examples:
    >>> from jupyter_sigplot.sigplot import _require_dir
    >>> import os
    >>> import shutil
    >>> path = '/tmp/foo/bar/baz/1/2/3'
    >>> _require_dir(path)
    >>> os.path.exists(path)
    True
    >>> shutil.rmtree('/tmp/foo')
    >>> os.path.exists(path)
    False
    """
    if d == '':
        # makedirs fails on ''
        d = '.'

    try:
        os.makedirs(d)
    except OSError as e:
        if e.errno != errno.EEXIST:
            raise


def _local_name_for_href(url, local_dir):
    """Generate a name for the given url under directory ``local_dir``

    :param url: URL that we'll be downloading to some local directory
                ``local_dir``
    :type url: str

    :param local_dir: Local directory where URL
    :type local_dir: str

    :return: A path under ``local_dir`` suitable for storing the contents
             of ``url``
    :rtype: str or Path

    .. note:: Different ``url`` values may map to the same local path
    """
    # This function has no side effects, unlike its primary caller,
    # _download . The goal is to make testing easier.

    if not isinstance(url, (str, bytes)):
        raise TypeError("url must be of type str (%r has type %s)" %
                        (url, type(url)))

    if not isinstance(local_dir, (str, bytes)):
        raise TypeError("local_dir must be of type str (%r has type %s)" %
                        (local_dir, type(local_dir)))

    if not url:
        raise ValueError("Path %r is not a valid filename" % url)

    basename = urlsplit(url).path.split('/')[-1] or 'download'

    local_path = os.path.join(local_dir, basename)
    # TODO (sat 2018-11-07): Either deconflict this path, or
    # decide explicitly that we don't need to
    return local_path


def _download(url, local_dir, report_progress):
    """Fetch the resource named by ``url`` to a file in ``local_dir``

    :param url: URL that we'll be downloading to some local directory
                ``local_dir``
    :type url: str

    :param local_dir: Local directory to where URL will be downloaded
    :type local_dir: str

    :param report_progress: Called with the fraction downloaded so far, if
                            the server says how much there is
    :type report_progress: function

    :return: A filename in the local filesystem, under ``local_dir``
    :rtype: str

    :raises requests.RequestException: if the download fails, in which case
                                       any existing file is left alone
    """
    with requests.get(url, stream=True, timeout=30) as response:
        response.raise_for_status()
        total_size = int(response.headers.get('content-length', 0))
        contents = bytearray()
        for chunk in response.iter_content(1024 * 1024):
            contents += chunk
            if total_size:
                # A compressed response can be larger than it said it was
                report_progress(min(len(contents) / total_size, 1.0))
        # Before version 2, urllib3 leaves this for us to notice
        is_compressed = 'content-encoding' in response.headers
        if len(contents) < total_size and not is_compressed:
            raise requests.ConnectionError('%s was cut short' % url)

    _require_dir(local_dir)
    local_fname = _local_name_for_href(url, local_dir)
    with open(local_fname, 'wb') as f:
        f.write(contents)
    return local_fname


def _unravel_path(path, resolvers=None):
    """Expand user directories and environment variables in ``path``,
    then run through callables in ``resolvers``. Does NOT call
    ``realpath`` / ``abspath`` unless that happens to be in ``resolvers``.

    :param path: Path to be unraveled
    :type path: str or Path

    :param resolvers: Optional list of functions to be applied to ``path``,
                      e.g., ``os.path.abspath`` or ``os.path.realpath``
    :type resolvers: Optional[List[function]]

    :return: The unraveled path
    :rtype: str

    :Example:
    >>> from jupyter_sigplot.sigplot import _unravel_path
    >>>
    """
    unraveled = os.path.expanduser(os.path.expandvars(path))
    if resolvers:
        for f in resolvers:
            unraveled = f(unraveled)
    return unraveled


def _find_file(path, directories):
    """Look for a file in each of ``directories`` in turn

    :param path: Path to the file. Expected to already be unraveled.
    :type path: str or Path

    :param directories: Directories that ``path`` may be relative to, where
                        '' is the current one
    :type directories: Iterable[str]

    :return: Path to the first match or, if there isn't one, ``path``
    :rtype: str or Path
    """
    for directory in directories:
        candidate = os.path.join(directory, path)
        if os.path.exists(candidate):
            return candidate
    return path


def _split_inputs(orig_inputs):
    """Given an input specification containing one or more filesystem paths and
    URIs separated by '|', return a list of individual inputs.

    * Skips blank entries
    * Removes blank space around entries

    :param orig_inputs: One or more filesystem paths and/or
                        URIs separated by '|'
    :type orig_inputs: str or Path

    :return: List of the individual inputs specified in ``orig_inputs``
    :rtype: list(str)

    :Example:
    >>> from jupyter_sigplot.sigplot import _split_inputs
    >>> _split_inputs('foo|bar')
    ['foo', 'bar']
    """
    # (sat 2018-11-19): If we want to support direct list inputs, this is the
    # place to handle that.
    return [
        ii.strip() for ii in os.fspath(orig_inputs).split('|') if ii.strip()
    ]
