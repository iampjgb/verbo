"""Tests of the trial beside the real live app, on one address, as on the site.  VERBO_TEST_ENGINE=webkit runs them in Safari's engine."""
import json, os, re, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
DIST = R / 'next/dist'; (Path(site.name) / 'next').symlink_to(DIST, target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')

SLOW = [0]; _get = QuietHandler.do_GET
def _slow(self):
    if SLOW[0] and '/data/bsb/' in self.path: time.sleep(SLOW[0])
    _get(self)
QuietHandler.do_GET = _slow # text that arrives late

# --- what can be read from the files
mine = re.search(r"function vbMineKey\(k\) \{ return (/.*?/)\.test", (R / 'erase.js').read_text()).group(1)
assert mine == '/^(verbo-|vb-|vb2-|vblock-)/', 'the live app has a new kind of name: check that the trial still stays clear of it'
src = '\n'.join(p.read_text() for p in (R / 'next/src').rglob('*') if p.suffix in ('.ts', '.tsx', '.js'))
has = lambda pat: sorted(p.name for p in (R / 'next/src').rglob('*.ts*') if re.search(pat, p.read_text()))
assert has('indexedDB') == ['db.ts', 'db.ts', 'live.ts', 'retire.ts', 'worker.ts'] and sorted(re.findall(r"DB = '([^']+)'", src)) == ['vnext-books', 'vnext-lib'], 'only its own databases, and live.ts reads the live app\'s; the search worker reads the words of the person\'s own books (vnext-books)'
# the update notice: its words and its Update button read in every theme (the bar's two colours, one on the other)
def lum(h): c = [int(h[k:k + 2], 16) / 255 for k in (1, 3, 5)]; c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]; return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
for name, th in json.loads((R / 'next/src/gen/app.json').read_text())['themes'].items():
    a, z = sorted((lum(th['bar']), lum(th['on-bar']))); assert (z + .05) / (a + .05) >= 7, (name, 'the update notice', th['bar'], th['on-bar'])
assert has('localStorage') == ['db.ts', 'erase.ts', 'live.ts', 'retire.ts', 'store.ts'], 'only these may save, and live.ts reads the live app\'s settings'
assert set(re.findall(r"'(vnext-[a-z]*)", src)) and has("'(verbo|vb|vb2|vblock)-(?!reminder.ics)") == ['carry.ts', 'carry.ts', 'carry.ts', 'live.ts', 'retire.ts'], 'the live app\'s names are only read, in the carry'
# the switch (switch/retire.ts) is the only place that takes the live app's things away, and only in the build for /v3/: every step of it asks first
RET = (R / 'next/src/switch/retire.ts').read_text(); fns = re.findall(r"export (?:async )?function (\w+)\([^)]*\)[^{]*\{\n?\s*(.*)", RET)
assert {f for f, _ in fns} == {'stopLive', 'eraseLive', 'leftLive', 'removeEarlier', 'hasEarlier'} and all(b.startswith('only()') for _, b in fns), fns
assert "const only = () => { if (!SWITCHED) throw" in RET
LIVE = (R / 'next/src/notes/live.ts').read_text()
# the carry only reads the live app: its database through one read-only step, its settings and audio never written or deleted
assert re.findall(r"\bd\.transaction\([^)]*\)", LIVE) == ["d.transaction(s, 'readonly')"] and 'indexedDB.open(LIVE)' in LIVE and not re.search(r"indexedDB\.deleteDatabase|from\.(put|delete)|caches\.delete", LIVE)
assert re.findall(r"localStorage\.(setItem|removeItem)\((\w+)", LIVE) == [('removeItem', 'q'), ('setItem', 'q')] and "if (q.startsWith('vnext-') && !(q in k.trial.local))" in LIVE and 'Object.entries(k.trial.local)' in LIVE and "if (k.startsWith('vnext-'))" in LIVE
assert not (DIST / 'index.html').exists(), 'an index.html here would be saved by the first Verbo\'s offline worker as its own page'
print('ok names')

