"""What the Journal does in the trial: groups, filters, cards, what is kept after a reload, the calendar and writing on another day, favorites, a new devotion from a chosen verse, notebooks, moving several notes, a row slid away, and Undo everywhere. Where the live app keeps the same thing, both are asked.
python3 next/tests/journal.py   VERBO_TEST_ENGINE=webkit for Safari's engine"""
import os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
SRC = (Path(__file__).parent / 'journal_look.py').read_text()
MADE, PUT = re.search(r'MADE = """(.*?)"""', SRC, re.S)[1], re.search(r'^PUT = "(.*)"$', SRC, re.M)[1] # the same notes as there
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(Object.fromEntries(t.result.map(x => [x.id, x]))) } } })"
LIB = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('meta').objectStore('meta').get('lib'); t.onsuccess = () => { q.result.close(); r(t.result) } } })"

def run(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila', has_touch=True, reduced_motion='reduce'); L, M = c.new_page(), c.new_page()
    for g in (L, M): g.set_default_timeout(10000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.clock.set_fixed_time(FIXED_DATE)
    L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}")
    L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(600); X = L.evaluate(MADE, L.evaluate('Date.now()'))
    L.evaluate("x => { localStorage.setItem('verbo-folders', JSON.stringify(x.folders)); __vbApp.setState({ nf: null, notes: x.notes, tab: 'notes', stack: [], jnTab: 'all' }) }", X); L.wait_for_timeout(600)
    M.goto(NEXT + '#journal'); H = lambda t: M.get_by_role('heading', name=t, exact=True); H('Journal').wait_for(); M.evaluate(PUT, X); M.reload(); H('Journal').wait_for(); M.wait_for_timeout(700)
    B = lambda n, **k: M.get_by_role('button', name=n, **k).locator('visible=true'); D = lambda n, **k: M.locator('dialog[open]').last.get_by_role('button', name=n, **k); rows = lambda: M.evaluate(ROWS); K = M.keyboard
    def shut(): D('Close', exact=True).click(); M.wait_for_selector('dialog[open]', state='detached')
    def undo(): B('Undo', exact=True).last.click(); M.wait_for_timeout(400)
    def leave(): (B('Back to Journal').or_(B('Close', exact=True))).first.click(); M.wait_for_selector('.ned', state='detached'); M.wait_for_timeout(300)
    # the groups and the lines in them, in the live app and here
    LIVE = "() => [...document.querySelectorAll('.vb .jnl, .vb .jnli, .vb .jnco, .vb .jnh2, .vb .scroll h2')].filter(e => e.offsetParent).map(e => e.innerText.replace(/\\s+/g, ' ').trim())"
    heads = lambda g: [re.sub(r'\s+', ' ', x).strip() for x in g.locator('h2:visible').all_inner_texts()]
    names = lambda: [x.split(',')[0] for x in M.evaluate("() => [...document.querySelectorAll('main button > .sr-only')].filter(e => e.checkVisibility()).map(e => e.textContent)") if re.search(', (devotion|note|margin)', x)]
    assert names() == ['To do this week', 'He gives first', 'Psalms 23:2', 'Sunday sermon on the good shepherd and the sheep who know his voice', 'Creation', 'Be still', 'Old one'], names()
    want = {}
    for t in ('Bible book', 'Tag', 'Folder', 'Template', 'Nothing', 'Date'):
        for g in (L, M): g.get_by_role('button', name=re.compile('^(By |No groups)')).first.click(); g.wait_for_timeout(300); g.get_by_role('button', name=t, exact=True).last.click(); g.locator('[role=dialog]:visible, dialog[open]').last.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(400)
        l, m = [[h for h in heads(g) if re.search(r'\d$', h)] for g in (L, M)]; assert l == m and (t == 'Nothing' or len(m) > 2), (t, l, m); want[t] = m
    print('ok groups as in the live app:', want['Tag'], want['Template'])
    # oldest first and cards are kept after a reload, the filters are not
    B(re.compile('^By date')).click(); D('Oldest first').click(); D('This year').click(); D('Drafts').click(); assert D(re.compile('^Show')).last.inner_text() == 'Show 1'; D('Clear').click(); D('This year').click(); D('hope', exact=True).click(); assert D(re.compile('^Show')).last.inner_text() == 'Show 3'; D(re.compile('^Show')).last.click(); M.wait_for_selector('dialog[open]', state='detached')
    assert names() == ['Creation', 'He gives first', 'To do this week'] and B('Filter · 2').count(), names(); B('Show as cards').click(); M.wait_for_timeout(200); assert names() == ['Creation', 'He gives first', 'To do this week']
    M.reload(); H('Journal').wait_for(); M.wait_for_timeout(600); assert names()[0] == 'Old one' and len(names()) == 7 and B('Filter', exact=True).count() and B('Show as a list').count(), names()
    B('Devotions').click(); M.reload(); H('Journal').wait_for(); M.wait_for_timeout(500); assert B('Devotions').get_attribute('aria-pressed') == 'true' and names() == ['Be still', 'Psalms 23:2', 'He gives first']; B('All', exact=True).click()
    # chosen days: the second tap may be before the first
    B(re.compile('^By date')).click(); D('Newest first').click(); D('Choose dates').click(); D('19 December').click(); D('12 December').click(); assert D(re.compile('^Show')).last.inner_text() == 'Show 3', D(re.compile('^Show')).last.inner_text(); D('Clear').click(); shut(); B('Show as a list').click(); print('ok order, filters, chosen days, cards, and what is kept')
    # search
    B('Search your journal').click(); S = M.get_by_role('searchbox', name='Search your journal'); S.fill('still waters'); M.wait_for_timeout(300); assert names() == ['Psalms 23:2']; S.fill('xyzzy'); M.get_by_text('Nothing in your journal matches this.').wait_for(); B('Search your journal').click(); M.wait_for_timeout(300); assert len(names()) == 7 and not S.count(); print('ok search')
    # a row: Delete on the keyboard, and slid away with a finger; both come back with Undo
    row = lambda n: B(re.compile('^' + n)).first
    row('Creation').focus(); K.press('Delete'); M.wait_for_timeout(500); assert rows()['n3'].get('gone') and 'Creation' not in names(); undo(); assert not rows()['n3'].get('gone') and 'Creation' in names()
    def slide(n, far):
        e = row(n); e.scroll_into_view_if_needed(); r = e.bounding_box(); y = r['y'] + r['height'] / 2; x = r['x'] + r['width'] - 20
        M.evaluate("async ([x, y, to]) => { const e = document.elementFromPoint(x, y), f = (t, x) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, composed: true, pointerId: 7, isPrimary: true, pointerType: 'touch', clientX: x, clientY: y })); const old = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = () => {}; f('pointerdown', x); for (let i = 1; i <= 12; i++) { f('pointermove', x + (to - x) * i / 12); await new Promise(r => setTimeout(r, 20)) } f('pointerup', to); Element.prototype.setPointerCapture = old }", [x, y, x - (330 if far else 100)]); M.wait_for_timeout(500)
    slide('Creation', True); M.wait_for_timeout(400); assert rows()['n3'].get('gone'), 'a long slide deletes'; undo(); assert not rows()['n3'].get('gone')
    slide('Creation', False); assert not rows()['n3'].get('gone'); r = row('To do this week').bounding_box(); M.mouse.click(r['x'] + 40, r['y'] + 20); M.wait_for_timeout(500); assert not M.locator('.ned').count() or leave() is None; print('ok a row deleted with the keyboard and by a slide, with Undo')
    # the calendar: a day before, a note and a devotion written for it, and its dot
    M.goto(NEXT + '#journal'); M.reload(); H('Journal').wait_for(); M.wait_for_timeout(500)
    B('Calendar').click(); H('Calendar').wait_for(); [B('Previous month').click() for _ in range(1)]; B(re.compile('^Tuesday, 3 November, nothing written')).click(); D('New note').click(); M.wait_for_selector('.ned'); M.locator('.ned').click(); K.type('From November'); M.wait_for_timeout(900); n = next(x['n'] for x in rows().values() if 'From November' in (x['n'].get('body') or '')); assert M.evaluate("t => new Date(t).toDateString()", n['date']) == 'Tue Nov 03 2026', n
    M.go_back(); H('Calendar').wait_for(); M.wait_for_timeout(300)
    if not B(re.compile('^Tuesday, 3 November')).count(): B('Previous month').click()
    B(re.compile('^Tuesday, 3 November, 1 note')).click(); D(re.compile('^From November')).wait_for(); M.get_by_text(re.compile('^Written ')).wait_for(); D('New devotion').click(); M.wait_for_selector('.ned'); M.wait_for_timeout(500); M.locator('.ned p').last.click(); K.type('Thank You'); M.wait_for_timeout(900); d = next(x['n'] for x in rows().values() if x['n'].get('kind') == 'dev' and 'Thank You' in (x['n'].get('body') or '')); assert M.evaluate("t => new Date(t).toDateString()", d['date']) == 'Tue Nov 03 2026', d
    M.go_back(); H('Calendar').wait_for(); print('ok the calendar and writing for another day')
    # a new devotion: a verse of one's own, one that isn't there, the favorites and their order
    M.goto(NEXT + '#journal'); M.reload(); H('Journal').wait_for(); M.wait_for_timeout(500); B('Choose another template or verse').click(); D('Choose verse').click(); T = M.get_by_label('Bible verse reference'); before = set(rows())
    for bad in ('John 99:1', 'John 3', 'hello', 'John 3:99', ''): T.fill(bad); D(re.compile('^SOAP')).click(); M.get_by_text(re.compile('^Enter a valid single Bible verse')).wait_for(); assert not M.locator('.ned').count(), bad
    for add in ('Inductive', 'Lectio Divina'):
        if D('Add to favorites: ' + add).count(): D('Add to favorites: ' + add).click(); M.wait_for_timeout(250)
    F = lambda: [x.split(': ')[1] for x in M.evaluate("() => [...document.querySelectorAll('dialog[open] [data-fv] [aria-pressed=true]')].map(e => e.getAttribute('aria-label'))")]; assert F()[:1] == ['SOAP'] and F()[-2:] == ['Inductive', 'Lectio Divina'], F(); was = F()
    D('Move Lectio Divina. Use the arrow keys').focus(); [(K.press('ArrowUp'), M.wait_for_timeout(200)) for _ in was[1:]]; assert F() == ['Lectio Divina', *was[:-1]], F(); assert M.evaluate('document.activeElement.getAttribute("aria-label")') == 'Move Lectio Divina. Use the arrow keys', 'the grip keeps the focus'
    D('Remove from favorites: Inductive').click(); M.wait_for_timeout(300); pins = M.evaluate(LIB)['prefs']['pins']; assert pins[:2] == ['b:lectio', 'b:soap'] and 'b:ind' not in pins, pins
    M.get_by_label('Search templates').fill('prayer'); assert D(re.compile('^Prayer')).count(); M.get_by_label('Search templates').fill('zzz'); M.get_by_text('No matching templates.').wait_for(); M.get_by_label('Search templates').fill('')
    T.fill('John 15:5'); D(re.compile('^Lectio Divina|^LD')).first.click(); M.wait_for_selector('.ned'); M.locator('.ned p').last.click(); K.type('Abide'); M.wait_for_timeout(900); n = next(x['n'] for k, x in rows().items() if k not in before and x['n'].get('kind') == 'dev'); assert n['ref'] == 'John 15:5' and n['method'] == 'Lectio Divina' and n['book'] == 'John', n; leave(); print('ok a devotion from a chosen verse, favorites and their order')
    # notebooks: an empty one opens at a first page, a full one at the note open last; a new one, its cover, the list and covers kept
    B('Notebooks and folders').click(); H('Notebooks').wait_for(); B('New notebook').click(); M.get_by_label('Notebook name').fill('Mark study'); D('Create notebook').click(); M.wait_for_timeout(500); f = next(x for x in M.evaluate(LIB)['folders'] if x['n'] == 'Mark study'); assert f['p'] is None
    B('Options for Mark study').click(); D('Green linen').click(); M.wait_for_timeout(300); assert next(x for x in M.evaluate(LIB)['folders'] if x['id'] == f['id'])['cv'] == 'g'; shut()
    B(re.compile('^Mark study')).first.click(); M.wait_for_selector('.ned'); M.locator('.ned').click(); K.type('First page'); M.wait_for_timeout(900); n = next(x['n'] for x in rows().values() if x['n'].get('body') == 'First page'); assert n['fold'] == f['id'], n; M.go_back(); H('Notebooks').wait_for()
    # several notes moved at once, with Undo
    B('List', exact=True).click(); M.reload(); H('Notebooks').wait_for(); M.wait_for_timeout(400); assert B('List', exact=True).get_attribute('aria-pressed') == 'true'
    B('Select', exact=True).click(); [B(re.compile('^' + t)).first.click() for t in ('To do this week', 'Creation')]; M.get_by_text('2 selected').wait_for(); B('Move', exact=True).click(); D(re.compile('^Church')).click(); D('Move here').click(); M.get_by_text(re.compile('Moved 2 to “Church”')).wait_for(); r = rows(); assert r['n1']['n']['fold'] == r['n3']['n']['fold'] == 'fa'; undo(); M.wait_for_timeout(400); r = rows(); assert not r['n1']['n'].get('fold') and not r['n3']['n'].get('fold')
    # the small menu in a folder: what is made there stays there
    B(re.compile('^Church')).first.click(); H('Church').wait_for(); B('New in Church').click(); M.get_by_role('menuitem').first.wait_for(); K.press('Escape'); M.wait_for_timeout(200); assert not M.get_by_role('menuitem').count(); B('New in Church').click(); M.get_by_role('menuitem', name=re.compile('^Blank note')).click(); M.wait_for_selector('.ned'); M.locator('.ned').click(); K.type('In Church'); M.wait_for_timeout(900); assert next(x['n'] for x in rows().values() if x['n'].get('body') == 'In Church')['fold'] == 'fa'
    M.go_back(); H('Church').wait_for(); M.go_back(); H('Notebooks').wait_for(); B('Back to Journal').click(); H('Journal').wait_for()
    assert not M.evaluate("() => Object.keys(localStorage).filter(k => !k.startsWith('vnext-') && !k.startsWith('verbo-'))"); print('ok notebooks, covers, several notes moved, the menu in a folder')
    c.close()

with sync_playwright() as pw:
    b = launch(pw); run(b); b.close()
errs = [e for e in page_errors if not noise(e)]; assert not errs, errs
print('ok the Journal')
