"""Split view of the reader, beside the live app: pictures, words and what each part does.  python3 next/tests/reader_split.py  (after npm run build)
The Bible above turns pages (the owner's wish of December 30, 2026; v3 scrolls there): the pictures compare the page the trial shows with the same part of v3.
ONLY=pictures, ONLY=pages or ONLY=functions runs one part; LOOK=dark-1280 only that look; OUT=folder keeps the pictures, v3 at the left; VERBO_TEST_ENGINE=webkit runs Safari's engine."""
import re
from pair import *
from reader_compare import PAGE
PAGE = PAGE.replace("!e.matches('[role=toolbar]')", "!e.matches('[role=toolbar],[role=separator]')") # the divider of the wide form stands beside the text, not over it
ONLY = os.environ.get('ONLY', ''); LOOK = os.environ.get('LOOK', ''); J3 = 999 # John 3
NOTE = {'id': 'splitnote', 'title': 'Loved', 'body': 'He gave his Son.', 'html': '<p>He gave his Son.</p>', 'ref': 'John 3:16', 'book': 'John', 'kind': 'verse', 'method': 'Verse note', 'tags': [], 'createdAt': 1, 'updatedAt': 5}
COMMS = ['comm:otn', 'comm:mhc', 'comm', 'comm:jfb', 'comm:cla', 'comm:cal', 'comm:kd', 'comm:tdv', 'comm:bar', 'comm:cat', 'comm:sco']
RES = COMMS + ['guide', 'notes', 'ver:KJV', 'ver:ASD', 'ver:GRK', 'par:Mark|1|4|1|8']
BLANK = URL + 'licences.txt' # leaves the app, so that what is saved is read again; about:blank has no saved data at all, and the app's scripts trip over that
PANE = '[data-split] [role=region]'
# the live app says things at the bottom by itself (saved for offline use, a hint about Journal): the trial has no such words, so they are hidden
QUIET = "() => { const s = document.createElement('style'); s.textContent = '.vb>[role=status], .vb>[style*=\"140px\"] { visibility: hidden !important }'; document.head.append(s); }"
def split(b, res='comm', v3=(), **k): # v3: more of the live app's own state
    (c1, A), (c2, B) = pair(b, view={'layout': 'split', 'res': res, **k.pop('view', {})}, **k)
    B.evaluate("n => localStorage.setItem('vnext-draft-' + n.id, JSON.stringify({ n }))", NOTE); B.reload(); B.wait_for_selector('[data-split]'); settle(B, 2) # a draft is taken in as a note at the start
    A.evaluate("([r, n, x]) => { const a = __vbApp; a.setState({ notes: [n], layout: 'split', spRes: r, spAt: null, spLink: !r.startsWith('par:'), ...x }); }", [res, NOTE, dict(v3)]); A.evaluate(QUIET); settle(A, 3); return c1, A, c2, B
def close(*c): [x.close() for x in c]
# what the page of the trial shows: the first line's verse, and its place under the top of the pane
FIRST = "() => { const p = document.querySelector('[data-paged]'), t = p.getBoundingClientRect().top; for (const e of p.querySelectorAll('[data-at]')) { const r = e.getBoundingClientRect(); if (r.bottom > t + 12) return [e.id, r.top - t]; } }"
def same_part(A, B):
    """v3 is brought to the page that the trial shows, and what stands above and below that page is hidden there: the trial shows whole lines only, v3 cuts them"""
    A.evaluate("() => { const e = __vbApp._top.firstElementChild; e.style.clipPath = ''; e.style.marginTop = ''; }")
    q = B.evaluate("() => { const p = document.querySelector('[data-paged]'), b = p.firstElementChild, t = p.getBoundingClientRect().top, m = [...b.style.clipPath.matchAll(/px ([-\\d.]+)px/g)].map(x => +x[1]), r = b.getBoundingClientRect(), e = document.getElementById('v999-16').getBoundingClientRect().top - t; return [e, r.top + Math.min(...m) - t, r.top + Math.max(...m) - t]; }"); assert 0 <= q[0] <= 3, q
    A.evaluate("([y]) => { const p = __vbApp._top, e = p.querySelector('.verse[data-v=\"16\"]'), at = () => e.getBoundingClientRect().top - p.getBoundingClientRect().top; p.scrollTop += at() - y; p.firstElementChild.style.marginTop = (y - at()) + 'px'; }", q); settle(A, 2)
    A.evaluate("([y, a, z]) => { const p = __vbApp._top, b = p.firstElementChild, t = p.getBoundingClientRect().top, e = p.querySelector('.verse[data-v=\"16\"]'); b.style.marginTop = (parseFloat(b.style.marginTop) + y - (e.getBoundingClientRect().top - t)) + 'px'; const r = b.getBoundingClientRect(); b.style.clipPath = `inset(${a - (r.top - t)}px -20px ${r.bottom - t - z}px -20px)`; __vbApp.spResync(); }", q); settle(A); settle(B)
