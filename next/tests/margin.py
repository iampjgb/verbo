"""The Margin Bible in the trial, beside the real live app.  VERBO_TEST_ENGINE=webkit for Safari's engine.
A new page is laid out letter for letter as the live app lays it out, writing and rubbing out save the live app's own record, the live app reads that record,
undo and redo, the Clean view, the next chapter, a reload, the center margin, an axe check in the Paper and Dark looks, no coloured edges, and the live app's data left alone."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block')
REC = "k => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const d = q.result; if (!d.objectStoreNames.contains('meta')) { d.close(); return r(null) } const g = d.transaction('meta').objectStore('meta').get(k); g.onsuccess = () => { d.close(); r(g.result ?? null) } } })"
KEYS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const d = q.result; const g = d.transaction('meta').objectStore('meta').getAllKeys(IDBKeyRange.bound('mb/', 'mb0')); g.onsuccess = () => { d.close(); r(g.result) } } })"
LIVE = "async () => ({ ls: Object.keys(localStorage).filter(k => !k.startsWith('vnext-')).sort(), db: indexedDB.databases ? (await indexedDB.databases()).map(d => d.name).filter(n => !n.startsWith('vnext-')).sort() : [] })"
ONE = re.compile(r'(?<![\w-])border-(?:[ltrbsexy]|block|inline)(?:-[\w\[\].%/-]+)?(?![\w-])')

def live_page(b, mb, book, ch, vp=None): # the live app's own Margin Bible: its record for this chapter, and the size of its page
    c = b.new_context(**{**OPT, **({'viewport': vp} if vp else {})}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("m => localStorage.setItem('verbo-mb', JSON.stringify(m))", mb); g.evaluate("([b, c]) => __vbApp.openPassage(b, c)", [book, ch]); g.wait_for_timeout(900)
    g.evaluate("__vbApp.mbOpen()"); g.wait_for_function("__vbApp._mb && __vbApp._mb.rkey && __vbApp._mb.rec && __vbApp._mb.rec.lines.length")
    return c, g, g.evaluate("() => { const m = __vbApp._mb; return { key: m.rkey, lines: m.rec.lines, W: m.W, x0: m.x0 } }")

def trial(b, place, mb=None, theme='eink', vp=None):
    c = b.new_context(**{**OPT, **({'viewport': vp} if vp else {})}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.goto(URL + 'licences.txt'); g.evaluate("([p, mb, th]) => { localStorage.setItem('vnext-place', JSON.stringify(p)); const q = JSON.parse(localStorage.getItem('vnext-prefs') || '{}'); localStorage.setItem('vnext-prefs', JSON.stringify({ ...q, theme: th, ver: 'BSB' })); if (mb) localStorage.setItem('vnext-mb', JSON.stringify(mb)); }", [place, mb, theme])
    g.goto(NEXT + '#margin') # straight on the Margin Bible, with its settings set before the trial starts: the reader would move the place as it scrolls
    g.get_by_role('dialog', name='Margin Bible').wait_for(); g.locator('section[data-page]').first.wait_for(); g.wait_for_selector('#boot', state='detached')
    return c, g

def drag(g, x, y, x2, y2): g.mouse.move(x, y); g.mouse.down(); g.mouse.move((x + x2) / 2, (y + y2) / 2, steps=5); g.mouse.move(x2, y2, steps=5); g.mouse.up(); g.wait_for_timeout(120)
def tool(g, n): g.get_by_role('toolbar', name='Writing tools').get_by_role('button', name=re.compile('^' + n + '(,|$)')).first.click()
def select(g): # the hand's panel: Select several (the live app's lasso)
    T = g.get_by_role('toolbar', name='Writing tools')
    if T.get_by_role('button', name='Selecting several. Tap to stop').count(): return
    if T.get_by_role('button', name='Move the page').get_attribute('aria-pressed') != 'true': tool(g, 'Move the page')
    tool(g, 'Move the page'); g.get_by_role('button', name='Select several').click()
def saved(g, k):
    g.wait_for_timeout(700); return g.evaluate(REC, k)

with sync_playwright() as pw:
    b = launch(pw)
    # --- in the code: no one-sided borders, no colours written into classes
    for p in sorted((R / 'next/src/margin').rglob('*.tsx')):
        t = p.read_text(); assert not ONE.search(t), p; assert not re.search(r'(?:bg|text|border|fill|stroke|ring)-\[(?:#|rgb|hsl)', t), p
    # --- a new page: the same lines, the same page width and the same name as the live app's, for a chapter with headings, in each size, and with the center margin
    for book, ch, bi, mb, tk in (('John', 3, 42, {'side': 'right', 'mw': 128, 'size': 'm', 'set': 1}, 'm'), ('Psalms', 23, 18, {'side': 'left', 'mw': 150, 'size': 'l', 'set': 1}, 'l'), ('Romans', 8, 44, {'side': 'both', 'mw': 100, 'size': 's', 'set': 1}, 's'), ('Genesis', 1, 0, {'side': 'mid', 'sw': 'mid', 'size': 'm', 'set': 1}, 'cm')):
        lc, lg, L = live_page(b, mb, book, ch); lc.close()
        tc, tg = trial(b, {'b': bi, 'c': ch, 'v': 1}, {k: v for k, v in mb.items() if k in ('side', 'mw', 'size')})
        s = tg.locator('section[data-page]').first; w, x0 = float(s.get_attribute('data-w')), float(s.get_attribute('data-x0'))
        k = f'mb/BSB/{tk}/{bi}/{ch}'; assert L['key'] == k, (L['key'], k)
        bx = s.bounding_box(); drag(tg, bx['x'] + bx['width'] * .4, bx['y'] + bx['height'] * .3, bx['x'] + bx['width'] * .7, bx['y'] + bx['height'] * .32)
        r = saved(tg, k); assert r, ('nothing saved', k, tg.evaluate(KEYS))
        assert r['lines'] == L['lines'], (book, ch, 'lines differ', json.dumps(r['lines'])[:600], json.dumps(L['lines'])[:600])
        assert (w, x0) == (L['W'], L['x0']), (book, ch, w, x0, L['W'], L['x0'])
        assert tg.locator('section[data-page]').count() == len(L['lines'])
        print('ok same page', book, ch, tk, len(L['lines']), 'pages', flush=True); tc.close()

    # --- writing, rubbing out, undo and redo, saved in the live app's own shape
    c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}); before = g.evaluate(LIVE); K = 'mb/BSB/m/42/3'
    assert re.match('John 3, page 1', g.locator('section[data-page]').first.get_attribute('aria-label')), g.locator('section[data-page]').first.get_attribute('aria-label')
    s = g.locator('section[data-page]').first; bx = s.bounding_box(); X, Y, W = bx['x'], bx['y'], bx['width']
    tool(g, 'Pen'); drag(g, X + W * .2, Y + 120, X + W * .6, Y + 124); r = saved(g, K)
    pen = r['ink'][0]; assert len(pen) == 1 and pen[0]['t'] == 'pen' and pen[0]['c'] == 'blue' and pen[0]['w'] == 1.2 and len(pen[0]['p']) >= 4 and 'g' not in pen[0], pen # the first of the five pens, as the live app makes it
    tool(g, 'Highlighter'); g.get_by_role('group', name='Color and thickness').get_by_role('button', name='Green').click(); drag(g, X + W * .2, Y + 180, X + W * .7, Y + 180); r = saved(g, K)
    hl = [x for x in r['ink'][0] if x['t'] == 'hl']; assert len(hl) == 1 and hl[0]['c'] == 'green' and hl[0].get('b') == 1 and hl[0]['p'][1] == hl[0]['p'][3] and len(hl[0]['p']) == 4, hl # on whole words, as the live app's span()
    tool(g, 'Underline'); g.get_by_role('group', name='Color and thickness').get_by_role('button', name='Thickness 0.7').click(); drag(g, X + W * .25, Y + 240, X + W * .5, Y + 240); r = saved(g, K)
    ul = [x for x in r['ink'][0] if x['t'] == 'ul']; assert len(ul) == 1 and ul[0]['c'] == 'red' and ul[0]['w'] == 2.8, ul
    pid = pen[0]['i']; tool(g, 'Eraser'); drag(g, X + W * .4, Y + 105, X + W * .4, Y + 140); r = saved(g, K)
    pens = [x for x in r['ink'][0] if x['t'] == 'pen']; assert len(pens) == 2 and pid in r['gone'] and all(x['i'] != pid for x in pens), (pens, r['gone'])
    tool(g, 'Undo'); r = saved(g, K); assert [x['i'] for x in r['ink'][0] if x['t'] == 'pen'] == [pid] and pid not in r['gone'], r['ink'][0]
    g.get_by_role('button', name='Redo', exact=True).click(); r = saved(g, K); assert len([x for x in r['ink'][0] if x['t'] == 'pen']) == 2 and pid in r['gone'] # a phone offers Redo in the message, as the live app does
    tool(g, 'Undo'); r = saved(g, K); n = len(r['ink'][0]); assert n == 3, r['ink'][0]
    # the Move the page tool scrolls and writes nothing
    tool(g, 'Move the page'); drag(g, X + W * .5, Y + 300, X + W * .5, Y + 200); r = saved(g, K); assert len(r['ink'][0]) == n
    # Clean hides the marks, Marked shows them again
    assert g.locator('section[data-page] svg path').count() == 3
    g.get_by_role('button', name='Clean', exact=True).click(); assert g.locator('section[data-page] svg path').count() == 0
    g.get_by_role('button', name='Marked', exact=True).click(); assert g.locator('section[data-page] svg path').count() == 3
    # the live app takes the record as it is
    lc, lg, _ = live_page(b, {'side': 'right', 'set': 1}, 'John', 4)
    ok = lg.evaluate("r => { const c = __vbApp._mb.fns().check(r); return !!c && JSON.stringify(c.ink) === JSON.stringify(r.ink) && JSON.stringify(c.lines) === JSON.stringify(r.lines) && c.ink.flat().length === 3 }", r); assert ok, 'the live app reads the record differently'
    lc.close()
    # the next chapter, then back: the marks are where they were. A reload keeps them
    g.get_by_role('button', name='Next: John 4').click(); g.wait_for_function("() => /John 4/.test(document.querySelector('section[data-page]')?.getAttribute('aria-label') || '')")
    g.wait_for_timeout(600); assert g.locator('section[data-page] svg path').count() == 0
    g.get_by_role('button', name='Back to John 3').click(); g.wait_for_function("() => document.querySelectorAll('section[data-page] svg path').length === 3")
    g.reload(); g.locator('section[data-page]').first.wait_for(); g.wait_for_function("() => document.querySelectorAll('section[data-page] svg path').length === 3")
    # a chapter with writing keeps its margin and its size
    g.get_by_role('button', name=re.compile('Page and margins')).click(); g.get_by_text('You wrote in this chapter').wait_for(); assert g.get_by_role('button', name='Center').count() == 0 and g.get_by_role('slider', name='Size of the words').count() == 0 and g.get_by_role('combobox', name='Font of the words').count() == 0
    g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(400)
    # Close goes back to the reader
    g.get_by_role('button', name='Close Margin Bible').click(); g.wait_for_selector('.verse'); assert g.get_by_role('dialog', name='Margin Bible').count() == 0
    assert g.evaluate(KEYS) == [K], g.evaluate(KEYS)
    assert g.evaluate(LIVE) == before, ('the live app\'s data changed', before, g.evaluate(LIVE))
    print('ok write, rub, undo, clean, next chapter, reload', flush=True); c.close()

    # --- the writing bar: the same tools in the same order as the live app's, on a phone (what fits) and on a wide screen
    SEEN = "() => [...document.querySelectorAll('%s button')].filter(b => b.offsetWidth && b.offsetHeight && getComputedStyle(b).visibility !== 'hidden').map(b => b.getAttribute('aria-label'))"
    for vp in ({'width': 390, 'height': 844}, {'width': 1280, 'height': 800}):
        lc, lg, _ = live_page(b, {'side': 'right', 'set': 1}, 'John', 3, vp); lg.wait_for_timeout(400); want = lg.evaluate(SEEN % '.mb-wb'); lc.close()
        c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}, vp=vp); g.wait_for_timeout(400)
        got = g.evaluate(SEEN % '[role=toolbar][aria-label="Writing tools"]'); assert got == want, (vp, got, want)
        print('ok the same tools', vp['width'], got, flush=True); c.close()
    # --- a phone on its side: the pages as big as the live app's and as many side by side, none under the writing bar, and every stroke lands, to the page's edges,
    # with a mouse and with a finger; a second finger drops the stroke, a touch that ended without a word leaves no dead page, and a phone turned while open still writes where it is touched
    LS = {'width': 844, 'height': 390}; PG = "() => { const r = document.querySelector('%s').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)] }"
    lc, lg, _ = live_page(b, {'side': 'right', 'set': 1}, 'John', 3, LS); lg.wait_for_timeout(400); lw = lg.evaluate(PG % '.mb-pg'); lcols = lg.evaluate("getComputedStyle(document.querySelector('.mb-sheet')).gridTemplateColumns.split(' ').length"); lc.close()
    c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}, vp=LS); g.wait_for_timeout(400); K = 'mb/BSB/m/42/3'
    tw = g.evaluate(PG % 'section[data-page]'); tcols = g.evaluate("getComputedStyle(document.querySelector('section[data-page]').parentElement).gridTemplateColumns.split(' ').length")
    assert abs(tw[0] - lw[0]) <= 2 and tcols == lcols, ('page size on its side', tw, lw, tcols, lcols)
    clear = g.evaluate("""() => { const v = document.querySelector('[role=region][aria-label=Page]'), bar = document.querySelector('[role=toolbar][aria-label="Writing tools"]').getBoundingClientRect(); return { over: v.scrollWidth - v.clientWidth, under: [...document.querySelectorAll('section[data-page]')].filter(s => { const r = s.getBoundingClientRect(); return r.right > bar.left && r.left < bar.right && r.bottom > bar.top && r.top < bar.bottom }).length } }""")
    assert clear['over'] <= 1 and clear['under'] == 0, ('a page under the writing bar, or wider than the screen', clear)
    tool(g, 'Pen'); s = g.locator('section[data-page]').first; n = 0
    def marks(): return sum(len(x) for x in saved(g, K)['ink'])
    def spot(fx, fy): bx = s.bounding_box(); return bx['x'] + bx['width'] * fx, bx['y'] + fy
    for fx in (.03, .25, .5, .75, .97):
        for fy in (40, 150, 250):
            x, y = spot(fx, fy); assert g.evaluate("([x, y]) => !!document.elementFromPoint(x, y)?.closest('section[data-page]')", [x, y]), ('not the page at', fx, fy)
            drag(g, x, y, x + (-14 if fx > .5 else 14), y + 10); n += 1
    got = marks(); assert got == n, ('strokes that did not land', n - got)
    TOUCH = """([id, pts, prim]) => { const e0 = document.elementFromPoint(pts[0][0], pts[0][1]); const f = (t, x, y) => e0.dispatchEvent(new PointerEvent(t, { pointerId: id, pointerType: 'touch', isPrimary: prim, clientX: x, clientY: y, bubbles: true, cancelable: true, buttons: t === 'pointerup' ? 0 : 1, pressure: .5 }));
      f('pointerdown', pts[0][0], pts[0][1]); pts.slice(1, -1).forEach(p => f('pointermove', p[0], p[1])); if (pts.length > 1) f(pts[pts.length - 1][2] || 'pointerup', pts[pts.length - 1][0], pts[pts.length - 1][1]) }"""
    x, y = spot(.4, 200); line = [[x, y], [x + 20, y + 4], [x + 40, y + 8], [x + 60, y + 8]]
    g.evaluate(TOUCH, [21, line, True]); n += 1; assert marks() == n, 'a finger did not write'
    g.evaluate(TOUCH, [22, [[x, y + 30], [x + 30, y + 34, 'pointermove']], True]); g.evaluate(TOUCH, [23, [[x + 80, y + 30]], False])
    g.evaluate("""([x, y]) => { const e0 = document.elementFromPoint(x, y); for (const [t, d] of [['pointermove', 20], ['pointerup', 40]]) e0.dispatchEvent(new PointerEvent(t, { pointerId: 22, pointerType: 'touch', isPrimary: true, clientX: x + d, clientY: y, bubbles: true, cancelable: true })) }""", [x + 30, y + 34])
    assert marks() == n, 'a second finger did not drop the stroke'
    g.evaluate(TOUCH, [24, [[x, y + 60], [x + 30, y + 62, 'pointermove']], True]) # its end never comes
    g.evaluate(TOUCH, [25, line, True]); n += 1; assert marks() == n, 'a touch that ended without a word left the page dead'
    c.close()
    c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}); g.wait_for_timeout(300); tool(g, 'Pen'); g.set_viewport_size(LS); g.wait_for_timeout(600)
    s = g.locator('section[data-page]').first; bx = s.bounding_box(); w0, x00 = float(s.get_attribute('data-w')), float(s.get_attribute('data-x0'))
    drag(g, bx['x'] + bx['width'] * .9, bx['y'] + 60, bx['x'] + bx['width'] * .9 - 20, bx['y'] + 70); p = saved(g, K)['ink'][0][-1]['p']
    assert abs(p[0] - (w0 * .9 - x00)) < 3, ('turned, the stroke landed away from the finger', p[:2], w0 * .9 - x00)
    print('ok a phone on its side: the same size, nothing under the bar, every stroke lands', tw, tcols, flush=True); c.close()
    # the pencil, the pen's panel (kind, thickness, pressure), all colors, docking and folding, on a wide screen
    WIDE = {'width': 1280, 'height': 800}
    c, g = trial(b, {'b': 42, 'c': 7, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}, vp=WIDE); K = 'mb/BSB/m/42/7'
    MB = "() => JSON.parse(localStorage.getItem('vnext-mb'))"
    s = g.locator('section[data-page]').first; bx = s.bounding_box(); X, Y, W = bx['x'], bx['y'], bx['width']
    tool(g, 'Pencil'); drag(g, X + W * .2, Y + 160, X + W * .5, Y + 166); r = saved(g, K); cil = r['ink'][0][-1]; assert cil['t'] == 'pen' and cil.get('g') == 1 and cil['w'] == 2.4 and cil['c'] == 'ink', cil
    assert g.locator('section[data-page] svg pattern').count() >= 1, 'the pencil line has no grain'
    tool(g, 'Pencil') # the pencil in hand: its panel
    k = g.get_by_role('group', name='Kind'); k.wait_for(); assert k.get_by_role('button', name='Pencil').get_attribute('aria-pressed') == 'true'
    sw = g.get_by_role('switch', name='Press harder for a thicker line'); assert sw.get_attribute('aria-checked') == 'true'; sw.click(); assert sw.get_attribute('aria-checked') == 'false' and g.evaluate(MB)['even'] == 1
    k.get_by_role('button', name='Highlighter').click(); m = g.evaluate(MB); assert m['pens'][3]['k'] == 'hl' and m['pens'][3]['w'] == 14 and m['tool'] == 'hl', m['pens']
    k.get_by_role('button', name='Pen', exact=True).click(); m = g.evaluate(MB); assert m['pens'][3]['k'] == 'pen' and m['tool'] == 'pen', m['pens']
    tool(g, 'Pen'); assert g.get_by_role('group', name='Kind').count() == 0 # another pen: the panel closes
    # all colors: a new one takes a place among the six, and the pen in hand writes with it
    row = g.get_by_role('group', name='Color and thickness'); cur = row.get_by_role('button', name=re.compile(', in use. More colors$')); cur.first.click()
    al = g.get_by_role('group', name='All colors'); al.wait_for(); al.get_by_role('button').nth(20).click(); m = g.evaluate(MB); c0 = m['col']['pen']
    assert re.match('^#[0-9a-f]{6}$', c0) and c0 in m['six']['pen'] and m['pens'][m['pn']]['c'] == c0, m
    g.get_by_role('button', name='Done', exact=True).click(); drag(g, X + W * .2, Y + 260, X + W * .5, Y + 262); assert saved(g, K)['ink'][0][-1]['c'] == c0
    # the dots move the bar to the next edge, and it stays there
    T = g.get_by_role('toolbar', name='Writing tools'); assert T.get_attribute('aria-orientation') == 'horizontal'
    T.get_by_role('button', name='Move the tools').click(); assert T.get_attribute('aria-orientation') == 'vertical' and g.evaluate(MB)['dk'] == 'l'
    g.reload(); g.locator('section[data-page]').first.wait_for(); assert g.get_by_role('toolbar', name='Writing tools').get_attribute('aria-orientation') == 'vertical'
    # folded, only the dots, the pen in hand and the button that brings the rest back
    g.get_by_role('button', name='Fold the tools away').click(); seen = g.evaluate(SEEN % '[role=toolbar][aria-label="Writing tools"]')
    assert seen[0] == 'Move the tools' and seen[-1] == 'Show all the tools' and len(seen) == 3, seen
    g.get_by_role('button', name='Show all the tools').click(); assert len(g.evaluate(SEEN % '[role=toolbar][aria-label="Writing tools"]')) > 10
    # the live app takes the pencil line and the new color
    lc, lg, _ = live_page(b, {'side': 'right', 'set': 1}, 'John', 4)
    ok = lg.evaluate("r => { const c = __vbApp._mb.fns().check(r); return !!c && JSON.stringify(c.ink) === JSON.stringify(r.ink) }", saved(g, K)); assert ok, 'the live app reads the pencil differently'; lc.close()
    print('ok pencil, pen panel, colors, dock, fold', flush=True); c.close()
    # the live app's own five pens come over as they were
    c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'pens': [{'k': 'hl', 'c': 'pink', 'w': 20}, {'k': 'pen', 'c': '#2b3a4f', 'w': 3}, {'k': 'cil', 'c': 'red', 'w': 1}, {'k': 'cil', 'c': 'ink', 'w': 2.4}, {'k': 'pen', 'c': 'green', 'w': 8}], 'pn': 1, 'dk': 'r'}, vp=WIDE)
    seen = g.evaluate(SEEN % '[role=toolbar][aria-label="Writing tools"]'); assert seen[2:7] == ['Highlighter, Pink, thickness 5.2', 'Pen, Dark blue, thickness 0.8', 'Pencil, Red, thickness 0.3', 'Pencil, Black, thickness 0.6', 'Pen, Green, thickness 2.1'], seen
    assert g.get_by_role('toolbar', name='Writing tools').get_attribute('aria-orientation') == 'vertical'
    print('ok the live app\'s pens', flush=True); c.close()

    # --- shapes, a typed note, an emoji, a picture, choosing marks and changing them, a blank page, in a record the live app reads
    c, g = trial(b, {'b': 42, 'c': 5, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}); K = 'mb/BSB/m/42/5'
    s = g.locator('section[data-page]').first; bx = s.bounding_box(); X, Y, W = bx['x'], bx['y'], bx['width']
    def ink(): return saved(g, K)['ink'][0]
    g.get_by_role('toolbar', name='Writing tools').get_by_role('button', name='Shapes', exact=True).click(); g.get_by_role('group', name='Shapes').get_by_role('button', name='Box').click()
    assert g.get_by_role('toolbar', name='Writing tools').get_by_role('button', name='Shapes, now Box').count() == 1
    drag(g, X + W * .78, Y + 150, X + W * .92, Y + 230); L1 = ink(); assert len(L1) == 1 and L1[0]['t'] == 'pen' and L1[0]['k'] == 'box' and len(L1[0]['p']) == 4, L1
    tool(g, 'Pen') # the pen again writes freely
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Typed note')).click()
    d = g.get_by_role('dialog', name='New typed note'); d.get_by_role('textbox', name='Words').fill('Born of the Spirit'); d.get_by_role('button', name='Done').click()
    L2 = ink(); tx = [x for x in L2 if x['t'] == 'tx']; assert len(tx) == 1 and tx[0]['m'] == 'Born of the Spirit' and tx[0]['w'] == 14 and tx[0]['p'][0] >= 310, tx
    ch = g.get_by_role('toolbar', name='Change it'); ch.wait_for(); u0 = tx[0]['u']
    ch.get_by_role('button', name='Bigger').click(); t2 = [x for x in ink() if x['t'] == 'tx'][0]; assert t2['u'] > u0 and t2['w'] > 14, t2
    ch.get_by_role('button', name='Remove').click(); assert not [x for x in ink() if x['t'] == 'tx']
    tool(g, 'Undo'); assert [x for x in ink() if x['t'] == 'tx'][0]['m'] == 'Born of the Spirit'
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Emoji')).click(); g.get_by_role('group', name='Emoji').get_by_role('button').first.click()
    em = [x for x in ink() if x.get('e') == 1]; assert len(em) == 1 and em[0]['t'] == 'tx' and em[0]['w'] == 30, em
    g.get_by_role('toolbar', name='Change it').get_by_role('button', name='Done').click()
    # choose the box by drawing around it, turn it and move it
    select(g); g.mouse.move(X + W * .74, Y + 130); g.mouse.down()
    for px, py in ((.96, 130), (.96, 250), (.74, 250), (.74, 132)): g.mouse.move(X + W * px, Y + py, steps=6)
    g.mouse.up(); ch = g.get_by_role('toolbar', name='Change it'); ch.wait_for(); assert ch.get_by_text('1 mark chosen').count() == 1
    b0 = [x for x in ink() if x.get('k') == 'box'][0]; ch.get_by_role('button', name='Turn').click(); b1 = [x for x in ink() if x.get('k') == 'box'][0]; assert b1.get('a') == 15 and b0.get('a') is None, (b0, b1) # a shape keeps its corners and turns by its angle, as in the live app
    drag(g, X + W * .85, Y + 190, X + W * .85, Y + 300); b2 = [x for x in ink() if x.get('k') == 'box'][0]; assert b2['p'][1] > b1['p'][1] + 60, (b1, b2)
    ch.get_by_role('button', name='Done').click()
    # a picture, kept as a file the live app reads
    PNG = bytes.fromhex('89504e470d0a1a0a0000000d4948445200000002000000010806000000f478d4fa0000000d49444154789c63f8cfc0f01f0005000201a0b3e8b40000000049454e44ae426082')
    g.get_by_role('button', name='Add, and page options').click(); g.locator('input[aria-label="Choose a picture"]').set_input_files({'name': 'dove.png', 'mimeType': 'image/png', 'buffer': PNG})
    md = [x for x in ink() if x['t'] == 'md']; assert len(md) == 1 and md[0]['d'] == 'img' and md[0]['f'].startswith('mbf') and md[0]['m'] == 'dove.png', md
    has = g.evaluate("f => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const g = q.result.transaction('files').objectStore('files').get(f); g.onsuccess = () => { q.result.close(); r(!!g.result) } } })", md[0]['f']); assert has, 'the picture was not kept'
    g.locator('section[data-page] img').first.wait_for(); g.get_by_role('toolbar', name='Change it').get_by_role('button', name='Done').click()
    # a blank page after the first, then taken away again
    n0 = g.locator('section[data-page]').count(); g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Blank page')).click()
    g.wait_for_function(f"() => document.querySelectorAll('section[data-page]').length === {n0 + 1}"); r = saved(g, K); assert r['lines'][1] == [] and r['bl'][1] and r['bl'][1]['p'] == 'lines', r['bl']
    tool(g, 'Pen'); bs = g.locator('section[data-page]').nth(1).bounding_box(); drag(g, bs['x'] + 60, bs['y'] + 200, bs['x'] + 200, bs['y'] + 210); r = saved(g, K); assert len(r['ink'][1]) == 1
    rec = r # the live app takes this record: shapes, a typed note, an emoji, a picture and a blank page
    lc, lg, _ = live_page(b, {'side': 'right', 'set': 1}, 'John', 4)
    ok = lg.evaluate("r => { const z = v => Array.isArray(v) ? v.map(z) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, z(v[k])])) : v, j = v => JSON.stringify(z(v)), c = __vbApp._mb.fns().check(r); return !!c && j(c.ink) === j(r.ink) && j(c.bl) === j(r.bl) }", rec); assert ok, 'the live app reads the record differently'
    lc.close()
    g.get_by_role('button', name='Remove this blank page').click(); g.wait_for_function(f"() => document.querySelectorAll('section[data-page]').length === {n0}")
    r = saved(g, K); assert len(r['lines']) == n0 and not any(r['bl']), r['bl']
    tool(g, 'Undo'); g.wait_for_function(f"() => document.querySelectorAll('section[data-page]').length === {n0 + 1}"); assert len(saved(g, K)['ink'][1]) == 1
    # a fresh chapter takes the font and size chosen; its record says so in its name
    g.get_by_role('button', name='Next: John 6').click(); g.wait_for_function("() => /John 6/.test(document.querySelector('section[data-page]')?.getAttribute('aria-label') || '')")
    g.get_by_role('button', name=re.compile('Page and margins')).click(); g.get_by_role('combobox', name='Font of the words').select_option(index=2); g.get_by_role('slider', name='Size of the words').fill('22')
    g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(600)
    s = g.locator('section[data-page]').first; bx = s.bounding_box(); tool(g, 'Pen'); drag(g, bx['x'] + bx['width'] * .2, bx['y'] + 150, bx['x'] + bx['width'] * .5, bx['y'] + 160)
    g.wait_for_timeout(700); ks = g.evaluate(KEYS); assert 'mb/BSB/f2-22-162/42/6' in ks, ks
    # opened at a record and a place, as the pencils in Read, the Journal and Search open it
    g.evaluate("() => { location.hash = '#margin/' + encodeURIComponent('mb/BSB/m/42/5') + '@0,200' }")
    g.wait_for_function("() => /John 5, page 1/.test(document.querySelector('section[data-page]')?.getAttribute('aria-label') || '')")
    g.wait_for_function("() => document.querySelectorAll('section[data-page] img').length === 1")
    print('ok shapes, notes, emoji, picture, choose and change, blank pages, fonts, opened at a place', flush=True); c.close()

    # --- Write big (the live app's bigOpen): a strip to write in with the whole hand, a box on the page where it lands small, moved on, turned, sized
    c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'right', 'mw': 128, 'size': 'm'}); K = 'mb/BSB/m/42/3'
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Write big')).click()
    st = g.get_by_role('img', name='Write here. It lands small in the box on the page.'); st.wait_for(); bxl = g.get_by_role('slider', name=re.compile('^The box the writing lands in')); bxl.wait_for()
    for n in ('Back a little', 'On a little', 'Next line', 'Turn the box a quarter', 'Move this strip. Drag, or use the arrow keys', 'Size of this strip. Drag, or use the arrow keys', 'Done'): assert g.get_by_role('button', name=n).count() == 1, n
    pb = g.locator('section[data-page]').first.bounding_box(); b0 = bxl.bounding_box(); assert b0['x'] > pb['x'] + pb['width'] * .62, ('the box starts in the margin', b0, pb)
    sb = st.bounding_box(); drag(g, sb['x'] + sb['width'] * .1, sb['y'] + sb['height'] * .4, sb['x'] + sb['width'] * .45, sb['y'] + sb['height'] * .6)
    L = saved(g, K)['ink'][0]; assert len(L) == 1 and L[0]['t'] == 'pen', L
    xs, ys = L[0]['p'][0::2], L[0]['p'][1::2]; assert min(xs) >= 310 and max(xs) - min(xs) < 60, ('small, in the right margin', xs)
    g.wait_for_timeout(1200); assert abs(bxl.bounding_box()['x'] - b0['x']) < 2, 'a stroke in the open part leaves the box where it is'
    drag(g, sb['x'] + sb['width'] * .5, sb['y'] + sb['height'] * .3, sb['x'] + sb['width'] * .95, sb['y'] + sb['height'] * .5); g.wait_for_timeout(1400)
    b1 = bxl.bounding_box(); assert b1['x'] > b0['x'] + 3 or b1['y'] > b0['y'] + 3, ('a stroke into the shaded end moves the box on', b0, b1)
    y1 = b1['y']; g.get_by_role('button', name='Next line').click(); g.wait_for_timeout(300); assert bxl.bounding_box()['y'] > y1 + 3, 'Next line goes down'
    x2 = bxl.bounding_box()['x']; g.get_by_role('button', name='Back a little').click(); g.wait_for_timeout(200); g.get_by_role('button', name='On a little').click(); g.wait_for_timeout(200)
    g.get_by_role('button', name='Turn the box a quarter').click(); assert 'rotate(-90deg)' in bxl.get_attribute('style'), bxl.get_attribute('style')
    assert len(saved(g, K)['ink'][0]) == 2; g.get_by_role('button', name='Done').click(); st.wait_for(state='detached'); assert not bxl.count()
    assert g.get_by_role('toolbar', name='Writing tools').get_by_role('button', name='Move the page').get_attribute('aria-pressed') == 'true', 'Done puts the hand in use'
    # full height: the margin as wide as the screen, the verse beside the place above it; Smaller goes back to the strip, and Write big opens full height next time
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Write big')).click(); st.wait_for(); g.get_by_role('button', name='Full height').click()
    fw = g.get_by_role('dialog', name='Write big'); fw.wait_for(); assert not st.count(); fp = fw.get_by_label('Write here. One finger writes, two fingers scroll'); fp.wait_for()
    assert re.match(r'^John 3:\d+', fw.locator('b').first.inner_text()), fw.locator('b').first.inner_text()
    was = {l['i'] for P0 in saved(g, K)['ink'] for l in P0}; fb = fp.bounding_box(); drag(g, fb['x'] + fb['width'] * .2, fb['y'] + fb['height'] * .3, fb['x'] + fb['width'] * .6, fb['y'] + fb['height'] * .34)
    new = [l for P0 in saved(g, K)['ink'] for l in P0 if l['i'] not in was]; assert len(new) == 1 and new[0]['t'] == 'pen', new
    assert min(new[0]['p'][0::2]) >= 322, ('in the right margin', new[0]['p'][:6])
    fw.get_by_role('button', name='Smaller').click(); st.wait_for(); assert not fw.count(); g.get_by_role('button', name='Done').click(); st.wait_for(state='detached')
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Write big')).click(); st.wait_for() # Smaller: the strip again next time
    g.get_by_role('button', name='Full height').click(); fw.wait_for(); g.keyboard.press('Escape'); fw.wait_for(state='detached')
    g.get_by_role('button', name='Add, and page options').click(); g.get_by_role('button', name=re.compile('^Write big')).click(); fw.wait_for(); fw.get_by_role('button', name='Done').click(); fw.wait_for(state='detached')
    assert g.get_by_role('toolbar', name='Writing tools').get_by_role('button', name='Move the page').get_attribute('aria-pressed') == 'true'
    print('ok write big', flush=True); c.close()

    # --- everyone: axe in the Paper and Dark looks, and no coloured edge on the page as the browser draws it
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    EDGE = """() => { const out = []; for (const e of document.querySelectorAll('[role=dialog] *')) { const s = getComputedStyle(e); const w = ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' ? 0 : parseFloat(s['border' + k + 'Width']) || 0); const n = w.filter(x => x > 0).length; if (n && n < 4) out.push(e.tagName + ' ' + w.join(' ')); } return out; }"""
    for th in ('eink', 'dark'):
        c, g = trial(b, {'b': 42, 'c': 3, 'v': 1}, {'side': 'both', 'paper': 'lines'}, th); g.evaluate(AX); g.wait_for_timeout(400)
        for step in ('page', 'options', 'add'):
            if step == 'options': g.get_by_role('button', name=re.compile('Page and margins')).click(); g.wait_for_timeout(500)
            if step == 'add': g.get_by_role('button', name='Close', exact=True).click(); g.get_by_role('button', name='Add, and page options').click(); g.wait_for_timeout(500)
            v = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + (n.any[0]?.message ?? ''))]))"); assert not v, (th, step, v)
            e = g.evaluate(EDGE); assert not e, (th, step, e)
        print('ok axe and edges', th, flush=True); c.close()
    finish(b)
print('ok margin')
