import base64
import gzip
import http.server
import os
import pathlib
import threading
import weakref
from unittest.mock import patch

import nbformat
import numpy as np
import pytest
import requests
import urllib3
from nbclient import NotebookClient

from jupyter_sigplot.sigplot import Plot
from testutil import EnvironmentVariable


def plotted(plot):
    """What the client is told to plot: the name, if any, and the data"""
    state = plot.get_state()
    return [
        (command.get('name'), bytes(state[command['data']]))
        for command in state['_commands']
    ]


def float32s(*values):
    return np.array(values, dtype=np.float32).tobytes()


###########################################################################
# Basic tests.  Can we create a plot?
###########################################################################


def test_empty_object():
    plot = Plot()
    # instance variables
    assert plot.data_dir == ''
    assert plot.path_resolvers == []
    # traitlets
    assert plot._commands == []
    assert plot.plot_options == {}
    assert plot.progress == 0.0
    assert not plot.done


def test_non_empty_object():
    data_dir = "/tmp"
    path_resolvers = ["/data"]
    options = {'noyaxis': True, 'noxaxis': True}
    plot = Plot(
        data_dir=data_dir,
        path_resolvers=path_resolvers,
        **options
    )
    # instance variables
    assert plot.data_dir == data_dir
    assert plot.path_resolvers == path_resolvers

    # traitlets
    assert plot._commands == []
    assert plot.plot_options == options
    assert plot.progress == 0.0
    assert not plot.done


def test_options_are_copied():
    colors = {'fg': 'black'}
    plot = Plot(colors=colors)
    colors['fg'] = 'red'
    assert plot.plot_options == {'colors': {'fg': 'black'}}


def test_positional_options_are_rejected():
    with pytest.raises(TypeError):
        Plot({'autol': 1000})


def test_available_commands():
    plot = Plot()
    available_commands = [
        'change_settings',
        'overlay_href',
        'overlay_array',
    ]
    assert plot.available_commands == available_commands
    # For tab completion
    assert set(available_commands) <= set(dir(plot))


###########################################################################
# Command tests
###########################################################################


def test_getattr_change_settings():
    plot = Plot()
    options = {'autol': 1000}
    plot.change_settings(options)
    assert plot._commands == [
        {'command': 'change_settings', 'arguments': [options]}
    ]


def test_keyword_arguments_are_rejected():
    """SigPlot has none, so they used to be ignored"""
    with pytest.raises(TypeError):
        Plot().change_settings(autol=1000)


def test_overlay_href_options_in_the_wrong_place(tmp_path):
    """SigPlot takes a callback there, so they used to be ignored"""
    with pytest.raises(TypeError):
        Plot().overlay_href(tmp_path / 'x.tmp', {'name': 'x'})


def test_unusable_argument_does_not_break_the_plot():
    plot = Plot()
    with pytest.raises(TypeError):
        plot.overlay_array([1, 2], None, {'name': object()})
    with pytest.raises(ValueError):
        plot.change_settings({'ymax': float('inf')})
    plot.overlay_array([1, 2], None, {'framesize': np.int64(2)})
    assert [command['arguments'] for command in plot._commands] == [
        [{}, {'framesize': 2}]
    ]


def test_UPPERCASE_getattr_change_settings():
    plot = Plot()
    options = {'autol': 1000}
    with pytest.raises(AttributeError):
        plot.CHANGE_SETTINGS(options)


def test_attr_error():
    plot = Plot()
    with pytest.raises(AttributeError):
        plot.foobar('blah')


def test_overlay_array_bad_type():
    plot = Plot()
    lst = ['foo', 'bar', 'baz']
    with pytest.raises(TypeError):
        plot.overlay_array(lst)


def test_overlay_array_numpy_bad_dtype():
    plot = Plot()
    lst = np.array(['foo', 'bar', 'baz'])
    with pytest.raises(TypeError):
        plot.overlay_array(lst)


def test_overlay_array_too_many_dimensions():
    with pytest.raises(ValueError):
        Plot().overlay_array(np.zeros((2, 2, 2)))


def test_overlay_empty_array():
    """SigPlot would fit the axes to it"""
    plot = Plot()
    plot.overlay_array([])
    assert plot._commands == []


def test_overlay_array_is_a_copy():
    data = np.array([1, 2, 3], dtype=np.float32)
    options = {'name': 'before'}
    plot = Plot()
    plot.overlay_array(data, None, options)
    data[:] = 0
    options['name'] = 'after'
    assert plotted(plot) == [(None, float32s(1, 2, 3))]
    assert plot._commands[0]['arguments'] == [{}, {'name': 'before'}]


###########################################################################
# Getting commands to the client
###########################################################################


