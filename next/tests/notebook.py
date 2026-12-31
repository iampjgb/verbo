"""The rest of the live app's handwriting, in the trial and beside the live app: words for handwriting, which Search finds with a picture
of the writing; the notebook look with its covers, paper, turning pages and Pages list; and the tools for the left hand. What is chosen goes
over in a real backup both ways. VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, re, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp()); Path('/tmp/notebook').mkdir(exist_ok=True)
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(t.result); }; }; })"
LIB = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('meta').objectStore('meta').get('lib'); t.onsuccess = () => { q.result.close(); r(t.result ?? null); }; }; })"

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
def more(h, item): h.get_by_role('button', name='More', exact=True).click(); h.get_by_role('menuitem', name=item).click()
def stroke(h, sel, pts, i=0):
    box = h.locator(sel).nth(i).bounding_box(); assert box, sel
    h.mouse.move(box['x'] + pts[0][0] * box['width'], box['y'] + pts[0][1] * box['height']); h.mouse.down()
    for x, y in pts[1:]: h.mouse.move(box['x'] + x * box['width'], box['y'] + y * box['height'], steps=6)
    h.mouse.up(); h.wait_for_timeout(120)
def tx(h): return h.evaluate("parseFloat(document.querySelector('.nbk-on').style.getPropertyValue('--tx'))")

with sync_playwright() as pw:
    b = launch(pw)
    # --- the live app: a notebook folder with a green linen cover, a long note in it, and a newer one with handwriting that has words
    c, g = live(b)
    g.evaluate("""async () => { const a = __vbApp, at = Date.now() - 864e5 * 3;
      a.nfSave([{ id: 'fsermons', n: 'Sermons', p: null, cv: 'g', bp: 'd' }]);
      const f = a.nkNew(400, 3, 50); a.nkInk(f).innerHTML = '<g>' + a.nkHtml(f, { k: 'pen', c: 'ref', w: 2.1 }, [[[10, 10, .5], [60, 30, .5], [120, 20, .5]]]) + '</g>'; f.classList.remove('nink-t'); a.nkSize(f, a.nkRows(f)); f.setAttribute('data-say', 'grace upon grace');
      const long = Array.from({ length: 60 }, (_, i) => '<p>Line ' + (i + 1) + ' of the long sermon notes, written out in full so the notebook has several pages to turn.</p>').join('');
      const mk = (id, title, html, t) => { const box = document.createElement('div'); box.innerHTML = html; return { id, title, body: a.nedText(box), html, ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], fold: 'fsermons', createdAt: t, updatedAt: t + 5 }; };
      const N = [mk('hw1', 'Handwritten', '<p>Before</p>' + f.outerHTML + '<p>After</p>', at + 864e5), mk('long1', 'Long sermon', long, at)];
      a.setState({ notes: N }); await new Promise(r => setTimeout(r, 500)); await a.notesPut(N); return true; }""")
    assert g.evaluate("__vbApp.state.notes.some(n => /data-say=\"grace upon grace\"/.test(n.html))")
    with g.expect_download(timeout=60000) as d: g.evaluate("void __vbApp.bkSave()")
    d.value.save_as(tmp / 'live.json'); c.close()

    # --- words for handwriting: the live app's words come over, are changed in the trial, and Search finds them with a picture
    t, h = trial(b); bring(h, tmp / 'live.json', re.compile('2 notes added')); at(h, 'hw1')
    more(h, 'Words for handwriting'); S = h.get_by_role('dialog', name='Words for handwriting'); S.wait_for()
    assert S.locator('.hwp svg path').count() >= 1, 'the sheet shows a picture of the writing'
    box = S.get_by_role('textbox', name='What piece 1 says'); assert box.input_value() == 'grace upon grace', 'the live app\'s words come over'
    box.fill('peace like a river'); S.get_by_role('button', name='Done').click(); h.wait_for_selector('dialog', state='detached'); said(h)
    html = rows(h)['hw1']['n']['html']; assert 'data-say="peace like a river"' in html and 'grace upon grace' not in html, html[:300]
    h.get_by_role('button', name='Back to Journal').click(); h.get_by_role('heading', name='Journal').wait_for()
    h.evaluate("() => { location.hash = '#search'; dispatchEvent(new PopStateEvent('popstate')); }"); q = h.get_by_role('searchbox'); q.wait_for(); q.fill('river'); h.keyboard.press('Enter')
    hit = h.get_by_role('button', name=re.compile('Handwriting: peace like a river')); hit.first.wait_for(timeout=30000)
    assert hit.first.locator('.hwp svg path').count() >= 1, 'Search shows a picture of the handwriting it found'
    print('words for handwriting', flush=True); t.close()

    # --- the notebook on a tablet held sideways: two pages, the cover of its notebook, turning pages, the next note, Pages, Cover and paper
    t, h = trial(b, 1180, 820); bring(h, tmp / 'live.json', re.compile('2 notes added')); at(h, 'long1')
    h.get_by_role('button', name='Open as a notebook').click(); h.wait_for_selector('.nbk-on .nbk svg'); h.wait_for_timeout(600)
    art = h.inner_html('.nbk'); assert '#4f8066' in art, 'the notebook has the green linen cover of its folder'
    assert '#cf7d7d' in art, 'the note has lined paper, with its margin line'
    assert h.evaluate("localStorage.getItem('vnext-nbk')") == '1', 'the notebook look is kept'
    assert h.get_by_role('button', name='Page 1. Back one page').count() == 1 and h.get_by_role('button', name='Page 2. Next page').count() == 1
    assert h.get_by_role('heading', name='Sermons').count() == 1, 'the notebook is named for its folder'
    h.get_by_role('button', name='Page 2. Next page').click(); h.wait_for_timeout(900)
    assert h.get_by_role('button', name='Page 3. Back one page').count() == 1 and tx(h) > 0, 'the next spread is open'
    assert json.loads(h.evaluate("localStorage.getItem('vnext-nbkp')") or '{}').get('long1') == 1, 'the page is kept for the note'
    h.get_by_role('button', name='Page 3. Back one page').click(); h.wait_for_timeout(900); assert tx(h) == 0
    h.locator('.nbk-title').click(); h.keyboard.press('PageDown'); h.wait_for_timeout(900); assert tx(h) > 0, 'Page Down turns the page'
    for _ in range(12): # to the end of this note, and on to the next one written
        if h.evaluate("location.hash") == '#note-hw1': break
        h.get_by_role('button', name=re.compile('Next page$')).click(); h.wait_for_timeout(800)
    assert h.evaluate("location.hash") == '#note-hw1', 'after the last page comes the next note'
    h.wait_for_selector('.nbk-on .nbk svg'); assert h.get_by_role('button', name='Page 1. Back one page').count() == 1
    more(h, 'Words for handwriting'); S = h.get_by_role('dialog', name='Words for handwriting'); S.get_by_role('textbox', name='What piece 1 says').fill('peace like a river'); S.get_by_role('button', name='Done').click(); h.wait_for_selector('dialog', state='detached'); said(h)
    h.get_by_role('button', name='Pages', exact=True).click(); M = h.get_by_role('menu', name='Pages in Sermons'); M.wait_for()
    assert M.get_by_role('menuitem').count() == 3 and M.get_by_role('menuitem', name=re.compile('^Handwritten')).get_attribute('aria-current') == 'true', 'New page and the notes of this notebook'
    M.get_by_role('menuitem', name=re.compile('^Long sermon')).click(); h.wait_for_function("location.hash === '#note-long1'"); h.wait_for_selector('.nbk-on .nbk svg')
    more(h, 'Cover and paper'); Q = h.get_by_role('dialog', name='Cover and paper'); Q.wait_for()
    assert Q.get_by_role('button', name='Green linen').get_attribute('aria-pressed') == 'true'
    Q.get_by_role('button', name='Black leather').click(); h.wait_for_timeout(500); assert '#303034' in h.inner_html('.nbk')
    Q.get_by_role('button', name='Dotted').click(); said(h)
    assert rows(h)['long1']['n'].get('bp') == 'd', 'the paper is kept with the note'
    f = [x for x in (h.evaluate(LIB) or {}).get('folders', []) if x['id'] == 'fsermons'][0]; assert f.get('cv') == 'k' and f.get('bp') == 'd', ('the cover is kept with the notebook', f)
    h.get_by_role('button', name='Close cover and paper').click()
    more(h, 'Plain look'); h.wait_for_selector('.nbk-on', state='detached'); assert h.evaluate("localStorage.getItem('vnext-nbk')") == '0'
    more(h, 'Notebook look'); h.wait_for_selector('.nbk-on .nbk svg'); h.get_by_role('button', name='Back to Journal').click(); h.get_by_role('heading', name='Journal').wait_for()
    assert h.evaluate("Object.keys(localStorage).filter(k => /^(verbo|vb)-/.test(k)).length") == 0, 'only the trial\'s own names are used'
    out = give(h, 'trial.json'); print('notebook on a tablet', flush=True); t.close()
    B = json.loads(out.read_text()); L = B.get('local', {})
    assert L.get('verbo-nbk') == '1' and 'long1' in json.loads(L.get('verbo-nbkp', '{}')), ('the notebook\'s choices are in the backup, in the live app\'s names', {k: v for k, v in L.items() if 'nb' in k})

    # --- back in the live app: the cover, the paper, the words and the notebook look are there
    c, g = live(b); restore(g, out)
    assert g.evaluate("(__vbApp.nfAll().find(f => f.id === 'fsermons') || {}).cv") == 'k'
    assert g.evaluate("(__vbApp.state.notes.find(n => n.id === 'long1') || {}).bp") == 'd'
    assert g.evaluate("/data-say=\"peace like a river\"/.test((__vbApp.state.notes.find(n => n.id === 'hw1') || {}).html || '')"), 'the live app has the new words'
    assert g.evaluate("__vbApp.lsGet('verbo-nbk')") == 1
    print('goes back to the live app', flush=True); c.close()

    # --- a phone: the notebook is one page, with the tools folded at the bottom and writing on the page
    t, h = trial(b); bring(h, tmp / 'trial.json', re.compile('2 notes added')); at(h, 'hw1'); h.wait_for_selector('.nbk-on .nbk svg')
    assert h.get_by_role('button', name='Page 1. Back one page').count() == 1 and h.get_by_role('button', name='Next page', exact=True).count() == 1
    assert h.get_by_role('button', name='Show all the tools').count() == 1, 'on a phone the tools start folded'
    h.get_by_role('button', name='Write by hand on the page').click(); h.wait_for_selector('.nbk-on .ned.inking')
    W = h.get_by_role('toolbar', name='Writing tools'); W.get_by_role('button', name='Hand: turn pages, no writing').wait_for()
    P = '.ned.inking figure.nink[data-w="436"][data-p="33"]'; h.locator(P).last.wait_for(); k = h.locator(P).count() - 1; bx = h.locator(P).nth(k).bounding_box()
    hit = h.evaluate("([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + '.' + (typeof e.className === 'string' ? e.className : e.className.baseVal) + ' in ' + (e.closest('figure') ? 'figure' : 'no figure') : 'nothing' }", [bx['x'] + .1 * bx['width'], bx['y'] + .3 * bx['height']])
    stroke(h, P, [(.1, .3), (.5, .5), (.8, .4)], i=k); h.screenshot(path='/tmp/notebook/phone.png')
    got = h.locator(P).evaluate_all("L => L.map(f => [f.dataset.n, f.querySelectorAll('svg>g:last-of-type>g').length, Math.round(f.getBoundingClientRect().top)])")
    assert any(x[1] for x in got), ('a stroke on the page of the notebook', bx, hit, got)
    W.get_by_role('button', name='Back to typing').click(); h.wait_for_selector('.ned.inking', state='detached'); said(h)
    html = rows(h)['hw1']['n']['html']; assert 'data-w="436"' in html and 'data-p="33"' in html and 'nink-t' not in html, 'writing in the notebook lies on its lines'
    print('notebook on a phone', flush=True); t.close()

    # --- the left hand: the switch in the Margin Bible, and the tools turn around in notes
    t, h = trial(b, 820, 1180); bring(h, tmp / 'live.json', re.compile('2 notes added'))
    h.evaluate("() => { location.hash = '#margin'; dispatchEvent(new PopStateEvent('popstate')); }"); h.get_by_role('button', name=re.compile('Page and margins')).click()
    sw = h.get_by_role('switch', name='I write with my left hand'); sw.wait_for(); assert sw.get_attribute('aria-checked') == 'false'
    sw.click(); assert sw.get_attribute('aria-checked') == 'true' and json.loads(h.evaluate("localStorage.getItem('vnext-mb')"))['lefty'] == 1
    assert json.loads(h.evaluate("localStorage.getItem('vnext-mb')"))['side'] == 'left', 'the margin moves to the left'
    shut(h); at(h, 'hw1'); h.get_by_role('button', name='Write by hand on the page').click(); h.wait_for_selector('.ned.inking')
    d = h.get_by_role('toolbar', name='Writing tools').evaluate("e => getComputedStyle(e).flexDirection"); assert d == 'row-reverse', ('the tools turn around for the left hand', d)
    print('left hand', flush=True); t.close()

    left = [e for e in page_errors if not noise(e)]; assert not left, left
print('ALL OK', flush=True); os._exit(0)
