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
AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
def axe(g, what, looks=('eink', 'dark')): # in the e-ink and dark looks
    for t in looks:
        g.evaluate("t => { const p = JSON.parse(localStorage.getItem('vnext-prefs') || '{}'); localStorage.setItem('vnext-prefs', JSON.stringify({ ...p, theme: t })) }", t); g.reload(); g.get_by_role('heading', name=what).wait_for(); g.evaluate(AXE); g.wait_for_timeout(400)
        v = g.evaluate("async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160))])")
        assert not v, (what, t, v)
OWN = "() => new Promise(r => { const q = indexedDB.open('vnext-books'); q.onsuccess = () => { const d = q.result; if (!d.objectStoreNames.contains('books')) { d.close(); return r([]); } const a = d.transaction('books').objectStore('books').getAll(); a.onsuccess = () => { d.close(); r(a.result.map(b => [b.fname, b.title])); }; }; })"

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
MB = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('meta'), s = t.objectStore('meta'), R = IDBKeyRange.bound('mb/', 'mb0'), k = s.getAllKeys(R), v = s.getAll(R); t.oncomplete = () => { q.result.close(); r(Object.fromEntries(k.result.map((x, i) => [x, v.result[i]]))); }; }; })"
MBK = 'mb/BSB/m/42/3'
def inks(r): return [[x['i'] for x in P] for P in r['ink']]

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
  await new Promise(r => { const t = d.transaction(['meta', 'files', 'works'], 'readwrite'), m = t.objectStore('meta'), f = t.objectStore('files');
    m.put(notes, 'notes'); m.put(ntrash, 'ntrash'); m.put([{ id: 'u:mine', name: 'My own way', show: 'both', updated: 5, parts: [{ t: 'h', title: 'What I saw' }] }], 'ntpls'); m.put({ pins: ['u:mine'], hidden: ['b:coma'] }, 'ntplPrefs');
    // bookmarks and highlights in library books, in the live app's shape, and one bookmark of an older shape that is left out
    m.put([{ id: 'bk1', work: 'pre-confessions', sec: 3, q: 'Great art thou, O Lord', label: 'Book 1', when: 'Just now' }, { id: 'bk2', work: 'u1', sec: 0, q: 'The Lord is my', label: 'Part 1', when: 'Just now' }, { id: 'bm2', b: 'Ruth', c: 2 }], 'bms');
    m.put([{ id: 'h1', work: 'pre-confessions', sec: 3, s: 0, e: 22, q: 'Great art thou, O Lord', c: 'gold', nid: null }, { id: 'h2', work: 'u1', sec: 0, s: 15, e: 26, q: 'my shepherd', c: 'green', nid: null }], 'hls');
    // the person's own books: one with its file, and one kept only as converted text, which stays behind
    m.put([{ id: 'u1', user: true, file: true, fname: 'psalm.txt', fsize: 26, title: 'My psalm', type: 'Books' }, { id: 'u2', user: true, work: true, title: 'Old one', type: 'Books' }, { id: 'pre-wars', user: true, work: true, pre: true, title: 'Wars' }], 'libUser');
    f.put(new File(['The Lord is my shepherd.\\n'.padEnd(26, ' ')], 'psalm.txt', { type: 'text/plain' }), 'u1');
    f.put(new File([bin], 'clip.mp4', { type: 'video/mp4' }), 'vfile1'); // a video kept on the phone
    // the book kept only as converted text, with a picture in it
    t.objectStore('works').put({ eng: 4, title: 'Old one', author: 'An Author', cover: null, secs: [{ title: 'Chapter one', parts: ['<h2>Chapter one</h2>', '<p>Old words here.</p>', '<p><img src="data:image/png;base64,' + png + '" alt="a dot"></p>'], txt: 'Old words here.', e: false }, { title: 'Empty', parts: [], txt: '', e: true }], toc: [{ t: 'Chapter one', sec: 0, id: '', lvl: 0 }], order: [0] }, 'u2');
    // the Margin Bible: one chapter with a pen stroke, a highlight and a picture in the margin, and one that is damaged
    m.put({ v: 1, lines: [[{ k: 't', s: 'John 3', y: 0, h: 34 }, { k: 'v', s: 'Now there was a man of the Pharisees named', y: 39, h: 28, v: 1, n: 1 }, { k: 'v', s: 'Nicodemus, a leader of the Jews.', y: 67, h: 28, v: 1 }]], ink: [[{ i: 'pen1', t: 'pen', c: 'blue', w: 2.1, p: [10, 40, 30, 42, 50, 41] }, { i: 'hl1', t: 'hl', c: 'yellow', w: 14, p: [0, 53, 120, 53] }, { i: 'md1', t: 'md', c: 'ink', w: 1, p: [330, 60], d: 'img', f: 'mbfphoto1', u: 80, h: 80, m: 'sun.png' }]], bl: [0], gone: {}, sd: { s: 'right', l: 128, r: 128 }, at: at }, 'mb/BSB/m/42/3');
    m.put({ v: 1, lines: 'damaged', ink: [] }, 'mb/BSB/m/42/4');
    f.put(new File([bin], 'sun.png', { type: 'image/png' }), 'mbfphoto1');
    f.put(new File([bin], 'sun.png', { type: 'image/png' }), 'nfphoto1'); f.put({ strokes: [{ t: 'pen', c: 'p0', w: 2, p: [[1, 1], [9, 9]] }] }, 'nfdraw01');
    if (big) { const b = new Uint8Array(big * 1048576); for (let i = 0; i < b.length; i += 4) b[i] = (i >> 9) & 255; f.put(new File([b], 'talk.mp4', { type: 'video/mp4' }), 'nfbig001'); }
    t.oncomplete = r; });
  if (big) { const f = await new Promise(r => { const q = d.transaction('files').objectStore('files').get('nfbig001'); q.onsuccess = () => r(q.result); }); if ((await f.arrayBuffer()).byteLength !== big * 1048576) throw new Error('the big file was not saved'); } // read back, so it is all written before the page closes
  d.close();
  const S = (k, v) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
  S('verbo-folders', [{ id: 'fa', n: 'Church', p: null, cv: 'g' }, { id: 'fb', n: 'Sermons', p: 'fa' }]);
  S('verbo-read', { fs: 21, font: 'Literata', red: false, vnums: false, hl: { 'John 3:16': 'gold', 'Psalms 23:1': 'sage' }, vtags: { 'John 1:1': ['t:hope'] }, tagList: ['hope'], marks: { 'John 1:2': true }, book: 'Romans', ch: 8, v: 28 });
  S('verbo-videos', [{ id: 'vyt', k: 'yt', yt: 'dQw4w9WgXcQ', t: 'A talk', ref: 'John 3:16' }, { id: 'vfile1', k: 'file', t: 'Clip', sz: bin.length }, { id: 'vgone', k: 'file', t: 'Lost' }]);
  S('verbo-mb', { side: 'left', paper: 'dots', size: 'l', col: { pen: 'red', hl: 'yellow', ul: 'red' } });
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
    g.goto(URL.replace('/v3/', '/next/trial.html') + '?seed'); g.evaluate(SEED, [PNG, 27 if big is True else big or 0]); g.close()