def record_messages(plot):
    """A list that will fill up with what's sent to the client"""
    messages = []
    plot._send = lambda msg, buffers=None: messages.append((msg, buffers))
    return messages


@pytest.mark.parametrize('batch', [
    None, 'hold_sync', 'hold_trait_notifications'
])
def test_every_command_is_sent_and_its_data_only_once(batch):
    plot = Plot()
    messages = record_messages(plot)

    def overlay():
        plot.overlay_array([1, 2])
        plot.overlay_array([1, 2])
        plot.overlay_array([3, 4])

    if batch:
        with getattr(plot, batch)():
            overlay()
    else:
        overlay()

    received = {}
    for message, buffers in messages:
        received.update(message['state'])
        for (name,), data in zip(message['buffer_paths'], buffers):
            assert name not in received
            received[name] = bytes(data)
        for command in message['state'].get('_commands', []):
            assert command['data'] in received
    assert [
        received[command['data']] for command in received['_commands']
    ] == [float32s(1, 2), float32s(1, 2), float32s(3, 4)]


def test_close_frees_the_data():
    plot = Plot()
    plot.overlay_array([1, 2])
    plot.overlay_array([3, 4])
    arrays = [weakref.ref(data.obj) for data in plot._data.values()]
    messages = record_messages(plot)
    plot.close()
    assert [array() for array in arrays] == [None, None]
    # The client's copies too
    assert [
        (message['buffer_paths'], buffers)
        for message, buffers in messages if buffers
    ] == [([['_data_0']], [b'']), ([['_data_1']], [b''])]
    with pytest.raises(RuntimeError):
        plot.overlay_array([5, 6])


def test_executed_notebook_has_every_command():
    """nbconvert --execute pieces the state together from the messages"""
    notebook = nbformat.v4.new_notebook(cells=[nbformat.v4.new_code_cell(
        'from jupyter_sigplot import Plot\n'
        'plot = Plot()\n'
        'plot.overlay_array([1, 2])\n'
        'plot.change_settings({"grid": False})\n'
        'plot.overlay_array([3, 4])'
    )])
    NotebookClient(notebook).execute()
    [plot] = [
        widget
        for widget in notebook.metadata.widgets[
            'application/vnd.jupyter.widget-state+json'
        ].state.values()
        if widget.model_module == 'anywidget'
    ]
    data = {
        buffer['path'][0]: base64.b64decode(buffer['data'])
        for buffer in plot.buffers
    }
    assert [
        (command.command, data.get(command.get('data')))
        for command in plot.state._commands
    ] == [
        ('overlay_array', float32s(1, 2)),
        ('change_settings', None),
        ('overlay_array', float32s(3, 4)),
    ]


###########################################################################
# Files
###########################################################################


@pytest.fixture
def cwd(tmp_path, monkeypatch):
    """An empty directory to work in"""
    path = tmp_path / 'cwd'
    path.mkdir()
    monkeypatch.chdir(path)
    return path


def write(path, data):
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(data)
    return path


def test_overlay_href_uses_the_file_it_is_given(cwd):
    """Even if it has plotted another by that name, or itself before"""
    write(cwd / 'a' / 'x.tmp', b'a')
    b = write(cwd.parent / 'b' / 'x.tmp', b'b')
    plot = Plot()
    plot.overlay_href('a/x.tmp|../b/x.tmp')
    plot.overlay_href(b)
    b.write_bytes(b'changed')
    plot.overlay_href(str(b))
    assert plotted(plot) == [
        ('x.tmp', b'a'),
        ('x.tmp', b'b'),
        ('x.tmp', b'b'),
        ('x.tmp', b'changed'),
    ]
    assert os.listdir(cwd) == ['a']


def test_overlay_href_missing_file(cwd):
    with pytest.raises(FileNotFoundError):
        Plot().overlay_href('http.tmp')


def test_data_dir(cwd):
    write(cwd / 'x.tmp', b'cwd')
    write(cwd / 'y.tmp', b'cwd')
    write(cwd / 'data' / 'x.tmp', b'data_dir')
    plot = Plot(data_dir='data')
    plot.overlay_href('x.tmp|y.tmp')
    assert plotted(plot) == [('x.tmp', b'data_dir'), ('y.tmp', b'cwd')]


def test_path_resolvers(cwd, monkeypatch):
    write(cwd / 'class.tmp', b'class')
    write(cwd / 'instance.tmp', b'instance')
    monkeypatch.setattr(Plot, 'path_resolvers', [lambda path: 'class' + path])

    plot = Plot()
    plot.overlay_href('.tmp')
    plot.path_resolvers = [lambda path: 'instance' + path]
    plot.overlay_href('.tmp')
    assert plotted(plot) == [('class.tmp', b'class'),
                             ('instance.tmp', b'instance')]

    plot = Plot(path_resolvers=[lambda path: 'instance' + path])
    plot.overlay_href('.tmp')
    assert plotted(plot) == [('instance.tmp', b'instance')]


