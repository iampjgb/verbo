"""The switch: the rebuilt app published at /v3/ in the place of the live app, on the same device, with the live app's things still there.
The app must be built with VERBO_SWITCH=1 first (SWITCH_DIST, next/dist-v3 by default). The site serves /v3/ from the live app until it is switched,
then from the folder that tools/switch/assemble.sh would make, so the same web address serves first the old app and then the new one, as on a phone.
PART=move,lock,erase,backup (both engines, no offline worker) and PART=offline (the offline worker taking the live app's place). VERBO_TEST_ENGINE=webkit
for Safari's engine. The live app's own data is written only to set up a test; after that it must stay exactly as it was until the person removes it."""
import ast, json, os, re, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
DIST = Path(os.environ.get('SWITCH_DIST') or R / 'next/dist-v3'); assert (DIST / 'index.html').exists() and 'SWITCH = "on"' in (DIST / 'sw.js').read_text(), 'build with VERBO_SWITCH=1 first'
PARTS = (os.environ.get('PART') or 'move,lock,erase,backup,offline').split(',')
# the new /v3/ folder, as tools/switch/assemble.sh makes it, with links in place of copies
NEW = Path(tempfile.mkdtemp()) / 'v3'; NEW.mkdir()
for n in (R / 'next/tools/switch/keep.txt').read_text().split():
    (NEW / n).symlink_to(R / n)
for f in DIST.iterdir():
    (NEW / f.name).symlink_to(f)
V3 = Path(site.name) / 'v3'
# no internet: the site answers nothing, so only what the offline worker saved can open (the same in both engines)
OFF = [False]; _get = QuietHandler.do_GET
def _maybe(self):
    if OFF[0]: self.close_connection = True; return
    _get(self)
QuietHandler.do_GET = _maybe
# the same address serves another app after the switch: nothing is kept by the browser's own cache, as on a phone after the cache ran out
_end = QuietHandler.end_headers
def _fresh(self):
    if re.search(r'(/|\.html|\.js|\.webmanifest)(\?.*)?$', self.path): self.send_header('Cache-Control', 'no-cache') # pages and code: asked again each time
    _end(self)
QuietHandler.end_headers = _fresh
def phase(new):
    V3.unlink(); V3.symlink_to(NEW if new else R, target_is_directory=True)
# the test data, the same as the carry's and the lock's tests
def src(f, name): # the value of a name in another test file, as Python reads it
    for n in ast.parse((R / 'next/tests' / f).read_text()).body:
        if isinstance(n, ast.Assign) and any(isinstance(t, ast.Name) and t.id == name for t in n.targets): return ast.literal_eval(n.value)
SEED, SEAL, PNG = src('carry.py', 'SEED'), src('lock.py', 'SEAL'), 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAAEklEQVR4nGN40KCABzGMSmNDACOLlgGP/cRkAAAAAElFTkSuQmCC'
PASS, ID = 'seven quiet harbor lamps', 'dGhlIGxpdmUgYXBwcyBwYXNza2V5'
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, accept_downloads=True)
# what the switch adds to the carry's test data: unsaved writing, and settings the carry didn't bring before
MORE = """() => { const S = (k, v) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)), at = Date.now();
  S('vb-nd-win1', { e: { id: 'plain', title: '', kind: 'note', book: 'Other' }, html: '<p>Grace and peace, typed later</p>', body: 'Grace and peace, typed later', at: at });
  S('vb-nd-win2', { e: { id: 'fresh1', title: 'Not saved yet', kind: 'note', book: 'Other', tags: [] }, html: '<p>Only in a draft</p>', body: 'Only in a draft', at: at });
  S('vb-nd-win3', { e: { id: 'gone1', title: 'In the bin' }, html: '<p>x</p>', body: 'x', at: at });
  S('verbo-cm', 'mh'); S('verbo-units', '"im"'); S('verbo-days', ['2026-12-20', '2026-12-21']); S('verbo-me', { name: 'Zed', ver: 'BSB' }); S('verbo-remind', { time: '07:30', read: true, dev: true, mem: false });
  S('verbo-audio', { nar: 'G', tts: '' }); S('verbo-focus', { focus: true }); S('verbo-col2', { on: true, fs: 16, font: 'Narrow' }); S('verbo-spx', '40');
  S('verbo-read', Object.assign(JSON.parse(localStorage.getItem('verbo-read') || '{}'), { spacing: 'airy', xrMarks: false })); S('verbo-lastbackup', '2026-12-28T10:00:00.000Z'); }"""
