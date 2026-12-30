"""Opens v3 and the trial side by side with the same data and the same clock, for pictures compared dot by dot. Used by the reader_*.py tests.
  from pair import *;  with sync_playwright() as pw: b = launch(pw); (c1, A), (c2, B) = pair(b, live={...verbo-read...}, view={...vnext-view...})
A is v3, B is the trial. OUT=folder keeps the pictures: v3 at the left, the trial at the right."""
import io, json, os, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
DIST = R / 'next/dist'; (Path(site.name) / 'next').symlink_to(DIST, target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(os.environ.get('OUT') or '/tmp/reader'); OUT.mkdir(parents=True, exist_ok=True)
NOW = datetime(2026, 12, 30, 4, 30, tzinfo=timezone.utc)
# every name the trial saves under is its own: any other one is an error of the page
GUARD = """(() => { const bad = n => { throw new Error('a name of the live app: ' + n); }, mine = n => String(n).startsWith('vnext-');
 for (const k of ['setItem', 'removeItem']) { const f = Storage.prototype[k]; Storage.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; }
 for (const k of ['open', 'deleteDatabase']) { const f = IDBFactory.prototype[k]; IDBFactory.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; } })();"""
def pair(b, theme='eink', size=(390, 844), place=('John', 42, 3, 16), live=None, view=None, prefs=None, **k):
    out = []; name, bk, ch, v = place
    for v3 in (True, False):
        c = b.new_context(viewport={'width': size[0], 'height': size[1]}, **k); g = c.new_page(); g.set_default_timeout(15000)
        g.on('pageerror', lambda e, w='v3' if v3 else 'trial': None if noise(e) else page_errors.append(w + ': ' + str(e)[:900])); g.clock.install(time=NOW)
        if v3:
            read = {'book': name, 'ch': ch, 'v': v, 'xrMarks': True, 'hl': {}, **(live or {})}
            g.add_init_script("if (!localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-eink', '1'); S('verbo-welcomed', '1'); S('verbo-me', { skip: 1 }); S('verbo-swtip', 1); S('verbo-theme', '%s'); S('verbo-read', %s); }" % (theme, json.dumps(read)))
            g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
            g.evaluate("([b, c, v]) => __vbApp.openPassage(b, c, v, { quiet: 1 })", [name, ch, v])
        else:
            g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', %s); S('vnext-place', { b: %d, c: %d, v: %d }); S('vnext-view', %s); }" % (json.dumps({'theme': theme, **{k: v for k, v in (view or {}).items() if k in ('sp', 'names', 'pics', 'par')}, **(prefs or {})}), bk, ch, v, json.dumps({k: v for k, v in (view or {}).items() if k not in ('sp', 'names', 'pics', 'par')})))
            g.goto(NEXT + '#read')
        out.append((c, g))
    for _, g in out: settle(g, 4)
    return out
def settle(g, n=1):
    for _ in range(n): g.clock.run_for(900); g.wait_for_timeout(350)
def shot(g, clip=None): return Image.open(io.BytesIO(g.screenshot(animations='disabled', **({'clip': dict(zip(('x', 'y', 'width', 'height'), clip))} if clip else {})))).convert('RGB')
def compare(name, A, B, clip=None):
    """the part of the picture that differs, 0 to 1"""
    a, b = shot(A, clip), shot(B, clip); n = Image.new('RGB', (a.width * 2 + 10, a.height), 'red'); n.paste(a, (0, 0)); n.paste(b, (a.width + 10, 0)); n.save(OUT / (name + '.png'))
    d = ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 24 else 0); part = d.histogram()[255] / (a.width * a.height)
    print('same' if not part else 'DIFF', name, f'{part:.5f}', d.getbbox() or '', flush=True); return part
