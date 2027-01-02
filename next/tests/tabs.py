"""Tabs for any page, as in the live app: the square on every page, the switcher, new, close, pin, Close all, the hold menus,
a tab that comes back where it was, the limit of 8, what is saved, and the live app's open tabs brought over.  VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block')
AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text()

def page(c, hash=''):
    g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.goto(NEXT + hash); g.wait_for_selector('[data-tabsq]'); g.wait_for_timeout(400); return g
SQ = lambda g: g.locator('[data-tabsq]:visible').last
def count(g): return int(SQ(g).inner_text().strip())
def switcher(g): SQ(g).click(); d = g.get_by_role('dialog', name='Tabs'); d.wait_for(); return d
def cards(g): return g.locator('[data-ptid]').evaluate_all("l => l.map(c => [c.querySelector('.truncate').textContent, !!c.querySelector('[title=Pinned]'), c.querySelector('[data-open]').getAttribute('aria-current') === 'true'])")
def done(g): g.get_by_role('button', name='Done', exact=True).click(); g.get_by_role('dialog', name='Tabs').wait_for(state='detached')
def hold(g, loc, ms=700):
    g.wait_for_timeout(60); g.wait_for_function('!document.documentElement.dataset.mv') # while a page slides, a finger reaches nothing
    b = loc.bounding_box(); g.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); g.mouse.down(); g.wait_for_timeout(ms); g.mouse.up(); g.wait_for_timeout(150)
def toast(g, t): g.locator('[role=status]').filter(has_text=t).first.wait_for()
def undo(g): g.locator('button[data-act]').click(); g.wait_for_timeout(200)
def saved(g): return g.evaluate("() => JSON.parse(localStorage.getItem('vnext-tabs') || 'null')")
def axe(g, what):
    if not g.evaluate('!!window.axe'): g.evaluate(AXE)
    g.wait_for_timeout(300); v = g.evaluate("async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160))])")
    assert not v, (what, v)
LIVE_NAMES = "() => Object.keys(localStorage).filter(k => !k.startsWith('vnext-'))"

with sync_playwright() as pw:
    b = launch(pw)

    # --- the live app's switcher and hold menu say the same words
    c = b.new_context(**OPT); g = c.new_page(); g.set_default_timeout(20000); g.add_init_script("localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.pts'); g.evaluate('() => __vbApp.ptOpen()'); g.wait_for_selector('.ptsw')
    live = g.evaluate("() => [document.querySelector('.pth').textContent, document.querySelector('.ptca').textContent, ...[...document.querySelectorAll('.ptbar button')].map(b => b.textContent.trim())]")
    g.evaluate("() => __vbApp.setState({ overlay: null, ptMenu: { lbl: 'Continue', ov: null } })"); g.wait_for_selector('.ptmenu')
    liveHold = g.evaluate("() => [...document.querySelectorAll('.ptmenu button')].map(b => b.textContent.trim())")
    g.evaluate("() => __vbApp.setState({ ptMenu: null, tbMenu: true })"); g.wait_for_selector('.tbmenu')
    liveSq = [t for t in g.evaluate("() => [...document.querySelectorAll('.tbmenu button')].map(b => b.textContent.trim())") if t != 'Two pages side by side'] # the trial has no two pages yet
    c.close()

    c = b.new_context(**OPT); g = page(c)
    # --- the square is the last thing of the header on every page, with the number of tabs
    for h in ['', '#read', '#library', '#search', '#journal', '#player', '#library/maps', '#library/own']:
        g.goto(NEXT + h); g.wait_for_selector('[data-tabsq]'); g.wait_for_timeout(300)
        s = SQ(g); assert s.get_attribute('aria-label') == 'Tabs, 1 open' and count(g) == 1, h
        last = g.evaluate("""() => { const q = [...document.querySelectorAll('[data-tabsq]')].filter(e => e.offsetParent).pop(), r = q.getBoundingClientRect();
          return [...q.parentElement.children].every(e => e === q || !e.offsetParent || e.getBoundingClientRect().right <= r.left + 1) }""")
        assert last, ('not last', h)
    g.goto(NEXT + '#menu/share'); g.get_by_role('region', name='Share Verbo').wait_for(); assert g.get_by_role('region', name='Share Verbo').locator('[data-tabsq]').count() == 1
    g.goto(NEXT); g.wait_for_selector('[data-tabsq]'); g.wait_for_selector('#boot', state='detached'); print('ok square on every page')

    # --- the switcher: words, one card, Done and Escape
    d = switcher(g); here = [d.locator('h2').first.inner_text(), d.get_by_role('button', name='Close all').inner_text(), d.get_by_role('button', name='New tab').inner_text().strip(), d.get_by_role('button', name='Done').inner_text()]
    assert here == live, (here, live)
    assert cards(g) == [['Home', False, True]], cards(g)
    axe(g, 'switcher'); done(g)
    switcher(g); g.keyboard.press('Escape'); g.get_by_role('dialog', name='Tabs').wait_for(state='detached'); print('ok switcher')

    # --- a new tab opens Home; each tab keeps its own page
    g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); assert g.evaluate('location.hash') == '#read'
    switcher(g); g.get_by_role('button', name='New tab').click(); g.get_by_role('dialog', name='Tabs').wait_for(state='detached')
    assert count(g) == 2 and g.evaluate('location.hash') == '', g.evaluate('location.hash')
    g.get_by_role('button', name='Library', exact=True).click(); g.get_by_role('heading', name='Library').wait_for()
    switcher(g); assert [x[0] for x in cards(g)] == ['John 1', 'Library'] and cards(g)[1][2], cards(g)
    g.locator('[data-ptid]').first.get_by_role('button', name=re.compile('^Bible, John 1')).click(); g.wait_for_selector('.verse')
    assert g.evaluate('location.hash') == '#read' and SQ(g).get_attribute('aria-label') == 'Tabs, 2 open'
    switcher(g); g.locator('[data-ptid]').nth(1).get_by_role('button', name=re.compile('^Library, Library')).click(); g.get_by_role('heading', name='Library').wait_for()
    assert g.evaluate('location.hash') == '#library'
    # a tab remembers its passage, version and layout
    t = saved(g); assert t['list'][0]['path'] == 'read' and t['list'][0]['place']['c'] == 1 and t['list'][0]['ver'] == 'BSB', t
    t['list'][0].update(place={'b': 0, 'c': 3, 'v': 15}, ver='KJV', layout='compare'); g.evaluate("t => localStorage.setItem('vnext-tabs', JSON.stringify(t))", t); g.reload(); g.wait_for_selector('[data-tabsq]')
    switcher(g); g.locator('[data-ptid]').first.locator('button[data-open]').click(); g.get_by_role('button', name='Genesis 3, go to a chapter').wait_for()
    g.get_by_role('button', name='Left version, KJV. Change').wait_for(); assert g.evaluate("JSON.parse(localStorage.getItem('vnext-view')).layout") == 'compare'
    g.evaluate("() => localStorage.setItem('vnext-view', JSON.stringify({ layout: 'single' }))"); g.reload(); g.wait_for_selector('.verse') # the rest reads one Bible
    print('ok each tab its own page')

    # --- pin by holding a card, Close all keeps it, Undo
    switcher(g); hold(g, g.locator('[data-ptid]').nth(1).locator('button[data-open]')); toast(g, 'Pinned. It stays when you close all')
    assert cards(g)[1][1] and g.get_by_role('dialog', name='Tabs').count() == 1, cards(g)
    g.get_by_role('button', name='Close all').click(); toast(g, 'Closed all but pinned tabs'); assert [x[0] for x in cards(g)] == ['Library'], cards(g)
    undo(g); assert len(cards(g)) == 2, cards(g)
    hold(g, g.locator('[data-ptid]').nth(1).locator('button[data-open]')); toast(g, 'Unpinned'); assert not cards(g)[1][1]
    # the X, and Undo
    g.locator('[data-ptid]').nth(1).get_by_role('button', name='Close Library').click(); toast(g, 'Closed Library'); assert len(cards(g)) == 1
    undo(g); assert len(cards(g)) == 2
    # a swipe closes a card
    k = g.locator('[data-ptid]').nth(1).locator('button[data-open]').bounding_box(); y = k['y'] + 60
    g.mouse.move(k['x'] + 120, y); g.mouse.down(); [g.mouse.move(k['x'] + 120 - i * 15, y) for i in range(1, 12)]; g.mouse.up(); g.wait_for_timeout(500)
    assert len(cards(g)) == 1 and count(g) == 1, cards(g); toast(g, 'Closed'); undo(g); assert len(cards(g)) == 2
    done(g); print('ok pin, close all, close and undo')

    # --- 8 at most: the oldest tab that isn't pinned makes room, with Undo; all pinned says so
    switcher(g)
    for _ in range(6): g.get_by_role('button', name='New tab').click(); g.get_by_role('dialog', name='Tabs').wait_for(state='detached'); switcher(g)
    assert len(cards(g)) == 8; g.get_by_text('Up to 8 tabs. A new tab closes the oldest one that isn’t pinned.').wait_for()
    g.get_by_role('button', name='New tab').click(); g.locator('[role=status]').filter(has_text=re.compile('^Closed .+ to make room')).first.wait_for(); assert count(g) == 8
    undo(g); assert count(g) == 9, count(g) # Undo brings it back beside the rest, as in the live app
    switcher(g)
    while len(cards(g)) > 1: g.locator('[data-ptid]').last.get_by_role('button', name=re.compile('^Close ')).click(); g.wait_for_timeout(120)
    for i in range(8):
        hold(g, g.locator('[data-ptid]').last.locator('button[data-open]'))
        if i < 7: g.get_by_role('button', name='New tab').click(); g.get_by_role('dialog', name='Tabs').wait_for(state='detached'); switcher(g)
    assert all(x[1] for x in cards(g)) and len(cards(g)) == 8, cards(g)
    g.get_by_role('button', name='New tab').click(); toast(g, 'You have 8 pinned tabs. Unpin one to open more.'); assert len(cards(g)) == 8
    for i in range(8): hold(g, g.locator('[data-ptid]').nth(i).locator('button[data-open]'))
    g.get_by_role('button', name='Close all').click(); assert len(cards(g)) == 1 and not cards(g)[0][1]; done(g)
    print('ok eight at most')

    # --- the hold on the square: New tab, Close this tab, Show all tabs
    hold(g, SQ(g), 650); m = g.get_by_role('menu', name='Tabs'); m.wait_for()
    assert [x.strip() for x in m.get_by_role('menuitem').all_inner_texts()] == liveSq, (m.get_by_role('menuitem').all_inner_texts(), liveSq)
    axe(g, 'square menu')
    m.get_by_role('menuitem', name='New tab').click(); assert count(g) == 2
    hold(g, SQ(g), 650); g.get_by_role('menuitem', name='Close this tab').click(); toast(g, 'Closed'); assert count(g) == 1
    hold(g, SQ(g), 650); g.get_by_role('menuitem', name='Show all tabs').click(); g.get_by_role('dialog', name='Tabs').wait_for(); done(g)
    print('ok square menu')

    # --- touch and hold a button: Open here, Open in new tab, Open in new tab and pin
    g.goto(NEXT); g.wait_for_selector('[data-tabsq]'); g.wait_for_selector('#boot', state='detached'); go = g.get_by_role('button', name=re.compile('^(Continue|Start reading)$'))
    hold(g, go); o = g.get_by_role('dialog', name='Open options'); o.wait_for()
    assert [x.strip() for x in o.get_by_role('button').all_inner_texts()] == liveHold, (o.get_by_role('button').all_inner_texts(), liveHold)
    assert o.locator('p').inner_text() in ('Continue', 'Start reading'); axe(g, 'hold menu')
    assert g.evaluate('location.hash') == '', 'the hold itself opens nothing'
    o.get_by_role('button', name='Open in new tab', exact=True).click(); toast(g, 'Opened in a new tab')
    try: g.wait_for_selector('.verse')
    except Exception: print('NOT OPENED', g.evaluate("() => [location.hash, document.querySelector('[data-tabsq]')?.textContent, (document.querySelector('main')?.innerText || '').slice(0, 300), localStorage.getItem('vnext-tabs')]"), page_errors[-3:], flush=True); raise
    assert count(g) == 2 and g.evaluate('location.hash') == '#read'
    switcher(g); assert [x[0] for x in cards(g)] == ['Home', 'Genesis 3'] and cards(g)[1][2], cards(g); done(g)
    hold(g, g.get_by_role('button', name='Library', exact=True)); g.get_by_role('button', name='Open in new tab and pin').click(); toast(g, 'Opened in a new pinned tab')
    g.get_by_role('heading', name='Library').wait_for(); switcher(g); assert cards(g)[2] == ['Library', True, True], cards(g); done(g)
    hold(g, g.get_by_role('button', name='Search', exact=True)); g.get_by_role('button', name='Open here').click(); g.get_by_role('searchbox', name='Search').wait_for(); assert count(g) == 3
    hold(g, g.get_by_role('button', name='Home', exact=True)); g.get_by_role('dialog', name='Open options').wait_for(); g.keyboard.press('Escape'); g.get_by_role('dialog', name='Open options').wait_for(state='detached'); assert g.evaluate('location.hash') == '#search'
    print('ok hold menu')

    # --- kept after the app is closed, under the trial's own name only
    before = saved(g); g.reload(); g.wait_for_selector('[data-tabsq]'); assert count(g) == 3 and saved(g)['cur'] == before['cur']
    switcher(g); assert [x[0] for x in cards(g)] == ['Home', 'Genesis 3', 'Search'], cards(g) # after a restart a card shows its words
    assert g.evaluate(LIVE_NAMES) == [], g.evaluate(LIVE_NAMES)
    for th in ('dark',):
        g.evaluate("t => { const p = JSON.parse(localStorage.getItem('vnext-prefs') || '{}'); localStorage.setItem('vnext-prefs', JSON.stringify({ ...p, theme: t })) }", th); g.reload(); g.wait_for_selector('[data-tabsq]'); switcher(g); axe(g, 'switcher ' + th); done(g)
    c.close(); print('ok kept')

    # --- the live app's open tabs come over with the rest
    c = b.new_context(**OPT); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800); g.goto('about:blank')
    PT = {'cur': 'b', 'list': [
        {'id': 'a', 'at': 1, 'pin': True, 'snap': {'tab': 'home', 'stack': []}, 'kind': 'Home', 'title': 'Home', 'prev': '', 'ic': '#i-w-grid'},
        {'id': 'b', 'at': 2, 'pin': False, 'snap': {'tab': 'read', 'stack': [], 'book': 'Romans', 'ch': 8, 'ver': 'KJV', 'layout': 'single', 'studyV': 28}, 'kind': 'Bible', 'title': 'Romans 8', 'prev': 'And we know that all things work together', 'chip': 'KJV'},
        {'id': 'c', 'at': 3, 'pin': False, 'snap': {'tab': 'library', 'stack': ['conc']}, 'kind': 'Concordance', 'title': 'Concordance', 'prev': 'Every word'}]}
    g.goto(NEXT + '?seed'); g.evaluate("t => { localStorage.setItem('verbo-ptabs', JSON.stringify(t)); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16 })); }", PT)
    live = g.evaluate("() => localStorage.getItem('verbo-ptabs')")
    g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for()
    g.get_by_role('button', name='Bring in or save notes').click(); g.get_by_role('button', name='Bring over my notes and settings').click()
    g.get_by_text(re.compile('The real Verbo is just as it was.|Nothing was changed')).first.wait_for(timeout=120000)
    said = g.locator('dialog [data-low-panel] [role=status]').inner_text(); assert '3 open tabs came over.' in said, said
    g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
    assert count(g) == 4 and g.evaluate("() => localStorage.getItem('verbo-ptabs')") == live, 'the live app\'s tabs are only read'
    switcher(g); assert cards(g) == [['Home', True, False], ['Romans 8', False, False], ['Library', False, False], ['Journal', False, True]], cards(g) # the page open now stays the open tab
    g.locator('[data-ptid]').nth(1).locator('button[data-open]').click(); g.get_by_role('button', name='Romans 8, go to a chapter').wait_for(); g.get_by_role('button', name='KJV, King James Version, change Bible version').wait_for()
    switcher(g); g.locator('[data-ptid]').nth(2).locator('button[data-open]').click(); g.get_by_role('heading', name='Library').wait_for()
    c.close(); print('ok carried over')

    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left # an empty page between two visits, in Safari's engine
    assert not csp_hits, csp_hits[:4]
    print('all tabs tests passed')