# everything of the live app's, to see that the move changes none of it
ALL = """async () => { const o = { ls: {}, db: {} };
 for (const k of Object.keys(localStorage)) if (!k.startsWith('vnext-')) o.ls[k] = localStorage[k];
 const db = await new Promise((r, j) => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); q.onerror = j; });
 for (const s of db.objectStoreNames) { const t = db.transaction(s).objectStore(s), g = q => new Promise(r => { q.onsuccess = () => r(q.result); }); const [k, v] = await Promise.all([g(t.getAllKeys()), g(t.getAll())]);
  o.db[s] = JSON.stringify([k, v.map(x => x instanceof Blob ? 'blob ' + x.size : x && x.key instanceof CryptoKey ? { ...x, key: 'key' } : x)]); }
 db.close(); return o; }"""
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const d = q.result; if (!d.objectStoreNames.contains('notes')) { d.close(); return r([]); } const t = d.transaction('notes'), a = t.objectStore('notes').getAll(); t.oncomplete = () => { d.close(); r(a.result); }; }; q.onerror = () => r([]); })"
RUNS = "() => new Promise(r => { const q = indexedDB.open('vnext-keep'); q.onsuccess = () => { const d = q.result; if (!d.objectStoreNames.contains('runs')) { d.close(); return r(0); } const a = d.transaction('runs').objectStore('runs').count(); a.onsuccess = () => { d.close(); r(a.result); }; }; })"
LEFT = """async () => ({ ls: Object.keys(localStorage).filter(k => /^(vnext-|verbo-|vb-|vb2-|vblock-)/.test(k) && k !== 'vb-gone'), db: indexedDB.databases ? (await indexedDB.databases()).map(d => d.name).filter(n => /^(vnext-|verbo-lib$)/.test(n)) : [],
 ca: (await caches.keys()).filter(k => /^(vnext-|verbo-v3-|verbo-audio-opq$)/.test(k)) })"""
LS = "k => localStorage.getItem(k)"
errs = []
def page(c, at=''):
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e))); g.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' else None); g.on('dialog', lambda d: d.accept())
    if at is not None: g.goto(URL + at)
    return g
def seed(c, more=True, lock=False):
    """the live app opened once, so its database is its own, then its things set while it is closed"""
    phase(False); g = page(c, None); g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800)
    g.goto(URL + 'licences.txt'); g.evaluate(SEED, [PNG, False])
    if more: g.evaluate(MORE)
    if lock: g.evaluate(SEAL, ['verbo-lib', PASS]); g.evaluate("id => { localStorage.setItem('vblock-on', '1'); localStorage.setItem('vblock-app', JSON.stringify({ id })) }", ID)
    was = g.evaluate(ALL); g.close(); phase(True); return was
def home(g): g.wait_for_selector('button[aria-label="Open menu"]', timeout=120000); g.wait_for_timeout(600)
def ids(g): return {r['id']: r for r in g.evaluate(ROWS)}
def menu(g, name):
    g.get_by_role('button', name='Open menu').first.click(); g.wait_for_selector('[data-drawer]'); g.wait_for_timeout(450); g.locator('[data-drawer] button').filter(has_text=re.compile('^\\s*' + name)).first.click(); g.wait_for_timeout(600)