said = []
def trial(c, hash='#journal'):
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.on('console', lambda m: said.append(m.text[:400]) if m.type == 'error' else None); g.goto(NEXT + hash)
    if hash == '#journal': g.get_by_role('heading', name='Journal').wait_for()
    return g
def sheet(g): g.get_by_role('button', name='Bring in or save notes').click()
def shut(g): g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
def status(g): return g.locator('dialog [data-low-panel] [role=status]').inner_text()
def carry(g):
    sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click(); t0 = time.monotonic()
    try: g.get_by_text(re.compile('The real Verbo is just as it was.|Nothing was changed')).first.wait_for(timeout=120000)
    except Exception: print('STOPPED', status(g), '|', g.locator('dialog button').all_inner_texts(), page_errors[-3:], said[-3:], g.evaluate('navigator.storage.estimate().then(e => [e.usage, e.quota])'), flush=True); raise
    print(f'{time.monotonic() - t0:.1f} s'); s = status(g); shut(g)
    assert 'Nothing was changed' not in s, (s, said[-5:]); return s
def rows(g): a, lib = g.evaluate(ROWS); return {r['id']: r for r in a}, lib
def full(g): # the whole backup, from Offline and backup in the side menu
    m = trial(g.context, '#home'); m.wait_for_selector('button[aria-label="Open menu"]'); m.wait_for_timeout(700)
    m.get_by_role('button', name='Open menu').first.click(); m.wait_for_selector('[data-drawer]'); m.wait_for_timeout(450); m.locator('[data-drawer] button').filter(has_text=re.compile('^\\s*Offline and backup')).first.click(); m.wait_for_timeout(500)
    with m.expect_download(timeout=60000) as d: m.locator('[data-page]').get_by_role('button', name=re.compile('^Save a backup')).last.click()
    d.value.save_as(tmp / 'menu.json'); m.close(); return json.loads((tmp / 'menu.json').read_text())
