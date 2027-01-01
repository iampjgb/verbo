"""Notes in the trial, beside the real live app: real notes go over in a real backup, are opened and changed here, and go back.  VERBO_TEST_ENGINE=webkit for Safari's engine.
PART=1 (notes and the editor), 2 (locked backups, folders, tags, dates, deleted notes, files) or 3 (templates and links) runs only that part."""
import json, os, re, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(t.result); }; }; })"
PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAAEklEQVR4nGN40KCABzGMSmNDACOLlgGP/cRkAAAAAElFTkSuQmCC'

def live(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, accept_downloads=True); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: {} })); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(1200); return c, g
def trial(b, **k):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', accept_downloads=True, **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); return c, g
def bring(g, path, want):
    g.get_by_role('button', name='Bring in or save notes').click(); g.locator('input[type=file]').set_input_files(str(path)); g.get_by_text(want).wait_for(timeout=30000); g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog', state='detached')
def rows(g): return {r['id']: r for r in g.evaluate(ROWS)}
def tidy(h): return re.sub(r'\s+', ' ', h or '')

PART = os.environ.get('PART', '')
# --- parts 2 and 3
def pick(g, path, want):
    g.get_by_role('button', name='Bring in or save notes').click(); g.locator('dialog input[type=file]').set_input_files(str(path)); g.get_by_text(want).wait_for(timeout=60000)
def shut(g): g.locator('dialog[open]').last.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog', state='detached')
def dump(g): return g.evaluate("async () => { const o = [JSON.stringify(Object.entries(localStorage))]; const d = await new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => r(q.result); }); for (const s of d.objectStoreNames) o.push(JSON.stringify(await new Promise(r => { const q = d.transaction(s).objectStore(s).getAll(); q.onsuccess = () => r(q.result); }))); d.close(); return o.join('\\n'); }")
FILES = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const s = q.result.transaction('files').objectStore('files'), k = s.getAllKeys(), v = s.getAll(); v.onsuccess = async () => { const o = {}; for (let i = 0; i < k.result.length; i++) { const b = v.result[i]; o[k.result[i]] = b instanceof Blob ? [b.name, b.type, [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].slice(0, 8).join()] : JSON.stringify(b.strokes ?? 'raw'); } q.result.close(); r(o); }; }; })"
LFILES = FILES.replace('vnext-lib', 'verbo-lib')
def restore(g, path, text=None): # the live app's own restore, with everything in it
    g.evaluate("() => { document.getElementById('qa')?.remove(); const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }")
    g.locator('#qa').set_input_files(str(path))
    for _ in range(12):
        g.wait_for_timeout(600)
        if g.evaluate('!window.__old'): break
        x = g.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    g.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=30000); g.wait_for_timeout(1200)
def give(h, name):
    h.get_by_role('button', name='Bring in or save notes').click()
    with h.expect_download() as d: h.get_by_role('button', name=re.compile('^Save the trial')).click()
    d.value.save_as(tmp / name); shut(h); return tmp / name
def at(h, k): h.evaluate("k => { location.hash = '#note-' + k; dispatchEvent(new PopStateEvent('popstate')); }", k); h.wait_for_selector('.ned')
def leave(h): h.get_by_role('button', name='Back to Journal').click(); h.wait_for_selector('.ned', state='detached')
def sheet(h, name): h.locator('dialog').get_by_role('button', name=name).first.click()
def said(h): h.wait_for_timeout(650); h.get_by_text('Saved', exact=True).wait_for(); h.wait_for_timeout(100)
def more(h, item): h.get_by_role('button', name='More', exact=True).click(); h.get_by_role('menuitem', name=item).click()
def chosen(h, button, path):
    h.get_by_role('button', name='Add photo, video, voice note or file').click()
    with h.expect_file_chooser() as f: sheet(h, button)
    f.value.set_files(path); h.wait_for_selector('dialog', state='detached')

