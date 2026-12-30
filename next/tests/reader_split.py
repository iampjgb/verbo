"""Split view of the reader, beside the live app: pictures, words and what each part does.  python3 next/tests/reader_split.py  (after npm run build)
ONLY=pictures or ONLY=functions runs one half; LOOK=dark-1280 only that look; OUT=folder keeps the pictures, v3 at the left; VERBO_TEST_ENGINE=webkit runs Safari's engine."""
import re
from pair import *
ONLY = os.environ.get('ONLY', ''); LOOK = os.environ.get('LOOK', ''); J3 = 999 # John 3
NOTE = {'id': 'splitnote', 'title': 'Loved', 'body': 'He gave his Son.', 'html': '<p>He gave his Son.</p>', 'ref': 'John 3:16', 'book': 'John', 'kind': 'verse', 'method': 'Verse note', 'tags': [], 'createdAt': 1, 'updatedAt': 5}
COMMS = ['comm:otn', 'comm:mhc', 'comm', 'comm:jfb', 'comm:cla', 'comm:cal', 'comm:kd', 'comm:tdv', 'comm:bar', 'comm:cat', 'comm:sco']
RES = COMMS + ['guide', 'notes', 'ver:KJV', 'ver:ASD', 'ver:GRK', 'par:Mark|1|4|1|8']
PANE = '[data-split] [role=region]'
# the live app says things at the bottom by itself (saved for offline use, a hint about Journal): the trial has no such words, so they are hidden
QUIET = "() => { const s = document.createElement('style'); s.textContent = '.vb>[role=status], .vb>[style*=\"140px\"] { visibility: hidden !important }'; document.head.append(s); }"
def split(b, res='comm', v3=(), **k): # v3: more of the live app's own state
    (c1, A), (c2, B) = pair(b, view={'layout': 'split', 'res': res, **k.pop('view', {})}, **k)
    B.evaluate("n => localStorage.setItem('vnext-draft-' + n.id, JSON.stringify({ n }))", NOTE); B.reload(); B.wait_for_selector('[data-split]'); settle(B, 2) # a draft is taken in as a note at the start
    A.evaluate("([r, n, x]) => { const a = __vbApp; a.setState({ notes: [n], layout: 'split', spRes: r, spAt: null, spLink: !r.startsWith('par:'), ...x }); }", [res, NOTE, dict(v3)]); A.evaluate(QUIET); settle(A, 3); return c1, A, c2, B
def close(*c): [x.close() for x in c]
# the same verse, 8 px below the top, in the upper pane of both
def verse(A, B, v, i=J3):
    if A: A.evaluate("v => { const p = __vbApp._top, e = p.querySelector(`.verse[data-v=\"${v}\"]`); p.scrollTop += e.getBoundingClientRect().top - p.getBoundingClientRect().top - 8; }", v); settle(A, 2)
    # chapters above may be a part of a dot higher or lower here than there: the text is moved by that part, so the letters are drawn on the same dots
    if A: f = A.evaluate("v => { const p = __vbApp._top; return p.querySelector(`.verse[data-v=\"${v}\"]`).getBoundingClientRect().top - p.getBoundingClientRect().top; }", v)
    else: f = 8
    B.evaluate("([i, v, f]) => { const e = document.getElementById(`v${i}-${v}`), p = e.closest('[data-reader]'), y = () => e.getBoundingClientRect().top - p.getBoundingClientRect().top; p.dispatchEvent(new Event('wheel')); p.scrollTop += y() - 8; if (Math.abs(f - y()) > .01) p.firstElementChild.style.marginTop = ((parseFloat(p.firstElementChild.style.marginTop) || 0) + f - y()) + 'px'; }", [i, v, f]); settle(B, 2)
def choose(A, B, r):
    A.evaluate("r => { __vbApp.setState({ spRes: r, spAt: null, spLink: !r.startsWith('par:') }); setTimeout(() => __vbApp.spResync(), 60); }", r); settle(A, 3)
    B.evaluate("r => { const v = JSON.parse(localStorage.getItem('vnext-view')); const n = JSON.stringify({ ...v, res: r, link: !r.startsWith('par:') }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", r); settle(B, 3)
