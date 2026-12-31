"""Writing by hand and drawing in notes, beside the real live app: handwriting and a drawing made by the live app go over in a real backup,
show the same here, are written on with the pens, the eraser, shapes, undo and redo, and go back to the live app, which reads every stroke.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, re, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(t.result); }; }; })"
FILE = "id => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('files').objectStore('files').get(id); t.onsuccess = () => { q.result.close(); r(t.result ?? null); }; }; })"

def live(b, **k):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, accept_downloads=True, **k); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: {} })); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(1200); return c, g
def trial(b, w=390, h=844):
    c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', accept_downloads=True); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); return c, g
def shut(g): g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
def bring(g, path, want): g.get_by_role('button', name='Bring in or save notes').click(); g.locator('dialog input[type=file]').set_input_files(str(path)); g.get_by_text(want).wait_for(timeout=60000); shut(g)
def give(h, name):
    h.get_by_role('button', name='Bring in or save notes').click()
    with h.expect_download() as d: h.get_by_role('button', name=re.compile('^Save the trial')).click()
    d.value.save_as(tmp / name); shut(h); return tmp / name
def restore(g, path):
    g.evaluate("() => { document.getElementById('qa')?.remove(); const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = __vbApp; }")
    g.locator('#qa').set_input_files(str(path))
    for _ in range(12):
        g.wait_for_timeout(600)
        if g.evaluate('!window.__old || window.__old !== window.__vbApp'): break
        x = g.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    g.wait_for_function('window.__vbApp && __vbApp.state.notesReady', timeout=30000); g.wait_for_timeout(1500)
def rows(g): return {r['id']: r for r in g.evaluate(ROWS)}
def at(h, k): h.evaluate("k => { location.hash = '#note-' + k; dispatchEvent(new PopStateEvent('popstate')); }", k); h.wait_for_selector('.ned')
def said(h): h.wait_for_timeout(700); h.get_by_text('Saved', exact=True).wait_for(); h.wait_for_timeout(100)
def stroke(h, sel, pts, i=0):
    box = h.locator(sel).nth(i).bounding_box(); assert box, sel
    h.mouse.move(box['x'] + pts[0][0] * box['width'], box['y'] + pts[0][1] * box['height']); h.mouse.down()
    for x, y in pts[1:]: h.mouse.move(box['x'] + x * box['width'], box['y'] + y * box['height'], steps=6)
    h.mouse.up(); h.wait_for_timeout(120)
STROKES = "f => [...f.querySelectorAll('svg>g:last-of-type>g')].length"

with sync_playwright() as pw:
    b = launch(pw)
    # --- the live app makes a note with handwriting under a heading, and a drawing, with its own functions
    c, g = live(b)
    made = g.evaluate("""async () => { const a = __vbApp, at = Date.now() - 864e5;
      const f = a.nkNew(400, 3, 50); a.nkInk(f).innerHTML = '<g>' + a.nkHtml(f, { k: 'pen', c: 'ref', w: 2.1 }, [[[10, 10, .5], [60, 30, .5], [120, 20, .5]]]) + '</g><g>' + a.nkHtml(f, { k: 'cil', c: 'p3', w: 2.6 }, [[[20, 60, .5], [200, 70, .5]]]) + '</g><g>' + a.nkHtml(f, { k: 'hl', c: 'gold', w: 14 }, [[[30, 90, .5], [300, 95, .5]]]) + '</g>'; f.classList.remove('nink-t'); a.nkSize(f, a.nkRows(f));
      const strokes = [{ t: 'pen', c: 'ref', w: 3, p: [[20, 20, .5], [120, 80, .5], [200, 40, .5]] }, { t: 'marker', c: 'gold', w: 3, p: [[30, 100, .5], [220, 110, .5]] }], svg = a.nedDrawSvg(strokes, 390, 500);
      await new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const t = q.result.transaction('files', 'readwrite'); t.objectStore('files').put({ strokes }, 'nfdraw77'); t.oncomplete = () => r(); }; });
      const html = '<h2>Prayer</h2>' + f.outerHTML + '<p>Typed under it</p><figure class="ndraw" contenteditable="false" data-file="nfdraw77">' + svg + '<button type="button" class="natt-x" data-act="fdel" aria-label="Remove this drawing">\\u00D7</button></figure><p>After</p>';
      const box = document.createElement('div'); box.innerHTML = html; const n = { id: 'ink1', title: 'Ink', body: a.nedText(box), html, ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], createdAt: at, updatedAt: at + 5 };
      a.setState({ notes: [n] }); await new Promise(r => setTimeout(r, 500)); await a.notesPut([n]); return { html, d: [...f.querySelectorAll('path')].map(p => p.getAttribute('d')) }; }""")
    with g.expect_download(timeout=60000) as d: g.evaluate("void __vbApp.bkSave()")
    d.value.save_as(tmp / 'live.json'); c.close()

    # --- the trial shows it as the live app does
    t, h = trial(b); bring(h, tmp / 'live.json', re.compile('1 note added')); at(h, 'ink1')
    F = h.locator('.ned figure.nink'); F.wait_for()
    assert [x.get_attribute('d') for x in F.locator('path').all()] == made['d'], 'handwriting arrives as it was written'
    assert F.evaluate("f => getComputedStyle(f.querySelector('path.k-ref')).stroke") not in ('none', ''), 'the colour of the pen shows'
    assert F.evaluate("f => !!f.querySelector('pattern') && f.querySelector('path[stroke^=\"url(\"]') !== null"), 'the pencil keeps its grain'
    assert F.evaluate("f => getComputedStyle(f).backgroundColor === 'rgba(0, 0, 0, 0)'"), 'handwriting stands on the page, with no box'
    assert h.locator('.ned figure.ndraw:not(.nink) svg').count() == 1
    print('shows as the live app', flush=True)

    # --- writing by hand: a stroke, undo, redo, the eraser, a shape, clearing a piece, and back to typing
    h.get_by_role('button', name='Add photo, video, voice note or file').click(); h.locator('dialog').get_by_role('button', name='Write on the page').click()
    h.wait_for_selector('.ned.inking'); bar = h.get_by_role('toolbar', name='Writing tools'); bar.wait_for()
    P = '.ned.inking figure.nink'; n0 = h.locator(P).first.evaluate(STROKES)
    stroke(h, P, [(.05, .2), (.3, .5), (.6, .3)]); assert h.locator(P).first.evaluate(STROKES) == n0 + 1, 'a finger or a mouse writes'
    bar.get_by_role('button', name='Undo stroke').click(); assert h.locator(P).first.evaluate(STROKES) == n0
    assert not bar.get_by_role('button', name='Redo stroke').is_visible(), 'on a phone the live app has no Redo in the bar'
    stroke(h, P, [(.05, .2), (.3, .5), (.6, .3)]); assert h.locator(P).first.evaluate(STROKES) == n0 + 1
    paths = h.locator(P).first.evaluate("f => f.querySelectorAll('path:not(pattern path)').length")
    bar.get_by_role('button', name='Eraser').click(); stroke(h, P, [(.55, .05), (.55, .38)]) # across the new stroke only
    assert h.locator(P).first.evaluate("f => f.querySelectorAll('path:not(pattern path)').length") != paths, 'the eraser cuts what it rubs'
    bar.get_by_role('button', name='Shapes').click(); h.get_by_role('button', name='Box', exact=True).click(); stroke(h, P, [(.5, .1), (.8, .4)])
    assert h.locator(P).first.evaluate("f => [...f.querySelectorAll('svg>g:last-of-type>g')].some(g => /M[\\d.]+ [\\d.]+l[\\d.]+ 0l0 [\\d.]+l-/.test(g.querySelector('path').getAttribute('d')))"), 'a box is drawn'
    assert h.locator('figure.nink:has(g.nk-on)').count() == 1, 'a new shape is chosen'
    h.locator('[aria-label="Color and thickness"] button').nth(2).click(); assert h.locator('g.nk-on path').first.get_attribute('class') != None
    pens = bar.locator('button[aria-label^="Pen,"]'); pens.first.click()
    stroke(h, P, [(.1, .6), (.4, .7)], i=h.locator(P).count() - 1) # the empty piece at the end gets writing too
    bar.locator('button[aria-label^="Pen,"]').nth(1).click(); assert json.loads(h.evaluate("localStorage.getItem('vnext-dpens')") or '{}').get('i') == 1, 'the pen in use is kept, under the trial\'s own name'
    assert h.evaluate("Object.keys(localStorage).filter(k => /^(verbo|vb)-/.test(k)).length") == 0
    bar.locator('button[aria-label^="Pen,"]').first.click()
    said(h); bar.get_by_role('button', name='Back to typing').click(); h.wait_for_selector('.ned.inking', state='detached'); said(h)
    html = rows(h)['ink1']['n']['html']
    assert 'nink-t' not in html and 'nk-on' not in html, 'empty pieces and the chosen mark are never saved'
    assert all(d in html for d in made['d']), ('the live app\'s writing stays as it was', html[:600])
    assert html.count('<g><path') + html.count('<g class=') > 3, ('new writing is kept', html[:600])
    assert re.search(r'data-n="\d+"', html) and 'viewBox="0 0 400 ' in html
    print('writes by hand', flush=True)

    # --- Drawing: the live app's drawing opens with its strokes, a stroke is added, and a new drawing is made
    h.locator('.ned figure.ndraw:not(.nink)').click(); D = h.get_by_role('dialog', name='Drawing'); D.wait_for()
    stroke(h, 'canvas[aria-label="Drawing area"]', [(.2, .5), (.7, .6)]); D.get_by_role('button', name='Done').click(); D.wait_for(state='detached'); said(h)
    s = h.evaluate(FILE, 'nfdraw77'); assert s and len(s['strokes']) == 3 and s['strokes'][0]['p'][0][:2] == [20, 20], 'the drawing keeps its strokes and gets the new one'
    html = rows(h)['ink1']['n']['html']; assert html.count('data-file="nfdraw77"') == 1 and 'aria-label="Drawing"' in html
    h.get_by_role('button', name='Draw or write by hand').click(); D.wait_for()
    stroke(h, 'canvas[aria-label="Drawing area"]', [(.3, .3), (.5, .5), (.6, .2)]); D.get_by_role('button', name='Done').click(); D.wait_for(state='detached'); said(h)
    ids = re.findall(r'class="ndraw" contenteditable="false" data-file="(nf[a-z0-9]+)"', rows(h)['ink1']['n']['html']); assert len(ids) == 2, ids
    new = [x for x in ids if x != 'nfdraw77'][0]; assert h.evaluate(FILE, new)['strokes'], 'a new drawing is kept in the note'
    print('draws', flush=True)
    h.get_by_role('button', name='Back to Journal').click(); h.wait_for_selector('.ned', state='detached'); h.get_by_role('heading', name='Journal').wait_for()
    out = give(h, 'trial.json'); t.close()

    # --- back in the live app: every stroke and the drawings are there
    c, g = live(b); restore(g, out)
    L = g.evaluate("__vbApp.state.notes.find(n => n.id === 'ink1')"); assert L, 'the note goes back'
    back = g.evaluate("""h => { const a = __vbApp, b = document.createElement('div'); b.innerHTML = h; return [...b.querySelectorAll('figure.nink')].map(f => [...a.nkInk(f).children].length); }""", L['html'])
    assert sum(back) >= 4, back
    got = g.evaluate("id => new Promise(r => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => { const t = q.result.transaction('files').objectStore('files').get(id); t.onsuccess = () => r(t.result); }; })", new)
    assert got and got['strokes'], 'the live app has the new drawing'
    print('goes back to the live app', flush=True); c.close()

    # --- a tablet: Write starts handwriting from the tool bar, and Drawing is under +
    t, h = trial(b, 820, 1180); bring(h, tmp / 'live.json', re.compile('1 note added')); at(h, 'ink1')
    h.get_by_role('button', name='Write by hand on the page').click(); h.wait_for_selector('.ned.inking')
    W = h.get_by_role('toolbar', name='Writing tools'); P = '.ned.inking figure.nink'; n0 = h.locator(P).first.evaluate(STROKES); stroke(h, P, [(.05, .2), (.3, .5)])
    W.get_by_role('button', name='Undo stroke').click(); assert h.locator(P).first.evaluate(STROKES) == n0
    W.get_by_role('button', name='Redo stroke').click(); assert h.locator(P).first.evaluate(STROKES) == n0 + 1
    h.get_by_role('toolbar', name='Writing tools').get_by_role('button', name='Back to typing').click(); h.wait_for_selector('.ned.inking', state='detached')
    h.get_by_role('button', name='Add photo, video, voice note or file').click(); h.locator('dialog').get_by_role('button', name='Drawing').click(); h.get_by_role('dialog', name='Drawing').get_by_role('button', name='Close without saving').click()
    print('tablet', flush=True); t.close()

    left = [e for e in page_errors if not noise(e)]; assert not left, left
print('ALL OK', flush=True); os._exit(0)