def restore(g, path): # the live app's own restore, with everything in it
    g.evaluate("() => { document.getElementById('qa')?.remove(); const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }")
    g.locator('#qa').set_input_files(str(path))
    for _ in range(20):
        g.wait_for_timeout(600)
        if g.evaluate('!window.__old'): break
        x = g.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    g.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=60000); g.wait_for_timeout(1500)

BAD = "(() => { const was = Blob.prototype.arrayBuffer; Blob.prototype.arrayBuffer = function () { return this.size > 1e6 ? Promise.reject(new DOMException('no', '%s')) : was.call(this); }; })()"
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
    for t in ('4 notes added', '1 note in Recently deleted', '2 highlights added', '1 memory verse added or updated', '3 searches added', 'Your reading plan came over', 'Your place in the Bible came over', '1 saved Bible chapter', '1 photo or file in your notes couldn’t be read', '2 damaged notes couldn’t be read', '4 marks in library books added.', '2 videos added.', '1 video whose file couldn’t be read', '1 bookmark added', 'Margin Bible marks came over for 1 chapter.', '1 Margin Bible page that couldn’t be read', 'Tags added on 1 verse'): assert t in say, (t, say)
    T, lib = rows(g); assert set(T) == {'plain', 'photo', 'dev1', 'lostfile', 'gone1'}, set(T); assert T['gone1']['gone'] and T['plain']['n']['fold'] == 'fb'
    assert [f['id'] for f in lib['folders']] == ['fa', 'fb'] and lib['tpls'][0]['id'] == 'u:mine' and lib['prefs']['pins'] == ['u:mine'], lib
    F = g.evaluate(FILES); assert F['nfphoto1'][:2] == ['sun.png', 'image/png'] and 'pen' in F['nfdraw01'] and 'nfmissing' not in F, F
    MB0 = g.evaluate(MB); assert set(MB0) == {MBK} and inks(MB0[MBK]) == [['pen1', 'hl1', 'md1']] and MB0[MBK]['lines'][0][1]['s'].startswith('Now there'), MB0 # the damaged one stays behind
    assert F['mbfphoto1'][:2] == ['sun.png', 'image/png'] and F['mbfphoto1'][3] == F['nfphoto1'][3], F
    assert g.evaluate(LS, 'vnext-mb')['side'] == 'left' and g.evaluate(LS, 'vnext-mb')['paper'] == 'dots', g.evaluate(LS, 'vnext-mb')
    P = g.evaluate(LS, 'vnext-prefs'); assert P['fs'] == 24 and P['theme'] == 'dark' and P['red'] is False and P['nums'] is False and P['ver'] == 'KJV' and P['ts'] == 1.15, P # the size chosen in the trial stays
    assert g.evaluate(LS, 'vnext-place') == {'b': 44, 'c': 8, 'v': 28} and g.evaluate(LS, 'vnext-hl') == {'John 3:16': 'gold', 'Psalms 23:1': 'sage'}; m = g.evaluate(LS, 'vnext-marks'); assert m['bm'] == {'John 1:2': True} and m['tags'] == {'John 1:1': ['t:hope']} and m['list'] == ['hope'], m
    assert [m['id'] for m in g.evaluate(LS, 'vnext-mem')['list']] == ['m1'] and g.evaluate(LS, 'vnext-memset')['au'] == {'n': 3, 'r': 1.25}
    assert [x['q'] for x in g.evaluate(LS, 'vnext-search')['list']] == ['love', 'grace', 'Moses'] and g.evaluate(LS, 'vnext-plans')['list'][0]['read'] == {'John.1': '2026-12-20', 'John.2': '2026-12-21'}
    assert g.evaluate("async () => !!(await (await caches.open('vnext-audio')).match(new URL('./', location.href).href + '~audio/audio/hays/BSB_43_Jhn_001_H.mp3'))")
    # marks in books, videos and the own book, in the trial's own places
    assert [x['id'] for x in g.evaluate(LS, 'vnext-bookhl')['list']] == ['h1', 'h2'] and [x['id'] for x in g.evaluate(LS, 'vnext-bookbm')['list']] == ['bk1', 'bk2']
    assert 'book of your own' not in say, say
    assert [x['id'] for x in g.evaluate(LS, 'vnext-videos')['list']] == ['vyt', 'vfile1'] and F['vfile1'][:2] == ['clip.mp4', 'video/mp4'], (g.evaluate(LS, 'vnext-videos'), F.get('vfile1'))
    g.wait_for_function(OWN.replace('r(a.result.map(b => [b.fname, b.title]))', 'r(a.result.length === 2)').replace('return r([])', 'return r(false)'), timeout=30000); assert sorted(x[0] for x in g.evaluate(OWN)) == ['Old one.verbo.json', 'psalm.txt'], g.evaluate(OWN)
    g.get_by_role('button', name=re.compile('^plain')).first.wait_for() # it shows in the Journal
    # the marks in the own book show on its pages, under the book's id here; the converted book opens with its text and picture
    ids = g.evaluate("() => JSON.parse(localStorage.getItem('vnext-bookhl')).list.map(x => x.work)"); own1 = ids[1]; assert own1 != 'u1', ids
    o = trial(c, '#library/own/' + own1 + '/0'); o.locator('mark.uhx').first.wait_for(); assert o.locator('mark.uhx').first.inner_text() == 'my shepherd' and o.get_by_role('button', name=re.compile('^Contents, .* marks$')).count() == 1, o.locator('mark.uhx').all_inner_texts(); o.close()
    oid = g.evaluate("() => new Promise(r => { const q = indexedDB.open('vnext-books'); q.onsuccess = () => { const a = q.result.transaction('books').objectStore('books').getAll(); a.onsuccess = () => { q.result.close(); r(a.result.find(b => b.fsha === 'work:u2').id); }; }; })")
    o = trial(c, '#library/own/' + oid); o.get_by_text('Old words here.').wait_for(); o.wait_for_function("() => { const i = document.querySelector('.uhtml img'); return i && i.complete && i.naturalWidth > 0 }"); o.close()
    # Your marks in the Library shows them, and a verse opens its drawer first
    m = trial(c, '#library/marks'); m.get_by_role('heading', name='Your marks').wait_for()
    for t in ('Bookmarks', 'Tags', 'In books', 'Videos'): m.get_by_role('region', name=t).wait_for()
    m.get_by_role('region', name='Bookmarks').get_by_role('button', name='John 1:2', exact=True).click(); m.locator('dialog, [role=dialog]').first.wait_for(); m.keyboard.press('Escape'); m.wait_for_timeout(500)
    m.get_by_role('group', name='Show').get_by_role('button', name='hope', exact=True).click(); m.wait_for_timeout(500); assert m.get_by_role('region', name='hope').get_by_role('button', name=re.compile('^John 1:1')).count() == 1
    m.get_by_role('group', name='Show').get_by_role('button', name='Videos', exact=True).click(); m.get_by_role('button', name=re.compile('^A talk')).click(); m.get_by_role('link', name='Open on YouTube', exact=True).wait_for(); m.keyboard.press('Escape'); m.wait_for_timeout(500)
    m.get_by_role('button', name=re.compile('^Clip')).click(); m.wait_for_selector('dialog video'); m.keyboard.press('Escape'); m.wait_for_timeout(500)
    m.get_by_role('group', name='Show').get_by_role('button', name='Everything', exact=True).click(); m.get_by_role('button', name='Remove bookmark, John 1:2', exact=True).click(); assert m.evaluate(LS, 'vnext-marks')['bm'] == {}
    m.get_by_role('button', name='Undo', exact=True).click(); m.wait_for_timeout(300); assert m.evaluate(LS, 'vnext-marks')['bm'] == {'John 1:2': True}
    axe(m, 'Your marks'); m.close()
    print('ok carried')

    # --- 2. a second time changes nothing and makes no copies; a note changed here stays as it is
    g.evaluate("""() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes', 'readwrite'), s = t.objectStore('notes'), x = s.get('plain'); x.onsuccess = () => { const v = x.result; v.n = { ...v.n, title: 'changed here', updatedAt: Date.now() }; s.put(v); }; t.oncomplete = () => { q.result.close(); r(); }; }; })"""); g.reload(); g.get_by_role('heading', name='Journal').wait_for()
    T1 = rows(g)[0]; say = carry(g); print(say); T2 = rows(g)[0]
    assert '1 note you changed here was left as it is' in say and 'highlight' not in say and 'memory verse' not in say and 'searches' not in say and 'saved Bible' not in say and 'Margin Bible marks came' not in say, say
    assert T1 == T2, [k for k in T2 if T1.get(k) != T2[k]]
    assert g.evaluate(MB) == MB0, 'the Margin Bible is as it was'
    print('ok twice')

    # --- 3. the copy kept first puts the trial back as it was before the last carry
    sheet(g); g.get_by_role('button', name='Put the trial back as it was').click(); g.get_by_text('The trial is back as it was').wait_for(); shut(g)
    assert rows(g)[0] == T1 and g.evaluate(MB) == MB0
    sheet(g); g.get_by_role('button', name='Put the trial back as it was').click(); g.get_by_text('The trial is back as it was').wait_for(); shut(g)
    assert rows(g)[0] == {} and g.evaluate(LS, 'vnext-prefs')['theme'] == 'eink' and g.evaluate(LS, 'vnext-hl') in (None, {}) and g.evaluate(MB) == {} and g.evaluate(LS, 'vnext-mb') is None, 'back to before the first carry'
    assert g.evaluate(LS, 'vnext-videos') is None and g.evaluate(LS, 'vnext-bookhl') is None and g.evaluate(OWN) == [], 'the marks in books, videos and own book that came over are gone again'
    say = carry(g); assert '4 notes added' in say and 'Margin Bible marks came over for 1 chapter.' in say, say; assert inks(g.evaluate(MB)[MBK]) == [['pen1', 'hl1', 'md1']]
    x = trial(c, '#home'); after = x.evaluate(ALL); x.close(); assert before == after, 'the live app\'s data changed: ' + ', '.join(k for s in before for k in set(before[s]) | set(after[s]) if before[s].get(k) != after[s].get(k))
    print('ok undo, and the live app as it was')

    # --- 4. a full backup from the trial: it holds the settings, the live app restores it, and the trial reads it back
    sheet(g)
    with g.expect_download() as d: g.get_by_role('button', name=re.compile('^Save the trial')).click()
    d.value.save_as(tmp / 'full.json'); shut(g); j = json.loads((tmp / 'full.json').read_text())
    # the notes and settings file of the Journal holds no Margin Bible (mb is empty there); the whole backup from the side menu does
    k = full(g); assert set(k['mb']) == {MBK} and inks(k['mb'][MBK]) == [['pen1', 'hl1', 'md1']] and k['files']['mbfphoto1']['type'] == 'image/png' and k['manifest']['margins'] == 1, (list(k['mb']), list(k['files']), k['manifest'])
    assert {'verbo-read', 'verbo-theme', 'verbo-mem', 'verbo-memau', 'verbo-search', 'verbo-reading-plans', 'verbo-folders'} <= set(j['local']) and j['meta']['ntplPrefs']['pins'] == ['u:mine'] and json.loads(j['local']['verbo-read'])['book'] == 'Romans', j['local']
    assert [x['id'] for x in k['meta']['hls']] == ['h1', 'h2'] and [x['id'] for x in k['meta']['bms']] == ['bk1', 'bk2'] and [v['id'] for v in json.loads(k['local']['verbo-videos'])] == ['vyt', 'vfile1'] and k['files']['vfile1']['type'] == 'video/mp4', (k['meta'].get('bms'), k['local'].get('verbo-videos'), list(k['files']))
    assert any(b.get('fname') == 'psalm.txt' for b in k['meta']['libUser']), k['meta']['libUser']
    assert any(b.get('id') == 'u2' and b.get('work') for b in k['meta']['libUser']) and k['works']['u2']['secs'][0]['title'] == 'Chapter one' and not any(str(x.get('name', '')).endswith('.verbo.json') for x in k['files'].values()), (k['meta']['libUser'], list(k['works'])) # the converted book goes back as converted text, under its own id
    c.close()
    c = b.new_context(**OPT); h = c.new_page(); h.set_default_timeout(30000); h.on('pageerror', lambda e: page_errors.append(str(e))); h.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); h.goto(URL); h.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); h.wait_for_timeout(1000)
    restore(h, tmp / 'full.json'); L = {n['id']: n for n in h.evaluate('__vbApp.state.notes')}; assert {'plain', 'photo', 'dev1', 'lostfile'} <= set(L), set(L)
    assert 'm1' in h.evaluate("JSON.parse(localStorage.getItem('verbo-mem') || '[]').map(m => m.id)")
    restore(h, tmp / 'menu.json') # the live app takes the trial's Margin Bible, with its picture
    st = h.evaluate("({ hls: (__vbApp.state.hls || []).map(x => x.id), bms: (__vbApp.state.bms || []).map(x => x.id), vids: JSON.parse(localStorage.getItem('verbo-videos') || '[]').map(v => v.id) })")
    assert 'h1' in st['hls'] and 'bk1' in st['bms'] and {'vyt', 'vfile1'} <= set(st['vids']), st # the live app restores the marks in books and the videos
    got = h.evaluate("async () => { const d = await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); }), ask = (s, k) => new Promise(r => { const q = d.transaction(s).objectStore(s).get(k); q.onsuccess = () => r(q.result); }); const m = await ask('meta', 'mb/BSB/m/42/3'), f = await ask('files', 'mbfphoto1'); d.close(); return [m ? m.ink.map(P => P.map(s => s.i)) : null, f instanceof Blob ? f.size : f && f.buf ? f.buf.byteLength : null]; }")
    assert got[0] == [['pen1', 'hl1', 'md1']] and got[1] == F['mbfphoto1'][2], got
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
    for bad in ('NotReadableError', 'NotFoundError'):
        c = real(); seed(c, big=True); x = trial(c, '#home'); before = x.evaluate(ALL); x.close()
        g = c.new_page(); g.set_default_timeout(30000); g.add_init_script(BAD % bad); g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); say = carry(g); print(say)
        assert '5 notes added' in say and '2 photos or files in your notes couldn’t be read' in say, say; F = g.evaluate(FILES); assert 'nfphoto1' in F and 'nfbig001' not in F, F; g.close()
        g = trial(c); say = carry(g); F = g.evaluate(FILES); assert 'notes added' not in say and F['nfbig001'] == want, (say, F)
        x = trial(c, '#home'); assert x.evaluate(ALL) == before; c.close(); print('ok one unreadable file,', bad)

    # --- 7. a carry that is cut off halfway, at any moment: the live app is as it was, the notes are all here or none, and the next one brings everything once
    # the shelf of own books is looked at only when it is there: opening it here would make an empty one, which the trial can't use
    ALLN = {'plain', 'photo', 'dev1', 'lostfile', 'big', 'gone1'}
    for ms in (0, 60, 150, 300, 500, 800, 1400, 2500):
        c = real(); seed(c, big=120); x = trial(c, '#home'); before = x.evaluate(ALL); x.close()
        g = trial(c); sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click(no_wait_after=True); time.sleep(ms / 1000); g.close()
        g = trial(c); half = set(rows(g)[0]); own = len(g.evaluate(OWN)) if g.evaluate("async () => (await indexedDB.databases()).some(d => d.name === 'vnext-books')") else 0; assert half in (set(), ALLN), half; x = trial(c, '#home'); assert x.evaluate(ALL) == before, 'cut off: the live data changed'; x.close()
        say = carry(g); T = rows(g)[0]; F = g.evaluate(FILES); assert set(T) == ALLN and {'nfphoto1', 'nfdraw01', 'nfbig001', 'mbfphoto1', 'vfile1'} <= set(F) and F['nfbig001'][2] == 120 * 1048576, (set(T), F)
        assert inks(g.evaluate(MB)[MBK]) == [['pen1', 'hl1', 'md1']] and [v['id'] for v in g.evaluate(LS, 'vnext-videos')['list']] == ['vyt', 'vfile1'] and [v['id'] for v in g.evaluate(LS, 'vnext-bookhl')['list']] == ['h1', 'h2']
        g.wait_for_function(OWN.replace('r(a.result.map(b => [b.fname, b.title]))', 'r(a.result.length > 1)').replace('return r([])', 'return r(false)'), timeout=30000); assert sorted(v[0] for v in g.evaluate(OWN)) == ['Old one.verbo.json', 'psalm.txt'], g.evaluate(OWN)
        x = trial(c, '#home'); assert x.evaluate(ALL) == before; c.close(); print('ok cut off after', ms, 'ms, with', len(half), 'notes and', own, 'books here')

    # --- 8. nothing of the live app on this device: the sheet doesn't offer it, and nothing is made
    c = b.new_context(**OPT); g = trial(c); sheet(g); g.get_by_role('button', name='Choose a backup file').wait_for(); g.wait_for_timeout(800); assert not g.get_by_text('From the real Verbo on this device').count(); shut(g)
    assert g.evaluate("async () => !indexedDB.databases || !(await indexedDB.databases()).some(d => d.name === 'verbo-lib')"), 'looking made the live database'
    c.close(); print('ok nothing to bring')

    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
print('ok carry')
