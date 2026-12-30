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
assert has('indexedDB') == ['db.ts', 'db.ts', 'live.ts'] and sorted(re.findall(r"DB = '([^']+)'", src)) == ['vnext-books', 'vnext-lib'], 'only its own databases, and live.ts reads the live app\'s'
assert has('localStorage') == ['db.ts', 'erase.ts', 'live.ts', 'store.ts'], 'only these may save, and live.ts reads the live app\'s settings'
assert set(re.findall(r"'(vnext-[a-z]*)", src)) and has("'(verbo|vb|vb2|vblock)-(?!reminder.ics)") == ['carry.ts', 'live.ts'], 'the live app\'s names are only read, in the carry'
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
TOPV = "() => { const s = document.querySelector('[data-reader]'), t = s.getBoundingClientRect().top + 57; for (const e of document.querySelectorAll('[data-at]')) { const r = e.getBoundingClientRect(); if (r.bottom > t + 2) return [e.id, Math.round(r.top - t)]; } }"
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
    g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); g.wait_for_timeout(4000); g.locator('[data-go="997-4"].t').click(); g.get_by_role('button', name='Highlight green', exact=True).click()
    g.get_by_role('button', name='Reading options', exact=True).click(); g.get_by_role('button', name='Dark', exact=True).click(); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    assert g.evaluate("Object.keys(localStorage).some(k => k === 'vnext-hl')") and g.evaluate(ALL) == a, 'using the trial changed the live app'
    g.get_by_role('button', name='Home', exact=True).click(); g.get_by_role('button', name='Trial', exact=True).click(); g.get_by_role('button', name='Erase the trial from this device').click(); g.get_by_role('button', name=re.compile('^Yes, erase')).click(); g.wait_for_timeout(1500)
    assert g.evaluate(ALL) == a, 'erasing the trial changed the live app'
    assert not g.evaluate("localStorage.getItem('vnext-hl')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); assert g.evaluate("__vbApp.state.notes.some(n => n.id === 'keep1') && __vbApp.state.hl['John 3:16'] === 'gold'"); c.close(); print('ok live app untouched')

    # --- opens at the verse, and chapters added above or text that arrives late don't move it
    c, g = fresh(b, service_workers='block'); SLOW[0] = .4
    reader(g, {'b': 42, 'c': 3, 'v': 5}); i = g.evaluate(TOPV); assert re.match('v999-[45]$', i[0]), i
    J3 = 999; y = lambda e: g.evaluate("i => { const e = document.getElementById(i); return e && Math.round(e.getBoundingClientRect().top); }", e)
    k = f'v{J3}-5'; y0 = y(k); g.wait_for_timeout(2500); assert abs(y(k) - y0) <= 1, (y0, y(k)); assert min(g.evaluate(CHS)) < J3, 'chapters above are there'; SLOW[0] = 0; print('ok holds its place')

    # --- on and on, down over the end of a book and up again: no chapter missing, none twice, order kept
    seen = set()
    for d in (1400, -1400):
        for _ in range(60):
            g.evaluate("d => { const s = document.querySelector('[data-reader]'); s.dispatchEvent(new WheelEvent('wheel')); s.scrollTop += d; }", d); g.wait_for_timeout(60 if d > 0 else 230)
            L = g.evaluate(CHS); assert L == list(range(L[0], L[-1] + 1)) and len(L) <= 45, L; seen.update(L)
    assert max(seen) - min(seen) > 12, seen; print('ok endless', min(seen), max(seen))
    g.wait_for_timeout(1500); assert len(g.evaluate(CHS)) <= 14, "chapters far away are let go once the page is still"
    t0 = g.evaluate(TOPV); g.wait_for_timeout(1200); t1 = g.evaluate(TOPV); assert t0[0] == t1[0] and abs(t0[1] - t1[1]) <= 2, (t0, t1)

    # --- first and last chapter of the Bible
    reader(g, {'b': 0, 'c': 1, 'v': 1}); assert g.evaluate(CHS)[0] == 0
    reader(g, {'b': 65, 'c': 22, 'v': 21}); assert g.evaluate(CHS)[-1] == 1188
    print('ok ends')

    # --- the place is kept over a reload, a new version and a new text size
    reader(g, {'b': 18, 'c': 119, 'v': 100}); top = g.evaluate(TOPV); assert re.search(r'-(99|100)$', top[0]), top
    g.get_by_role('button', name=re.compile('change Bible version')).click(); g.get_by_role('button', name=re.compile('^ASD')).click(); g.wait_for_timeout(2500)
    now = g.evaluate(TOPV); assert re.search(r'-(99|100|98|97)$', now[0]), now; assert g.locator('[aria-label^="Mga Salmo 119"], [aria-label^="Salmo 119"]').count(), g.evaluate("document.querySelector('[data-bars] button').ariaLabel")
    g.get_by_role('button', name='Reading options', exact=True).click(); g.locator('dialog button', has_text='Text and display').click(); [g.get_by_role('button', name='Larger text', exact=True).click() for _ in range(6)]; g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(700)
    now = g.evaluate(TOPV); assert re.search(r'-(99|100|98|97)$', now[0]), now; g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500); now = g.evaluate(TOPV); assert re.search(r'-(99|100|98|97)$', now[0]), now; print('ok place kept')

    # --- go to a passage by typing, cross-references, highlight and copy, Home and Back
    reader(g, {'b': 42, 'c': 3, 'v': 1}); g.locator('[data-bars] button').first.click(); g.get_by_label('Book, chapter or verse').fill('1 cor 13:4'); g.keyboard.press('Enter'); g.wait_for_timeout(1500)
    assert g.locator('.verse.flash').count() == 1 and '1 Corinthians 13' in g.locator('[data-bars] button').first.get_attribute('aria-label'); g.locator('.verse .x').first.wait_for()
    g.evaluate("document.querySelector('.verse.flash .x').click()"); g.locator('dialog .card').first.click(); g.wait_for_timeout(1200); assert '1 Corinthians 13' not in g.locator('[data-bars] button').first.get_attribute('aria-label')
    id = g.evaluate("document.querySelector('.verse.flash').id"); g.evaluate("document.querySelector('.verse.flash .t').click()"); g.wait_for_timeout(200); assert not g.locator('.verse.flash').count(), 'as in v3, a tap takes the mark away'; g.get_by_role('button', name='Highlight blue', exact=True).click(); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1200)
    assert g.evaluate("i => getComputedStyle(document.getElementById(i)).backgroundColor", id) not in ('rgba(0, 0, 0, 0)', 'transparent'); g.get_by_role('button', name='Home', exact=True).click(); g.get_by_text('Continue reading').wait_for(); g.go_back(); g.wait_for_selector('.verse'); print('ok passage, links, highlight, back'); c.close()

    # --- when a chapter can't be loaded it says so, and Try again works
    c, g = fresh(b, service_workers='block'); g.route('**/data/bsb/42.json', lambda r: r.abort()); g.goto(NEXT); g.evaluate("localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":1}')"); g.goto('about:blank'); g.goto(NEXT + '#read')
    g.get_by_role('button', name='Try again', exact=True).first.wait_for(); g.wait_for_timeout(1500); assert g.get_by_role('button', name='Try again', exact=True).count() <= 2, 'one card is enough'; g.unroute('**/data/bsb/42.json'); g.get_by_role('button', name='Try again', exact=True).first.click(); g.wait_for_selector('.verse'); print('ok try again'); c.close()

    # --- accessibility, in every theme, the drawers too
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    for th in ('eink', 'paper', 'white', 'dark'):
        c, g = fresh(b, service_workers='block', reduced_motion='reduce'); reader(g, {'b': 42, 'c': 3, 'v': 16}, theme=th); g.evaluate(AX)
        def ax(w):
            # left out: the number of a picked verse. Its grey on the fill is a little too faint in v3 too, with the same colours (told to the owner)
            g.wait_for_timeout(350); r = g.evaluate("axe.run({ exclude: [['.verse [aria-pressed=true] .n']] }, { resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160))]))"); assert not r, (th, w, r)
        ax('read')
        for n, w in ((0, 'passage'), (1, 'version'), (3, 'options')): g.locator('[data-bars] button').nth(n).click(); ax(w); g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog', state='detached')
        g.locator('[data-go="999-16"].t').evaluate('e => e.click()'); ax('verse bar'); g.get_by_role('button', name='Home', exact=True).click(); g.wait_for_timeout(500); ax('home'); c.close()
    print('ok accessibility')

    # --- opens and reads without internet
    c, g = fresh(b); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_function("navigator.serviceWorker.controller"); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500)
    n = g.evaluate("caches.open('vnext-data-1').then(c => c.keys()).then(k => k.map(r => r.url))"); assert any('/next/~data/data/bsb/' in u for u in n) and all('/next/~data/' in u for u in n), n
    before = len(page_errors); stop = server.RequestHandlerClass; server.RequestHandlerClass = lambda *a, **k: a[0].close(); g.goto('about:blank'); g.goto(NEXT); g.get_by_text('Continue reading').wait_for(); g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); server.RequestHandlerClass = stop; del page_errors[before:]; c.close(); print('ok offline') # with the server gone, failed requests are expected
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied for this document|operation is insecure', e)] # an empty page between two visits; assert not left, left; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