def move(b):
    c = b.new_context(**OPT); was = seed(c)
    g = page(c); home(g)
    # the live app's things are here, without a tap
    r = ids(g); assert {'plain', 'photo', 'dev1', 'fresh1'} <= set(r), (sorted(r), g.evaluate(LS, 'vnext-switched'), errs[-6:], page_errors[-4:], g.evaluate("indexedDB.databases ? indexedDB.databases().then(l => l.map(d => d.name)) : []"))
    assert 'typed later' in r['plain']['n']['html'] and r['fresh1']['n']['title'] == 'Not saved yet', (r['plain']['n'], r['fresh1']['n']) # unsaved writing came too
    assert 'gone1' not in r or r['gone1'].get('gone'), 'a draft of a note in Recently deleted stays out'
    g.get_by_text(re.compile('came over from the earlier Verbo')).first.wait_for() # it says so
    for k, v in [('vnext-comm', 'mh'), ('vnext-units', '"im"'), ('vnext-lastbackup', '2026-12-28T10:00:00.000Z')]: assert g.evaluate(LS, k) == v, (k, g.evaluate(LS, k))
    assert json.loads(g.evaluate(LS, 'vnext-days'))['list'] == ['2026-12-20', '2026-12-21'] and json.loads(g.evaluate(LS, 'vnext-me'))['name'] == 'Zed' and json.loads(g.evaluate(LS, 'vnext-remind'))['time'] == '07:30'
    a = json.loads(g.evaluate(LS, 'vnext-audio')); assert a['nar'] == 'G' and a['focus'] is True, a
    v = json.loads(g.evaluate(LS, 'vnext-view')); assert v['col2'] is True and abs(v['w'] - .4) < .001, v
    p = json.loads(g.evaluate(LS, 'vnext-prefs')); assert p['sp'] == 'airy' and p['letters'] is False and p['fs'] == 21, p
    assert g.evaluate(ALL) == was, 'the live app is just as it was'
    # the app is Verbo now: no Trial chip, its own name
    assert not g.get_by_role('button', name='Trial').count() and g.title() == 'Verbo'
    # a second start brings nothing again
    n = g.evaluate(RUNS); g.reload(); home(g); assert g.evaluate(RUNS) == n, 'nothing new, no second move'
    # an old window of the live app saves a note after the move: the next start brings it over
    g.evaluate("""() => new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const d = q.result, t = d.transaction('meta', 'readwrite'), s = t.objectStore('meta'), a = s.get('notes');
      a.onsuccess = () => { s.put([...a.result, { id: 'late1', title: 'Late', html: '<p>Saved after the move</p>', body: 'Saved after the move', kind: 'note', book: 'Other', tags: [], createdAt: Date.now(), updatedAt: Date.now() }], 'notes'); }; t.oncomplete = () => { d.close(); r(); }; }; })""")
    g.reload(); home(g); assert 'late1' in ids(g), 'the late note came over'
    # the earlier copy, removed when the person says so; everything stays here
    menu(g, 'Offline and backup'); g.get_by_role('button', name='Remove the earlier copy').click()
    try: g.get_by_text('The earlier copy is removed').wait_for()
    except Exception: print('SAID', g.locator('[role=status], [aria-live]').all_inner_texts(), errs[-5:], page_errors[-3:], flush=True); raise
    left = g.evaluate(LEFT); assert not [k for k in left['ls'] if not k.startswith('vnext-')] and ('verbo-lib' not in left['db'] or not g.evaluate(ALL)['db'].get('meta', '[[]').startswith('[["')) and 'verbo-audio-opq' not in left['ca'], left
    g.reload(); home(g); assert {'plain', 'fresh1', 'late1'} <= set(ids(g)), 'the notes stay'
    c.close(); print('move ok', flush=True)

def lock(b):
    c = b.new_context(**OPT); seed(c, more=False, lock=True)
    g = page(c); d = g.get_by_role('dialog', name='Verbo is locked'); d.wait_for(timeout=60000)
    # the lock is up before anything of the person's shows: nothing behind it yet, or only behind it
    assert g.evaluate('document.body.inert') is True
    d.get_by_role('button', name='Use passphrase instead').click(); d.locator('input[aria-label="Passphrase or recovery key"]').fill(PASS); d.get_by_role('button', name='Unlock', exact=True).click()
    d.wait_for(state='detached'); home(g); assert {'plain', 'dev1'} <= set(ids(g))
    c.close(); print('lock ok', flush=True)