###########################################################################
# Downloads
###########################################################################


@pytest.fixture(scope='module')
def server():
    """The URL of a web server, most of whose pages have something wrong"""
    compressed = gzip.compress(b'zip')
    pages = {
        # path               # status, length, body
        '/a/x.tmp':          (200, 6, b'from a'),
        '/b/x.tmp':          (200, 6, b'from b'),
        '/unsized/x.tmp':    (200, None, b'unsized'),
        '/gzip/x.tmp':       (200, len(compressed), compressed),
        '/missing/x.tmp':    (404, 9, b'Not found'),
        '/cut-short/x.tmp':  (200, 999, b'cut sh'),
    }

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            status, length, body = pages[self.path.split('?')[0]]
            self.send_response(status)
            if length is not None:
                self.send_header('Content-Length', length)
            if body is compressed:
                self.send_header('Content-Encoding', 'gzip')
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *_):
            pass

    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler) as httpd:
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        yield 'http://127.0.0.1:%d' % httpd.server_port
        httpd.shutdown()


def test_download(server, cwd):
    write(cwd / 'x.tmp', b'mine')
    plot = Plot()
    progress = []
    plot.observe(lambda change: progress.append(change['new']), 'progress')
    plot.overlay_href(server + '/a/x.tmp|' + server + '/b/x.tmp?y=/z')
    plot.overlay_href(server + '/unsized/x.tmp')
    assert plotted(plot) == [
        ('x.tmp', b'from a'), ('x.tmp', b'from b'), ('x.tmp', b'unsized')
    ]
    assert progress == [1.0]
    # They neither overwrite our own files nor get mistaken for them
    assert (cwd / 'x.tmp').read_bytes() == b'mine'
    for plot in Plot(), Plot(data_dir='data'):
        plot.overlay_href('x.tmp')
        assert plotted(plot) == [('x.tmp', b'mine')]


def test_compressed_download(server, cwd):
    """It's smaller than the server said, but that doesn't mean cut short"""
    plot = Plot()
    plot.overlay_href(server + '/gzip/x.tmp')
    assert plotted(plot) == [('x.tmp', b'zip')]


@pytest.mark.parametrize('options, saved', [
    ({}, []),
    ({'data_dir': pathlib.Path('new')}, ['new']),
])
def test_downloaded_file_can_be_plotted_by_name(server, cwd, options, saved):
    Plot(**options).overlay_href(server + '/a/x.tmp')
    plot = Plot(**options)
    plot.overlay_href('x.tmp')
    assert plotted(plot) == [('x.tmp', b'from a')]
    assert os.listdir(cwd) == saved


@pytest.mark.parametrize('page', ['missing', 'cut-short'])
def test_failed_download(server, cwd, page, monkeypatch):
    # Not even urllib3 notices that one's cut short before version 2
    monkeypatch.setattr(
        urllib3.HTTPResponse,
        'enforce_content_length',
        property(lambda _: False, lambda *_: None),
        raising=False,
    )
    existing = write(cwd / 'data' / 'x.tmp', b'good')
    plot = Plot(data_dir='data')
    with pytest.raises(requests.RequestException):
        plot.overlay_href('%s/%s/x.tmp' % (server, page))
    assert plotted(plot) == []
    assert existing.read_bytes() == b'good'


###########################################################################
# Other tests
###########################################################################


def test_unravel_path_no_resolvers():
    import time
    from jupyter_sigplot.sigplot import _unravel_path

    tilde_full = os.path.expanduser('~')

    # Go all the way through the environment instead of a mock to be sure the
    # whole thing works end to end
    with EnvironmentVariable('TEST_UNRAVEL', str(time.time())) as envvar:
        env_key = envvar.key
        env_val = envvar.new_value

        cases = [
            # input                 # expected output
            ('',                    ''),
            ('.',                   '.'),

            ('~',                   tilde_full),

            ('$%s' % env_key,       env_val),
            ('/$%s' % env_key,      os.path.join('/', env_val)),

            ('~/$%s' % env_key,     os.path.join(tilde_full, env_val)),
        ]

        for (input, expected) in cases:
            actual = _unravel_path(input)
            assert actual == expected


