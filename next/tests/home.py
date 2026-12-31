"""Home, the first page of the Library and the round New button beside v3: pictures side by side, and what each part does.  OUT=folder  ONLY=pictures|library|functions  VERBO_TEST_ENGINE=webkit"""
import re
import os; os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from pair import *
ONLY = os.environ.get('ONLY', '')
def btn(g, n, exact=True): return g.get_by_role('button', name=n, exact=exact)
def ls(g, k): return json.loads(g.evaluate('k => localStorage.getItem(k)', k) or 'null')
def home(b, th='eink', size=(390, 844), first=False, **k):
    P = pair(b, th, size, place=('John', 42, 1, 1) if first else ('John', 42, 3, 16), reduced_motion='reduce', **k); (c1, A), (c2, B) = P
    A.evaluate("() => __vbApp.setState({ tab: 'home', stack: [], welcome: %s, toast: null })" % ('true' if first else 'false'))
    B.evaluate("() => { %s location.hash = ''; }" % ('' if first else "localStorage.setItem('vnext-me', '{\"skip\":1}'); localStorage.setItem('vnext-gs', '{\"off\":1}');")); B.reload(); settle(A, 2); settle(B, 4)
    return P
def both(A, B, k, y=0):
    A.evaluate("y => { document.querySelector('.hqx').scrollTop = y }", y); B.evaluate("y => { document.querySelector('main .overflow-y-auto').scrollTop = y }", y); settle(A); settle(B); compare(k, A, B)
def pictures(b):
    for th in ('eink', 'dark'):
        for first in (True, False):
            (c1, A), (c2, B) = home(b, th, first=first); k = f"{th}-{'first' if first else 'home'}"; both(A, B, k)
            if not first: both(A, B, k + '-2', 560); both(A, B, k + '-3', 5000)
            A.locator('.fab').first.click(); btn(B, 'New').click(); settle(A); settle(B); compare(k + '-new', A, B); c1.close(); c2.close()
def library(b):
    for th in ('eink', 'dark'):
        (c1, A), (c2, B) = home(b, th); A.evaluate("() => __vbApp.setState({ tab: 'library', stack: [], toast: null })"); B.evaluate("() => { location.hash = '#library'; dispatchEvent(new PopStateEvent('popstate')); }"); settle(A, 3); settle(B, 3)
        for y in (0, 560, 1080, 1900):
            A.evaluate("y => { document.querySelector('.libpin').closest('.scroll').scrollTop = y }", y); B.evaluate("y => { document.querySelector('main .overflow-y-auto').scrollTop = y }", y); settle(A); settle(B); compare(f'lib-{th}-{y}', A, B)
        for g in (A, B): g.get_by_label('List view').first.click(); settle(g); compare(f'lib-{th}-list', A, B)
        for g in (A, B): btn(g, 'Commentaries').click(); settle(g); g.get_by_role('button', name=re.compile('^Calvin’s Commentaries')).first.click(); settle(g)
        compare(f'lib-{th}-item', A, B); c1.close(); c2.close()
    # what it does
    (c1, A), (c2, g) = home(b); A.close(); g.evaluate("() => { location.hash = '#library'; dispatchEvent(new PopStateEvent('popstate')); }"); settle(g, 3); I = g.get_by_label('Search your library')
    btn(g, 'Commentaries').click(); settle(g); assert ls(g, 'vnext-shelf')['kind'] == 'Commentaries'; g.reload(); settle(g, 4); assert btn(g, 'Commentaries').get_attribute('aria-pressed') == 'true'
    save = btn(g, 'Save Scofield Reference Notes to this phone')
    if save.count(): # a browser that runs the offline worker may have it already
        save.click()
        for _ in range(60):
            settle(g)
            if not btn(g, 'Save Scofield Reference Notes to this phone').count() and not g.get_by_text('…', exact=True).count(): break
    btn(g, 'Saved').click(); settle(g, 2); assert g.get_by_text('Scofield Reference Notes').count(), 'not saved'
    btn(g, 'All').click(); I.fill('zzzz'); settle(g); g.get_by_text('Nothing found').wait_for(); btn(g, 'Clear search').click(); assert I.input_value() == ''
    btn(g, 'My study').click(); settle(g); assert g.get_by_role('region', name='Continue').count() and not g.get_by_role('region', name='Explore').count(); btn(g, 'Tools').click(); settle(g); btn(g, re.compile('^Maps and journeys')).click(); settle(g, 2); assert g.evaluate('location.hash').startswith('#library/maps'); g.go_back(); settle(g, 2)
    btn(g, 'New').click(); settle(g); assert g.get_by_role('menuitem').count() == 6; g.get_by_role('menuitem', name='Add a file').click(); settle(g); g.get_by_role('dialog', name='Add to your library').wait_for()
    # reading a commentary for 20 seconds makes it a day of reading
    g.evaluate("() => { localStorage.setItem('vnext-days', '{\"list\":[]}'); location.hash = '#library/cm/mh/42/3/16'; }"); g.reload(); settle(g, 3); g.clock.run_for(22000); g.wait_for_timeout(300); assert len(ls(g, 'vnext-days')['list']) == 1, ls(g, 'vnext-days'); c1.close(); c2.close(); print('library ok', flush=True)
