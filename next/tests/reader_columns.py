"""Two columns and the page turn, beside v3. Run after npm run build:  python3 next/tests/reader_columns.py   OUT=folder keeps the pictures, ONLY=pictures or ONLY=functions runs a part.
Between the top bar and the bottom menu everything must be the same dot by dot, name links and parallel passages too."""
from pair import *
import re, time
ONLY = os.environ.get('ONLY'); bad = []
def same(name, A, B, clip, allow=0):
    d = compare(name, A, B, clip)
    if d > allow: bad.append((name, d))
def two(b, **k):
    cs = pair(b, live=k.pop('live', {}), view={'col2': True, **k.pop('view', {})}, **k); A = cs[0][1]
    # v3 opens at the asked verse, and its tips at the bottom (offline copy, hold Journal) are hidden
    name, _, ch, v = k['place']; A.add_style_tag(content='.vb [role=status], .xbchip, .updbar { visibility: hidden !important }')
    A.evaluate("([b, c, v]) => { __vbApp._rdJump = { key: b + c, v }; }", [name, ch, v]); A.evaluate("() => { __vbApp.c2Set({ col2: true, layout: 'single' }); __vbApp.toast = () => {}; __vbApp.setState({ toast: null }); }"); settle(A, 3); A.evaluate(OPEN, v)
    cs[1][1].add_style_tag(content='[role=status] { visibility: hidden !important }') # the same message about the offline copy, at its own moment
    settle(cs[1][1]); return cs
OPEN = "v => { const a = __vbApp, s = a.tcEl(), p = a.tcPage(s, v); a.tcSet(s, Math.max(0, p)); }" # on a busy computer v3 can still be drawing when it is told where to open, and stays at verse 1
LABEL = "() => { const s = __vbApp.tcEl(); __vbApp.tcSet(s, s._p); }" # v3 may have written the verses in the running head before its font was there, and leaves them so
RANGE = "document.querySelector('[data-range]').textContent"; HEAD = "document.querySelector('[data-bars] [aria-label*=chapter]').getAttribute('aria-label').replace(', go to a chapter', '')"
PLACE = "JSON.parse(localStorage['vnext-place'])"
RECT = "v => { const s = document.querySelector('[data-reader]').getBoundingClientRect(); return [...document.querySelector(`[data-v=\"${v}\"]`).getClientRects()].filter(q => q.right > s.left + 2 && q.left < s.right - 2).map(q => [q.left, q.top, q.right, q.bottom]); }"
def one(b, place, view=None, size=(390, 844), prefs=None, **k):
    c = b.new_context(viewport={'width': size[0], 'height': size[1]}, service_workers='block', **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:900]))
    g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', %s); S('vnext-place', { b: %d, c: %d, v: %d }); S('vnext-view', %s); }" % ((json.dumps(prefs or {}),) + place + (json.dumps({'col2': True, **(view or {})}),)))
    g.goto(NEXT + '#read'); g.wait_for_selector('[data-go]'); g.wait_for_timeout(900); return c, g
def turned(g): g.wait_for_function("!document.querySelector('[data-leaf]')"); g.wait_for_timeout(120)
def key(g, k): g.keyboard.press(k); g.wait_for_timeout(60); turned(g)
def swipe(g, x0, x1, y0=500, y1=None, wait=True):
    y1 = y0 - 20 if y1 is None else y1; g.mouse.move(x0, y0); g.mouse.down()
    for k in range(1, 13): g.mouse.move(x0 + (x1 - x0) * k / 12, y0 + (y1 - y0) * k / 12); g.wait_for_timeout(12)
    if wait: g.mouse.up(); g.wait_for_timeout(60); turned(g); g.wait_for_timeout(420) # the click after a turn is swallowed for 0.4 seconds
