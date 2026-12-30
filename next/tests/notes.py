"""Notes in the trial, beside the real live app: real notes go over in a real backup, are opened and changed here, and go back.  VERBO_TEST_ENGINE=webkit for Safari's engine."""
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

with sync_playwright() as pw:
    b = launch(pw)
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
    h.evaluate("() => { location.hash = '#note-files'; dispatchEvent(new PopStateEvent('popstate')); }"); h.wait_for_function("() => { const i = document.querySelector('.ned figure img'); return i && i.naturalWidth === 10; }"); assert h.locator('.ned figure svg').count() == 1; h.get_by_role('button', name='Back to Journal').click()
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
    t, h = trial(b); h.get_by_role('button', name='New note').click(); h.wait_for_selector('.ned'); e = h.locator('.ned'); e.click(); K = h.keyboard
    H = lambda: [r['n'] for r in h.evaluate(ROWS) if not r.get('gone')]
    K.type('First line'); K.press('Enter'); K.type('[] '); K.type('milk'); K.press('Enter'); K.type('bread'); K.press('Enter'); K.press('Enter'); K.type('- '); K.type('dot'); K.press('Enter'); K.press('Enter'); K.type('The end'); h.get_by_text('Saved', exact=True).wait_for(); h.wait_for_timeout(700)
    x = H()[0]; assert x['html'] == '<p>First line</p><ul class="chk"><li data-done="0">milk</li><li data-done="0">bread</li></ul><ul><li>dot</li></ul><p>The end</p>', x['html']; assert x['title'] == 'First line' and x['autoTitle'] and x['body'] == 'First line\nmilk\nbread\ndot\nThe end', x
    li = h.locator('.ned ul.chk > li').first.bounding_box(); h.mouse.click(li['x'] + 11, li['y'] + 13); h.wait_for_timeout(900); assert 'data-done="1">milk' in H()[0]['html']
    h.locator('.ned').get_by_text('The end').click(); h.get_by_role('button', name='Undo', exact=True).click(); h.wait_for_timeout(900); assert 'data-done="0">milk' in H()[0]['html']; h.get_by_role('button', name='Redo', exact=True).click()
    h.get_by_role('button', name='Text format').click(); h.locator('.ned').get_by_text('The end').click(); K.press('Home'); K.press('Shift+End'); [h.get_by_role('button', name=w, exact=True).click() for w in ('Bold', 'Highlight gold', 'Heading')]; h.wait_for_timeout(900); y = H()[0]['html']; assert re.search(r'<h2>(<mark class="h-gold"><b>|<b><mark class="h-gold">)The end', y), y
    for w, tag in (('Quote', '<blockquote>'), ('Quote', '<h2>'), ('Numbered list', '<ol><li>'), ('Checklist', 'data-done="0"'), ('Body', '<p>')): h.get_by_role('button', name=w, exact=True).click(); h.wait_for_timeout(750); y = H()[0]['html']; assert tag in y.split('dot</li></ul>')[1] and 'The end' in y, (w, y)
    h.get_by_label('Title').fill('My title'); h.wait_for_timeout(900); assert H()[0]['title'] == 'My title' and not H()[0]['autoTitle']; h.reload(); h.wait_for_selector('.ned'); assert h.get_by_label('Title').input_value() == 'My title' and h.locator('.ned ul.chk li[data-done="1"]').count() == 1
    h.get_by_role('button', name='Close', exact=True).click(); h.get_by_label('Search your notes').fill('bread title'); h.get_by_role('button', name=re.compile('^My title')).wait_for(); h.get_by_label('Search your notes').fill('nothing like it'); h.get_by_text('No notes with').wait_for(); h.get_by_label('Search your notes').fill('')
    h.get_by_role('button', name=re.compile('^My title')).click(); h.get_by_role('button', name='Delete note').click(); h.locator('dialog').get_by_role('button', name='Delete note').click(); h.get_by_role('button', name='Undo', exact=True).click(); h.get_by_role('button', name=re.compile('^My title')).wait_for(); print('ok writing')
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
            h.get_by_role('button', name='Read', exact=True).click(); h.wait_for_selector('.verse'); h.wait_for_timeout(4000); h.locator('[data-go="997-4"].t').click(); h.get_by_role('button', name='Write a note').click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); h.keyboard.type('Light'); h.get_by_text('Saved', exact=True).wait_for(); assert any(r['n']['ref'] == 'John 1:4' and r['n']['kind'] == 'verse' for r in rows(h).values())
            h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('.verse')
        t.close()
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
print('ALL OK', flush=True); os._exit(0)