def two(b):
    PASS, SECRET = 'correct horse battery Ünö', {}
    c, g = live(b)
    g.evaluate("""async png => { const a = __vbApp, at = Date.now() - 9 * 864e5, day = 864e5, bin = Uint8Array.from(atob(png), c => c.charCodeAt(0));
      const n = (id, x) => { const box = document.createElement('div'); box.innerHTML = x.html; return Object.assign({ id, title: id, body: a.nedText(box), ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], createdAt: at, updatedAt: at + 5 }, x, { html: box.innerHTML }); };
      await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const t = q.result.transaction('files', 'readwrite'), s = t.objectStore('files'); s.put(new File([bin], 'sun.png', { type: 'image/png' }), 'nfphoto1'); s.put({ strokes: [{ t: 'pen', c: 'p0', w: 2, p: [[1, 1], [9, 9]] }] }, 'nfdraw01'); t.oncomplete = () => { q.result.close(); r(); }; }; });
      localStorage.setItem('verbo-folders', JSON.stringify([{ id: 'fa', n: 'Church', p: null, cv: 'g' }, { id: 'fb', n: 'Sermons', p: 'fa' }])); a.setState({ nf: null, ntpls: [{ id: 'u:mine', name: 'My own way', show: 'both', updated: 5, parts: [{ t: 'verse', title: 'Passage' }, { t: 'h', title: 'What I saw', hint: 'Look twice' }, { t: 'chk', title: 'To do', hint: 'One thing', n: 2 }, { t: 'date', title: 'When' }] }], ntplPrefs: { pins: ['b:hear', 'u:mine'], hidden: ['b:coma'], defBible: 'b:blank', defBook: 'b:read' }, hl: { 'John 3:16': 'gold', 'Psalms 23:1': 'sage' } });
      const l = [n('infold', { html: '<p>In a folder</p>', fold: 'fb', tags: ['hope'] }), n('photo', { html: '<p>Look</p>' + a.nedFigure('img', 'nfphoto1', 'sun.png', bin.length, 'image/png').outerHTML + '<figure class="ndraw" data-file="nfdraw01" contenteditable="false"><svg viewBox="0 0 10 10"><path d="M1 1L9 9"></path></svg></figure><p>After</p>' }), n('dated', { html: '<p><b>Date:</b> <span class="ndt nolk" contenteditable="false">' + a.nedDtTxt(at) + '</span></p><p>Words</p>', date: null, tags: ['prayer', 'c:gold'] })];
      a.setState({ notes: l, ntrash: [Object.assign(n('gone1', { html: '<p>Thrown away</p>' }), { deletedAt: Date.now() - 3 * day }), Object.assign(n('gone2', { html: '<p>Too old</p>' }), { deletedAt: Date.now() - 31 * day })] }); await new Promise(r => setTimeout(r, 500)); await a.notesPut(l); }""", PNG); g.wait_for_timeout(1500)
    # locked with a passphrase, by the live app's own drawer: a small one (JSON), and one with a big file (a zip of sealed pieces)
    g.evaluate("__vbApp.encOpen()"); [g.locator(i).fill(PASS) for i in ('#vb-enc-1', '#vb-enc-2')]; g.evaluate("void __vbApp.encNext()"); g.wait_for_function("__vbApp.state.encRecKey", timeout=30000); rec = g.evaluate("__vbApp.state.encRecKey"); g.evaluate("__vbApp.setState({ encSaved: true }, () => void __vbApp.encFinish())"); g.wait_for_function("localStorage.getItem('vblock-on') === '1'"); g.wait_for_timeout(800)
    with g.expect_download(timeout=60000) as d: g.evaluate("void __vbApp.bkSave()")
    d.value.save_as(tmp / 'locked.json'); assert json.loads((tmp / 'locked.json').read_text())['kind'] == 'backup-locked'
    big = g.evaluate("""async () => { const a = __vbApp, b = new Uint8Array(27 * 1048576); for (let i = 0; i < b.length; i += 65536) crypto.getRandomValues(b.subarray(i, i + 65536)); await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const t = q.result.transaction('files', 'readwrite'); t.objectStore('files').put(new File([b], 'talk.mp4', { type: 'video/mp4' }), 'nfbig001'); t.oncomplete = () => { q.result.close(); r(); }; }; });
      const n = Object.assign({}, a.state.notes.find(x => x.id === 'infold'), { id: 'big', title: 'big', html: '<p>Long</p>' + a.nedFigure('vid', 'nfbig001', 'talk.mp4', b.length, 'video/mp4').outerHTML, fold: undefined }), l = [n, ...a.state.notes]; a.setState({ notes: l }); await a.notesPut(l); return [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).join(); }"""); g.wait_for_timeout(800)
    with g.expect_download(timeout=90000) as d: g.evaluate("void __vbApp.bkSave()")
    d.value.save_as(tmp / 'locked.zip'); assert (tmp / 'locked.zip').read_bytes()[:2] == b'PK'
    L = {x['id']: x for x in g.evaluate('__vbApp.state.notes')}

    t, h = trial(b); h.evaluate("() => localStorage.setItem('vnext-hl', JSON.stringify({ 'John 3:16': 'blue' }))"); h.reload(); h.get_by_role('heading', name='Journal').wait_for()
    empty = dump(h); pick(h, tmp / 'locked.json', re.compile('is locked')); F = h.locator('dialog form')
    F.get_by_label('Passphrase').fill('not this one at all'); F.get_by_role('button', name='Open backup').click(); h.get_by_text(re.compile('That passphrase doesn’t open this backup. Nothing was changed')).wait_for(timeout=30000)
    F.get_by_role('button', name='Use recovery key instead').click(); F.get_by_label('Recovery key').fill('ABCD-EFGH'); F.get_by_role('button', name='Open backup').click(); h.get_by_text(re.compile('That recovery key doesn’t open this backup')).wait_for(timeout=30000); assert dump(h) == empty, 'a wrong one changed something'
    F.get_by_role('button', name='Use passphrase instead').click(); F.get_by_label('Passphrase').fill('  ' + PASS + ' '); h.keyboard.press('Enter'); h.get_by_text(re.compile('3 notes added')).wait_for(timeout=30000); say = h.locator('dialog [data-low-panel] [role=status]').inner_text(); assert '1 note in Recently deleted' in say and '1 highlight added' in say, say; assert not F.count(); shut(h)
    T = rows(h); assert set(T) == {'infold', 'photo', 'dated', 'gone1'} and T['gone1']['gone'] and 'deletedAt' not in T['gone1']['n']
    for k in ('infold', 'photo', 'dated'): assert {x: v for x, v in T[k]['n'].items() if v is not None} == {x: v for x, v in L[k].items() if v is not None}, (k, T[k]['n'], L[k])
    pick(h, tmp / 'locked.zip', re.compile('is locked')); F.get_by_role('button', name='Use recovery key instead').click(); F.get_by_label('Recovery key').fill(rec.lower().replace('-', ' ')); F.get_by_role('button', name='Open backup').click(); h.get_by_text(re.compile('1 note added')).wait_for(timeout=60000); shut(h)
    X, Y = h.evaluate(FILES), g.evaluate(LFILES); assert X == Y and big in X['nfbig001'][2], (X, Y); D = dump(h); assert PASS not in D and rec not in D and rec.replace('-', '') not in D, 'the passphrase was kept'
    assert json.loads(h.evaluate("localStorage.getItem('vnext-hl')")) == {'John 3:16': 'blue', 'Psalms 23:1': 'sage'}, 'a highlight made here was replaced'
    z = bytearray((tmp / 'locked.zip').read_bytes()); z[len(z) // 2] ^= 1; (tmp / 'bad.zip').write_bytes(z); before = rows(h); pick(h, tmp / 'bad.zip', re.compile('is locked')); F.get_by_label('Passphrase').fill(PASS); F.get_by_role('button', name='Open backup').click(); h.get_by_text(re.compile('already have all.*|damaged')).first.wait_for(timeout=60000); shut(h); assert rows(h) == before and h.evaluate(FILES) == X
    print('ok locked backups: small and big, passphrase and recovery key, wrong ones change nothing, nothing kept')

    # --- folders: shown, used, made, renamed, moved, deleted; notes move with Undo and nothing else about them changes
    B = lambda name, **k: h.get_by_role('button', name=name, **k)
    B('Notebooks and folders').click(); B('List', exact=True).click(); B(re.compile('^Church')).click(); B(re.compile('^Sermons')).click(); B(re.compile('^infold')).wait_for(); h.go_back(); B(re.compile('^Sermons')).wait_for()
    B('New in Church').click(); h.get_by_role('menuitem', name=re.compile('^Blank note')).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); h.keyboard.type('Made in Church'); said(h); B('Close', exact=True).click(); B(re.compile('^Made in Church')).wait_for(); new = next(k for k, r in rows(h).items() if r['n']['title'] == 'Made in Church'); assert rows(h)[new]['n']['fold'] == 'fa'
    B('New folder').click(); h.get_by_label('Folder name').fill(' sermons '); sheet(h, 'Create folder'); h.get_by_text('There is already a folder with this name here.').wait_for(); h.get_by_label('Folder name').fill('Youth'); sheet(h, 'Create folder'); B(re.compile('^Youth')).click(); B('Folder options').click(); sheet(h, 'Rename'); h.get_by_label('Folder name').fill('Young people'); sheet(h, 'Save'); h.get_by_role('heading', name='Young people', exact=True).wait_for()
    was = rows(h)['photo']; at(h, 'photo'); more(h, 'Move to folder'); sheet(h, re.compile('^Young people')); sheet(h, 'Move'); h.get_by_text(re.compile('Moved to “Young people”')).wait_for(); r = rows(h)['photo']; assert r['n'] == {**was['n'], 'fold': r['n']['fold']} and r['base'] == was['base'], 'moving a note changed it'
    h.locator('.ned p').last.click(); h.keyboard.press('End'); h.keyboard.type(' the photo'); said(h); assert rows(h)['photo']['n']['fold'] == r['n']['fold']; leave(h)
    h.evaluate("() => { location.hash = '#journal/folders/' + " + json.dumps(r['n']['fold']) + "; dispatchEvent(new PopStateEvent('popstate')); }"); B('Folder options').click(); sheet(h, 'Delete folder'); h.get_by_text(re.compile('Deleted the folder')).wait_for(); h.wait_for_timeout(300); assert rows(h)['photo']['n']['fold'] == 'fa'; B('Undo', exact=True).click(); h.wait_for_timeout(500); assert rows(h)['photo']['n']['fold'] == r['n']['fold']; print('ok folders')

    # --- tags and the date
    h.goto(NEXT + '#journal'); h.reload(); h.get_by_role('heading', name='Journal').wait_for(); at(h, 'dated'); h.wait_for_timeout(300) # the tags of a note are changed in its quick note, as in the live app (versebar.py)
    B(re.compile('^Note date')).click(); sheet(h, 'Yesterday'); sheet(h, 'Save'); h.get_by_text(re.compile('Note date changed to')).wait_for(); said(h); x = rows(h)['dated']['n']; want = g.evaluate("() => { const d = new Date(), y = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1).getTime(); return [y + 432e5, __vbApp.nedDtTxt(y)]; }"); assert x['date'] == want[0] and want[1] in x['html'] and want[1] in x['body'], (x, want)
    B('Undo', exact=True).last.click(); h.wait_for_timeout(700); x = rows(h)['dated']['n']; assert x['date'] is None and x['html'] == L['dated']['html'], x['html']; h.locator('.ned .ndt').click(); h.locator('dialog').get_by_role('button', name='Last Sunday').click(); sheet(h, 'Save'); said(h); leave(h); B(re.compile('^dated')).wait_for(); print('ok tags and date')

    # --- recently deleted
    B(re.compile('^Recently deleted')).click(); h.get_by_text('Thrown away').wait_for(); h.get_by_text(re.compile('27 days left')).wait_for(); B('Restore').click(); h.get_by_text('Note restored').wait_for(); h.get_by_text(re.compile('Nothing here.')).wait_for(); B('Back to Journal').click(); B(re.compile('^gone1')).click(); more(h, 'Delete note'); sheet(h, 'Delete note'); h.get_by_text('Note deleted').wait_for()
    B(re.compile('^big')).click(); more(h, 'Delete note'); sheet(h, 'Delete note'); h.wait_for_selector('.ned', state='detached'); B(re.compile('^Recently deleted')).click(); h.get_by_role('article', name='big').get_by_role('button', name='Delete forever').click(); sheet(h, 'Delete'); h.get_by_text('Deleted for good', exact=True).wait_for(); assert 'big' not in rows(h) and 'nfbig001' not in h.evaluate(FILES) and 'nfphoto1' in h.evaluate(FILES)
    h.evaluate("() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes', 'readwrite'), s = t.objectStore('notes'); s.get('gone1').onsuccess = e => { e.target.result.gone = Date.now() - 31 * 864e5; s.put(e.target.result); }; t.oncomplete = () => { q.result.close(); r(); }; }; })"); h.reload(); h.get_by_role('heading', name='Recently deleted').wait_for(); h.wait_for_timeout(900); assert 'gone1' not in rows(h), 'over 30 days'; print('ok recently deleted')

    # --- photos and files: in the note and saved with it, removed, brought back, and the same markup as the live app's
    h.goto(NEXT + '#journal'); h.reload(); (tmp / 'sun two.png').write_bytes(__import__('base64').b64decode(PNG)); (tmp / 'a <b> & "list".txt').write_text('milk')
    B('New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); h.keyboard.type('Before'); chosen(h, 'Photos and videos', tmp / 'sun two.png'); h.wait_for_function("() => document.querySelector('.ned figure img')?.naturalWidth === 10"); h.keyboard.type('Between'); chosen(h, 'File', tmp / 'a <b> & "list".txt'); h.wait_for_function("() => document.querySelectorAll('.ned figure').length === 2"); h.keyboard.type('Last'); said(h)
    f = next(r['n'] for r in rows(h).values() if r['n']['title'] == 'Before'); I = re.findall('data-file="([^"]+)"', f['html']); assert len(I) == 2 and all(re.match('nf[0-9a-z]{12}$', i) for i in I); X = h.evaluate(FILES); assert X[I[0]][:2] == ['sun two.png', 'image/png'] and X[I[1]][:2] == ['a <b> & "list".txt', 'text/plain'], X
    size = len((tmp / 'sun two.png').read_bytes()); assert f['html'] == g.evaluate("([a, b, n]) => '<p>Before</p>' + __vbApp.nedFigure('img', a, 'sun two.png', n, 'image/png').outerHTML + '<p>Between</p>' + __vbApp.nedFigure('file', b, 'a <b> & \"list\".txt', 4, 'text/plain').outerHTML + '<p>Last</p>'", [*I, size]), f['html']
    # letters typed while a large file is still being read are kept
    h.evaluate("() => { const o = Blob.prototype.arrayBuffer; window.__o = o; Blob.prototype.arrayBuffer = async function () { await new Promise(r => setTimeout(r, 900)); return o.call(this) } }"); chosen(h, 'File', tmp / 'sun two.png'); h.keyboard.type(' word'); assert h.locator('.ned figure').count() == 2; h.wait_for_function("() => document.querySelectorAll('.ned figure').length === 3"); assert 'Last word' in h.locator('.ned').inner_text(); h.evaluate("() => { Blob.prototype.arrayBuffer = window.__o }"); B('Undo', exact=True).last.click(); h.wait_for_function("() => document.querySelectorAll('.ned figure').length === 2"); [h.keyboard.press('Backspace') for _ in ' word']; said(h); assert rows(h)[f['id']]['n']['html'] == f['html'], rows(h)[f['id']]['n']['html']
    B('Remove this photo').click(); h.get_by_text('Photo removed').wait_for(); h.wait_for_timeout(500); assert I[0] not in rows(h)[f['id']]['n']['html'] and I[0] in h.evaluate(FILES); B('Undo', exact=True).last.click(); h.wait_for_timeout(700); assert rows(h)[f['id']]['n']['html'] == f['html']
    B('Remove this file').click(); h.locator('.ned').get_by_text('Last').click(); h.keyboard.press('End'); h.keyboard.type(' words'); h.wait_for_timeout(700); B('Undo', exact=True).last.click(); h.wait_for_timeout(700); v = rows(h)[f['id']]['n']['html']; assert v.count(I[1]) == 1 and 'Last words' in v, v
    # cut and paste inside a note keeps a photo and a link whole
    if not WEBKIT:
        h.locator('.ned').click(); h.keyboard.press('Control+a'); h.keyboard.press('Control+x'); h.wait_for_timeout(200); assert not h.locator('.ned figure').count(); h.keyboard.press('Control+v'); h.wait_for_timeout(800); v2 = rows(h)[f['id']]['n']['html']; assert v2 == v, (v, v2)
    h.reload(); h.wait_for_function("() => document.querySelector('.ned figure img')?.naturalWidth === 10"); leave(h); print('ok photos and files')

    # --- the same backup again: what was done here stays, and a file that is another one under the same name gets a name of its own
    before = rows(h); pick(h, tmp / 'locked.json', re.compile('is locked')); F.get_by_label('Passphrase').fill(PASS); F.get_by_role('button', name='Open backup').click(); h.get_by_text(re.compile('left as')).wait_for(timeout=30000); shut(h); now = rows(h); assert {k: now[k] for k in before} == before, [k for k in before if now.get(k) != before[k]]; assert set(now) - set(before) == {'gone1'}
    # --- and back: folders, tags, dates, templates, files and highlights in the live app, once where they came from and once in a new one
    out = give(h, 'back2.json'); N = {k: r for k, r in rows(h).items() if not r.get('gone')}; X = h.evaluate(FILES); J = json.loads(out.read_text()); assert PASS not in out.read_text() and 'ntrash' not in J['meta']
    c2, g2 = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True), None; g2 = c2.new_page(); g2.set_default_timeout(20000); g2.on('pageerror', lambda e: page_errors.append(str(e))); g2.goto(URL); g2.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g2.wait_for_timeout(1500)
    for who, q in (('home', g), ('new', g2)):
        restore(q, out); A = {m['id']: m for m in q.evaluate('__vbApp.state.notes')}; fo = {f['id']: f for f in q.evaluate("JSON.parse(localStorage.getItem('verbo-folders'))")}
        assert set(N) <= set(A), (who, set(N) - set(A))
        for k, r in N.items():
            m, n = A[k], r['n']; assert tidy(m['html']) == tidy(n['html']) and m['tags'] == n['tags'] and (m.get('date') or None) == (n.get('date') or None) and (m.get('fold') or None) == (n.get('fold') or None) and m['title'] == n['title'], (who, k, m, n)
        assert {'Church', 'Sermons', 'Young people'} == {f['n'] for f in fo.values()} and fo['fa'].get('cv') == 'g'; assert [u['name'] for u in q.evaluate('__vbApp.state.ntpls')] == ['My own way']; H = q.evaluate("JSON.parse(localStorage.getItem('verbo-read')).hl"); assert H['Psalms 23:1'] == 'sage' and H['John 3:16'] == ('gold' if who == 'home' else 'blue'), H
        W = q.evaluate(LFILES); assert all(W.get(i) == X[i] for i in X if i in out.read_text()), who
        q.evaluate("k => { const a = __vbApp; a.push('note', { edit: Object.assign({}, a.state.notes.find(n => n.id === k)), nedStatus: '', nedAa: false, nedMenu: false }); }", f['id']); q.wait_for_function("() => document.querySelector('.ned figure.natt img')?.naturalWidth === 10"); assert q.locator('.ned .natt-file').inner_text().startswith('a <b> & "list".txt') and not q.locator('.ned .natt-miss').count()
    c.close(); c2.close(); t.close(); print('ok and all of it back in the live app, in the old one and in a new one')