def functions(b):
    (c1, A), (c2, g) = home(b, first=True); A.close()
    g.get_by_role('region', name='Start reading').wait_for(); btn(g, 'Choose a plan').wait_for(); btn(g, re.compile('^Basic or Pro')).click(); settle(g, 2); g.get_by_role('dialog').first.wait_for(); g.go_back(); settle(g, 2)
    assert not btn(g, re.compile('^Basic or Pro')).count(); btn(g, 'Hide Getting started').click(); settle(g); assert not g.get_by_role('region', name='Getting started').count() and ls(g, 'vnext-me')['skip'] == 1
    # the verse of the day opens its drawer, and the place in reading stays
    at = ls(g, 'vnext-place'); g.locator('.pic button').first.click(); settle(g, 3); assert g.get_by_role('dialog').count() and ls(g, 'vnext-place') == at and not g.evaluate('location.hash'), ls(g, 'vnext-place'); g.keyboard.press('Escape'); settle(g, 2)
    # the devotion: written once, and the second tap opens the same one
    row = lambda: btn(g, re.compile('^Devotion · ')); assert 'Waiting for you' in row().inner_text(); row().click(); settle(g, 4); g.locator('.ned p, .ned div').last.click(); g.keyboard.type('Grace today'); settle(g, 3); one = g.evaluate('location.hash'); assert one.startswith('#note-'), one
    g.go_back(); settle(g, 3); g.get_by_role('navigation', name='Main').get_by_role('button', name=re.compile('^Home')).click(); settle(g, 3); assert 'Pick up where you stopped' in row().inner_text(), row().inner_text(); row().click(); settle(g, 3); assert g.evaluate('location.hash') == one, (one, g.evaluate('location.hash'))
    n = g.evaluate("() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const a = q.result.transaction('notes').objectStore('notes').getAll(); a.onsuccess = () => { q.result.close(); r(a.result.length); }; }; })"); assert n == 1, n
    g.evaluate("() => { location.hash = ''; }"); g.reload(); settle(g, 4)
    # the New button: four things, each to its own place
    N = lambda t: (btn(g, 'New').click(), settle(g), g.get_by_role('menuitem', name=t).click(), settle(g, 3))
    btn(g, 'New').click(); settle(g); assert [x.inner_text() for x in g.get_by_role('menuitem').all()[:4]] == ['Memory verse', 'Reading plan', 'Note', 'Devotion']; g.keyboard.press('Escape'); settle(g, 2); assert not g.get_by_role('menu').count()
    N('Memory verse'); g.get_by_role('dialog', name=re.compile('Memory|verse')).first.wait_for(); g.keyboard.press('Escape'); settle(g, 2)
    N('Reading plan'); g.get_by_role('dialog', name='New reading plan').wait_for(); g.evaluate("() => { location.hash = ''; }"); g.reload(); settle(g, 4)
    N('Note'); assert g.evaluate('location.hash').startswith('#note-n'); g.evaluate("() => { location.hash = ''; }"); g.reload(); settle(g, 4)
    N('Devotion'); assert g.evaluate('location.hash').startswith('#note-') and g.evaluate('location.hash') != one; g.evaluate("() => { location.hash = ''; }"); g.reload(); settle(g, 4)
    # the chapter's people, places and topics
    btn(g, re.compile('^Continue')).or_(btn(g, 'Start')).first.click(); settle(g, 2); g.evaluate("() => { const p = JSON.parse(localStorage.getItem('vnext-place')); localStorage.setItem('vnext-place', JSON.stringify({ ...p, c: 3, v: 16 })); localStorage.setItem('vnext-hl', JSON.stringify({ 'John 3:16': 'gold' })); localStorage.setItem('vnext-plans', JSON.stringify({ list: [{ id: 'john21', start: '2026-12-30', read: {}, remind: { on: false, time: '07:00' } }] })); location.hash = ''; }"); g.reload(); settle(g, 5)
    g.get_by_text('Today’s plan: John 1 · Day 1 of 21').wait_for(); t = g.get_by_role('tab'); assert t.count() == 3, t.all_inner_texts(); btn(g, 'Next tab').click(); settle(g); assert 'Place' in g.get_by_role('tab', selected=True).inner_text(); btn(g, 'Next tab').click(); settle(g); assert btn(g, 'Next tab').is_disabled()
    btn(g, re.compile('^Show all')).click(); settle(g); assert g.get_by_role('dialog').locator('button').count() > 7; g.keyboard.press('Escape'); settle(g, 2); g.get_by_role('tabpanel').locator('button').first.click(); settle(g, 2); g.get_by_role('dialog', name='Topic').wait_for(); g.keyboard.press('Escape'); settle(g, 2)
    btn(g, re.compile('^John 3:16 · Highlight')).click(); settle(g, 2); g.get_by_role('dialog', name='Verse').wait_for(); g.keyboard.press('Escape'); settle(g, 2); btn(g, 'See all').click(); settle(g, 2); assert g.evaluate('location.hash') == '#library/all'; g.get_by_role('heading', name='Notes and marks').wait_for(); g.get_by_role('tab', name=re.compile('^Highlights, 1')).click(); g.get_by_role('button', name=re.compile('^John 3:16 · ')).click(); g.get_by_role('dialog', name='Verse').wait_for(); g.keyboard.press('Escape'); settle(g, 2); g.go_back(); settle(g, 2)
    c1.close(); c2.close(); print('functions ok', flush=True)
with sync_playwright() as pw:
    b = launch(pw)
    for f in (pictures, library, functions):
        if not ONLY or f.__name__ in ONLY.split(','): f(b)
    b.close()
print('page errors', page_errors); os._exit(1 if page_errors else 0)