def erase(b):
    c = b.new_context(**OPT); seed(c); g = page(c); home(g); h = page(c); home(h)
    menu(g, 'Offline and backup'); g.locator('[data-page]').get_by_role('button', name=re.compile('Erase Verbo')).click(); g.wait_for_timeout(500)
    g.locator('[data-low]').last.get_by_role('button', name=re.compile('without a new backup|Go on')).click(); g.wait_for_timeout(400); g.locator('[data-low] input').last.fill('erase'); g.locator('[data-low]').last.get_by_role('button', name='Erase everything').click()
    g.get_by_role('heading', name='Verbo is erased').wait_for(timeout=30000)
    # the other window heard it and stopped
    h.get_by_role('alert').filter(has_text='Verbo was erased').wait_for()
    left = g.evaluate(LEFT); assert left == {'ls': [], 'db': [], 'ca': []}, left
    h.evaluate("() => { try { localStorage.setItem('x', '1'); localStorage.removeItem('x') } catch {} }"); h.wait_for_timeout(1500)
    assert g.evaluate(LEFT) == {'ls': [], 'db': [], 'ca': []}, 'nothing saved back by the other window'
    c.close(); print('erase ok', flush=True)

def backup(b):
    c = b.new_context(**OPT); seed(c); g = page(c); home(g); menu(g, 'Offline and backup')
    with g.expect_download(timeout=60000) as d: g.locator('[data-page]').get_by_role('button', name=re.compile('^Save a backup')).last.click()
    f = Path(tempfile.mkdtemp()) / 'b.json'; d.value.save_as(f); j = json.loads(f.read_text()); L = j['local']
    assert json.loads(L['verbo-memau']) == {'n': 3, 'r': 1.25} and 'love' in L['verbo-search'] and json.loads(L['verbo-mb'])['paper'] == 'dots', sorted(L)
    c.close(); print('backup ok', flush=True)

# a question to the offline worker that gets no answer stops the test with a reason, instead of waiting for good
T = lambda js, ms=30000: "Promise.race([" + js + ", new Promise((_, n) => setTimeout(() => n(new Error('no answer: " + js.replace("'", '"')[:60] + "')), " + str(ms) + "))])"
def offline(b):
    # the live app with its own offline worker first, as on a phone
    k = dict(OPT); k.pop('service_workers'); c = b.new_context(**k); phase(False)
    g = page(c, None); g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.evaluate(T('navigator.serviceWorker.ready.then(() => 1)', 180000)) # the live app registers its worker some time after it starts; g.reload(); g.wait_for_function('!!navigator.serviceWorker.controller')
    g.wait_for_function("caches.keys().then(k => k.some(n => n.startsWith('verbo-v3-shell-v3-')))", timeout=60000)
    print('offline: the live app\'s worker is ready', flush=True)
    # the new app is published; the live app finds it and the person taps Update (the live app posts skipWaiting)
    phase(True); g.evaluate(T("navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => 1)"))
    g.wait_for_function("navigator.serviceWorker.getRegistration().then(r => !!r.waiting)", timeout=60000)
    with g.expect_navigation(timeout=60000): g.evaluate(T("navigator.serviceWorker.getRegistration().then(r => r.waiting.postMessage('skipWaiting'))"))
    print('offline: took over', flush=True)
    home(g); assert g.title() == 'Verbo', 'the old page opened again as the new app'
    keys = g.evaluate('caches.keys()'); assert any(x.startswith('verbo-v3-shell-next-') for x in keys) and not any(x.startswith('verbo-v3-shell-v3-') for x in keys), keys
    # the first Verbo's page at the root looks for this before it sends people to /v3/
    assert g.evaluate("async () => { for (const k of await caches.keys()) if (k.startsWith('verbo-v3-shell-') && await (await caches.open(k)).match(new URL('index.html', location.href).href)) return true; return false }")
    g.wait_for_function("localStorage.getItem('vnext-offready') === '1'", timeout=240000)
    print('offline: saved for offline', flush=True)
    OFF[0] = True
    for at in ['', 'index.html']:
        g.goto(URL + at); home(g)
    g.goto(URL + '#read'); g.wait_for_selector('.verse', timeout=30000) # the Bible reads offline
    OFF[0] = False; c.close(); print('offline ok', flush=True)

with sync_playwright() as pw:
    b = launch(pw)
    for p in PARTS: globals()[p](b)
    assert not [e for e in errs if 'Failed to load resource' not in e and 'ERR_INTERNET_DISCONNECTED' not in e], errs[:8]
    finish(b)
