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

SEED = """async ([png, big]) => {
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
  if (big) notes.push(n('big', '<p>Long</p>' + fig('nfbig001', 'vid', 'talk.mp4', big * 1048576, 'video/mp4')));
  const ntrash = [Object.assign(n('gone1', '<p>Thrown away</p>'), { deletedAt: Date.now() - 3 * day })];
  await new Promise(r => { const t = d.transaction(['meta', 'files'], 'readwrite'), m = t.objectStore('meta'), f = t.objectStore('files');
    m.put(notes, 'notes'); m.put(ntrash, 'ntrash'); m.put([{ id: 'u:mine', name: 'My own way', show: 'both', updated: 5, parts: [{ t: 'h', title: 'What I saw' }] }], 'ntpls'); m.put({ pins: ['u:mine'], hidden: ['b:coma'] }, 'ntplPrefs');
    m.put([{ id: 'bm1', b: 'John', c: 1 }, { id: 'bm2', b: 'Ruth', c: 2 }], 'bms'); m.put({ x: 1 }, 'mb/0/0/42/3');
    f.put(new File([bin], 'sun.png', { type: 'image/png' }), 'nfphoto1'); f.put({ strokes: [{ t: 'pen', c: 'p0', w: 2, p: [[1, 1], [9, 9]] }] }, 'nfdraw01');
    if (big) { const b = new Uint8Array(big * 1048576); for (let i = 0; i < b.length; i += 4) b[i] = (i >> 9) & 255; f.put(new File([b], 'talk.mp4', { type: 'video/mp4' }), 'nfbig001'); }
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
    g.goto(URL.replace('/v3/', '/next/trial.html') + '?seed'); g.evaluate(SEED, [PNG, int(big) * 27 if big is True else big or 0]); g.close()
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

BAD = "(() => { const was = Blob.prototype.arrayBuffer; Blob.prototype.arrayBuffer = function () { return this.size > 1e6 ? Promise.reject(new DOMException('no', 'NotReadableError')) : was.call(this); }; })()"
with sync_playwright() as pw:
    b = launch(pw)
    # large files need a profile on the disk, as on a phone: a private window of Chrome keeps them in memory, and loses them with the page that made them
    real = lambda: b.new_context(**OPT) if WEBKIT else pw.chromium.launch_persistent_context(tempfile.mkdtemp(), **OPT)
    # --- 1. straight from the live app, with a choice already made in the trial
    c = b.new_context(**OPT); seed(c)
    g = trial(c); g.evaluate("() => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: 'eink', fs: 24, font: 'Literata', nums: true, letters: true, red: true, ver: 'BSB', ts: 1 }))"); g.close()
    x = trial(c, '#home'); before = x.evaluate(ALL); x.close()
    g = trial(c); sheet(g); g.get_by_text('From the real Verbo on this device').wait_for(); g.get_by_text('4 notes can come over').wait_for(); shut(g)
    say = carry(g); print(say)
    for t in ('4 notes added', '1 note in Recently deleted', '2 highlights added', '1 memory verse added or updated', '3 searches added', 'Your reading plan came over', 'Your place in the Bible came over', '1 saved Bible chapter', '1 photo or file in your notes couldn’t be read', '2 damaged notes couldn’t be read', '2 bookmarks', '1 Margin Bible page', '1 verse with tags'): assert t in say, (t, say)
    T, lib = rows(g); assert set(T) == {'plain', 'photo', 'dev1', 'lostfile', 'gone1'}, set(T); assert T['gone1']['gone'] and T['plain']['n']['fold'] == 'fb'
    assert [f['id'] for f in lib['folders']] == ['fa', 'fb'] and lib['tpls'][0]['id'] == 'u:mine' and lib['prefs']['pins'] == ['u:mine'], lib
    F = g.evaluate(FILES); assert F['nfphoto1'][:2] == ['sun.png', 'image/png'] and 'pen' in F['nfdraw01'] and 'nfmissing' not in F, F
    P = g.evaluate(LS, 'vnext-prefs'); assert P['fs'] == 24 and P['theme'] == 'dark' and P['red'] is False and P['nums'] is False and P['ver'] == 'KJV' and P['ts'] == 1.15, P # the size chosen in the trial stays
    assert g.evaluate(LS, 'vnext-place') == {'b': 44, 'c': 8, 'v': 28} and g.evaluate(LS, 'vnext-hl') == {'John 3:16': 'gold', 'Psalms 23:1': 'sage'}
    assert [m['id'] for m in g.evaluate(LS, 'vnext-mem')['list']] == ['m1'] and g.evaluate(LS, 'vnext-memset')['au'] == {'n': 3, 'r': 1.25}
    assert [x['q'] for x in g.evaluate(LS, 'vnext-search')['list']] == ['love', 'grace', 'Moses'] and g.evaluate(LS, 'vnext-plans')['list'][0]['read'] == {'John.1': '2026-12-20', 'John.2': '2026-12-21'}
    assert g.evaluate("async () => !!(await (await caches.open('vnext-audio')).match(new URL('./', location.href).href + '~audio/audio/hays/BSB_43_Jhn_001_H.mp3'))")
    g.get_by_text('Grace and peace').wait_for() # it shows in the Journal
    print('ok carried')

    # --- 2. a second time changes nothing and makes no copies; a note changed here stays as it is
    g.evaluate("""() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes', 'readwrite'), s = t.objectStore('notes'), x = s.get('plain'); x.onsuccess = () => { const v = x.result; v.n = { ...v.n, title: 'changed here', updatedAt: Date.now() }; s.put(v); }; t.oncomplete = () => { q.result.close(); r(); }; }; })"""); g.reload(); g.get_by_role('heading', name='Journal').wait_for()
    T1 = rows(g)[0]; say = carry(g); print(say); T2 = rows(g)[0]
    assert '1 note you changed here was left as it is' in say and 'highlight' not in say and 'memory verse' not in say and 'searches' not in say and 'saved Bible' not in say, say
    assert T1 == T2, [k for k in T2 if T1.get(k) != T2[k]]
    print('ok twice')

    # --- 3. the copy kept first puts the trial back as it was before the last carry
    sheet(g); g.get_by_role('button', name='Put the trial back as it was').click(); g.get_by_text('The trial is back as it was').wait_for(); shut(g)
    assert rows(g)[0] == T1
    sheet(g); g.get_by_role('button', name='Put the trial back as it was').click(); g.get_by_text('The trial is back as it was').wait_for(); shut(g)
    assert rows(g)[0] == {} and g.evaluate(LS, 'vnext-prefs')['theme'] == 'eink' and g.evaluate(LS, 'vnext-hl') in (None, {}), 'back to before the first carry'
    say = carry(g); assert '4 notes added' in say, say
    x = trial(c, '#home'); after = x.evaluate(ALL); x.close(); assert before == after, 'the live app\'s data changed: ' + ', '.join(k for s in before for k in set(before[s]) | set(after[s]) if before[s].get(k) != after[s].get(k))
    print('ok undo, and the live app as it was')

    # --- 4. a full backup from the trial: it holds the settings, the live app restores it, and the trial reads it back
    sheet(g)
    with g.expect_download() as d: g.get_by_role('button', name=re.compile('^Save the trial')).click()
    d.value.save_as(tmp / 'full.json'); shut(g); j = json.loads((tmp / 'full.json').read_text())
    assert {'verbo-read', 'verbo-theme', 'verbo-mem', 'verbo-memau', 'verbo-search', 'verbo-reading-plans', 'verbo-folders'} <= set(j['local']) and j['meta']['ntplPrefs']['pins'] == ['u:mine'] and json.loads(j['local']['verbo-read'])['book'] == 'Romans', j['local']
    c.close()
    c = b.new_context(**OPT); h = c.new_page(); h.set_default_timeout(30000); h.on('pageerror', lambda e: page_errors.append(str(e))); h.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); h.goto(URL); h.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); h.wait_for_timeout(1000)
    restore(h, tmp / 'full.json'); L = {n['id']: n for n in h.evaluate('__vbApp.state.notes')}; assert {'plain', 'photo', 'dev1', 'lostfile'} <= set(L), set(L)
    assert 'm1' in h.evaluate("JSON.parse(localStorage.getItem('verbo-mem') || '[]').map(m => m.id)")
    g = trial(c); sheet(g); g.locator('dialog input[type=file]').set_input_files(str(tmp / 'full.json')); g.get_by_text(re.compile('notes? added|You already have')).wait_for(timeout=60000); shut(g)
    assert {'plain', 'photo', 'dev1', 'lostfile'} <= set(rows(g)[0]) and g.evaluate(LS, 'vnext-mem')['list'][0]['id'] == 'm1'
    c.close(); print('ok full backup, both ways')

    # --- 5. with more than 25 MB of files the backup is a zip, read part by part, and the live app restores it
    c = real(); seed(c, big=True); g = trial(c); say = carry(g); assert '5 notes added' in say, say
    want = g.evaluate(FILES)['nfbig001']
    sheet(g)
    with g.expect_download(timeout=120000) as d: g.get_by_role('button', name=re.compile('^Save the trial')).click()
    d.value.save_as(tmp / 'full.zip'); shut(g); assert (tmp / 'full.zip').read_bytes()[:2] == b'PK' and d.value.suggested_filename.endswith('.zip'); c.close()
    c = b.new_context(**OPT); g = trial(c); sheet(g); g.locator('dialog input[type=file]').set_input_files(str(tmp / 'full.zip')); g.get_by_text('5 notes added').wait_for(timeout=120000); shut(g)
    assert g.evaluate(FILES)['nfbig001'] == want; c.close()
    c = b.new_context(**OPT); h = c.new_page(); h.set_default_timeout(30000); h.on('pageerror', lambda e: page_errors.append(str(e))); h.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); h.goto(URL); h.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); h.wait_for_timeout(1000)
    restore(h, tmp / 'full.zip'); assert 'big' in {n['id'] for n in h.evaluate('__vbApp.state.notes')}
    got = h.evaluate("async () => { const d = await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); }); const f = await new Promise(r => { const q = d.transaction('files').objectStore('files').get('nfbig001'); q.onsuccess = () => r(q.result); }); d.close(); return f ? [f.size, [...new Uint8Array(await crypto.subtle.digest('SHA-256', await f.arrayBuffer()))].slice(0, 8).join()] : null; }")
    assert got and got[0] == want[2] and got[1] == want[3], (got, want); c.close()
    print('ok big backup as a zip')

    # --- 6. one file that can't be read stays behind and is counted; the notes and the other files come over, and a later carry brings it
    c = real(); seed(c, big=True); x = trial(c, '#home'); before = x.evaluate(ALL); x.close()
    g = c.new_page(); g.set_default_timeout(30000); g.add_init_script(BAD); g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); say = carry(g); print(say)
    assert '5 notes added' in say and '2 photos or files in your notes couldn’t be read' in say, say; F = g.evaluate(FILES); assert 'nfphoto1' in F and 'nfbig001' not in F, F; g.close()
    g = trial(c); say = carry(g); F = g.evaluate(FILES); assert 'notes added' not in say and F['nfbig001'] == want, (say, F)
    x = trial(c, '#home'); assert x.evaluate(ALL) == before; c.close(); print('ok one unreadable file')

    # --- 7. a carry that is cut off halfway, at any moment: the live app is as it was, the notes are all here or none, and the next one brings everything once
    for ms in (0, 40, 120, 250, 450, 800):
        c = real(); seed(c, big=120); x = trial(c, '#home'); before = x.evaluate(ALL); x.close()
        g = trial(c); sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click(no_wait_after=True); time.sleep(ms / 1000); g.close()
        g = trial(c); half = set(rows(g)[0]); assert half in (set(), {'plain', 'photo', 'dev1', 'lostfile', 'big', 'gone1'}), half; x = trial(c, '#home'); assert x.evaluate(ALL) == before, 'cut off: the live data changed'; x.close()
        say = carry(g); T = rows(g)[0]; F = g.evaluate(FILES); assert set(T) == {'plain', 'photo', 'dev1', 'lostfile', 'big', 'gone1'} and set(F) == {'nfphoto1', 'nfdraw01', 'nfbig001'} and F['nfbig001'][2] == 120 * 1048576, (set(T), F)
        x = trial(c, '#home'); assert x.evaluate(ALL) == before; c.close(); print('ok cut off after', ms, 'ms, with', len(half), 'notes here')

    # --- 8. nothing of the live app on this device: the sheet doesn't offer it, and nothing is made
    c = b.new_context(**OPT); g = trial(c); sheet(g); g.get_by_role('button', name='Choose a backup file').wait_for(); g.wait_for_timeout(800); assert not g.get_by_text('From the real Verbo on this device').count(); shut(g)
    assert g.evaluate("async () => !indexedDB.databases || !(await indexedDB.databases()).some(d => d.name === 'verbo-lib')"), 'looking made the live database'
    c.close(); print('ok nothing to bring')

    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
print('ok carry')
