"""The side menu and the update notice of the trial beside the live app: the same pages, picture against picture.  ONLY=name,name runs some of the pages. OUT=folder keeps the pictures."""
import base64, io, json, os, re, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
DIST = R / 'next/dist'; (Path(site.name) / 'next').symlink_to(DIST, target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(os.environ.get('OUT') or '/tmp/menu'); OUT.mkdir(parents=True, exist_ok=True); ONLY = [x for x in os.environ.get('ONLY', '').split(',') if x]
NOW = datetime(2026, 12, 30, 4, 30, tzinfo=timezone.utc)

# every name the trial saves under is its own
GUARD = """(() => { const bad = n => { throw new Error('a name of the live app: ' + n); }, mine = n => String(n).startsWith('vnext-');
 for (const k of ['setItem', 'removeItem']) { const f = Storage.prototype[k]; Storage.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; }
 for (const k of ['open', 'deleteDatabase']) { const f = IDBFactory.prototype[k]; IDBFactory.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; }
 if (window.CacheStorage) for (const k of ['open', 'delete']) { const f = CacheStorage.prototype[k]; CacheStorage.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; } })();"""
def pair(b, theme='eink', size=(390, 844), **k):
    out = []
    for live in (True, False):
        c = b.new_context(viewport={'width': size[0], 'height': size[1]}, **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e, w='live' if live else 'trial': page_errors.append(w + ': ' + str(e) + ' ' + str(e.stack)[:900])); g.clock.install(time=NOW)
        if live:
            g.add_init_script("if (!localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-eink', '1'); S('verbo-welcomed', '1'); S('verbo-me', { skip: 1 }); S('verbo-swtip', 1); S('verbo-theme', '%s'); S('verbo-read', { book: 'John', ch: 3, v: 16, hl: { 'John 3:16': 'gold' } }); }" % theme)
            g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
        else:
            g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', { theme: '%s' }); S('vnext-place', { b: 42, c: 3, v: 16 }); S('vnext-hl', { 'John 3:16': 'gold' }); S('vnext-live.verbo-swtip', 1); }" % theme)
            g.goto(NEXT)
            try: g.wait_for_selector('#menu .vhtml', state='attached', timeout=6000)
            except Exception: print('NOT UP', g.evaluate("document.body.innerHTML.slice(0, 300) + ' | ' + (document.querySelector('#menu')?.shadowRoot?.innerHTML || '').replace(/<style>[^]*?<.style>/, '').slice(0, 900)")); [print('ERROR', e) for e in page_errors]; [print('CSP', e) for e in csp_hits]; raise
        g.wait_for_timeout(1200); out.append((c, g))
    return out
def row(g, name): g.get_by_role('button', name='Open menu').first.click(); g.wait_for_selector('.drawer'); settle(g); g.locator('.drawer .mi, .drawer button').filter(has_text=re.compile('^\\s*' + name)).first.click(); settle(g)
def settle(g): g.clock.run_for(900); g.wait_for_timeout(500)
def shot(g, sel): return Image.open(io.BytesIO((g.locator(sel).last if sel else g).screenshot(animations='disabled'))).convert('RGB')
def compare(name, A, B, sel, most=.0):
    a, b_ = shot(A, sel), shot(B, sel); w, h = max(a.width, b_.width), max(a.height, b_.height); n = Image.new('RGB', (w * 2 + 10, h), 'red'); n.paste(a, (0, 0)); n.paste(b_, (w + 10, 0)); n.save(OUT / (name + '.png'))
    if a.size != b_.size: print('DIFF', name, 'size', a.size, b_.size); return 1.
    d = ImageChops.difference(a, b_).convert('L').point(lambda v: 255 if v > 24 else 0); part = sum(1 for v in d.getdata() if v) / (w * h); box = d.getbbox(); print('same' if part <= most else 'DIFF', name, f'{part:.5f}', box or ''); return part

PAGES = [ # name, how to get there from Home, what is looked at
    ('menu', None, '.drawer'), ('settings', 'Settings', '.sheet'), ('plans', 'Reading plans', '.page'), ('calendar', 'Calendar', '.page'), ('offline', 'Offline and backup', '.page'), ('about', 'About and sources', '.page'), ('details', 'Your details', '.sheet'), ('reminder', 'Daily reminder', '.sheet'), ('share', 'Share Verbo', '.page'), ('tour', 'Quick tour', '[role=dialog]'),
]
if __name__ == '__main__':
    with sync_playwright() as pw:
        b = launch(pw); worst = {}
        for theme, size in [x for x in (('eink', (390, 844)), ('dark', (390, 844)), ('paper', (1280, 800))) if os.environ.get('LOOK', x[0]) == x[0]]:
            for name, to, sel in PAGES:
                if ONLY and name not in ONLY: continue
                (c1, A), (c2, B) = pair(b, theme, size); k = f'{name}-{theme}-{size[0]}'
                try:
                    for g in (A, B):
                        if to: row(g, to)
                        else: g.get_by_role('button', name='Open menu').first.click(); settle(g)
                    worst[k] = compare(k, A, B, sel)
                except Exception as e:
                    print('FAIL', k, str(e)[:600]); worst[k] = 1.
                    for n, g in (('live', A), ('trial', B)):
                        try: g.screenshot(path=str(OUT / f'{k}-{n}-fail.png'))
                        except Exception: pass
                c1.close(); c2.close()
        for e in page_errors: print('ERROR', e[:500])
        for e in csp_hits: print('CSP', e[:300])
        print('different:', [k for k, v in worst.items() if v > 0])
