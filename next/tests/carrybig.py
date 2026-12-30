"""Many times over, with a large video (N=times, MB=size): how often it works and what stops it.
"""
"""Bringing a person's things over from the live app on the same device, and the full backup both ways.  VERBO_TEST_ENGINE=webkit for Safari's engine.
The live app's own data is written here only to set up the test, before the trial opens; after that it must stay exactly as it was."""
import hashlib, json, os, re, sys, tempfile, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())
PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAAEklEQVR4nGN40KCABzGMSmNDACOLlgGP/cRkAAAAAElFTkSuQmCC'
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, accept_downloads=True)

# everything of the live app's: its settings, every database but the trial's, every offline store but the trial's
ALL = """async () => { const o = { ls: {}, db: {}, ca: {} };
 for (const k of Object.keys(localStorage)) if (!k.startsWith('vnext-')) o.ls[k] = localStorage[k];
 for (const d of indexedDB.databases ? await indexedDB.databases() : [{ name: 'verbo-lib' }]) { if (d.name.startsWith('vnext-')) continue; const db = await new Promise((r, j) => { const q = indexedDB.open(d.name); q.onsuccess = () => r(q.result); q.onerror = j; });
  for (const s of db.objectStoreNames) { const t = db.transaction(s).objectStore(s), g = q => new Promise(r => { q.onsuccess = () => r(q.result); }); const [k, v] = await Promise.all([g(t.getAllKeys()), g(t.getAll())]); const w = []; for (const x of v) w.push(x instanceof Blob ? 'blob ' + x.size + ' ' + x.type + ' ' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', await x.arrayBuffer()))].slice(0, 6).join() : x); o.db[d.name + '/' + s] = JSON.stringify([k, w]); } db.close(); }
 if ('caches' in window) for (const k of await caches.keys()) if (!k.startsWith('vnext-')) o.ca[k] = (await (await caches.open(k)).keys()).map(r => r.url).sort();
 return o; }"""
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction(['notes', 'meta']), a = t.objectStore('notes').getAll(), m = t.objectStore('meta').get('lib'); t.oncomplete = () => { q.result.close(); r([a.result, m.result || null]); }; }; })"
FILES = """async () => { const d = await new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => r(q.result); }), ask = q => new Promise(r => { q.onsuccess = () => r(q.result); });
 const s = () => d.transaction('files').objectStore('files'), keys = await ask(s().getAllKeys()), o = {};
 for (const k of keys) { const b = await ask(s().get(k)); o[k] = b instanceof Blob ? [b.name, b.type, b.size, [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].slice(0, 8).join()] : JSON.stringify(b.strokes ?? 'raw'); }
 d.close(); return o; }"""
LS = "k => JSON.parse(localStorage.getItem(k) || 'null')"

SEED = """async ([png, big]) => { const BIGMB = big;
  const at = Date.now() - 9 * 864e5, day = 864e5, bin = Uint8Array.from(atob(png), c => c.charCodeAt(0)), d = await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); });
  const n = (id, html, x) => Object.assign({ id, title: id, html, body: html.replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim(), ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], createdAt: at, updatedAt: at + 5 }, x || {});
  const fig = (id, kind, name, size, type) => '<figure class="natt" data-file="' + id + '" data-kind="' + kind + '" data-name="' + name + '" data-size="' + size + '" data-type="' + type + '" contenteditable="false"><img alt=""><button type="button" class="natt-x" aria-label="Remove">×</button></figure>';
  const notes = [
    n('plain', '<p>Grace and <b>peace</b></p>', { fold: 'fb', tags: ['hope'] }),
    n('photo', '<p>Look</p>' + fig('nfphoto1', 'img', 'sun.png', bin.length, 'image/png') + '<figure class="ndraw" data-file="nfdraw01" contenteditable="false"><svg viewBox="0 0 10 10"><path d="M1 1L9 9"></path></svg></figure><p>After</p>'),
    n('dev1', '<p>Morning words</p>', { kind: 'dev', ref: 'John 3:16', book: 'John' }),
    n('lostfile', '<p>Its photo is gone</p>' + fig('nfmissing', 'img', 'gone.png', 10, 'image/png')),
    { title: 'no id, so it can\\'t be told apart' }, 'not a note',
  ];
  if (big) notes.push(n('big', '<p>Long</p>' + fig('nfbig001', 'vid', 'talk.mp4', BIGMB * 1048576, 'video/mp4')));
  const ntrash = [Object.assign(n('gone1', '<p>Thrown away</p>'), { deletedAt: Date.now() - 3 * day })];
  await new Promise(r => { const t = d.transaction(['meta', 'files'], 'readwrite'), m = t.objectStore('meta'), f = t.objectStore('files');
    m.put(notes, 'notes'); m.put(ntrash, 'ntrash'); m.put([{ id: 'u:mine', name: 'My own way', show: 'both', updated: 5, parts: [{ t: 'h', title: 'What I saw' }] }], 'ntpls'); m.put({ pins: ['u:mine'], hidden: ['b:coma'] }, 'ntplPrefs');
    m.put([{ id: 'bm1', b: 'John', c: 1 }, { id: 'bm2', b: 'Ruth', c: 2 }], 'bms'); m.put({ x: 1 }, 'mb/0/0/42/3');
    f.put(new File([bin], 'sun.png', { type: 'image/png' }), 'nfphoto1'); f.put({ strokes: [{ t: 'pen', c: 'p0', w: 2, p: [[1, 1], [9, 9]] }] }, 'nfdraw01');
    if (big) { const b = new Uint8Array(BIGMB * 1048576); for (let i = 0; i < b.length; i += 4) b[i] = (i >> 9) & 255; f.put(new File([b], 'talk.mp4', { type: 'video/mp4' }), 'nfbig001'); }
    t.oncomplete = r; });
  d.close();
  const S = (k, v) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
  S('verbo-folders', [{ id: 'fa', n: 'Church', p: null, cv: 'g' }, { id: 'fb', n: 'Sermons', p: 'fa' }]);
  S('verbo-read', { fs: 21, font: 'Literata', red: false, vnums: false, hl: { 'John 3:16': 'gold', 'Psalms 23:1': 'sage' }, vtags: { 'John 1:1': ['t1'] }, book: 'Romans', ch: 8, v: 28 });
  S('verbo-theme', 'dark'); S('verbo-where', { rd: { book: 'Romans', ch: 8, ver: 'KJV' } }); S('verbo-disp', { ts: 1.15 });
  S('verbo-mem', [{ id: 'm1', b: 'John', c: 3, v: 16, v2: 16, ver: 'BSB', tx: 'For God so loved the world', at: at, s: 2, due: '2026-12-31', last: '2026-12-29', up: at + 9 }]);
  S('verbo-memau', { n: 3, r: 1.25 }); S('verbo-search', { recent: ['grace', 'Moses'], pins: ['love'] });
  S('verbo-reading-plans', [{ id: 'john21', start: '2026-12-20', read: { 'John.1': '2026-12-20', 'John.2': '2026-12-21' } }]);
  const c = await caches.open('verbo-audio-opq'); await c.put('https://openbible.com/audio/hays/BSB_43_Jhn_001_H.mp3', new Response(new Uint8Array([1, 2, 3, 4]), { headers: { 'Content-Type': 'audio/mpeg' } }));
}"""