def choose(A, B, r):
    A.evaluate("r => { __vbApp.setState({ spRes: r, spAt: null, spLink: !r.startsWith('par:') }); setTimeout(() => __vbApp.spResync(), 60); }", r); settle(A, 3)
    B.evaluate("r => { const v = JSON.parse(localStorage.getItem('vnext-view')); const n = JSON.stringify({ ...v, res: r, link: !r.startsWith('par:') }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", r); settle(B, 3)
WORDS = "s => document.querySelector(s).innerText.replace(/[\\s\\u2060]+/g, ' ').trim()"
LINKS = "s => [...document.querySelectorAll(s + ' :is(a.uref, a.uent, a.uw, a.uword)')].filter(a => a.className !== 'uw' || /[^\\x00-\\x7f]/.test(a.textContent)).map(a => a.className.slice(0, 2) + ' ' + a.textContent)"
view = lambda B: B.evaluate("() => JSON.parse(localStorage.getItem('vnext-view'))")
state = lambda B: B.locator('[data-split]').get_attribute('data-split')
label = lambda B: B.locator('[data-reader] + div').inner_text()
# in the single reader, whose pages are columns: is this verse on the page that shows
def shown_on(B, k): return B.evaluate("k => { const s = document.querySelector('[data-reader]').getBoundingClientRect(); return [...document.getElementById(k).getClientRects(), ...document.getElementById(k).querySelector('.t').getClientRects()].some(q => q.left >= s.left - 10 && q.left < s.right && q.bottom > s.top + 57 && q.top < s.bottom); }", k)
def height(B, h): B.evaluate("h => { const n = JSON.stringify({ ...JSON.parse(localStorage.getItem('vnext-view')), h, tuck: false }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", h); settle(B, 1)
def tops(A, B): return A.evaluate("() => document.querySelector('.spbar').getBoundingClientRect().top"), B.evaluate("() => document.querySelector('[data-reader] + div').getBoundingClientRect().top")
def drag(p, sel, dx, dy):
    r = p.locator(sel).first.bounding_box(); x, y = r['x'] + r['width'] / 2, r['y'] + min(r['height'] / 2, 10); p.mouse.move(x, y); p.mouse.down()
    n = max(8, abs(dy) // 4) # small steps: a mouse that jumps off the bar is lost, there and here; a finger isn't
    for k in range(1, n + 1): p.mouse.move(x + dx * k / n, y + dy * k / n)
    p.mouse.up(); settle(p, 2)
worst = {}

with sync_playwright() as pw:
    b = launch(pw)
    if ONLY in ('', 'pictures'):
        # --- pictures of every choice, in two looks and on a wide screen. What differs is printed; more than the limit fails
        for look, size in (('eink', (390, 844)), ('dark', (390, 844)), ('eink', (1280, 800)), ('dark', (1280, 800))):
            w, h = size
            if LOOK and LOOK != f'{look}-{w}': continue
            clip = (0, 57, w, 719) if w < 1000 else (92, 57, w - 92, h - 57)
            c1, A, c2, B = split(b, theme=look, size=size, reduced_motion='reduce')
            for r in RES:
                choose(A, B, r); same_part(A, B); n = f"{look}-{w}-{re.sub('[:|]', '_', r)}"
                worst[n] = compare(n, A, B, clip)
                a, t = A.evaluate(WORDS, '.spbot'), B.evaluate(WORDS, PANE); a, t = [x.replace('Judæa', 'Judea') if r == 'ver:KJV' else x for x in (a, t)] # John 3 in the KJV: the live app has a second copy of it, spelled Judea
                assert a == t, (r, next((a[max(0, k - 60):k + 60], t[max(0, k - 60):k + 60]) for k in range(max(len(a), len(t))) if a[k:k + 1] != t[k:k + 1]))
                if look == 'eink' and w < 1000 and r in COMMS:
                    x, y = A.evaluate(LINKS, '.spbot'), B.evaluate(LINKS, PANE); print('  links', r, len(x), len(y), 'same' if x == y else ''); assert x == y, (r, [z for z in zip(x, y) if z[0] != z[1]][:3])
            choose(A, B, 'comm:jfb'); same_part(A, B); B.get_by_role('button', name=re.compile('^Choose what shows below')).click(); A.evaluate("__vbApp.setState({ overlay: 'spres' })"); settle(A, 2); settle(B, 2)
            a, t = A.evaluate(WORDS, '.sheet'), B.evaluate(WORDS, 'dialog'); assert a == t, (a, t)
            worst[f'{look}-{w}-sheet'] = compare(f'{look}-{w}-sheet', A, B, (0, 169, w, h - 169) if w < 1000 else (376, 169, 610, h - 169)); B.keyboard.press('Escape'); A.evaluate("__vbApp.setState({ overlay: null })"); settle(A); settle(B)
            for n, st, vw in (('unlinked', {'spLink': False}, None),) + ((('third', {'spFrac': 1 / 3, 'spLink': True}, 1 / 3), ('thirds', {'spFrac': 2 / 3}, 2 / 3), ('tucked', {'spTuck': True}, 0)) if w < 1000 else ()):
                A.evaluate("x => __vbApp.setState(x)", st); settle(A, 2)
                if n == 'unlinked': B.get_by_role('switch').click(); settle(B, 4)
                else: B.evaluate("([h, l]) => { const v = JSON.parse(localStorage.getItem('vnext-view')), n = JSON.stringify({ ...v, link: true, ...(h ? { h } : { tuck: true }) }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", [vw, 1]); settle(B, 2)
                same_part(A, B); worst[f'{look}-{w}-{n}'] = compare(f'{look}-{w}-{n}', A, B, clip)
            close(c1, c2)
        # ver_KJV: v3's built-in John 3 says Judea in verse 22, and the Bible's own file, which the trial reads, says Judæa
        bad = {k: round(v, 5) for k, v in worst.items() if v > (.006 if k.endswith('ver_KJV') else .003)}; print('largest', sorted(((round(v, 5), k) for k, v in worst.items()), reverse=True)[:8]); assert not bad, bad; print('ok pictures and words')

    if ONLY in ('', 'pages'):
        # --- the Bible above turns pages: whole lines only, every line on one of them, forward into the next chapter and back
        turn = lambda B, k: (B.keyboard.press(k), settle(B, 1))
        for size, vw, name in (((390, 844), {}, 'half'), ((390, 844), {'h': 2 / 3}, 'two thirds below'), ((390, 844), {'h': 1 / 3}, 'a third below'), ((390, 844), {'tuck': True}, 'tucked'), ((320, 640), {}, 'small'), ((1280, 800), {}, 'wide')):
            c1, A, c2, B = split(b, 'ver:KJV', size=size, reduced_motion='reduce', view=vw); c1.close(); L = lambda: B.evaluate(FIRST)
            assert L()[0] == 'v999-16' and 0 <= L()[1] <= 3, (name, L()); q = B.evaluate(PAGE, J3); assert not q['cut'] and not q['other'], (name, q['cut'])
            for _ in range(60):
                if B.evaluate(PAGE, J3)['title']: break
                turn(B, 'ArrowLeft')
            seen, cut, n = set(), [], 0
            while True:
                q = B.evaluate(PAGE, J3); assert q['seen'] and not q['other'], (name, n, q['other']); seen |= set(q['seen']); cut += q['cut']; n += 1; v = L()[0]; v = int(v.split('-')[1]) if '-' in v else 1
                if state(B) != 'tucked': assert f'Both at verse {v}' in label(B), (name, v, label(B)); lo = B.locator(PANE).evaluate("(e, v) => { const q = e.querySelector(`[data-v=\"${v}\"]`).getBoundingClientRect().top - e.getBoundingClientRect().top; return [q, e.scrollTop + e.clientHeight >= e.scrollHeight - 2]; }", v); assert lo[0] < 12 or lo[1], (name, v, lo)
                turn(B, ('ArrowRight', 'ArrowDown', 'PageDown', ' ')[n % 4]); assert n < 90
                if B.evaluate(PAGE, J3 + 1)['title']: break
            assert not cut and not [x for x in q['all'] if x not in seen], (name, cut[:5]); q = B.evaluate(PAGE, J3 + 1); assert not q['other']; settle(B, 1); assert state(B) == 'tucked' or 'John 4' in B.locator(PANE).evaluate("e => e.parentElement.parentElement.querySelector('[data-bars]').textContent") + str(B.evaluate("localStorage.getItem('vnext-place')")).replace('"c":4', 'John 4')
            back = 0
            while back < 90:
                turn(B, ('ArrowLeft', 'ArrowUp', 'PageUp', 'Shift+ ')[back % 4]); back += 1; q = B.evaluate(PAGE, J3); assert not q['other'] and not q['cut'], (name, 'back', back, q['cut'])
                if q['title']: break
            assert back == n, (name, back, n); c2.close(); print('ok pages', name, n)

        # --- nothing above scrolls: the wheel, a finger, the keys, the focus and anything else turn whole pages or do nothing
        c1, A, c2, B = split(b, 'ver:KJV', has_touch=True); c1.close(); up = B.locator('[data-paged]'); Y = lambda: up.evaluate('e => e.scrollTop'); lo = B.locator(PANE); Z = lambda: lo.evaluate('e => e.scrollTop'); L = lambda: B.evaluate(FIRST)
        def leaf():
            for _ in range(20):
                B.clock.run_for(100); B.wait_for_timeout(30)
                if not B.locator('[data-leaf]').count(): break
            settle(B, 1); q = B.evaluate(PAGE, J3); assert not q['cut'], q['cut']
        st = up.evaluate("e => [getComputedStyle(e).overflowY, getComputedStyle(e).touchAction]"); assert st == ['hidden', 'pinch-zoom'], st
        x = up.bounding_box(); mx, my = x['x'] + 150, x['y'] + x['height'] / 2; B.mouse.move(mx, my); y = Y(); B.mouse.wheel(0, 20); settle(B); assert Y() == y, 'a small step of the wheel does nothing'; B.mouse.wheel(0, 300); B.wait_for_timeout(60); leaf(); assert Y() > y + 60; k = L()
        up.evaluate('e => { e.scrollTop += 37; }'); B.wait_for_timeout(200); settle(B); assert L()[0] == k[0] and abs(L()[1] - k[1]) < 1.1, (k, L())
        finger = c2.new_cdp_session(B) if os.environ.get('VERBO_TEST_ENGINE') != 'webkit' else None # Chrome: a real finger. Safari's engine has only the mouse here, which selects words when it moves slowly, and a page with words selected rightly doesn't turn, so it goes in one step or three
        def pull(dx, dy, sx=0, sy=0):
            if not finger: B.evaluate('getSelection().removeAllRanges()')
            N = 10 if finger else 1 if dy * dy > dx * dx else 3; at = lambda n: (mx + sx + dx * n / N, my + sy + dy * n / N); touch = lambda t, *p: finger.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': x, 'y': y} for x, y in p]})
            if finger: touch('touchStart', at(0))
            else: B.mouse.move(*at(0)); B.mouse.down()
            for n in range(1, N + 1): (touch('touchMove', at(n)) if finger else B.mouse.move(*at(n))); B.clock.run_for(16); B.wait_for_timeout(8)
            touch('touchEnd') if finger else B.mouse.up()
            leaf()
        y = Y(); pull(0, -120, sy=60); assert Y() > y + 60, 'a finger that goes up turns one page'; y = Y(); pull(0, 120, sy=-60); assert Y() < y - 60; y = Y(); pull(-260, 5, sx=140); assert Y() > y + 60, 'and to the left'; y, z, k = Y(), Z(), L()
        B.evaluate('getSelection().removeAllRanges()') # a mouse that starts on selected words drags the words
        B.mouse.move(mx + 140, my); B.mouse.down(); [(B.mouse.move(mx + 140 - n * 5, my), B.clock.run_for(60), B.wait_for_timeout(8)) for n in range(1, 11)]; assert B.locator('[data-leaf]').count() and Z() == z, 'the text below waits while the paper curls'; B.mouse.move(mx + 138, my); B.clock.run_for(60); B.mouse.up(); leaf(); assert L()[0] == k[0] and abs(Z() - z) < 2, ('fell back', k, L(), z, Z())
        # below, the keys and the wheel scroll as always, and the page above begins with the verse that comes to the top there
        lo.focus(); z, y = Z(), Y(); B.keyboard.press('PageDown'); B.wait_for_timeout(500); settle(B, 2); assert Z() > z + 80, (z, Z()); v = int(re.search('Both at verse (\\d+)', label(B))[1]); assert L()[0] == f'v999-{v}' and 0 <= L()[1] <= 3, (v, L())
        for v in (24, 7, 1, 30, 12): lo.evaluate("(e, v) => { e.scrollTop += e.querySelector(`[data-v=\"${v}\"]`).getBoundingClientRect().top - e.getBoundingClientRect().top - 8; }", v); B.wait_for_timeout(150); settle(B, 2); q = B.evaluate(PAGE, J3); assert L()[0] == ('c999' if v == 1 else f'v999-{v}') and not q['cut'], (v, L(), q['cut']); assert f'Both at verse {v}' in label(B)
        # another height keeps the verse; so does the wide form
        for h in (1 / 3, 2 / 3, .5): height(B, h); settle(B, 1); q = B.evaluate(PAGE, J3); assert L()[0] == 'v999-12' and not q['cut'], (h, L(), q['cut'])
        G = '[data-reader] + div > button'; drag(B, G, 0, 330); assert state(B) == 'tucked' and L()[0] == 'v999-12' and not B.evaluate(PAGE, J3)['cut']; drag(B, G, 0, -300); assert L()[0] == 'v999-12'
        B.set_viewport_size({'width': 1280, 'height': 800}); settle(B, 3); assert state(B) == 'side' and L()[0] == 'v999-12' and not B.evaluate(PAGE, J3)['cut'], L(); D = '[role=separator]'; drag(B, D, -200, 0); q = B.evaluate(PAGE, J3); assert L()[0] == 'v999-12' and not q['cut'], (L(), q['cut'])
        # wide, the menu of a picked verse lies over the end of the page: the page makes room, and comes back
        n = B.evaluate("() => { const p = document.querySelector('[data-paged]'), r = p.getBoundingClientRect(); return [...p.querySelectorAll('.verse')].filter(e => e.getBoundingClientRect().top > r.top && e.getBoundingClientRect().bottom < r.bottom).map(e => e.id).pop(); }"); B.locator(f'#{n} .t').click(position={'x': 30, 'y': 10}); B.get_by_role('toolbar').wait_for(); settle(B, 1); u = B.evaluate("n => [document.getElementById(n).getBoundingClientRect().bottom, document.querySelector('[role=toolbar]').getBoundingClientRect().top]", n); assert u[0] <= u[1], u
        y = Y(); B.locator('[data-paged]').focus(); B.keyboard.press('ArrowRight'); settle(B, 1); assert Y() == y; c2.close(); print('ok only pages')

    if ONLY in ('', 'functions'):
        # --- the bar: the same drags and taps in both apps end in the same place
        c1, A, c2, B = split(b, reduced_motion='reduce'); G = '[data-reader] + div > button'
        def same(what): a, t = tops(A, B); assert abs(a - t) < 2, (what, a, t)
        same('half')
        for d in (90, -90, -200, 130, 200, -90): drag(A, '.spgrab', 0, d); drag(B, G, 0, d); same(d)
        for k in range(4): A.locator('.spgrab').click(); B.locator(G).click(); settle(A, 2); settle(B, 2); same('tap'); assert round(view(B)['h'], 2) in (.33, .5, .67)
        A.evaluate('__vbApp.setState({ spTuck: false, spFrac: .5 })'); height(B, .5); drag(A, '.spgrab', 0, 330); drag(B, G, 0, 330); assert state(B) == 'tucked' and A.evaluate('__vbApp.state.spTuck'); same('tucked'); assert B.locator(PANE).is_hidden() and 'Tap or drag up to open' in label(B)
        drag(A, '.spgrab', 0, -300); drag(B, G, 0, -300); assert state(B) == 'open'; same('pulled up again')
        height(B, .5); drag(B, G, 0, 330); B.reload(); B.wait_for_selector('[data-split]'); settle(B, 2); assert state(B) == 'tucked', 'saved'
        B.get_by_role('button', name=re.compile('^Open Matthew Henry')).click(); settle(B, 2); assert state(B) == 'open'; height(B, .5); drag(B, G, 0, 330); assert state(B) == 'tucked'; B.locator(G).click(); settle(B, 2); assert state(B) == 'open' and abs(view(B)['h'] - 1 / 3) < .01
        drag(B, G, 0, 250); assert state(B) == 'tucked'; drag(B, G, 0, 90); assert not B.locator('[data-split]').count() and view(B)['layout'] == 'single', 'dragged down once more closes it'; print('ok bar')
        close(c1, c2)

        # --- the panes keep each other on the same verse, both ways, and not when they are let go
        c1, A, c2, B = split(b, 'ver:KJV', reduced_motion='reduce')
        for k in range(4): # the same verse above gives the same place below, in both apps
            v = B.evaluate(FIRST)[0]; v = int(v.split('-')[1]) if '-' in v else 1
            A.evaluate("v => { const p = __vbApp._top, e = p.querySelector(`.verse[data-v=\"${v}\"]`); p.scrollTop += e.getBoundingClientRect().top - p.getBoundingClientRect().top - 8; }", v); settle(A, 2); A.evaluate('__vbApp.spResync()'); settle(A); assert f'Both at verse {v}' in label(B) and A.evaluate('__vbApp.state.spAt') == v, (v, label(B), A.evaluate('__vbApp.state.spAt')); assert abs(A.evaluate('__vbApp._bot.scrollTop') - B.locator(PANE).evaluate('e => e.scrollTop')) < 3
            B.keyboard.press('ArrowRight' if k < 2 else 'ArrowLeft'); settle(B, 2)
        B.locator(PANE).evaluate("e => { e.scrollTop = 0; }"); settle(B, 2); assert 'Both at verse 1' in label(B) and B.evaluate(FIRST)[0] == 'c999'
        B.locator(PANE + ' [data-v="9"] button').click(); settle(B, 1); assert B.locator('#v999-9.flash').count() == 1 and 'Both at verse 9' in label(B), label(B)
        B.get_by_role('switch').click(); B.get_by_text('Panes unlinked: each scrolls on its own').wait_for(); assert 'Each pane scrolls on its own' in label(B); y = B.locator(PANE).evaluate('e => e.scrollTop'); B.keyboard.press('ArrowRight'); settle(B, 2); v = B.evaluate(FIRST)[0].split('-')[1]; assert v != '9' and B.locator(PANE).evaluate('e => e.scrollTop') == y; B.get_by_role('switch').click(); settle(B, 2); assert f'Both at verse {v}' in label(B); print('ok linked')

        # --- no id of the page comes twice; the pane below follows the chapter, also over the end of a book, and reading goes on in both directions
        ids = lambda: B.evaluate("() => { const l = [...document.querySelectorAll('[id]')].map(e => e.id); return l.filter((x, i) => l.indexOf(x) !== i); }"); assert not ids(), ids()
        for r in ('comm:jfb', 'comm:mhc'): choose(A, B, r); assert not ids(), ids()
        choose(A, B, 'comm:jfb'); assert 'John 3' in B.locator(PANE).inner_text()
        def roll(d, n):
            for _ in range(n): B.keyboard.press('ArrowRight' if d > 0 else 'ArrowLeft'); B.clock.run_for(250); B.wait_for_timeout(60)
            settle(B, 2)
        CHS = "() => [...document.querySelectorAll('section[data-ch]')].map(e => +e.dataset.ch)"; cur = lambda: B.locator('[data-bars] [aria-label$="go to a chapter"]').get_attribute('aria-label').split(',')[0]
        roll(1, 30); L = B.evaluate(CHS); assert L == list(range(L[0], L[-1] + 1)) and L[-1] > J3 + 1 and cur() != 'John 3'; assert f"· {cur()}" in B.locator(PANE).inner_text(), cur(); assert B.locator('[data-reader]').evaluate('e => e.getBoundingClientRect().top') == 57
        roll(-1, 60); L = B.evaluate(CHS); assert L[0] < J3 and L == list(range(L[0], L[-1] + 1)); assert f"· {cur()}" in B.locator(PANE).inner_text(), cur()
        assert B.locator('[data-bars]').get_attribute('data-bars') == 'on', 'the bar stays'; print('ok follows the chapter')

        # --- the sheet: every choice can be picked, and is there after a reload
        n = B.evaluate('() => 0')
        for name, words in (('Albert Barnes', None), ('Chapter guide', 'Sections in'), ('My notes', 'Your notes on'), ('World English Bible', 'Bible · WEB'), ('Hebrew, Aramaic and Greek', 'covers John 3 only')):
            B.get_by_role('button', name=re.compile('^Choose what shows below')).click(); x = B.locator('dialog button[aria-pressed]').filter(has_text=re.compile('^' + name.split('’')[0])); assert x.count() == 1, (name, B.locator('dialog button[aria-pressed]').all_inner_texts()); x.click(); settle(B, 2); assert not B.locator('dialog').count()
            if words: assert words in B.locator(PANE).inner_text(), (name, B.locator(PANE).inner_text()[:200])
        was = view(B)['res']; B.reload(); B.wait_for_selector('[data-split]'); settle(B, 2); assert view(B)['res'] == was and 'Hebrew, Aramaic and Greek' in label(B); print('ok choices')

        # --- the place is kept when the layout changes
        def layout(x): B.evaluate("x => { const v = JSON.parse(localStorage.getItem('vnext-view')), n = JSON.stringify({ ...v, layout: x }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", x); settle(B, 4)
        at = lambda t: B.evaluate("t => { const s = document.querySelector('[data-reader]'), y = s.getBoundingClientRect().top + t; for (const e of s.querySelectorAll('[data-at]')) if (e.getBoundingClientRect().bottom > y + 20) return e.id; }", t)
        roll(1, 2 if at(0).startswith('c') else 3); num = lambda i: int(i.split('-')[1]) if '-' in i else 0; k = at(0); k = at(0) if '-' in k else (roll(1, 1), at(0))[1]; layout('single'); assert not B.locator('[data-split]').count(); on = shown_on(B, k); assert on, ('on the page of the single reader', k); one = B.evaluate("() => { const p = JSON.parse(localStorage.getItem('vnext-place')); return [p.b, p.c, p.v]; }"); layout('split'); two = at(0); assert num(two) in (one[2], 0 if one[2] == 1 else -1) and two[1:].split('-')[0] == k[1:].split('-')[0] and one[2] <= num(k), (k, one, two); print('ok place', k, one, two)

        # --- a link in a commentary opens the small drawer; a note opens in the Journal; the way out
        B.evaluate("() => { localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); }"); B.goto(BLANK); B.goto(NEXT + '#read'); B.wait_for_selector('[data-split]'); settle(B, 2); choose(A, B, 'comm:jfb')
        B.locator(PANE + ' a.uref').first.click(); B.locator('dialog').wait_for(); settle(B, 1); B.keyboard.press('Escape'); settle(B, 2); B.locator(PANE + ' a.uent').first.click(); B.locator('dialog').wait_for(); settle(B, 1); B.keyboard.press('Escape'); settle(B, 2)
        choose(A, B, 'notes'); B.locator(PANE).get_by_text('Loved').click(); B.wait_for_selector('.ned'); B.go_back(); B.wait_for_selector('[data-split]'); settle(B, 2); B.get_by_role('button', name='Close split view').click(); settle(B, 2); assert not B.locator('[data-split]').count()
        close(c1, c2); print('ok links, note, close')

        # --- parallel accounts by their number: what openBelow() of below.ts saves
        c1, A, c2, B = split(b, 'par:44@39.14', reduced_motion='reduce', view={'link': False}); e = json.loads((R / 'data/harmony.json').read_text())[44]; [B.wait_for_timeout(250) for _ in range(80) if e['n'] not in label(B) and not all(g in B.locator(PANE).inner_text() for g in e['s'] if g != 'Matthew')]; t = B.locator(PANE).inner_text(); assert e['n'] in label(B) or len(e['s']) < 3, (e['n'], label(B)); assert all(g in t + label(B) for g in e['s'] if g != 'Matthew'), (e, t[:300]); assert 'Parallel account' in t
        choose(A, B, 'par:o0@1.20'); assert 'Deuteronomy 5:6–21' in label(B) and 'I am the LORD your God' in B.locator(PANE).inner_text(), (label(B), B.locator(PANE).inner_text()[:200]); B.get_by_role('switch').click(); B.get_by_text('A parallel account scrolls on its own').wait_for(); close(c1, c2); print('ok parallels')

        # --- in the text: "Parallels:" and "Also in" open the account below, in one pane and in two; the X and the bar dragged shut close it, and the verse stays
        c1, A, c2, B = split(b, reduced_motion='reduce', place=('Matthew', 39, 14, 13)); G = '[data-reader] + div > button'; H = json.loads((R / 'data/harmony.json').read_text())
        def par_is(name):
            settle(B, 3); q = view(B); m = re.match(r'par:(\d+)@39\.14$', q['res']); assert q['layout'] == 'split' and m and not q['link'] and state(B) == 'open', (name, q); e = H[int(m[1])]; t = B.locator(PANE).evaluate("e => e.innerText.replace(/\\s+/g, ' ')")
            for g in e['s']:
                if g == 'Matthew': continue
                for z in e.get('r', {}).get(g, [e['s'][g]]): # the live app's own pane for the same passage
                    w = A.evaluate("r => { const P = __vbApp.xParPane({ spRes: r, ver: 'BSB' }); return [P.title, P.blocks.map(b => b.t)]; }", 'par:' + '|'.join(map(str, [g, *z])));
                    if not w[1]: A.evaluate("g => __vbApp.setState({ _z: 1 })", g); settle(A, 3); w = A.evaluate("r => { const P = __vbApp.xParPane({ spRes: r, ver: 'BSB' }); return [P.title, P.blocks.map(b => b.t)]; }", 'par:' + '|'.join(map(str, [g, *z])))
                    assert w[1] and all(re.sub(r'\s+', ' ', x).strip() in t for x in w[1]), (name, g, z, w[1][:1], t[:200])
        close_it = lambda: (B.get_by_role('button', name='Close split view').click(), settle(B, 3))
        shut_it = lambda: (drag(B, G, 0, 380), drag(B, G, 0, 90), settle(B, 3))
        for out in (close_it, shut_it):
            if not B.locator('[data-split]').count(): B.evaluate("() => { const n = JSON.stringify({ ...JSON.parse(localStorage.getItem('vnext-view')), layout: 'split', res: 'comm', link: true, tuck: false, h: .5 }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }"); settle(B, 3)
            x = B.locator('[data-paged] section[data-ch="942"]').get_by_role('button', name=re.compile('^Also in')).filter(visible=True); k = B.evaluate(FIRST)
            for n in range(9): # a page with such a line on it
                on = B.evaluate("() => { const p = document.querySelector('[data-paged]'), r = p.getBoundingClientRect(), l = [...p.querySelectorAll('section[data-ch=\"942\"] button')]; return l.findIndex(e => /^Also in/.test(e.textContent) && e.getBoundingClientRect().top > r.top && e.getBoundingClientRect().bottom < r.bottom - 8); }")
                if on >= 0: break
                B.keyboard.press('ArrowRight'); settle(B, 1)
            B.locator('[data-paged] section[data-ch="942"] button').nth(on).click(); par_is('Also in'); k = B.evaluate(FIRST); out(); assert not B.locator('[data-split]').count() and view(B)['layout'] == 'single'; assert shown_on(B, k[0]), ('the place', k)
        # from one pane
        B.evaluate("() => { localStorage.setItem('vnext-place', '{\"b\":39,\"c\":14,\"v\":1}'); }"); B.goto(BLANK); B.goto(NEXT + '#read'); B.wait_for_selector('.verse'); settle(B, 3); B.locator('section[data-ch="942"]').get_by_role('button', name=re.compile('^Parallels:')).click(); par_is('Parallels'); close_it(); assert not B.locator('[data-split]').count(); close(c1, c2); print('ok Parallels and Also in')

        # --- side by side: the line between is dragged as in the live app, moved with the keys, and saved
        c1, A, c2, B = split(b, size=(1280, 800), reduced_motion='reduce'); W = lambda: (A.evaluate("document.querySelector('.sptop').offsetWidth"), B.evaluate("document.querySelector('[data-reader]').offsetWidth")); D = '[role=separator]'
        for d in (120, -200, 900): drag(A, '.spdiv', d, 200); drag(B, D, d, 200); x, y = W(); assert abs(x - y) <= 2, (d, x, y)
        assert abs(view(B)['w'] - .72) < .001; B.locator(D).press('ArrowLeft'); settle(B, 2); assert abs(view(B)['w'] - .68) < .001; B.reload(); B.wait_for_selector(D); settle(B, 2); assert B.locator(D).get_attribute('aria-valuenow') == '68'; B.locator(D).dblclick(); settle(B, 1); assert view(B)['w'] == .5; close(c1, c2); print('ok side by side')

        # --- a file that can't be loaded says so, and Try again gets it
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.add_init_script(GUARD)
        g.route('**/data/cm/jfb2/42.gz', lambda r: r.abort()); g.add_init_script("if (!localStorage.getItem('vnext-view')) { localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); localStorage.setItem('vnext-view', '{\"layout\":\"split\",\"res\":\"comm:jfb\"}'); }")
        g.goto(NEXT + '#read'); g.get_by_text('isn’t on this phone yet').wait_for(); g.unroute('**/data/cm/jfb2/42.gz'); g.get_by_role('button', name='Try again', exact=True).click(); g.locator(PANE + ' .below-cm').first.wait_for(); c.close(); print('ok try again')

        # --- accessibility
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th in ('eink', 'dark'):
            for size in ((390, 844), (1280, 800)):
                c = b.new_context(viewport={'width': size[0], 'height': size[1]}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); g.set_default_timeout(15000); g.add_init_script("([t]) => 0"); g.goto(NEXT)
                def show(res, **x): g.evaluate("([t, v]) => { localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t })); localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); localStorage.setItem('vnext-view', JSON.stringify(v)); }", [th, {'layout': 'split', 'res': res, **x}]); g.goto(BLANK); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(1500); g.evaluate(AX)
                def ax(w): r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, size, w, r)
                for r in ('comm', 'comm:otn', 'comm:jfb', 'guide', 'notes', 'ver:ASD', 'par:Mark|1|4|1|8'): show(r); ax(r)
                show('comm', tuck=True); ax('tucked'); show('comm'); g.get_by_role('button', name=re.compile('^Choose what shows below')).click(); g.wait_for_timeout(400); ax('sheet'); c.close()
        print('ok accessibility')
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left[:4]; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