def three(b):
    c, g = live(b); t, h = trial(b); h.evaluate("() => localStorage.setItem('vnext-place', JSON.stringify({ b: 42, c: 3, v: 16 }))"); B = lambda name, **k: h.get_by_role('button', name=name, **k)
    # --- links: the same text gives the same links as in the live app, and nothing that was there before is touched
    TXT = ['John 3:16 ', 'see Rom 8:28-30, 35 and 1 Cor 13:4–7; 14:1.', 'Psalm 23, Ps 119:105; Prov 3:5,6 end', 'Jude 5 and Jude 1:3, Philemon 6.', 'John 3:99 is no verse, nor Hello 3:16 or Mark 17:1', 'At 5:30 PM on March 3, 2026 with Dan 4 friends', 'Gen 1:1-2:3; Matt. 5:3-12; 2 Tim 3:16f', 'Song of Songs 2:4, song 2:4, 1John 4:8, I John 4:8', 'Is 53:5 Is 5 people here', 'Rom. viii. 28 and 1 Pet. ii. 9-10', 'Acts 2:1–3:4, 5:6–9', 'Isaiah 40:31, 41:10 and Heb 4:12, 12:1-2!', '(John 1:1)', 'John 3:16, 4 John 5:1']
    g.evaluate("() => new Promise(r => { const f = () => __vbApp.tdyApi().refs('John 3:99 x').length ? setTimeout(f, 200) : r(); fetch('data/conc/vmap.json').then(() => { __vbApp.xSearchFrom && 0; f(); }); setTimeout(r, 6000); })")
    LV = [[[x['t'], x['q']] for x in g.evaluate("t => __vbApp.tdyApi().refs(t)", s)] for s in TXT]
    B('New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.wait_for_timeout(1500); h.locator('.ned').click()
    for i, s in enumerate(TXT): h.keyboard.type(s) if i < 2 else h.keyboard.insert_text(s); h.keyboard.press('Enter')
    h.get_by_label('Title', exact=True).click(); h.wait_for_timeout(200); GOT = h.evaluate("() => [...document.querySelectorAll('.ned > p')].map(p => [...p.querySelectorAll('span.ref')].map(s => [s.textContent, s.dataset.r]))")
    for s, x, y in zip(TXT, LV, GOT): assert x == y, (s, x, y)
    print('ok', sum(map(len, LV)), 'references link as in the live app')
    h.wait_for_timeout(700); x = next(iter(rows(h).values()))['n']['html']; assert x.startswith('<p><span class="ref" data-r="John 3:16">John 3:16</span>'), x[:200]
    P = h.locator('.ned p'); P.nth(0).click(); h.wait_for_timeout(200); K = h.keyboard; K.press('Home'); [K.press('ArrowRight') for _ in range(8)]; K.press('Backspace'); K.type('1'); assert h.evaluate("() => document.querySelector('.ned p span.ref').dataset.r") == 'John 3:16' # typed back
    K.press('End'); K.press('Backspace'); K.press('Backspace'); K.type('7'); h.wait_for_timeout(80); assert h.evaluate("() => { const s = document.querySelector('.ned p span.ref'); return [s.textContent, s.dataset.r]; }") == ['John 3:17', 'John 3:17']
    K.press('Home'); K.type('x'); h.wait_for_timeout(80); a = h.evaluate("() => document.querySelector('.ned p').innerHTML"); assert 'John 3:17' in a; [K.press('ArrowRight') for _ in range(2)]; K.type('q'); h.wait_for_timeout(80); assert not P.nth(0).locator('span.ref').count(), 'a word that is no reference any more'; K.press('Control+z' if not WEBKIT else 'Control+z'); h.wait_for_timeout(900)
    # tapping a link opens the small drawer
    h.locator('.ned span.ref').nth(3).click(); h.get_by_role('menuitem', name='Open in drawer').click(); h.wait_for_selector('dialog'); shut(h); leave(h)
    box = '<p>See <span class="word" data-k="G0026" data-name="agape">agape</span>, <span class="topic" data-t="grace" data-name="grace">grace</span>, <span class="ent" data-name="Moses" data-id="fp2094">Moses</span>, <span class="ent" data-name="Bethel" data-id="fl1">Bethel</span>, <span class="amb" data-name="John">John</span> and old John 1:1 text</p>'
    J = {'app': 'verbo', 'kind': 'backup', 'v': 1, 'meta': {'notes': [{'id': 'links', 'title': 'links', 'body': 'x', 'html': box, 'kind': 'note', 'tags': [], 'createdAt': 1, 'updatedAt': 2}, {'id': 'tp', 'title': '', 'autoTitle': True, 'body': '', 'html': '<p><br></p>', 'ref': 'John 3:16', 'book': 'John', 'kind': 'verse', 'method': 'Blank', 'tags': [], 'createdAt': 1790000000000, 'updatedAt': 1790000000000}]}}; (tmp / 'links.json').write_text(json.dumps(J)); bring(h, tmp / 'links.json', re.compile('2 notes added')); at(h, 'links')
    for k in ('word', 'topic'): h.locator(f'.ned span.{k}').click(); h.get_by_role('menuitem', name='Open in drawer').click(); h.wait_for_selector('dialog'); shut(h)
    for k in ('Moses', 'Bethel'): h.locator('.ned span.ent', has_text=k).click(); h.get_by_role('menuitem', name='Open in drawer').click(); h.wait_for_selector('dialog'); shut(h)
    h.locator('.ned').focus(); K.press('Control+End'); K.type('! new Mark 1:2 '); said(h); y = rows(h)['links']['n']['html']; assert y == box.replace('</p>', '! new <span class="ref" data-r="Mark 1:2">Mark 1:2</span> </p>'), 'an old line was changed: ' + y; leave(h); print('ok links open, change with their text, and old lines stay')

    # --- templates: all of them, the same HTML as the live app writes
    g.evaluate("""() => { const a = __vbApp, n = { id: 'tp', title: '', body: '', html: '<p><br></p>', ref: 'John 3:16', book: 'John', kind: 'verse', method: 'Blank', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }; a.setState({ notes: [n, ...(a.state.notes || [])] }); a.push('note', { edit: Object.assign({}, n), nedStatus: '', nedAa: false, nedMenu: false }); }"""); g.wait_for_selector('.ned'); g.wait_for_timeout(1500)
    names = g.evaluate("__vbApp.nedTpls().map(t => t.name)"); assert len(names) == 20
    LT = {}
    PLAIN = "h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('span.word,span.topic,span.ent,span.amb').forEach(x => x.replaceWith(...x.childNodes)); d.querySelectorAll('nc-card').forEach(x => x.remove()); d.normalize(); return d.innerHTML; }"
    for n in names: g.evaluate("n => { const a = __vbApp; a.nedApplyTpl(a.nedTpls().find(t => t.name === n)); }", n); g.wait_for_timeout(120); LT[n] = g.evaluate(PLAIN, g.evaluate("__vbApp._nedEl.innerHTML"))
    at(h, 'tp')
    def use(n):
        B(re.compile('^Template: ')).click(); h.wait_for_timeout(300)
        if h.get_by_role('menuitem', name='Change template').count(): h.get_by_role('menuitem', name='Change template').click()
        h.wait_for_selector('dialog')
        h.get_by_label('Search templates').fill(n); h.locator('dialog').get_by_role('button', name=re.compile(re.escape(n))).filter(has=h.get_by_text(n, exact=True)).first.click()
        if n != 'Blank': sheet(h, 'Use template')
        h.wait_for_selector('dialog', state='detached')
    for n in names[1:] + names[:1]:
        use(n); h.wait_for_timeout(620); x = rows(h)['tp']['n']; w = LT[n] if n != 'Blank' else ''; got = h.evaluate(PLAIN, x['html'])
        if n == 'Blank': assert h.locator('.ned').inner_text().strip() == '' and not h.locator('.ned section').count() and h.get_by_label('Title', exact=True).input_value() == ''; continue # an empty note is dealt with when it's closed
        assert got == w, (n, got, w); assert x['method'] == n and x['title'] == n, (n, x['title'])
    print('ok 19 templates and Blank, the same as in the live app')
    # writing stays when the template changes; Undo takes back the template and its name; the headings can go and the writing stays
    use('SOAP'); h.locator('.ned p').nth(1).click(); K.type('God so loved Rom 5:8 '); h.locator('.ned h2', has_text='Prayer').click(); K.press('End'); K.press('Enter'); K.type('Lord, thank you'); said(h); w1 = rows(h)['tp']['n']['html']
    use('Inductive'); h.get_by_text(re.compile('Your writing moved into Inductive')).wait_for(); h.wait_for_timeout(700); x = rows(h)['tp']['n']; assert x['method'] == 'Inductive' and x['title'] == 'Inductive' and 'data-tpl="b:ind"' in x['html'] and 'God so loved <span class="ref" data-r="Rom 5:8">Rom 5:8</span>' in x['html'] and '<h2>Prayer</h2>' in x['html'] and 'Lord, thank you' in x['html'], x['html']
    B('Undo', exact=True).last.click(); h.wait_for_timeout(700); x = rows(h)['tp']['n']; assert x['html'] == w1 and x['method'] == 'SOAP' and x['title'] == 'SOAP', x; B('Redo', exact=True).click()
    B(re.compile('^Template: ')).click(); h.get_by_role('menuitem', name='Remove headings, keep my writing').click(); h.wait_for_timeout(700); x = rows(h)['tp']['n']; assert 'ntpl' not in x['html'] and 'God so loved' in x['html'] and 'Lord, thank you' in x['html'] and '>Observation<' not in x['html'] and x['method'] == 'Blank', x; h.locator('.ned').press('Control+z'); h.wait_for_timeout(700); assert 'data-tpl="b:ind"' in rows(h)['tp']['n']['html']; leave(h); print('ok changing and removing a template keeps the writing')

    # --- a devotion: today's verse and the first favorite, no draft when nothing was written, Finish completes it
    V = g.evaluate("(() => { const a = __vbApp; a.back(); a.dvToday(); return new Promise(r => setTimeout(() => { const e = a.state.edit; r({ ref: e.ref, book: e.book, quote: e.quote, method: e.method, kind: e.kind, html: a._nedEl.innerHTML }); }, 1500)); })()"); n0 = len(rows(h))
    B(re.compile('^Write SOAP')).click(); h.wait_for_selector('.ned'); h.wait_for_timeout(300); assert len(rows(h)) == n0; leave(h); h.get_by_text('Nothing written, so it was not kept').wait_for(); assert len(rows(h)) == n0
    B(re.compile('^Write SOAP')).click(); h.wait_for_selector('.ned'); h.locator('.ned p').first.click(); K.type('A word'); said(h); leave(h); B('Continue').click(); h.wait_for_selector('.ned'); d = next(r['n'] for r in rows(h).values() if r['n']['kind'] == 'dev'); assert {k: d[k] for k in ('ref', 'book', 'quote', 'method', 'kind')} == {k: V[k] for k in ('ref', 'book', 'quote', 'method', 'kind')} and not d.get('completedAt') and d['title'] == d['ref'] and d['id'][0] == 'd', (d, V); assert g.evaluate(PLAIN, V['html']) == d['html'].replace('A word', '<br>').replace('<p data-hint="Write the verse or passage that spoke to you."><br>', '<p data-hint="Write the verse or passage that spoke to you."><br>'), (d['html'], V['html'])
    B('Finish').click(); h.wait_for_selector('.ned', state='detached'); d = rows(h)[d['id']]['n']; assert d['completedAt'] and not B('Continue').count(); B('Devotions').click(); B('New devotion').click(); h.wait_for_selector('.ned'); B('Finish').click(); h.get_by_text(re.compile('Saved as a draft')).wait_for(); print('ok devotions')
    # back in the live app, opened there and still the same
    out = give(h, 'back3.json'); N = {k: r['n'] for k, r in rows(h).items()}; restore(g, out); A = {m['id']: m for m in g.evaluate('__vbApp.state.notes')}; assert set(N) <= set(A)
    for k, n in N.items(): assert tidy(A[k]['html']) == tidy(n['html']) and A[k].get('method') == n.get('method') and A[k].get('completedAt') == n.get('completedAt'), k
    g.evaluate("k => { const a = __vbApp; a.push('note', { edit: Object.assign({}, a.state.notes.find(n => n.id === k)), nedStatus: '', nedAa: false, nedMenu: false }); }", 'tp'); g.wait_for_selector('.ned section.ntpl'); g.wait_for_timeout(1200); assert g.locator('.ned span.ref', has_text='Rom 5:8').count() == 1; c.close()
    # --- accessibility of the new pages and drawers, and the wide screen
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    h.evaluate("() => { location.hash = '#journal'; dispatchEvent(new PopStateEvent('popstate')); }")
    for th in ('eink', 'dark'):
        h.evaluate("t => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t }))", th); h.reload(); h.get_by_role('heading', name='Journal').wait_for(); h.evaluate(AX)
        def ax(w): h.wait_for_timeout(500); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.filter(v => v.id !== 'heading-order' || !v.nodes.every(n => document.querySelector(n.target[0]).closest('.ned'))).map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, w, r)
        ax('journal'); B('Notebooks and folders').click(); ax('notebooks'); B('List', exact=True).click(); ax('folders'); B('New folder').click(); ax('new folder'); shut(h); B('Back to Journal').click(); B('Bring in or save notes').click(); h.locator('dialog input[type=file]').set_input_files({'name': 'x.json', 'mimeType': 'application/json', 'buffer': b'{"app":"verbo","kind":"backup-locked","v":1}'}); h.get_by_text('This backup is locked').wait_for(); ax('locked'); shut(h)
        at(h, 'tp'); ax('note'); B('Add photo, video, voice note or file').click(); ax('add'); shut(h); B(re.compile('^Note date')).click(); ax('date'); shut(h); B('More', exact=True).click(); ax('menu'); h.get_by_role('menuitem', name=re.compile('^(Move to folder|Folder:)')).click(); ax('move'); shut(h); B(re.compile('^Template')).click(); ax('template menu'); h.get_by_role('menuitem', name='Change template').click(); h.get_by_label('Search templates').wait_for(); ax('templates'); h.locator('dialog').get_by_role('button', name=re.compile('Lectio')).first.click(); ax('one template'); h.keyboard.press('Escape'); h.wait_for_selector('dialog', state='detached'); # a template drawer has Back, not a cross, as in the live app
        more(h, 'Delete note'); sheet(h, 'Delete note'); h.wait_for_selector('.ned', state='detached'); B(re.compile('^Recently deleted')).click(); ax('deleted'); B('Restore').first.click(); h.get_by_text('Note restored').wait_for(); h.go_back()
    t.close(); print('ok accessibility')