def seed(c, big=False):
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800)
    g.goto('about:blank') # the live app is closed before its data is set, so it can't write over it
    g.goto(URL.replace('/v3/', '/next/trial.html') + '?seed'); g.evaluate(SEED, [PNG, big and int(os.environ.get('MB', 27))])
    if os.environ.get('READ'): print('read back', g.evaluate("async () => { const d = await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); }), f = await new Promise(r => { const q = d.transaction('files').objectStore('files').get('nfbig001'); q.onsuccess = () => r(q.result); }); try { return (await f.arrayBuffer()).byteLength; } catch (e) { return String(e); } finally { d.close(); } }"))
    g.close()
def trial(c, hash='#journal'):
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.goto(NEXT + hash)
    if hash == '#journal': g.get_by_role('heading', name='Journal').wait_for()
    return g
def sheet(g): g.get_by_role('button', name='Bring in or save notes').click()
def shut(g): g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
def status(g): return g.locator('dialog [role=status]').inner_text()
def carry(g):
    sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click(); t0 = time.monotonic()
    try: g.get_by_text('The real Verbo is just as it was.').wait_for(timeout=90000)
    except Exception: print('STOPPED', status(g), '|', g.locator('dialog button').all_inner_texts(), page_errors[-3:], g.evaluate('navigator.storage.estimate().then(e => [e.usage, e.quota])'), flush=True); raise
    print(f'{time.monotonic() - t0:.1f} s'); s = status(g); shut(g); return s
def rows(g): a, lib = g.evaluate(ROWS); return {r['id']: r for r in a}, lib
def restore(g, path): # the live app's own restore, with everything in it
    g.evaluate("() => { document.getElementById('qa')?.remove(); const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }")
    g.locator('#qa').set_input_files(str(path))
    for _ in range(20):
        g.wait_for_timeout(600)
        if g.evaluate('!window.__old'): break
        x = g.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    g.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=60000); g.wait_for_timeout(1500)

N = int(os.environ.get('N', 10)); good = 0
with sync_playwright() as pw:
    b = launch(pw)
    if os.environ.get('REAL') and not WEBKIT: # a profile on the disk, as on a phone; a private window keeps its files in memory
        class Real:
            def new_context(self, **k): return pw.chromium.launch_persistent_context(tempfile.mkdtemp(), **k)
        b = Real()
    for i in range(N):
        c = b.new_context(**OPT); c.on('console', lambda m: print('  ', m.text[:300]) if 'CARRY' in m.text else None); seed(c, big=True); g = trial(c); sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click(); t0 = time.monotonic()
        g.wait_for_function("!/Working/.test(document.querySelector('dialog').innerText) && document.querySelector('dialog [role=status]').innerText", timeout=120000); s = status(g); ok = '5 notes added' in s; good += ok
        print(i, 'ok' if ok else 'STOPPED', f'{time.monotonic() - t0:.1f} s', s[:90], flush=True); c.close()
print('worked', good, 'of', N)
if not os.environ.get('SOFT'): assert good == N