ALL = """async () => { const o = { ls: {}, db: {}, ca: {} };
 for (const k of Object.keys(localStorage)) if (!k.startsWith('vnext-')) o.ls[k] = localStorage[k];
 for (const d of indexedDB.databases ? await indexedDB.databases() : [{ name: 'verbo-lib' }]) { if (d.name.startsWith('vnext-')) continue; const db = await new Promise((r, j) => { const q = indexedDB.open(d.name); q.onsuccess = () => r(q.result); q.onerror = j; });
  for (const s of db.objectStoreNames) { const t = db.transaction(s).objectStore(s), g = q => new Promise(r => { q.onsuccess = () => r(q.result); }); const [k, v] = await Promise.all([g(t.getAllKeys()), g(t.getAll())]); o.db[d.name + '/' + s] = JSON.stringify([k, v]); } db.close(); }
 if ('caches' in window) for (const k of await caches.keys()) if (!k.startsWith('vnext-')) o.ca[k] = (await (await caches.open(k)).keys()).map(r => r.url).sort();
 return o; }"""
def fresh(b, **k):
    c = b.new_context(viewport={'width': 390, 'height': 844}, **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
def reader(g, place, **prefs):
    g.goto(NEXT); g.evaluate("([p, q]) => { localStorage.setItem('vnext-place', JSON.stringify(p)); localStorage.setItem('vnext-prefs', JSON.stringify(q)); }", [place, prefs])
    g.goto('about:blank'); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(700)
# the reader turns pages: the verses on this one, and the first thing on it
ON = "() => { const c = document.querySelector('[data-pages]').parentElement.getBoundingClientRect(); return [...document.querySelectorAll('[data-pages] [data-at]')].filter(e => [...e.getClientRects()].some(q => q.right > c.left + 1 && q.left < c.right - 1)).map(e => e.id); }"
NUM = "document.querySelector('[data-leafno]').textContent"; STILL = "() => [...document.querySelectorAll('html, body, main, [data-reader], [data-reader] *')].every(e => !e.scrollTop && !e.scrollLeft)"
def turned(g): g.wait_for_function("!document.querySelector('[data-leaf]')"); g.wait_for_timeout(100)
def key(g, k): g.keyboard.press(k); g.wait_for_timeout(60); turned(g)
CHS = "() => [...document.querySelectorAll('section[data-ch]')].map(e => +e.dataset.ch)"

with sync_playwright() as pw:
    b = launch(pw)

    # --- the live app's notes, settings and offline copy are the same before and after everything the trial does, erasing included
    c, g = fresh(b)
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: { 'John 3:16': 'gold' } })); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("""() => __vbApp.notesPut ? __vbApp.setState({ notes: [{ id: 'keep1', html: '<p>Keep me</p>', title: 'Keep me', createdAt: 1, updatedAt: 1 }] }) : 0""")
    g.wait_for_timeout(9000); g.goto('about:blank'); g.goto(NEXT); g.wait_for_timeout(500)
    for _ in range(40): # the live app may still be saving its offline copy
        a = g.evaluate(ALL); g.wait_for_timeout(1500)
        if a == g.evaluate(ALL): break
    assert 'keep1' in json.dumps(a['db']) and a['ls'].get('verbo-read'), 'the live app had something to lose'
    g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); g.wait_for_timeout(4000); g.locator('[data-go="997-4"].t').click(); g.get_by_role('button', name='Highlight Green', exact=True).click()
    g.get_by_role('button', name='Reading options', exact=True).click(); g.get_by_role('button', name='Dark', exact=True).click(); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    assert g.evaluate("Object.keys(localStorage).some(k => k === 'vnext-hl')") and g.evaluate(ALL) == a, 'using the trial changed the live app'
    g.get_by_role('button', name='Home', exact=True).click(); g.get_by_role('button', name='Trial', exact=True).click(); g.get_by_role('button', name='Erase the trial from this device').click(); g.get_by_role('button', name=re.compile('^Yes, erase')).click(); g.wait_for_timeout(1500)
    assert g.evaluate(ALL) == a, 'erasing the trial changed the live app'
    assert not g.evaluate("localStorage.getItem('vnext-hl')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); assert g.evaluate("__vbApp.state.notes.some(n => n.id === 'keep1') && __vbApp.state.hl['John 3:16'] === 'gold'"); c.close(); print('ok live app untouched')

    # --- opens on the page of the verse, and what arrives late doesn't take it away
    c, g = fresh(b, service_workers='block'); SLOW[0] = .4
    reader(g, {'b': 42, 'c': 3, 'v': 25}); assert 'v999-25' in g.evaluate(ON), g.evaluate(ON); g.wait_for_timeout(2500); SLOW[0] = 0; assert 'v999-25' in g.evaluate(ON) and g.evaluate(CHS) == [999]; print('ok holds its place')

    # --- page after page over the end of a book, and back over the same pages. Every verse comes, and nothing scrolls
    reader(g, {'b': 42, 'c': 20, 'v': 1}); there, ch = [], lambda: g.evaluate(CHS)[0]
    while ch() < 1018: there.append((ch(), g.evaluate(NUM), g.evaluate(ON))); key(g, 'ArrowRight'); assert len(there) < 40
    for i, n in ((1016, 31), (1017, 25)): assert {f'v{i}-{v}' for v in range(1, n + 1)} <= {x for t in there if t[0] == i for x in t[2]}, 'a verse is left out'
    back = []
    while (ch(), g.evaluate(NUM)) != there[0][:2]: key(g, 'ArrowLeft'); back.append((ch(), g.evaluate(NUM), g.evaluate(ON))); assert len(back) < 41
    assert back[::-1] == there, 'back shows the same pages'; assert g.evaluate(STILL); print('ok pages', len(there))

    # --- first and last page of the Bible
    reader(g, {'b': 0, 'c': 1, 'v': 1}); key(g, 'ArrowLeft'); assert g.evaluate(CHS) == [0] and g.evaluate(NUM).startswith('1 of')
    reader(g, {'b': 65, 'c': 22, 'v': 21}); key(g, 'ArrowRight'); key(g, 'ArrowRight'); assert g.evaluate(CHS) == [1188] and 'v1188-21' in g.evaluate(ON); print('ok ends')

    # --- the place is kept over a reload, a new version and a new text size
    reader(g, {'b': 18, 'c': 119, 'v': 100}); on = lambda: any(x.endswith('-100') for x in g.evaluate(ON)); assert on(), g.evaluate(ON)
    g.get_by_role('button', name=re.compile('change Bible version')).click(); g.get_by_role('button', name=re.compile('^ASD')).click(); g.wait_for_timeout(2500)
    assert on(), g.evaluate(ON); assert g.locator('[aria-label^="Mga Salmo 119"], [aria-label^="Salmo 119"]').count(), g.evaluate("document.querySelector('[data-bars] [aria-label$=\"go to a chapter\"]').ariaLabel")
    g.get_by_role('button', name='Reading options', exact=True).click(); g.locator('dialog button', has_text='Text and display').click(); [g.get_by_role('button', name='Larger text', exact=True).click() for _ in range(6)]; g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(700)
    assert on(), g.evaluate(ON); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500); assert on(), g.evaluate(ON); print('ok place kept')

    # --- go to a passage by typing, cross-references, highlight and copy, Home and Back
    reader(g, {'b': 42, 'c': 3, 'v': 1}); g.locator('[data-bars] [aria-label$="go to a chapter"]').click(); g.get_by_label('Book or reference').fill('1 cor 13:4'); g.keyboard.press('Enter'); g.wait_for_timeout(1500)
    assert g.locator('.verse.flash').count() == 1 and '1 Corinthians 13' in g.locator('[data-bars] [aria-label$="go to a chapter"]').get_attribute('aria-label'); g.locator('.verse .x').first.wait_for()
    g.evaluate("document.querySelector('.verse.flash .x').click()"); g.locator('[aria-label="Study sections"] [aria-pressed=true]', has_text='Cross-refs').wait_for(); g.locator('dialog button', has_text=re.compile(r'^\S.* \d+:\d+')).first.click(); g.get_by_role('button', name=re.compile(r'^Open .*\d$')).click(); g.wait_for_timeout(1200); assert '1 Corinthians 13' not in g.locator('[data-bars] [aria-label$="go to a chapter"]').get_attribute('aria-label')
    id = g.evaluate("document.querySelector('.verse.flash').id"); g.evaluate("document.querySelector('.verse.flash .t').click()"); g.wait_for_timeout(200); assert not g.locator('.verse.flash').count(), 'as in v3, a tap takes the mark away'; g.get_by_role('button', name='Highlight Blue', exact=True).click(); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1200)
    assert g.evaluate("i => getComputedStyle(document.getElementById(i)).backgroundColor", id) not in ('rgba(0, 0, 0, 0)', 'transparent'); g.get_by_role('button', name='Home', exact=True).click(); g.get_by_text('Continue reading').wait_for(); g.go_back(); g.wait_for_selector('.verse'); print('ok passage, links, highlight, back'); c.close()

    # --- when a chapter can't be loaded it says so, and Try again works
    c, g = fresh(b, service_workers='block'); g.route('**/data/bsb/42.json', lambda r: r.abort()); g.goto(NEXT); g.evaluate("localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":1}')"); g.goto('about:blank'); g.goto(NEXT + '#read')
    g.get_by_role('button', name='Try again', exact=True).first.wait_for(); g.wait_for_timeout(1500); assert g.get_by_role('button', name='Try again', exact=True).count() <= 2, 'one card is enough'; g.unroute('**/data/bsb/42.json'); g.get_by_role('button', name='Try again', exact=True).first.click(); g.wait_for_selector('.verse'); print('ok try again'); c.close()

    # --- accessibility, in every theme, the drawers too
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    for th in ('eink', 'paper', 'white', 'dark'):
        c, g = fresh(b, service_workers='block', reduced_motion='reduce'); reader(g, {'b': 42, 'c': 3, 'v': 16}, theme=th); g.evaluate(AX)
        def ax(w):
            # left out, for contrast only: the text of a picked verse. Its number, and in Cream its red words, are a little too faint on the fill in v3 too, with the same colours (told to the owner)
            g.wait_for_timeout(350); r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.filter(n => v.id !== 'color-contrast' || !document.querySelector(n.target[0])?.closest('.verse:has([aria-pressed=true])')).slice(0, 3).map(n => n.html.slice(0, 160))]).filter(v => v[1].length))"); assert not r, (th, w, r)
        ax('read')
        for n, w in ((0, 'passage'), (1, 'version'), (3, 'options')): g.locator('[data-bars] button').nth(n).click(); ax(w); g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog', state='detached')
        g.locator('[data-go="999-16"].t').evaluate('e => e.click()'); ax('verse bar'); g.get_by_role('button', name='Home', exact=True).click(); g.wait_for_timeout(500); ax('home'); c.close()
    print('ok accessibility')

    # --- opens and reads without internet
    c, g = fresh(b); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_function("navigator.serviceWorker.controller"); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500)
    n = g.evaluate("caches.open('vnext-data-1').then(c => c.keys()).then(k => k.map(r => r.url))"); assert any('/next/~data/data/bsb/' in u for u in n) and all('/next/~data/' in u for u in n), n
    before = len(page_errors); stop = server.RequestHandlerClass; server.RequestHandlerClass = lambda *a, **k: a[0].close(); g.goto('about:blank'); g.goto(NEXT); g.get_by_text(re.compile('^(Continue|Start) reading$')).first.wait_for(); g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); server.RequestHandlerClass = stop; del page_errors[before:]; c.close(); print('ok offline') # with the server gone, failed requests are expected
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied for this document|operation is insecure', e)] # an empty page between two visits; assert not left, left; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
