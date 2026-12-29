"""The app as one text, for the checks: index.html with the code of app.js in the place where the browser gets it."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
STUB = '/* the code is in app.js */'
HEAD = 'window.__vbLogic = (function (DCLogic, StreamableLogic, React) {\n'
TAIL = '\nreturn Component;\n});\n'


def page():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    code = (ROOT / 'app.js').read_text(encoding='utf-8')
    assert html.count(STUB) == 1, 'index.html must keep the empty place of the code'
    assert code.count(HEAD) == 1 and code.endswith(TAIL), 'app.js must keep its first and last lines'
    return html.replace(STUB, code[code.index(HEAD) + len(HEAD) - 1:-len(TAIL)])


def check(version):
    """index.html, app.js and support.js of one version belong together: the number in their address keeps a browser from mixing them."""
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    n = re.match(r'v3-proto-(\d+)-', version)[1]
    for f in ('support', 'app'):
        assert re.findall(rf'{f}\.js\?v=(\d+)', html) == [n], f'index.html must ask for {f}.js?v={n}'
    import hashlib
    sup = hashlib.sha256((ROOT / 'support.js').read_bytes()).hexdigest()
    assert f"const SUPPORT = '{sup}'" in (ROOT / 'sw.js').read_text(encoding='utf-8'), f"sw.js must say SUPPORT = '{sup}' (support.js changed)"
    code = (ROOT / 'app.js').read_text(encoding='utf-8')
    assert re.findall(r"const APP_V = '(\d+)'", code) == [n], f"app.js must say APP_V = '{n}'"