# a finger: a mouse that goes up or down would pick words, and then nothing turns
TOUCH_ = "([x0, y0, x1, y1]) => { const s = document.querySelector('[data-columns]'), o = (t, x, y) => s.dispatchEvent(new PointerEvent(t, { bubbles: true, isPrimary: true, pointerType: 'touch', clientX: x, clientY: y })); o('pointerdown', x0, y0); for (let k = 1; k < 7; k++) o('pointermove', x0 + (x1 - x0) * k / 6, y0 + (y1 - y0) * k / 6); o('pointerup', x1, y1); }"
def finger(g, *p): g.evaluate(TOUCH_, list(p)); g.wait_for_timeout(60); turned(g); g.wait_for_timeout(420)
def jump(g, t): g.locator('[data-bars] [aria-label$="go to a chapter"]').click(); g.get_by_label('Book, chapter or verse').fill(t); g.keyboard.press('Enter'); g.wait_for_timeout(900)
def layout(g, **x): # as another window of the trial would change it
    g.evaluate("x => { localStorage['vnext-view'] = JSON.stringify({ ...JSON.parse(localStorage['vnext-view']), ...x }); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view' })); }", x); g.wait_for_timeout(900)

with sync_playwright() as pw:
    b = launch(pw)
    if ONLY != 'functions':
        PHONE, WIDE = (0, 60, 390, 714), (93, 60, 1187, 740)
        for th in ('eink', 'dark'):
            for name, place, size, clip in [x for x in (('john', ('John', 42, 3, 16), (390, 844), PHONE), ('matthew', ('Matthew', 39, 14, 1), (390, 844), PHONE), ('genesis', ('Genesis', 0, 20, 1), (390, 844), PHONE), ('psalm', ('Psalms', 18, 119, 100), (390, 844), PHONE), ('wide', ('John', 42, 3, 1), (1280, 800), WIDE), ('widepsalm', ('Psalms', 18, 119, 60), (1280, 800), WIDE)) if os.environ.get('PLACE', x[0]) == x[0]]:
                (c1, A), (c2, B) = two(b, theme=th, place=place, size=size); same(f'{th}-{name}', A, B, clip)
                if size[0] == 390: # the pages before and after, without the movement
                    for k, d in (('next', 1), ('back', -1), ('back2', -1)):
                        for g, t in ((A, f"() => {{ const a = __vbApp, s = a.tcEl(), p = s._p + {d}; if (p >= 0 && p < a.tcM(s).n) a.tcSet(s, p); }}"), (B, f"() => {{ const e = new KeyboardEvent('keydown', {{ key: '{'ArrowRight' if d > 0 else 'ArrowLeft'}', bubbles: true, cancelable: true }}); if ({d} > 0 || getComputedStyle(document.querySelector('[data-columns]')).transform !== 'none') document.body.dispatchEvent(e); }}")): g.evaluate(t); settle(g, 2)
                        assert B.locator('[data-leaf]').count() == 0; same(f'{th}-{name}-{k}', A, B, clip)
                c1.close(); c2.close()
        # each font, a size, red letters and highlights, a Tagalog Bible, and a chapter without a drop of poetry
        (c1, A), (c2, B) = two(b, place=('Matthew', 39, 5, 1), live={'hl': {'Matthew 5:3': 'gold', 'Matthew 5:4': 'blue', 'Matthew 5:5': 'green'}}, prefs=None)
        B.evaluate("() => { localStorage['vnext-hl'] = JSON.stringify({ 'Matthew 5:3': 'gold', 'Matthew 5:4': 'blue', 'Matthew 5:5': 'green' }); dispatchEvent(new StorageEvent('storage', { key: 'vnext-hl' })); }"); settle(B)
        same('highlights', A, B, PHONE)
        for font, fs in (('Classic', 15), ('Narrow', 11), ('Classic', 24), ('Garamond', 18), ('Literata', 13)):
            A.evaluate("([font, fs]) => __vbApp.c2Set({ c2font: font, c2fs: fs })", [font, fs]); settle(A, 2); A.evaluate(LABEL)
            B.evaluate("x => { localStorage['vnext-view'] = JSON.stringify({ ...JSON.parse(localStorage['vnext-view']), ...x }); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view' })); }", {'c2font': font, 'c2fs': fs}); settle(B, 2); same(f'font-{font}-{fs}', A, B, PHONE)
        c1.close(); c2.close()
        (c1, A), (c2, B) = two(b, place=('John', 42, 3, 1), live={'ver': 'ASD'}, prefs={'ver': 'ASD'})
        if A.evaluate('__vbApp.state.ver') != 'ASD': A.evaluate("__vbApp.setState({ ver: 'ASD' })"); settle(A, 4)
        same('tagalog', A, B, PHONE); c1.close(); c2.close()
        # the page half way through a turn: the same finger at the same place
        (c1, A), (c2, B) = two(b, place=('John', 42, 3, 1))
        for w, x0, x1 in (('forward', 330, 150), ('backward', 60, 260)):
            if w == 'backward':
                for g in (A, B): g.mouse.up(); settle(g, 3); 
            for g in (A, B): swipe(g, x0, x1, 600, 560, wait=False); g.wait_for_timeout(150)
            same('curl-' + w, A, B, PHONE)
        for g in (A, B): g.mouse.up(); settle(g, 2)
        c1.close(); c2.close()
        assert not bad, bad
        print('ok pictures')

    if ONLY != 'pictures':
        # --- forward and back, over the end of a chapter and of a book, with keys, a swipe sideways, up and down, and the wheel
        c, g = one(b, (42, 21, 1)); seen = [g.evaluate(RANGE)]
        while g.evaluate(HEAD) == 'John 21': key(g, 'ArrowRight'); seen.append(g.evaluate(RANGE)); assert len(seen) < 12
        assert g.evaluate(HEAD) == 'Acts 1' and seen[-1].startswith('1 to'), seen
        got = [0] # no verse is left out on the way
        for r in seen[:-1]: a, *z = map(int, r.split(' to ')); assert a <= got[-1] + 1, seen; got.append(z[0] if z else a)
        assert got[-1] == 25; key(g, 'ArrowLeft'); assert g.evaluate(HEAD) == 'John 21' and g.evaluate(RANGE) == seen[-2], 'back opens the last page'
        assert g.evaluate(PLACE)['b'] == 42 and g.evaluate(PLACE)['c'] == 21; swipe(g, 330, 60); assert g.evaluate(HEAD) == 'Acts 1'; swipe(g, 60, 330); assert g.evaluate(HEAD) == 'John 21' and g.evaluate(RANGE) == seen[-2]
        key(g, 'PageUp'); assert g.evaluate(RANGE) == seen[-3]; finger(g, 200, 600, 205, 480); assert g.evaluate(RANGE) == seen[-2]; finger(g, 200, 400, 205, 520); assert g.evaluate(RANGE) == seen[-3]
        g.mouse.move(200, 400); g.mouse.wheel(0, 60); g.wait_for_timeout(700); turned(g); assert g.evaluate(RANGE) == seen[-2]
        # a small pull falls back
        swipe(g, 60, 250, wait=False); swipe_at = g.evaluate("!!document.querySelector('[data-leaf]')"); assert swipe_at, 'the page follows the finger'; g.mouse.move(81, 480, steps=12); g.wait_for_timeout(200); g.mouse.move(80, 480); g.mouse.up(); g.wait_for_timeout(60); turned(g); assert g.evaluate(RANGE) == seen[-2], g.evaluate(RANGE); g.wait_for_timeout(450)
        assert g.locator('[aria-label="Highlight Gold"]').count() == 0, 'a swipe picks no verse'; print('ok pages', seen)
        # --- the ends of the Bible
        jump(g, 'gen 1'); key(g, 'ArrowLeft'); assert g.evaluate(HEAD) == 'Genesis 1' and g.evaluate(RANGE).startswith('1 '); jump(g, 'rev 22:21'); key(g, 'ArrowRight'); assert g.evaluate(HEAD) == 'Revelation 22' and g.evaluate(RANGE).endswith('21'); print('ok ends')
        # --- a jump opens the page with the verse and marks it, and it stays there after a reload, another size, and in the other layout
        jump(g, '1 cor 13:12'); r = g.evaluate(RECT, 12); assert r and g.locator('.tc-open[data-v="12"]').count() == 1; g.wait_for_timeout(3400); assert g.locator('.tc-open').count() == 1, 'as in v3, the mark stays until a tap'; g.mouse.click(195, 700); g.wait_for_timeout(200); assert g.locator('.tc-open').count() == 0; g.keyboard.press('Escape'); g.locator('[role=toolbar] [aria-label=Close]').click() if g.locator('[role=toolbar]').count() else None
        jump(g, 'ps 119:100'); r0 = g.evaluate(RANGE); assert g.evaluate(RECT, 100); g.reload(); g.wait_for_selector('[data-go]'); g.wait_for_timeout(1200); assert g.evaluate(RANGE) == r0 and g.evaluate(HEAD) == 'Psalms 119'
        jump(g, 'ps 119:100'); layout(g, c2fs=22); assert g.evaluate(RECT, 100), g.evaluate(RANGE); layout(g, c2font='Classic', c2fs=12); assert g.evaluate(RECT, 100), g.evaluate(RANGE); g.set_viewport_size({'width': 844, 'height': 390}); g.wait_for_timeout(500); assert g.evaluate(RECT, 100); g.set_viewport_size({'width': 390, 'height': 844}); g.wait_for_timeout(500); assert g.evaluate(RECT, 100)
        v = g.evaluate(PLACE)['v']; layout(g, col2=False); assert g.evaluate(RECT, v), v
        assert g.locator('.flash').count() == 0, 'an old jump is not made again'; g.wait_for_timeout(600); v = g.evaluate(PLACE)['v']; layout(g, col2=True); assert g.evaluate(RECT, v), (v, g.evaluate(RANGE)); print('ok place kept')
        # --- a picked verse is above its menu, on every page; a tap beside puts it back; keys rest meanwhile
        jump(g, 'john 3:1'); layout(g, c2fs=15, c2font='Narrow')
        # names off for this part: a tap on a name opens its drawer and picks no verse, as in v3. The names have a part of their own below
        prefs = lambda **x: (g.evaluate("x => { localStorage['vnext-prefs'] = JSON.stringify({ ...JSON.parse(localStorage['vnext-prefs']), ...x }); dispatchEvent(new StorageEvent('storage', { key: 'vnext-prefs' })); }", x), g.wait_for_timeout(300)); prefs(names=False)
        for n in range(1, 37):
            q = [x for x in g.evaluate(RECT, n)]
            if not q: key(g, 'ArrowRight'); q = g.evaluate(RECT, n)
            if q[-1][3] < 560 and n % 5: continue
            g.mouse.click(q[0][0] + 12, (q[0][1] + q[0][3]) / 2); g.wait_for_timeout(420); bar = g.locator('[role="toolbar"]').bounding_box(); q = g.evaluate(RECT, n); lo = min(x[1] for x in q); assert max(x[3] for x in q) <= bar['y'] + 1 or lo <= 67, (n, q, bar); assert lo >= 60, (n, q) # a verse from the foot of one column to the head of the next can't be shown whole: v3 too keeps its end in sight
            was = g.evaluate(RANGE); g.keyboard.press('ArrowRight'); g.wait_for_timeout(100); assert g.evaluate(RANGE) == was; g.locator('[role="toolbar"] [aria-label="Close verse tools"]').click(); g.wait_for_timeout(320); assert g.evaluate("getComputedStyle(document.querySelector('[data-columns]')).translate") in ('none', '0px')
        print('ok picked verse'); assert g.evaluate("document.querySelector('[data-reader]').scrollLeft") == 0; c.close()
        # --- the same names as v3, and the same "Also in" lines; a tap on either does its work and picks no verse. No pictures, letters, "Parallels:" line or row about the book
        for name, bk, ch, ver in (('Genesis', 0, 4, 'BSB'), ('Matthew', 39, 14, 'BSB'), ('Matthew', 39, 1, 'ASD')):
            (c1, A), (c2, B) = two(b, place=(name, bk, ch, 1), live={'ver': ver}, prefs={'ver': ver}, reduced_motion='reduce')
            if A.evaluate('__vbApp.state.ver') != ver: A.evaluate("v => __vbApp.setState({ ver: v })", ver)
            for g in (A, B): settle(g, 5)
            for _ in range(20): # the names come after the text, and need large files
                if B.evaluate("() => CSS.highlights.get('vnext-ent')?.size || 0") > 10: break
                settle(B)
            a = A.evaluate("() => __vbApp._bl.map(x => [x.range.startContainer.parentElement.closest('[data-v]')?.dataset.v, String(x.range)].join(' '))"); z = B.evaluate("() => ['vnext-ent', 'vnext-entx'].flatMap(k => [...CSS.highlights.get(k)]).map(r => r.startContainer.parentElement.closest('[data-v]').dataset.v + ' ' + r)")
            assert len(a) > 20 and sorted(a) == sorted(z), (name, len(a), len(z), set(a) ^ set(z)); t = [g.evaluate("q => [...document.querySelectorAll(q)].filter(e => /^Also in/.test(e.textContent)).map(e => e.textContent)", q) for g, q in ((A, '.tcb .tcpar button'), (B, '[data-columns] button'))]; assert t[0] == t[1] and (name != 'Matthew' or ch != 14 or t[0]), t
            assert not B.locator('[data-columns] .pic, [data-columns] [data-x]').count() and not B.get_by_role('button', name=re.compile('^(Parallels|About )')).count(); print('  names', name, ch, ver, len(a), 'also in', len(t[0])); c1.close(); c2.close()
        c, g = one(b, (0, 4, 1)); g.wait_for_function("CSS.highlights.get('vnext-ent')?.size > 20"); key(g, 'ArrowRight'); q = g.evaluate("() => { for (const r of CSS.highlights.get('vnext-ent')) { const q = r.getBoundingClientRect(); if (q.left > 0 && q.right < innerWidth && r.getClientRects().length === 1) return [String(r), q.left + q.width / 2, q.top + q.height / 2]; } }"); g.mouse.click(q[1], q[2]); g.locator('dialog h2', has_text=q[0]).wait_for(); assert not g.locator('[role=toolbar]').count(); c.close()
        c, g = one(b, (39, 14, 1)); g.get_by_role('button', name=re.compile('^Also in')).first.click(); g.wait_for_timeout(400); v = g.evaluate("JSON.parse(localStorage['vnext-view'])"); assert v['layout'] == 'split' and v['res'].startswith('par:'), v; c.close(); print('ok names, also in')
        # --- Reduce Motion: the page changes at once, nothing curls
        c, g = one(b, (42, 3, 1), reduced_motion='reduce', has_touch=True); g.wait_for_timeout(2000); r = g.evaluate(RANGE); g.evaluate("() => { window.leafs = 0; new MutationObserver(m => { for (const x of m) for (const n of x.addedNodes) if (n.dataset && 'leaf' in n.dataset) leafs++; }).observe(document.body, { childList: true, subtree: true }); }"); g.keyboard.press('ArrowRight'); g.wait_for_timeout(60); r2 = g.evaluate(RANGE); assert r2 != r
        finger(g, 100, 500, 300, 500); assert g.evaluate(RANGE) == r; finger(g, 300, 500, 100, 500); assert g.evaluate(RANGE) == r2 and g.evaluate('leafs') == 0; c.close(); print('ok less motion')
        # --- a chapter that can't be loaded says so
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.route('**/data/bsb/42.json', lambda r: r.abort()); g.add_init_script("localStorage['vnext-place'] ??= '{\"b\":42,\"c\":3,\"v\":16}'; localStorage['vnext-view'] ??= '{\"col2\":true}'"); g.goto(NEXT + '#read'); g.get_by_role('button', name='Try again', exact=True).wait_for(); g.unroute('**/data/bsb/42.json'); g.get_by_role('button', name='Try again', exact=True).click(); g.wait_for_selector('[data-v="16"]'); g.wait_for_timeout(300); assert g.evaluate(RECT, 16); c.close(); print('ok try again')
        # --- accessibility
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th in ('eink', 'dark'):
            for pl in ((42, 3, 1), (18, 23, 1)):
                c, g = one(b, pl, prefs={'theme': th}, reduced_motion='reduce'); g.evaluate(AX)
                def ax(w):
                    g.wait_for_timeout(350); r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160))]))"); assert not r, (th, w, r)
                ax('columns'); g.locator('[data-v="2"] .t').click(); ax('verse bar'); c.close()
        print('ok accessibility')
    left = [e for e in page_errors if not noise(e)]; assert not left, left; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