@patch('os.path.expanduser')  # noqa: C901
@patch('os.path.expandvars')
def test_unravel_path_resolvers(expandvars_mock, expanduser_mock):
    # This test isolates just the behavior of the `resolvers` argument to
    # _unravel_path. The set of test cases grows rather quickly if you cross
    # resolver equivalence classes with input equivalence classes, so we'll
    # just trust that testing each axis independently is sufficient.
    from jupyter_sigplot.sigplot import _unravel_path

    # Set up scaffolding to record the names of functions, in order, as they
    # are called.
    call_list = []

    def reset():
        call_list[:] = []

    # Note that all functions take a single argument
    def make_recorder(name):
        def f(a):
            call_list.append(name)
            return a
        return f

    def recordit(f):
        r = make_recorder(f.__name__)

        def wrapped(a):
            r(a)
            return f(a)
        wrapped.__name__ = f.__name__
        return wrapped

    expandvars_mock.side_effect = make_recorder('expandvars')
    expanduser_mock.side_effect = make_recorder('expanduser')

    @recordit
    def one(p): return p + '1'

    @recordit
    def two(p): return p + '2'

    @recordit
    def three(p): return p + '3'

    for resolvers, expected in [
            ([],                     ''),
            ([one],                  '1'),
            ([one, two],             '12'),
            ([two, one],             '21'),
            ([one, two, three],      '123'),
            ([three, two, one, one], '3211'),
    ]:
        reset()
        expected_names = ['expandvars', 'expanduser'] + \
                         [f.__name__ for f in resolvers]
        actual = _unravel_path('', resolvers)
        # Ensure that resolvers are called in the right sequence relative to
        # one another and relative to expandvars/expanduser
        assert call_list == expected_names
        # Ensure that resolvers are composed (output of rN is input of rN+1)
        assert actual == expected

    # Check that we get an error when resolvers arg is not as expected
    for resolvers in [
        3,
        # 0, Equivalent to resolvers=None, i.e., no resolvers
        'a string',
        [3, 0],
        ['a string'],
    ]:
        with pytest.raises(TypeError):
            _unravel_path('foo.tmp', resolvers)


@patch('os.mkdir')
def test_require_dir_good_inputs(mkdir_mock):
    from jupyter_sigplot.sigplot import _require_dir

    inputs = (
        '.',
        'data',
    )

    for d in inputs:
        _require_dir(d)
        args, kwargs = mkdir_mock.call_args
        assert args[0] == d

    assert mkdir_mock.call_count == len(inputs)

    # Special case: '' means '.'
    _require_dir('')
    assert mkdir_mock.call_args[0][0] == '.'


def test_local_name_for_href_good_inputs():
    from jupyter_sigplot.sigplot import _local_name_for_href

    cases = [
        # input                     # expected output
        ('http://www.example.com/foo.tmp',      'foo.tmp'),
        ('http://www.example.com/dat/foo.tmp',  'foo.tmp'),
        ('https://localhost/foo.tmp',           'foo.tmp'),
        ('https://localhost/dat/foo.tmp',       'foo.tmp'),
        ('https://localhost/foo.tmp?a=b/c#d',   'foo.tmp'),
        ('https://localhost',                   'download'),
    ]
    local_dirs = ['.', 'data', 'files/data', '/path/to/data', ]

    for ld in local_dirs:
        for (input, expected) in cases:
            actual = _local_name_for_href(input, ld)
            expected = os.path.join(ld, expected)
            assert actual == expected


def test_local_name_for_href_bad_inputs():
    from jupyter_sigplot.sigplot import _local_name_for_href
    cases = [
        # url                         local_dir       exception
        ('http://localhost/foo.tmp',  None,           TypeError),
        (None,                        '.',            TypeError),
        ('',                          '.',            ValueError),
    ]
    for url, local_dir, etype in cases:
        with pytest.raises(etype):
            _local_name_for_href(url, local_dir)

    # TODO (sat 2018-11-19): Decide whether we want _local_name_for_href to
    # validate URLs more strictly; if so, add tests here.


def test_split_inputs():
    from jupyter_sigplot.sigplot import _split_inputs
    cases = [
        # input                     # expected output
        ('',                        []),
        ('a',                       ['a']),
        ('a|b',                     ['a', 'b']),

        ('file.tmp',                ['file.tmp']),
        ('file.tmp|http://url/',    ['file.tmp', 'http://url/']),

        ('  a ',                    ['a']),
        ('  a |  b ',               ['a', 'b']),

        ('|',                       []),
        ('||',                      []),
        ('a|',                      ['a']),
        ('|a',                      ['a']),
        ('||a|||',                  ['a']),
        ('||a|||b|',                ['a', 'b']),
        ('  | ||  | ',              []),
    ]
    for (input, expected) in cases:
        actual = _split_inputs(input)
        assert actual == expected