with sync_playwright() as pw:
    b = launch(pw)
    if PART in ('', '1'):
        # --- notes made by the live app itself: every template, everything the tool bar can do, links, a photo and a drawing
        c, g = live(b)
        n = g.evaluate("""async png => { const a = __vbApp, at = 1790000000000, out = [];
          a.nedTpls().forEach((t, i) => { const e = { id: 'tpl' + i, title: t.name || t.id, ref: 'John 3:16', book: 'John', kind: i % 2 ? 'dev' : 'note', method: 'x', tags: ['c:gold', 't:hope'], createdAt: at + i * 864e5, updatedAt: at + i * 864e5 + 5 }; const box = document.createElement('div'); box.innerHTML = a.nedFill(t.html, e); e.html = box.innerHTML; e.body = a.nedText(box); out.push(e); });
          const add = (id, html, x) => { const box = document.createElement('div'); box.innerHTML = html; out.push(Object.assign({ id, title: id, html: box.innerHTML, body: a.nedText(box), ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], createdAt: at - 9e8, updatedAt: at - 8e8 }, x)); };
          add('rich', '<h1>Big</h1><p>See <span class="ref" data-r="John 3:16">John 3:16</span>&nbsp;and <span data-name="Moses" class="ent" data-id="fp2094">Moses</span> <b>bold <i>both</i></b> <mark class="h-gold">gold <b>x</b></mark><br>next</p><p class="sm">small</p><blockquote>quoted words</blockquote><ul class="chk"><li data-done="0">one</li><li data-done="1">two</li></ul><ol><li>a<ul><li>deep</li></ul></li><li>b</li></ol><hr><p><br></p><h3>Sub</h3><div>in a div</div>');
          add('files', '<p>Before</p><figure class="natt" data-file="ph1" data-kind="img" contenteditable="false"><img alt=""><button type="button" class="natt-x" aria-label="Remove">×</button></figure><figure class="ndraw" data-file="dr1" contenteditable="false"><svg viewBox="0 0 10 10"><path d="M1 1L9 9" stroke="#000"></path></svg></figure><p>After</p>');
          add('odd', 'loose words <b>here</b><p>then a <span class="blink" data-kind="map" data-id="paul1" contenteditable="false"><svg viewBox="0 0 24 24"><path d="M1 1"></path></svg>Paul</span> chip</p><table><tbody><tr><td>a table</td></tr></tbody></table><p style="text-align:center">centre <font color="red">red</font></p><p><span class="nolk">Not John 1:1</span></p>');
          add('old', '', { html: undefined, body: 'Only words\\nand a second line', kind: undefined }); delete out[out.length - 1].html;
          const bin = Uint8Array.from(atob(png), c => c.charCodeAt(0));
          await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const t = q.result.transaction('files', 'readwrite'); t.objectStore('files').put(new File([bin], 'sun.png', { type: 'image/png' }), 'ph1'); t.objectStore('files').put({ strokes: [{ c: 'p0', w: 2, p: [1, 1, 9, 9] }] }, 'dr1'); t.oncomplete = () => { q.result.close(); r(); }; }; });
          a.setState({ notes: out }); await new Promise(r => setTimeout(r, 300)); await a.notesPut(out); return out.length; }""", PNG)
        g.wait_for_timeout(1500)
        with g.expect_download(timeout=30000) as d: g.evaluate("void __vbApp.bkSave()")
        d.value.save_as(tmp / 'live.json'); L = {x['id']: x for x in json.loads((tmp / 'live.json').read_text())['meta']['notes']}; assert len(L) == n >= 24, len(L); print('ok live app made', n, 'notes')

        # --- over: every note arrives whole
        t, h = trial(b); bring(h, tmp / 'live.json', re.compile(f'{n} notes added')); T = rows(h); assert set(T) == set(L)
        for k, x in L.items(): assert {**T[k]['n'], 'html': None} == {**x, 'html': None} and tidy(T[k]['n'].get('html')) == tidy(x.get('html')), (k, x.get('html'), T[k]['n'].get('html'))
        bring(h, tmp / 'live.json', re.compile('already have all')); assert rows(h) == T; print('ok all arrive, twice changes nothing')

        # --- opening and closing a note changes nothing; typing one word at the end changes only that part
        locks = {}
        for k in L:
            h.evaluate("k => { location.hash = '#note-' + k; dispatchEvent(new PopStateEvent('popstate')); }", k); h.wait_for_selector('.ned'); h.wait_for_timeout(120); locks[k] = h.get_by_text(re.compile("can’t be edited in the trial")).count()
            h.get_by_role('button', name='Back to Journal').click(); h.wait_for_selector('.ned', state='detached')
        assert rows(h) == T, 'only looking changed a note'; assert [k for k in locks if locks[k]] == ['odd'], locks; print('ok looking changes nothing, only', [k for k in locks if locks[k]], 'has a locked part')
        CANON = "h => { const d = new DOMParser().parseFromString(h, 'text/html').body; return [d.textContent, [...d.querySelectorAll('*')].map(e => e.tagName + JSON.stringify([...e.attributes].map(a => a.name + '=' + a.value).sort())).sort().join()]; }"
        for k in L:
            h.evaluate("k => { location.hash = '#note-' + k; dispatchEvent(new PopStateEvent('popstate')); }", k); h.wait_for_selector('.ned')
            h.evaluate("() => { const e = document.querySelector('.ned'), v = e.pm, d = v.state.doc; let at = 0; d.descendants((n, p) => { if (n.isTextblock) at = p + 1 + n.content.size; }); v.dispatch(v.state.tr.insertText('ZQX', at)); }")
            h.get_by_text('Saved', exact=True).wait_for(); h.get_by_role('button', name='Back to Journal').click(); h.wait_for_selector('.ned', state='detached')
        U = rows(h)
        for k, x in L.items():
            got = U[k]['n']; assert got['html'].count('ZQX') == 1 and got['updatedAt'] > x['updatedAt'], k
            if 'html' not in x: assert got['body'] == x['body'] + 'ZQX'; continue
            a, z = h.evaluate(CANON, x['html']), h.evaluate(CANON, got['html'].replace('ZQX', '')); a[1] = a[1].replace('BR[],', '').replace(',BR[]', ''); z[1] = z[1].replace('BR[],', '').replace(',BR[]', ''); assert a == z, (k, a, z)
            assert got['body'] == g.evaluate("h => { const d = document.createElement('div'); d.innerHTML = h; return __vbApp.nedText(d); }", got['html']), k
            for f in ('tags', 'ref', 'book', 'kind', 'method', 'createdAt'): assert got.get(f) == x.get(f), (k, f)
        print('ok one word added, nothing else changed, in all', n)

        # --- a photo shows; the live app gets newer: work done here stays, and the newer one comes beside it
        h.evaluate("() => { location.hash = '#note-files'; dispatchEvent(new PopStateEvent('popstate')); }"); h.wait_for_function("() => { const i = document.querySelector('.ned figure img'); return i && i.naturalWidth === 10; }"); assert h.locator('.ned figure.ndraw svg').count() == 1; h.get_by_role('button', name='Back to Journal').click()
        J = json.loads((tmp / 'live.json').read_text()); x = next(m for m in J['meta']['notes'] if m['id'] == 'rich'); x.update(html='<p>Newer in Verbo</p>', body='Newer in Verbo', updatedAt=2000000000000); J['meta']['notes'] = [x]; (tmp / 'newer.json').write_text(json.dumps(J)); bring(h, tmp / 'newer.json', re.compile('1 note you changed here was left'))
        V = rows(h); assert V['rich'] == U['rich'] and any('Newer in Verbo' in r['n']['html'] for r in V.values()); print('ok neither version is lost')

        # --- back: the live app restores the trial's notes and shows the same
        h.get_by_role('button', name='Bring in or save notes').click()
        with h.expect_download() as d: h.get_by_role('button', name=re.compile('^Save the trial')).click()
        d.value.save_as(tmp / 'back.json'); t.close()
        g.evaluate("() => { const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; }")
        g.locator('#qa').set_input_files(str(tmp / 'back.json')); g.wait_for_timeout(2500)
        for _ in range(3):
            x = g.get_by_role('button', name=re.compile('^Restore'))
            if x.count(): x.first.click(); break
            g.wait_for_timeout(700)
        g.wait_for_timeout(6000); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); A = {m['id']: m for m in g.evaluate('__vbApp.state.notes')}
        for k in L: assert 'ZQX' in A[k]['html'] and tidy(A[k]['html']) == tidy(U[k]['n']['html']) and A[k]['tags'] == U[k]['n']['tags'], k
        g.evaluate("""k => { const a = __vbApp; a.push('note', { edit: Object.assign({}, a.state.notes.find(n => n.id === k)), nedStatus: '', nedAa: false, nedMenu: false }); }""", 'rich'); g.wait_for_selector('.ned'); g.wait_for_timeout(1500); assert 'ZQX' in g.locator('.ned').inner_text() and g.locator('.ned ul.chk li').count() == 2; c.close(); print('ok and back into the live app')

        # --- writing: a new note, lists, styles, undo, title, search, delete and undo, a reload, two windows
        t, h = trial(b); h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); e = h.locator('.ned'); e.click(); K = h.keyboard
        H = lambda: [r['n'] for r in h.evaluate(ROWS) if not r.get('gone')]
        K.type('First line'); K.press('Enter'); K.type('[] '); K.type('milk'); K.press('Enter'); K.type('bread'); K.press('Enter'); K.press('Enter'); K.type('- '); K.type('dot'); K.press('Enter'); K.press('Enter'); K.type('The end'); h.get_by_text('Saved', exact=True).wait_for(); h.wait_for_timeout(700)
        x = H()[0]; assert x['html'] == '<p>First line</p><ul class="chk"><li data-done="0">milk</li><li data-done="0">bread</li></ul><ul><li>dot</li></ul><p>The end</p>', x['html']; assert x['title'] == 'First line' and x['autoTitle'] and x['body'] == 'First line\nmilk\nbread\ndot\nThe end', x
        li = h.locator('.ned ul.chk > li').first.bounding_box(); h.mouse.click(li['x'] + 11, li['y'] + 13); h.wait_for_timeout(900); assert 'data-done="1">milk' in H()[0]['html']
        h.locator('.ned').get_by_text('The end').click(); h.get_by_role('button', name='Undo', exact=True).click(); h.wait_for_timeout(900); assert 'data-done="0">milk' in H()[0]['html']; h.get_by_role('button', name='Redo', exact=True).click()
        h.get_by_role('button', name='Text format').click(); h.locator('.ned').get_by_text('The end').click(); K.press('Home'); K.press('Shift+End'); [h.get_by_role('button', name=w, exact=True).click() for w in ('Bold', 'Highlight gold', 'Heading')]; h.wait_for_timeout(900); y = H()[0]['html']; assert re.search(r'<h2>(<mark class="h-gold"><b>|<b><mark class="h-gold">)The end', y), y
        for w, tag in (('Quote', '<blockquote>'), ('Quote', '<h2>'), ('Numbered list', '<ol><li>'), ('Checklist', 'data-done="0"'), ('Body', '<p>')): h.get_by_role('button', name=w, exact=True).last.click(); h.wait_for_timeout(750); y = H()[0]['html']; assert tag in y.split('dot</li></ul>')[1] and 'The end' in y, (w, y)
        h.get_by_label('Title', exact=True).fill('My title'); h.wait_for_timeout(900); assert H()[0]['title'] == 'My title' and not H()[0]['autoTitle']; h.reload(); h.wait_for_selector('.ned'); assert h.get_by_label('Title', exact=True).input_value() == 'My title' and h.locator('.ned ul.chk li[data-done="1"]').count() == 1
        h.get_by_role('button', name='Close', exact=True).click(); h.get_by_role('button', name='Search your journal').click(); h.get_by_role('searchbox', name='Search your journal').fill('bread title'); h.get_by_role('button', name=re.compile('^My title')).wait_for(); h.get_by_role('searchbox', name='Search your journal').fill('nothing like it'); h.get_by_text('Nothing in your journal matches this.').wait_for(); h.get_by_role('searchbox', name='Search your journal').fill('')
        h.get_by_role('button', name=re.compile('^My title')).click(); more(h, 'Delete note'); h.locator('dialog').get_by_role('button', name='Delete note').click(); h.get_by_role('button', name='Undo', exact=True).click(); h.get_by_role('button', name=re.compile('^My title')).wait_for(); print('ok writing')
        # words typed just before the app is closed
        h.get_by_role('button', name=re.compile('^My title')).click(); h.locator('.ned').get_by_text('First line').click(); K.press('End'); K.type(' LATE'); h.reload(); h.wait_for_selector('.ned'); h.wait_for_timeout(600); assert 'LATE' in h.locator('.ned').inner_text(), 'words typed just before closing'
        # the same note in two windows: nothing is thrown away
        h2 = t.new_page(); h2.goto(h.url); h2.wait_for_selector('.ned'); h2.locator('.ned').get_by_text('First line').click(); h2.keyboard.press('End'); h2.keyboard.type(' WINDOW2'); h2.get_by_text('Saved', exact=True).wait_for(); h2.wait_for_timeout(600)
        h.locator('.ned').get_by_text('First line').click(); K.press('End'); K.type(' WINDOW1'); h.wait_for_timeout(1500); al = json.dumps(H()); assert 'WINDOW1' in al and 'WINDOW2' in al and len(H()) == 2, H(); h2.close(); print('ok closing and two windows'); t.close()

        # --- a note from a verse; damaged, locked and wrong files say so; accessibility
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th in ('eink', 'white', 'dark'):
            t, h = trial(b, reduced_motion='reduce'); h.evaluate("t => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t }))", th); h.reload(); h.get_by_role('heading', name='Journal').wait_for(); h.evaluate(AX)
            def ax(w): h.wait_for_timeout(350); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.filter(v => v.id !== 'heading-order' || !v.nodes.every(n => document.querySelector(n.target[0]).closest('.ned'))).map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, w, r)
            ax('empty'); bring(h, tmp / 'live.json', re.compile('notes added')); ax('list')
            h.get_by_role('button', name=re.compile('^rich')).click(); h.wait_for_selector('.ned'); h.get_by_role('button', name='Text format').click(); ax('note'); h.get_by_role('button', name='Back to Journal').click()
            if th == 'eink':
                for name, data, want in (('a.json', '{"app":"verbo","kind":"backup-locked","v":1}', 'is locked'), ('b.json', 'hello', 'isn’t a Verbo backup'), ('c.zip', 'PK\x03\x04 broken', 'is damaged')): (tmp / name).write_text(data); bring(h, tmp / name, re.compile(want))
                assert len(rows(h)) == n
                h.get_by_role('button', name='Read', exact=True).click(); h.wait_for_selector('.verse'); h.wait_for_timeout(4000); h.locator('[data-go="997-4"].t').click(); h.get_by_role('toolbar').get_by_role('button', name='Note', exact=True).click(); h.get_by_label('Your note').fill('Light'); h.get_by_text('Saved', exact=True).wait_for(); assert any(r['n']['ref'] == 'John 1:4' and r['n']['kind'] == 'verse' for r in rows(h).values())
                h.get_by_role('button', name='Full note').click(); h.wait_for_selector('.ned'); assert 'Light' in h.locator('.ned').inner_text(); h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('.verse')
            t.close()
    if PART in ('', '2'): two(b)
    if PART in ('', '3'): three(b)
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
print('ALL OK', flush=True); os._exit(0)
