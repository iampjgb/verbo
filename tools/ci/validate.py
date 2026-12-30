"""Fast, deterministic release checks. Run from any directory; no network required."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]


class InlineScripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.current = None
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            attrs = dict(attrs)
            if not attrs.get('src') and attrs.get('type', '').lower() in ('', 'text/javascript', 'application/javascript', 'module'):
                self.current = []

    def handle_data(self, data):
        if self.current is not None:
            self.current.append(data)

    def handle_endtag(self, tag):
        if tag == 'script' and self.current is not None:
            self.scripts.append(''.join(self.current))
            self.current = None


def checked_asset(path):
    asset = ROOT / path
    assert asset.resolve().is_relative_to(ROOT), f'Asset outside v3: {path}'
    if asset.is_dir():
        assert (asset / 'index.html').is_file(), path
    else:
        assert asset.is_file() and asset.stat().st_size > 0, f'Missing or empty: {path}'


import source
html = source.page()
sw = (ROOT / 'sw.js').read_text(encoding='utf-8')
version_match = re.search(r"const VERSION\s*=\s*['\"]([^'\"]+)['\"]", sw)
assert version_match, 'No service-worker version'
version = version_match.group(1)
assert version.startswith('v3-'), version
notes = json.loads((ROOT / 'whatsnew.json').read_text(encoding='utf-8'))
assert notes['versions'][0]['v'] == version, 'Release notes and service worker versions differ'
manifest = json.loads((ROOT / 'manifest.webmanifest').read_text(encoding='utf-8'))
tablet = json.loads((ROOT / 'manifest-tablet.webmanifest').read_text(encoding='utf-8'))
assert manifest.get('orientation') == 'portrait' and dict(manifest, orientation=None) == dict(tablet, orientation=None) and 'orientation' not in tablet, 'The two manifests may only differ in orientation'
assert manifest['start_url'].startswith('./') and manifest['scope'] == './', 'PWA must stay inside /v3/'
checked_asset(manifest['start_url'])
for icon in manifest['icons']:
    checked_asset(icon['src'])
for name in ('FILES', 'FONTS'):
    match = re.search(rf'const {name}\s*=\s*\[(.*?)\];', sw, re.S)
    assert match, f'Missing shell asset list {name}'
    paths = re.findall(r"['\"]([^'\"]+)['\"]", match.group(1))
    assert paths, name
    for path in paths:
        checked_asset(path)
assert "'verbo-v3-shell-'" in sw and "'verbo-v3-data-v'" in sw, 'Cache namespaces changed; review migrations explicitly'
for path in ('data/bsb/42.json', 'data/heads.json', 'data/map/base.json', 'data/topics/index.json'):
    checked_asset(path)
    json.loads((ROOT / path).read_text(encoding='utf-8'))
src = json.loads((ROOT / 'tools/sources.json').read_text(encoding='utf-8'))['data']; have = {x.name for x in (ROOT / 'data').iterdir()}
said = {json.loads('"' + x.replace("\\'", "'") + '"') for x in re.findall(r"^  \['((?:[^'\\]|\\.)+)', '", html[html.index('const SRCS = ['):html.index('// ---------- notes: quick verse notes')], re.M)}
assert have == set(src), f'tools/sources.json must name everything in data/: {sorted(have ^ set(src))}'
assert all(n == 'verbo' or n in said for v in src.values() for n in v), f"Not in About and sources: {sorted({n for v in src.values() for n in v} - said - {'verbo'})}"
# the chapters built into embed2.json are shown instead of the Bible's own files, so they must say the same (v364)
extra = json.loads((ROOT / 'data/embed2.json').read_text(encoding='utf-8'))['L']; order = ['Genesis', 'Psalms', 'Isaiah', 'Matthew', 'John', 'Romans', 'Ephesians']; at = dict(zip(order, (0, 18, 22, 39, 42, 44, 48)))
for ver in ('asd', 'adb'):
    for book, chapters in extra[ver].items():
        full = json.loads((ROOT / f'data/{ver}/{at[book]}.json').read_text(encoding='utf-8'))
        for ch, text in chapters.items():
            assert text == full[ch], f'embed2.json and data/{ver} differ in {book} {ch}'
import datalock
datalock.run()
import keys
keys.run()
source.check(version)
for path in ('sw.js', 'support.js', 'app.js', 'erase.js'):
    subprocess.run(['node', '--check', str(ROOT / path)], check=True)
import csp
csp.check(html)
# two functions with one name: the later one silently replaces the other, and whatever used the first one breaks
names = re.findall(r'^(?:async )?function (\w+)\(', html, re.M)
twice = sorted({n for n in names if names.count(n) > 1})
assert not twice, f'Functions defined twice in app.js: {twice}'
# the same inside a class (get and set of one name are a pair, not a clash)
for m in re.finditer(r'^class (\w+)[^\n]*\{\s*$', html, re.M):
    body = html[m.end():html.index('\n}', m.end())]
    names = re.findall(r'^  (?:async |static )*([A-Za-z_$][\w$]*)\([^\n]*?\)\s*\{', body, re.M)
    twice = sorted({n for n in names if names.count(n) > 1 and n not in ('if', 'for', 'while', 'switch', 'catch')})
    assert not twice, f'Methods defined twice in class {m.group(1)}: {twice}'
parser = InlineScripts()
parser.feed(html)
assert parser.scripts, 'No inline app scripts parsed'
with tempfile.TemporaryDirectory() as tmp:
    for i, source in enumerate(parser.scripts):
        path = Path(tmp) / f'script-{i}.js'
        path.write_text(source, encoding='utf-8')
        subprocess.run(['node', '--check', str(path)], check=True)
# One screen value set by two methods: the later one wins without a word (Home's Getting started once blanked the family tree)
SHARED = {'closeOverlay', 'gs_refT', 'planBanner', 'plansMine', 'stThG', 'tlWait'}
cut = html.index('<script type="text/x-dc"')
shown = set(re.findall(r'\{\{ (\w+) \}\}', html[:cut])) - SHARED
method, setby = '', {}
for line in html[cut:].split('\n'):
    m = re.match(r'  (?:async )?([A-Za-z_]\w*)\([^)]*\)\s*\{', line)
    if m and m.group(1) not in ('if', 'for', 'while', 'switch', 'catch'):
        method = {'msVals': 'mnVals'}.get(m.group(1), m.group(1))
    for name in re.findall(r'(?<![\w.$])[Ro]\.([A-Za-z_]\w*)\s*=(?!=)', line):
        if name in shown:
            setby.setdefault(name, set()).add(method)
twice = {k: sorted(v) for k, v in setby.items() if len(v) > 1}
assert not twice, f'Set by two methods, so one hides the other. Rename one: {twice}'
subprocess.run(['node', str(ROOT / 'tools/ci/unit.mjs')], check=True)
# style rules that make the browser style the whole page again each time something opens or closes (v348)
css = re.sub(r'<script.*?</script>', '', html, flags=re.S)
wide = [m.group().strip()[:120] for m in re.finditer(r'[^{};]*\{', css) if re.search(r'[+~]\s*\*', m.group()) and not re.match(r'\s*(\.pvw~\*|:is\(html\[data-ls\] \.ned-page)', m.group()) or re.search(r'(?:^|[\s>])(\w+)\s*\+\s*\1\s*[,{]', m.group()) and re.search(r'span\s*\+\s*span', m.group())]
assert not wide, ('Use :not(:first-child) or a class, not "+ *", "~ *" or "span + span":', wide)
assert html.count('<x-dc><script type="text/plain" data-dc-html>\n') == 1 and html.count('\n</script></x-dc>\n') == 1, 'The page template stays plain text (v349): as real elements the browser builds and styles it twice at the start'
print(f'PASS: {version}; {len(parser.scripts)} inline scripts, app, SW and support JS, version, manifest, cached shell files and core JSON')