WORDS = "s => document.querySelector(s).innerText.replace(/[\\s\\u2060]+/g, ' ').trim()"
LINKS = "s => [...document.querySelectorAll(s + ' :is(a.uref, a.uent, a.uw, a.uword)')].filter(a => a.className !== 'uw' || /[^\\x00-\\x7f]/.test(a.textContent)).map(a => a.className.slice(0, 2) + ' ' + a.textContent)"
view = lambda B: B.evaluate("() => JSON.parse(localStorage.getItem('vnext-view'))")
state = lambda B: B.locator('[data-split]').get_attribute('data-split')
label = lambda B: B.locator('[data-reader] + div').inner_text()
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
    if ONLY != 'functions':
        # --- pictures of every choice, in two looks and on a wide screen. What differs is printed; more than the limit fails
        for look, size in (('eink', (390, 844)), ('dark', (390, 844)), ('eink', (1280, 800)), ('dark', (1280, 800))):
            w, h = size
            if LOOK and LOOK != f'{look}-{w}': continue
            clip = (0, 57, w, 719) if w < 1000 else (92, 57, w - 92, h - 57)
            c1, A, c2, B = split(b, theme=look, size=size, reduced_motion='reduce')
            for r in RES:
                choose(A, B, r); verse(A, B, 14); verse(A, B, 16); n = f"{look}-{w}-{re.sub('[:|]', '_', r)}"
                worst[n] = compare(n, A, B, clip)
                a, t = A.evaluate(WORDS, '.spbot'), B.evaluate(WORDS, PANE); a, t = [x.replace('Judæa', 'Judea') if r == 'ver:KJV' else x for x in (a, t)] # John 3 in the KJV: the live app has a second copy of it, spelled Judea
                assert a == t, (r, next((a[max(0, k - 60):k + 60], t[max(0, k - 60):k + 60]) for k in range(max(len(a), len(t))) if a[k:k + 1] != t[k:k + 1]))
                if look == 'eink' and w < 1000 and r in COMMS:
                    x, y = A.evaluate(LINKS, '.spbot'), B.evaluate(LINKS, PANE); print('  links', r, len(x), len(y), 'same' if x == y else [z for z in zip(x, y) if z[0] != z[1]][:3])
            choose(A, B, 'comm:jfb'); verse(A, B, 14); verse(A, B, 16); B.get_by_role('button', name=re.compile('^Choose what shows below')).click(); A.evaluate("__vbApp.setState({ overlay: 'spres' })"); settle(A, 2); settle(B, 2)
            a, t = A.evaluate(WORDS, '.sheet'), B.evaluate(WORDS, 'dialog'); assert a == t, (a, t)
            worst[f'{look}-{w}-sheet'] = compare(f'{look}-{w}-sheet', A, B, (0, 169, w, h - 169) if w < 1000 else (376, 169, 610, h - 169)); B.keyboard.press('Escape'); A.evaluate("__vbApp.setState({ overlay: null })"); settle(A); settle(B)
            for n, st, vw in (('unlinked', {'spLink': False}, None),) + ((('third', {'spFrac': 1 / 3, 'spLink': True}, 1 / 3), ('thirds', {'spFrac': 2 / 3}, 2 / 3), ('tucked', {'spTuck': True}, 0)) if w < 1000 else ()):
                A.evaluate("x => __vbApp.setState(x)", st); settle(A, 2)
                if n == 'unlinked': B.get_by_role('switch').click(); settle(B, 4)
                else: B.evaluate("([h, l]) => { const v = JSON.parse(localStorage.getItem('vnext-view')), n = JSON.stringify({ ...v, link: true, ...(h ? { h } : { tuck: true }) }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", [vw, 1]); settle(B, 2)
                verse(A, B, 14); verse(A, B, 16); worst[f'{look}-{w}-{n}'] = compare(f'{look}-{w}-{n}', A, B, clip)
            close(c1, c2)
        bad = {k: round(v, 5) for k, v in worst.items() if v > .003}; print('largest', sorted(((round(v, 5), k) for k, v in worst.items()), reverse=True)[:8]); assert not bad, bad; print('ok pictures and words')

    if ONLY != 'pictures':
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
        for v in (5, 20, 31): verse(A, B, v); assert f'Both at verse {A.evaluate("__vbApp.state.spAt")}' in label(B), (v, label(B)); assert abs(A.evaluate('__vbApp._bot.scrollTop') - B.locator(PANE).evaluate('e => e.scrollTop')) < 3
        B.locator(PANE).evaluate("e => { e.scrollTop = 0; }"); settle(B, 2); assert 'Both at verse 1' in label(B) and B.evaluate("() => { const p = document.querySelector('[data-reader]'), e = document.getElementById('v999-1'); return Math.abs(e.getBoundingClientRect().top - p.getBoundingClientRect().top - 8) < 3; }")
        B.locator(PANE + ' [data-v="9"] button').click(); settle(B, 1); assert B.locator('#v999-9.flash').count() == 1 and 'Both at verse 9' in label(B), label(B)
        B.get_by_role('switch').click(); B.get_by_text('Panes unlinked: each scrolls on its own').wait_for(); assert 'Each pane scrolls on its own' in label(B); y = B.locator(PANE).evaluate('e => e.scrollTop'); verse(None, B, 30); assert B.locator(PANE).evaluate('e => e.scrollTop') == y; B.get_by_role('switch').click(); settle(B, 2); assert 'Both at verse 30' in label(B); print('ok linked')

        # --- no id of the page comes twice; the pane below follows the chapter, also over the end of a book, and reading goes on in both directions
        ids = lambda: B.evaluate("() => { const l = [...document.querySelectorAll('[id]')].map(e => e.id); return l.filter((x, i) => l.indexOf(x) !== i); }"); assert not ids(), ids()
        for r in ('comm:jfb', 'comm:mhc'): choose(A, B, r); assert not ids(), ids()
        choose(A, B, 'comm:jfb'); assert 'John 3' in B.locator(PANE).inner_text()
        def roll(d, n):
            for _ in range(n): B.evaluate("d => { const s = document.querySelector('[data-reader]'); s.dispatchEvent(new Event('wheel')); s.scrollTop += d; }", d); B.clock.run_for(250); B.wait_for_timeout(40)
            settle(B, 2)
        CHS = "() => [...document.querySelectorAll('section[data-ch]')].map(e => +e.dataset.ch)"; cur = lambda: B.locator('[data-bars] button').first.get_attribute('aria-label').split(',')[0]
        roll(1500, 5); L = B.evaluate(CHS); assert L == list(range(L[0], L[-1] + 1)) and L[-1] > J3 + 1 and cur() != 'John 3'; assert f"· {cur()}" in B.locator(PANE).inner_text(), cur(); assert B.locator('[data-reader]').evaluate('e => e.getBoundingClientRect().top') == 57
        roll(-1500, 12); L = B.evaluate(CHS); assert L[0] < J3 and L == list(range(L[0], L[-1] + 1)); assert f"· {cur()}" in B.locator(PANE).inner_text(), cur()
        assert B.locator('[data-bars]').get_attribute('data-bars') == 'on', 'the bar stays'; print('ok follows the chapter')

        # --- the sheet: every choice can be picked, and is there after a reload
        n = B.evaluate('() => 0')
        for name, words in (('Barnes’ Notes', None), ('Chapter guide', 'Sections in'), ('My notes', 'Your notes on'), ('World English Bible', 'Bible · WEB'), ('Hebrew, Aramaic and Greek', 'covers John 3 only')):
            B.get_by_role('button', name=re.compile('^Choose what shows below')).click(); x = B.locator('dialog button[aria-pressed]').filter(has_text=re.compile('^' + name.split('’')[0])); assert x.count() == 1, (name, B.locator('dialog button[aria-pressed]').all_inner_texts()); x.click(); settle(B, 2); assert not B.locator('dialog').count()
            if words: assert words in B.locator(PANE).inner_text(), (name, B.locator(PANE).inner_text()[:200])
        was = view(B)['res']; B.reload(); B.wait_for_selector('[data-split]'); settle(B, 2); assert view(B)['res'] == was and 'Hebrew, Aramaic and Greek' in label(B); print('ok choices')

        # --- the place is kept when the layout changes
        def layout(x): B.evaluate("x => { const v = JSON.parse(localStorage.getItem('vnext-view')), n = JSON.stringify({ ...v, layout: x }); localStorage.setItem('vnext-view', n); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view', newValue: n })); }", x); settle(B, 4)
        at = lambda t: B.evaluate("t => { const s = document.querySelector('[data-reader]'), y = s.getBoundingClientRect().top + t; for (const e of s.querySelectorAll('[data-at]')) if (e.getBoundingClientRect().bottom > y + 20) return e.id; }", t)
        i = B.evaluate(CHS)[1]; verse(None, B, 12, i); k = at(0); layout('single'); assert not B.locator('[data-split]').count(); one = at(57); layout('split'); two = at(0); assert abs(int(one.split('-')[1]) - int(k.split('-')[1])) <= 1 and abs(int(two.split('-')[1]) - int(k.split('-')[1])) <= 1, (k, one, two); print('ok place', k, one, two)

        # --- a link in a commentary opens the small drawer; a note opens in the Journal; the way out
        B.evaluate("() => { localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); }"); B.goto('about:blank'); B.goto(NEXT + '#read'); B.wait_for_selector('[data-split]'); settle(B, 2); choose(A, B, 'comm:jfb')
        B.locator(PANE + ' a.uref').first.click(); B.locator('dialog').wait_for(); settle(B, 1); B.keyboard.press('Escape'); settle(B, 2); B.locator(PANE + ' a.uent').first.click(); B.locator('dialog').wait_for(); settle(B, 1); B.keyboard.press('Escape'); settle(B, 2)
        choose(A, B, 'notes'); B.locator(PANE).get_by_text('Loved').click(); B.wait_for_selector('.ned'); B.go_back(); B.wait_for_selector('[data-split]'); settle(B, 2); B.get_by_role('button', name='Close split view').click(); settle(B, 2); assert not B.locator('[data-split]').count()
        close(c1, c2); print('ok links, note, close')

        # --- parallel accounts by their number: what openBelow() of below.ts saves
        c1, A, c2, B = split(b, 'par:44@39.14', reduced_motion='reduce', view={'link': False}); e = json.loads((R / 'data/harmony.json').read_text())[44]; t = B.locator(PANE).inner_text(); assert e['n'] in label(B) or len(e['s']) < 3, (e['n'], label(B)); assert all(g in t + label(B) for g in e['s'] if g != 'Matthew'), (e, t[:300]); assert 'Parallel account' in t
        choose(A, B, 'par:o0@1.20'); assert 'Deuteronomy 5:6–21' in label(B) and 'I am the LORD your God' in B.locator(PANE).inner_text(), (label(B), B.locator(PANE).inner_text()[:200]); B.get_by_role('switch').click(); B.get_by_text('A parallel account scrolls on its own').wait_for(); close(c1, c2); print('ok parallels')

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
                def show(res, **x): g.evaluate("([t, v]) => { localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t })); localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); localStorage.setItem('vnext-view', JSON.stringify(v)); }", [th, {'layout': 'split', 'res': res, **x}]); g.goto('about:blank'); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(1500); g.evaluate(AX)
                def ax(w): r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, size, w, r)
                for r in ('comm', 'comm:otn', 'comm:jfb', 'guide', 'notes', 'ver:ASD', 'par:Mark|1|4|1|8'): show(r); ax(r)
                show('comm', tuck=True); ax('tucked'); show('comm'); g.get_by_role('button', name=re.compile('^Choose what shows below')).click(); g.wait_for_timeout(400); ax('sheet'); c.close()
        print('ok accessibility')
    left = [e for e in page_errors if not noise(e)]; assert not left, left[:4]; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
