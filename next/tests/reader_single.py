"""The single reader beside v3: pictures compared dot by dot, and what each part does.  ONLY=pictures|sheets|functions  OUT=folder  VERBO_TEST_ENGINE=webkit
Hidden in both, because the trial has no such thing yet: the square of the tabs, the phone's offline message, and in the drawers the rows named in HIDE."""
import re
from pair import *
ONLY = os.environ.get('ONLY', ''); LIMIT = .0005; bad = []
START = [0]; [START.append(START[-1] + x[1]) for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
PLACES = [('John', 42, 3, 16, 'John 3:16'), ('Genesis', 0, 1, 1, 'Genesis 1'), ('Psalms', 18, 23, 1, 'Psalms 23'), ('Matthew', 39, 5, 1, 'Matthew 5')]
# v3's rows the trial doesn't have: brightness, theme by itself, dimming, tap feedback, dot on Journal, Greek in word study. Two rows of the trial live in v3's Settings
HIDE = '.tabsq, .vb > div[role=status] { display: none !important }'
DROP = """() => { const E = document.querySelector('.sheet .sbody'); E.querySelectorAll('.dsbr').forEach(e => { const s = e.closest('.dsec'); (s && s.querySelector('.dsth') ? e : s || e).remove(); }); E.querySelectorAll('.dsrow').forEach(e => e.remove());
 for (const r of E.querySelectorAll('.row')) if (/^(Light tap feedback|Dot on Journal|Two pages side by side)/.test(r.textContent.trim())) { r.style.display = 'none'; if (/^Light/.test(r.textContent.trim()) && r.nextElementSibling?.tagName === 'P') r.nextElementSibling.style.display = 'none'; } for (const s of E.querySelectorAll('section')) if (/^Greek in word study/.test(s.textContent.trim())) s.style.display = 'none'; }"""
def calm(A, B):
    A.add_style_tag(content=HIDE); A.evaluate("() => __vbApp.setState({ toast: null })")
def at(A, B, name, ch, v, text):
    """opened by typing, in the trial; the same door of v3"""
    A.evaluate("([b, c, v]) => __vbApp.openPassage(b, c, v || undefined)", [name, ch, v if ':' in text else 0])
    B.locator('[data-bars] button').first.click(); B.get_by_label('Book, chapter or verse').fill(text); B.keyboard.press('Enter'); B.wait_for_selector('dialog', state='detached')
    for g in (A, B): settle(g, 4)
    A.evaluate("() => __vbApp.setState({ toast: null })"); settle(A)
def bible(A, ver):
    if ver != 'BSB': A.evaluate("v => __vbApp.setState({ ver: v })", ver); settle(A, 4)
def level(A, B):
    """v3 keeps five chapters above the open one and the trial fewer, so the same line can stand a part of a dot higher or lower. That part, always less than one dot
    and a half, is measured here and taken out, because it turns up or down for every line of the picture. An eighth more, so no line stands exactly on half a dot"""
    Y = "q => { const s = document.querySelector(q), t = s.getBoundingClientRect().top + 57; for (const e of s.querySelectorAll('.verse')) { const r = e.getBoundingClientRect(); if (r.bottom > t + 8) return [e.innerText.slice(0, 12), r.top]; } }"
    a, z = A.evaluate(Y, '.rscroll'), B.evaluate(Y, '[data-reader]'); d = z[1] - a[1]
    if abs(d) > 1.5 or a[0] != z[0]: print('  not level', a, z); bad.append(('level', a, z)); return
    for g, q, y in ((A, '.rscroll', a[1]), (B, '[data-reader]', z[1])): g.evaluate("([q, d]) => { const e = document.querySelector(q).firstElementChild; e.style.position = 'relative'; e.style.top = d + 'px'; }", [q, round(a[1]) + .125 - y])
def same(name, A, B, clip=None, limit=LIMIT):
    part = compare(name, A, B, clip)
    if part > limit: bad.append((name, round(part, 5)))
def view(size): return (0, 0, size[0], size[1] - 95) if size[0] < 1000 else (93, 0, size[0] - 93, size[1])

def pictures(b):
    for size in ((390, 844), (1280, 800)):
        for th in ('eink', 'white', 'dark'):
            for name, bk, ch, v, text in PLACES:
                if os.environ.get('PLACE', name) != name: continue
                ver = 'ASD' if name == 'Matthew' else 'BSB'; k = f"{size[0]}-{th}-{name}"
                (c1, A), (c2, B) = pair(b, th, size, ('John', 42, 1, 1), live={'ver': ver, 'hl': {'John 3:17': 'gold', 'Genesis 1:3': 'blue', 'Psalms 23:2': 'green'}}, prefs={'ver': ver}, reduced_motion='reduce'); bible(A, ver)
                B.evaluate("() => localStorage.setItem('vnext-hl', JSON.stringify({ 'John 3:17': 'gold', 'Genesis 1:3': 'blue', 'Psalms 23:2': 'green' }))"); B.reload(); settle(B, 3)
                calm(A, B); at(A, B, name, ch, v, text); level(A, B); same(k, A, B, view(size))
                if size[0] < 1000 and th != 'white': # further down: past the end of the chapter and into the next one
                    for n, y in enumerate((620, 1900)):
                        for g, q in ((A, '.rscroll'), (B, '[data-reader]')): g.evaluate("q => { document.querySelector(q).firstElementChild.style.top = ''; }", q)
                        for g, q in ((A, '.rscroll'), (B, '[data-reader]')): g.evaluate("([q, y]) => { const s = document.querySelector(q); s.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); s.scrollTop += y; }", [q, y])
                        for g in (A, B): settle(g, 3)
                        for g, q in ((A, '.rscroll'), (B, '[data-reader]')): g.evaluate("q => { document.querySelector(q).scrollTop -= 60; }", q) # the bars come back
                        for g in (A, B): settle(g, 2)
                        level(A, B); same(f'{k}-down{n + 1}', A, B, view(size))
                c1.close(); c2.close()
    # the verse that is picked: fill only, no ring. v3's own bar of a verse lies at the bottom, so only the verse is compared
    (c1, A), (c2, B) = pair(b, 'white', place=('John', 42, 1, 1), reduced_motion='reduce'); calm(A, B); at(A, B, 'John', 3, 16, 'John 3:16')
    A.locator('.verse[data-v="16"] .xrverse-action').first.click(position={'x': 40, 'y': 14}); B.locator('#v999-16 .t').click(position={'x': 40, 'y': 14}); settle(A); settle(B)
    same('picked', A, B, (0, 57, 390, 300)); c1.close(); c2.close()

def sheets(b):
    for size, th in (((390, 844), 'eink'), ((390, 844), 'white'), ((390, 844), 'dark'), ((1280, 800), 'eink')):
        (c1, A), (c2, B) = pair(b, th, size, live={'mbPen': False}, reduced_motion='reduce'); calm(A, B); k = f'{size[0]}-{th}'
        w = 390 if size[0] < 1000 else 640; x = 0 if size[0] < 1000 else 366 # beside the rail of 92
        B.add_style_tag(content='[data-extra] { display: none !important }')
        def both(name):
            A.evaluate(DROP); settle(A); settle(B); r = [g.evaluate("q => { const r = document.querySelector(q).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height)]; }", q) for g, q in ((A, '.sheet'), (B, 'dialog.low > :nth-child(2)'))]
            if r[0] != r[1]: print('  heights', name, r); bad.append((name, r))
            same(name, A, B, (x, r[0][0], w, size[1] - r[0][0]))
        for g in (A, B): g.get_by_role('button', name='Reading options', exact=True).click()
        both(k + '-options')
        A.locator('.rorow', has_text='Text and display').click(); B.locator('dialog button', has_text='Text and display').click(); both(k + '-display')
        A.evaluate("() => { document.querySelector('.sheet .sbody').scrollTop = 9999; }"); B.evaluate("() => { document.querySelector('dialog.low > :nth-child(2) > :last-child').scrollTop = 9999; }"); both(k + '-display-end')
        c1.close(); c2.close()
    # the large view of a picture
    for th in ('eink', 'dark'):
        (c1, A), (c2, B) = pair(b, th, place=('Genesis', 0, 1, 2), reduced_motion='reduce'); calm(A, B); at(A, B, 'Genesis', 1, 1, 'Genesis 1')
        A.locator('.rpx').first.click(); B.get_by_role('button', name=re.compile('^Picture: The Creation')).click()
        for g in (A, B): settle(g, 2); g.wait_for_timeout(500)
        same(th + '-picture', A, B); c1.close(); c2.close()

def functions(b):
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    def fresh(place, theme='eink', view=None, **k):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', reduced_motion='reduce', **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)))
        g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { localStorage.setItem('vnext-place', '%s'); localStorage.setItem('vnext-prefs', '%s'); localStorage.setItem('vnext-view', '%s'); }" % (json.dumps(place), json.dumps({'theme': theme, **{k: v for k, v in (view or {}).items() if k in ('sp', 'names', 'pics', 'par')}}), json.dumps({k: v for k, v in (view or {}).items() if k not in ('sp', 'names', 'pics', 'par')})))
        g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(900); return c, g
    P = lambda g: g.evaluate("JSON.parse(localStorage.getItem('vnext-prefs'))"); V = lambda g: g.evaluate("JSON.parse(localStorage.getItem('vnext-view'))")
    top = "() => { const t = 57; for (const e of document.querySelectorAll('[data-at]')) { const r = e.getBoundingClientRect(); if (r.bottom > t + 2) return [e.id, Math.round(r.top - t)]; } }"
    options = lambda g: g.get_by_role('button', name='Reading options', exact=True).click()
    c, g = fresh({'b': 42, 'c': 3, 'v': 16})
    # each layout, two columns, and what isn't built
    for n, k in (('Compare', 'compare'), ('Split', 'split'), ('One pane', 'single')): options(g); g.get_by_role('radio', name=n, exact=True).click(); g.wait_for_selector('dialog', state='detached'); assert V(g)['layout'] == k
    options(g); g.get_by_role('radio', name='Margins', exact=True).click(); g.get_by_text('Margin Bible isn’t part of this trial yet.').wait_for(); assert V(g)['layout'] == 'single'
    options(g); s = g.get_by_role('switch', name='Two columns'); s.click(); assert V(g)['col2'] and s.get_attribute('aria-checked') == 'true'; s.click(); assert not V(g)['col2']
    # Focus mode opens the player, and Back returns
    g.locator('dialog button', has_text='Focus mode').click(); g.locator('section[aria-label=Player]').wait_for(); assert 'John 3' in g.locator('section[aria-label=Player] h1').inner_text(); g.go_back(); g.wait_for_selector('.verse'); print('ok layouts, focus mode')
    # Text and display: every choice is saved and shows, and the verse at the top stays
    g.wait_for_timeout(900); t0 = g.evaluate(top); options(g); g.locator('dialog button', has_text='Text and display').click(); css = lambda q, p: g.evaluate("([q, p]) => getComputedStyle(document.querySelector(q))[p]", [q, p])
    d = g.locator('dialog'); d.get_by_role('button', name='Larger text', exact=True).click(); assert P(g)['fs'] == 19 and css('section[data-ch]', 'fontSize') == '19px'
    d.get_by_role('slider', name='Text size', exact=True).press('ArrowRight'); assert P(g)['fs'] == 20; d.get_by_role('button', name='Reset text size to 18').click(); assert P(g)['fs'] == 18
    d.get_by_role('button', name='Lora', exact=True).click(); assert P(g)['font'] == 'Lora' and css('section[data-ch]', 'fontFamily').startswith('Lora')
    d.get_by_role('button', name='Airy', exact=True).click(); assert P(g)['sp'] == 'airy' and css('section[data-ch]', 'lineHeight') == '35.1px'
    d.get_by_role('button', name='Larger app text', exact=True).click(); assert P(g)['ts'] == 1.15; d.get_by_role('button', name='Reset app text to 100%').click(); assert P(g)['ts'] == 1
    assert not d.get_by_role('switch', name='Words of Jesus in red').count(), 'Paper has no red'; d.get_by_role('button', name='White', exact=True).click(); assert P(g)['theme'] == 'white'
    red = lambda: css('#v999-16', 'color'); was = red(); d.get_by_role('switch', name='Words of Jesus in red').click(); assert red() != was and not P(g)['red']; d.get_by_role('switch', name='Words of Jesus in red').click()
    d.get_by_role('switch', name='Verse numbers').click(); assert not g.locator('.verse .n').count(); d.get_by_role('switch', name='Verse numbers').click()
    d.get_by_role('switch', name='Cross-reference markers').click(); assert not g.locator('.verse .x').count(); d.get_by_role('switch', name='Cross-reference markers').click()
    d.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog', state='detached'); g.wait_for_timeout(900); t1 = g.evaluate(top); assert t0[0] == t1[0] and abs(t0[1] - t1[1]) <= 24, (t0, t1)
    g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1200); assert css('section[data-ch]', 'fontFamily').startswith('Lora') and css('section[data-ch]', 'lineHeight') == '35.1px' and g.evaluate(top)[0] == t0[0], 'kept after a reload'; c.close(); print('ok text and display, saved')
    # names: the same ones as in v3, for the chapter that is open; a tap opens the drawer, and a tap beside a name picks the verse
    for name, bk, ch, ver in (('John', 42, 4, 'BSB'), ('Genesis', 0, 36, 'BSB'), ('Matthew', 39, 1, 'ASD'), ('Isaiah', 22, 41, 'BSB'), ('Luke', 41, 3, 'CEB')):
        (c1, A), (c2, B) = pair(b, 'white', place=(name, bk, ch, 1), live={'ver': ver}, prefs={'ver': ver}, reduced_motion='reduce'); bible(A, ver)
        for g in (A, B): settle(g, 4)
        a = A.evaluate("() => __vbApp._bl.filter(x => x.range.startContainer.parentElement.closest('[data-v]')).map(x => x.range.startContainer.parentElement.closest('[data-v]').dataset.v + ' ' + x.range)")
        z = B.evaluate("i => ['vnext-ent', 'vnext-entx'].flatMap(k => [...CSS.highlights.get(k)]).filter(r => r.startContainer.parentElement.closest('section').dataset.ch == i).map(r => r.startContainer.parentElement.closest('.verse').dataset.v + ' ' + r)", START[bk] + ch - 1)
        assert len(a) > 3 and sorted(a) == sorted(z), (name, set(a) ^ set(z)); print('  names', name, ch, ver, len(a)); c1.close(); c2.close()
    c, g = fresh({'b': 42, 'c': 4, 'v': 1}, 'white'); g.wait_for_function("CSS.highlights.get('vnext-ent')?.size > 12")
    tap = "w => { for (const r of [...CSS.highlights.get('vnext-ent'), ...CSS.highlights.get('vnext-entx')]) if (String(r) === w && r.startContainer.parentElement.closest('section').dataset.ch == 1000) { const q = r.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; } }"
    g.mouse.click(*g.evaluate(tap, 'Galilee')); g.locator('dialog h2', has_text='Galilee').wait_for(); assert g.locator('dialog').get_attribute('aria-label') == 'Place'; g.keyboard.press('Escape'); g.wait_for_selector('dialog', state='detached')
    g.mouse.click(*g.evaluate(tap, 'Joseph')); g.locator('dialog h2', has_text='Joseph').wait_for(); assert g.locator('dialog').get_attribute('aria-label') == 'Person'; g.keyboard.press('Escape'); g.wait_for_selector('dialog', state='detached'); assert not g.locator('[role=toolbar]').count()
    g.locator('#v1000-1 .n').click(); g.locator('[role=toolbar]').wait_for(); c.close(); print('ok names')
    # parallel passages, pictures, the row about the book
    c, g = fresh({'b': 39, 'c': 3, 'v': 1}); g.get_by_role('button', name=re.compile('^Also in Mark')).first.click(); g.wait_for_timeout(300); assert V(g)['layout'] == 'split' and re.match(r'par:\d+@39\.3$', V(g)['res']); g.evaluate("() => localStorage.setItem('vnext-view', '{}')"); g.reload()
    g.get_by_role('button', name=re.compile('^Parallels: ')).first.click(); g.wait_for_timeout(300); assert V(g)['res'].startswith('par:'); c.close()
    c, g = fresh({'b': 0, 'c': 1, 'v': 1}); g.get_by_role('button', name='Picture: The Creation').click(); d = g.locator('dialog'); d.locator('img').wait_for(); assert g.wait_for_function("document.querySelector('dialog img').naturalWidth > 200") is not False; assert d.locator('figcaption a').count() == 2 and 'Genesis 1:1' in d.inner_text(); g.keyboard.press('Escape'); g.wait_for_selector('dialog', state='detached')
    g.get_by_role('button', name=re.compile('^About Genesis')).click(); g.get_by_role('heading', name='About Genesis').wait_for(); g.go_back(); g.wait_for_selector('.verse'); c.close()
    # switched off: no names, pictures or parallels
    c, g = fresh({'b': 39, 'c': 3, 'v': 1}, view={'names': False, 'pics': False, 'par': False}); g.wait_for_timeout(1500); assert not g.locator('.pic').count() and not g.get_by_role('button', name=re.compile('^(Also in|Parallels)')).count() and not g.evaluate("CSS.highlights.get('vnext-ent')?.size || 0")
    options(g); g.locator('dialog button', has_text='Text and display').click()
    g.get_by_role('switch', name='Pictures while reading').click(); g.evaluate("() => { const p = JSON.parse(localStorage.getItem('vnext-prefs')); localStorage.setItem('vnext-prefs', JSON.stringify({ ...p, names: true, par: true })); dispatchEvent(new StorageEvent('storage', { key: 'vnext-prefs' })); }") # these two are switched in Settings
    g.keyboard.press('Escape'); g.locator('.pic').first.wait_for(); g.get_by_role('button', name=re.compile('^Also in')).first.wait_for(); g.wait_for_function("CSS.highlights.get('vnext-ent')?.size > 3"); c.close(); print('ok parallels, pictures, about, switches')
    # what arrives late doesn't move the words being read
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.add_init_script("if (!localStorage.getItem('vnext-place')) localStorage.setItem('vnext-place', '{\"b\":39,\"c\":14,\"v\":20}')")
    hold = []; late = [0]; g.route(re.compile('harmony|scenes5|heads'), lambda r: r.continue_() if late[0] else hold.append(r)); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(4200); y0 = g.evaluate(top)
    late[0] = 1; [r.continue_() for r in hold]; g.locator('.pic').first.wait_for(state='attached'); g.wait_for_timeout(1200); y1 = g.evaluate(top); assert len(hold) > 1 and y0[0] == y1[0] and abs(y0[1] - y1[1]) <= 1, (y0, y1, len(hold)); c.close(); print('ok holds its place')
    # a drawer is pulled closed by its top edge
    c, g = fresh({'b': 42, 'c': 3, 'v': 16}); options(g); g.wait_for_timeout(500); y = g.evaluate("document.querySelector('dialog.low > :nth-child(2)').getBoundingClientRect().top"); g.mouse.move(195, y + 12); g.mouse.down(); [g.mouse.move(195, y + 12 + k * 40) for k in range(1, 11)]; g.mouse.up(); g.wait_for_selector('dialog', state='detached'); c.close(); print('ok pulled closed')
    for th in ('eink', 'paper', 'white', 'dark'):
        c, g = fresh({'b': 39, 'c': 3, 'v': 1}, th); g.locator('.pic').first.wait_for(state='attached'); g.evaluate(AX)
        def ax(w): g.wait_for_timeout(350); r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, w, r)
        ax('read'); options(g); ax('options'); g.locator('dialog button', has_text='Text and display').click(); ax('display'); g.keyboard.press('Escape'); g.wait_for_selector('dialog', state='detached'); g.locator('.pic').first.evaluate('e => e.click()'); g.locator('dialog img').wait_for(); ax('picture'); c.close()
    print('ok accessibility')

with sync_playwright() as pw:
    b = launch(pw)
    for f in (pictures, sheets, functions):
        if not ONLY or f.__name__ in ONLY.split(','): f(b)
    b.close()
left = [e for e in page_errors if not noise(e)]
print('NOT THE SAME', bad) if bad else None
print('ERRORS', left[:5], csp_hits[:3]) if left or csp_hits else None
print('ALL OK' if not (bad or left or csp_hits) else 'FAILED', flush=True); os._exit(1 if bad or left or csp_hits else 0)
