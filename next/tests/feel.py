"""How the trial feels beside v3: the phone's Back, drawers, tabs, the way back, movement, taps that are felt, large text, the start picture.  ONLY=back,drawer,drawers,tabs,way,move,hap,votdfit,large,boot"""
import os; os.environ['VERBO_TEST_MOTION'] = '1' # this one measures the movement itself
from pair import *
import re
ONLY = os.environ.get('ONLY', '').split(',') if os.environ.get('ONLY') else None
D = 'dialog[open]'
def on(k): return not ONLY or k in ONLY
def trial(b, hash='', place=(42, 3, 16), boot=False, ls=None, fixed_date=None, **k):
    prefs = k.pop('prefs', {}); k.setdefault('viewport', {'width': 390, 'height': 844}); c = b.new_context(service_workers='block', **k); g = c.new_page(); g.set_default_timeout(12000)
    g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:600]))
    g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('vnext-prefs', %s); S('vnext-place', { b: %d, c: %d, v: %d }); for (const [k, v] of Object.entries(%s)) S(k, v); }" % (json.dumps({'theme': 'eink', **prefs}), *place, json.dumps(ls or {})))
    if fixed_date is not None: g.clock.set_fixed_time(fixed_date)
    g.goto(NEXT + hash)
    if not boot: g.wait_for_selector('#boot', state='detached'); g.wait_for_timeout(300)
    return c, g
FITS = "() => { const W = innerWidth, bad = []; for (const e of document.querySelectorAll('button, h1, h2, input, p')) { const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight || !e.checkVisibility({ visibilityProperty: true })) continue; let s = e.parentElement, x = false; while (s) { const o = getComputedStyle(s).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') { x = s.scrollWidth > s.clientWidth + 1 && o !== 'hidden'; if (x) break } s = s.parentElement } if (!x && (r.right > W + 1 || r.left < -1)) bad.push([(e.ariaLabel || e.textContent).slice(0, 30), Math.round(r.left), Math.round(r.right)]); } return [bad, document.scrollingElement.scrollWidth, document.querySelector('main').scrollWidth]; }"
def still(g): g.wait_for_timeout(120); g.wait_for_function("!document.documentElement.dataset.mv"); g.wait_for_timeout(60)
def btn(g, n, box='body', **k): return g.locator(box).get_by_role('button', name=n, **k)
def tab(g, n): btn(g, re.compile('^' + n), 'nav[aria-label=Main]').click(); still(g)
def bk(g): g.go_back(); g.wait_for_timeout(420); still(g)
def shut(g): g.wait_for_selector(D, state='detached'); g.wait_for_timeout(80)
HASH = 'location.hash'; PLACE = "JSON.parse(localStorage.getItem('vnext-place'))"
REF = lambda g: btn(g, re.compile('go to a chapter')).get_attribute('aria-label').split(',')[0]
NOTES = """async () => { const db = await new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => r(q.result); }); return [...db.objectStoreNames]; }"""

with sync_playwright() as pw:
    b = launch(pw)
    if on('back'):
        c, g = trial(b, '#read')
        # every drawer of the reader: Back closes it and the page stays; also after it was closed by hand, and one after the other
        for name in ('Reading options', re.compile('go to a chapter'), re.compile('change Bible version')):
            btn(g, name, '[data-bars]').click(); g.wait_for_selector(D); g.wait_for_timeout(350); bk(g); shut(g); assert g.evaluate(HASH) == '#read' and g.locator('.verse').count(), name
        for _ in range(3): btn(g, 'Reading options').click(); g.wait_for_selector(D); btn(g, 'Close', D).click(); shut(g)
        n = g.evaluate('history.length'); btn(g, 'Reading options').click(); btn(g, re.compile('^Aa Text and display'), D).click(); g.locator(D + '[aria-label="Text and display"]').wait_for(); g.wait_for_timeout(300); assert g.evaluate('history.length') == n, 'the same step is used again'
        bk(g); shut(g); assert g.evaluate(HASH) == '#read'
        # the verse, its Study, a word in it: one step at a time, back to the picked verse
        V = '[data-go="999-16"].t'; bar = g.locator('[role=toolbar]'); g.locator(V).click(); bar.wait_for(); btn(g, 'Study', '[role=toolbar]').click(); g.locator(D).wait_for(); g.wait_for_timeout(400)
        g.locator(D + ' [aria-label=Details] button').nth(2).click(); btn(g, 'Back', D).wait_for(); g.wait_for_timeout(400)
        bk(g); g.locator(D + ' h2', has_text='John 3:16').wait_for(); assert g.evaluate(HASH) == '#read'; bk(g); shut(g); assert bar.count() == 1 and g.locator('.verse:has([aria-pressed=true])').count() == 1, 'Back from Study returns to the picked verse'
        btn(g, 'Study', '[role=toolbar]').click(); g.locator(D).wait_for(); btn(g, 'Close study', D).click(); shut(g); assert not bar.count(), 'Close ends both, as in v3'
        g.locator(V).click(); bar.wait_for(); bk(g); assert not bar.count() and g.evaluate(HASH) == '#read', 'Back lets go of a verse'
        # nothing is left over: the next Back leaves the reader
        tab(g, 'Library'); btn(g, re.compile('^Read'), 'nav').click(); still(g); btn(g, 'Reading options').click(); g.wait_for_selector(D); btn(g, 'Close', D).click(); shut(g); bk(g); assert g.evaluate(HASH) == '#library', g.evaluate(HASH)
        # a drawer of the Journal, and a page opened after a drawer was closed
        tab(g, 'Journal'); btn(g, 'New', exact=True).click(); g.get_by_role('menuitem', name='Note', exact=True).click(); g.locator('.ProseMirror').wait_for(); g.locator('.ProseMirror').click(); g.keyboard.type('A thought'); g.wait_for_timeout(900)
        h = g.evaluate(HASH); assert h.startswith('#note-'); btn(g, re.compile('^Note date')).click(); g.wait_for_selector(D); g.wait_for_timeout(300); bk(g); shut(g); assert g.evaluate(HASH) == h and g.locator('.ProseMirror', has_text='A thought').count(), 'the note stays open'
        btn(g, re.compile('^Note date')).click(); g.wait_for_selector(D); g.keyboard.press('Escape'); shut(g); bk(g); g.get_by_role('heading', name='Journal', exact=True).wait_for(); assert g.evaluate(HASH) == '#journal', g.evaluate(HASH)
        c.close(); print('ok back')
    if on('way'):
        c, g = trial(b, '#search', place=(0, 6, 13)); box = g.get_by_role('searchbox'); box.fill('john 3:16'); g.get_by_role('region', name='Go to reference').get_by_role('button', name=re.compile('^(Open|Go|Read)')).first.click(); still(g); g.locator('.verse.flash').wait_for()
        way = btn(g, re.compile('^Back to'), '[data-bars]'); assert way.get_attribute('aria-label') == 'Back to Search'; r = way.bounding_box(); assert (r['width'], r['height']) == (40, 44) and r['x'] < 10; way.click(); still(g); assert g.evaluate(HASH) == '#search' and box.input_value() == 'john 3:16'
        # the tab itself offers no way back; a jump inside the reader goes back to the passage and to the open drawer
        tab(g, 'Read'); assert not way.count(); g.locator('[data-go="999-16"].t').click(); btn(g, 'Study', '[role=toolbar]').click(); btn(g, re.compile('^Cross-refs'), D).click(); still(g); g.locator(D + ' [aria-label=Details] button', has_text='Romans 5:8').first.click(); g.wait_for_timeout(500); btn(g, re.compile('^(Open|Read)'), D).first.click(); still(g); g.wait_for_timeout(600)
        assert REF(g) == 'Romans 5' and way.get_attribute('aria-label') == 'Back to John 3', (REF(g), way.count()); way.click(); still(g); g.locator(D).wait_for(); g.wait_for_timeout(500); assert g.evaluate(PLACE)['b'] == 42 and g.locator(D + ' h2', has_text='Romans 5:8').count(), 'the drawer it was opened from is there again'
        bk(g); g.locator(D + ' h2', has_text='John 3:16').wait_for(); bk(g); shut(g); assert REF(g) == 'John 3' and g.evaluate(HASH) == '#read'
        c.close(); print('ok way back')
    if on('tabs'):
        import random
        c, g = trial(b, '#library', place=(0, 6, 13)); S = "document.querySelector('main .overflow-y-auto').scrollTop"; g.wait_for_timeout(500)
        g.evaluate("document.querySelector('main .overflow-y-auto').scrollTop = 640"); g.wait_for_timeout(150); tab(g, 'Home'); tab(g, 'Library'); g.wait_for_timeout(750); assert abs(g.evaluate(S) - 640) < 8, g.evaluate(S)
        g.locator('main button', has_text='Nave’s').first.scroll_into_view_if_needed(); g.wait_for_timeout(150); y = g.evaluate(S); g.locator('main button', has_text='Nave’s').first.click(); still(g); bk(g); g.wait_for_timeout(700); assert abs(g.evaluate(S) - y) < 8, (y, g.evaluate(S))
        g.evaluate("document.querySelector('main .overflow-y-auto').scrollTop = 640"); tab(g, 'Library'); g.wait_for_function(S + ' < 4')
        # Read: the start of the chapter, and the toast that goes back
        tab(g, 'Read'); assert REF(g) == 'Genesis 6'; tab(g, 'Read'); t = g.locator('[role=status]', has_text='Start of Genesis 6'); t.wait_for(); assert re.sub(r'\s+', ' ', t.inner_text()).strip() == 'Start of Genesis 6 Back to verse 13' and g.evaluate(PLACE)['v'] == 1
        btn(g, 'Back to verse 13').click(); g.wait_for_timeout(300); assert g.evaluate(PLACE)['v'] == 13; assert g.evaluate(HASH) == '#read'
        tab(g, 'Search'); g.wait_for_timeout(300); FOC = "document.activeElement.getAttribute('aria-label')"; assert g.evaluate(FOC) == 'Search' and not g.locator('body > input').count(); g.keyboard.type('grace'); g.wait_for_timeout(300); tab(g, 'Home'); tab(g, 'Search'); g.wait_for_timeout(300); assert g.evaluate(FOC) == 'Search'; g.keyboard.type('s'); assert g.get_by_role('searchbox').input_value() == 'graces', 'the cursor is at the end'
        c.close(); print('ok tabs')
    if on('drawer'):
        for th in ('eink', 'dark'):
            c, g = trial(b, '#read', prefs={'theme': th}, has_touch=True); P = '[data-low-panel]'; H = lambda: g.locator(P).bounding_box()['height']
            for how in ('version', 'study'):
                if how == 'version': btn(g, re.compile('change Bible version')).click()
                else: g.locator('[data-go="999-16"].t').click(); btn(g, 'Study', '[role=toolbar]').click()
                g.locator(P).wait_for(); g.wait_for_timeout(450); h0 = H(); assert h0 <= 844 * .88 + 1 and (how != 'study' or abs(h0 - 844 * .88) < 1), h0
                assert g.locator('[data-grab]').count() == 1 and g.evaluate("getComputedStyle(document.querySelector('[data-low-panel]')).backgroundColor === (() => { const i = document.createElement('i'); i.style.color = 'var(--surface)'; document.body.append(i); const c = getComputedStyle(i).color; i.remove(); return c })()"), 'the lighter surface'
                if th == 'eink': assert 'grain' in g.evaluate("getComputedStyle(document.querySelector('dialog[open]'), '::after').backgroundImage")
                if how == 'study':
                    top = 844 - h0; g.mouse.move(200, top + 12); g.mouse.down(); [g.mouse.move(200, top + 12 + y) for y in (10, 40, 90, 150)]; assert abs(H() - (h0 - 150)) < 2, 'it follows the finger'
                    [(g.mouse.move(200, top + 12 + y), g.wait_for_timeout(30)) for y in (250, 280, 290, 291, 292)]; g.wait_for_timeout(120); g.mouse.move(200, top + 304); g.mouse.up(); g.wait_for_timeout(450); assert abs(H() - 422) < 3, H() # half the height
                    g.mouse.move(200, 430); g.mouse.down(); [(g.mouse.move(200, 430 + y), g.wait_for_timeout(16)) for y in (20, 120, 260, 380)]; g.mouse.up(); shut(g); assert not g.locator('[role=toolbar]').count()
                else: g.mouse.move(200, 844 - h0 + 12); g.mouse.down(); [(g.mouse.move(200, 844 - h0 + 12 + y), g.wait_for_timeout(16)) for y in (30, 160, 330, 480)]; g.mouse.up(); shut(g)
            c.close()
        print('ok drawers')
    if on('move'):
        SEEN = "window.__a = []; { const f = Element.prototype.animate; Element.prototype.animate = function (k, o) { __a.push([o && o.pseudoElement || this.tagName, JSON.stringify(k), o && o.duration || o]); return f.call(this, k, o); }; } window.__v = []; new MutationObserver(() => { const m = document.documentElement.dataset.mv; if (m) __v.push(m); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mv'] });"
        for calm in (False, True):
            c, g = trial(b, reduced_motion='reduce' if calm else 'no-preference'); g.evaluate(SEEN); g.wait_for_timeout(600)
            def did(): v = g.evaluate('__v.splice(0)'); a = g.evaluate('__a.splice(0)'); return v, a
            tab(g, 'Search'); a = did(); tab(g, 'Library'); z = did(); g.locator('main button', has_text='Nave’s').first.click(); still(g); i = did(); bk(g); o = did()
            g.wait_for_timeout(750); g.evaluate("document.querySelector('main .overflow-y-auto').scrollTop = 0"); g.wait_for_timeout(250); g.locator('[aria-label="Filter library"] button, main [data-slide] button').nth(1).click(); still(g); t = did()
            if calm: assert [x[0] for x in (a, z, i, o, t)] == [[]] * 5, 'nothing moves'
            elif g.evaluate("'startViewTransition' in document"):
                assert (a[0], z[0], i[0], o[0], t[0]) == (['rise'], ['l'], ['in'], ['out'], ['tab']), (a[0], z[0], i[0], o[0], t[0])
                assert any('old(vp0)' in x[0] and '-100%' in x[1] and x[2] == 320 for x in t[1]) and any('new(vp0)' in x[0] and '(100%' in x[1] for x in t[1]), t[1]
            tab(g, 'Read'); g.locator('.verse').first.wait_for(); c.close()
        print('ok movement')
    if on('hap'):
        c, g = trial(b, '#read'); g.evaluate("window.__h = []; Object.defineProperty(navigator, 'vibrate', { value: p => { __h.push(p); return true }, configurable: true })"); did = lambda: g.evaluate('__h.splice(0)')
        btn(g, 'Reading options').click(); assert did() == []; btn(g, re.compile('Dark$'), D).click(); assert did() == [10], 'a choice'; g.wait_for_timeout(100); g.get_by_role('switch', name='Two columns').click(); assert did() == [10], 'a switch'; g.wait_for_timeout(100)
        btn(g, 'Close', D).click(); shut(g); did(); tab(g, 'Library'); assert did() == [], 'not the row at the bottom, as in v3'; g.locator('main [data-slide] button').nth(1).click(); still(g); assert did() == [10], 'a chip, once'; c.close(); print('ok taps')
    if on('drawers'):
        # every other drawer and menu: Back closes it and the page stays; and at 200% text nothing sticks out
        FIT = FITS
        for w, ts in ((390, 1), (390, 2), (320, 2)):
            c, g = trial(b, prefs={'ts': ts, 'theme': 'paper'}, viewport={'width': w, 'height': 720}, ls={'vnext-me': {'skip': 1}}); wide = []
            def see(n, box, open, page='', clicks=1):
                open(); g.locator(box).last.wait_for(); g.wait_for_timeout(500)
                if ts == 2:
                    g.screenshot(path=str(OUT / f'd-{w}-{n}.png')); bad = [x for x in g.evaluate(FIT)[0]]
                    if bad: wide.append((n, bad[:4]))
                n0 = g.locator(box).count(); bk(g); g.wait_for_timeout(300); assert g.locator(box).count() == n0 - 1, (n, 'Back leaves it open'); assert g.evaluate(HASH) == page, (n, g.evaluate(HASH))
            hold = lambda l: (l.scroll_into_view_if_needed(), l.hover(), g.mouse.down(), g.wait_for_timeout(700), g.mouse.up())
            SQ = g.locator('[data-tabsq]').first; N = lambda t: btn(g, t).last.click()
            see('edit-home', D, lambda: btn(g, re.compile('^Edit Home')).click()); see('edit-widgets', D, lambda: btn(g, re.compile('^Edit( widgets)?$')).first.click())
            see('new', '[role=menu]', lambda: btn(g, 'New', exact=True).click()); see('tabs', '[data-tabs][role=dialog]', lambda: SQ.click()); see('square', '[data-tabs][role=menu]', lambda: hold(SQ)); see('hold', '[data-tabs][role=dialog]', lambda: hold(btn(g, re.compile('^Continue$')).first))
            see('verse-of-day', D, lambda: btn(g, re.compile('^More')).first.click()); see('votd-share', D, lambda: btn(g, re.compile('^Share')).first.click())
            tab(g, 'Read'); g.locator('.verse').first.wait_for(); g.wait_for_timeout(500); R = '#read'; V = '[data-go="999-16"].t'; T = '[role=toolbar][aria-label="Verse tools"] >> '
            g.locator(V).click(); g.locator('[role=toolbar]').wait_for(); g.wait_for_timeout(250); g.screenshot(path=str(OUT / f'd-{w}-{ts}-verse.png'))
            for n in ('Study', 'Note', 'Tags', 'Share'): see('verse-' + n, D, lambda: btn(g, n, '[role=toolbar]').click(), R); assert g.locator('[role=toolbar]').count() == (1 if n != 'Note' else g.locator('[role=toolbar]').count()), n; g.locator('[role=toolbar]').count() or g.locator(V).click()
            see('verse-colors', D, lambda: btn(g, 'More highlight colors').click(), R); bk(g); see('passage', D, lambda: btn(g, re.compile('go to a chapter')).click(), R); see('options', D, lambda: btn(g, 'Reading options').click(), R)
            g.evaluate("location.hash = '#margin'"); g.locator('section[data-page]').first.wait_for(); g.wait_for_timeout(500); g.screenshot(path=str(OUT / f'd-{w}-{ts}-margin.png')); M = g.get_by_role('dialog', name='Margin Bible')
            for n in ('Add, and',):
                q = M.get_by_role('button', name=re.compile('^(' + n + ')')); assert q.count(), [x.get_attribute('aria-label') for x in M.get_by_role('button').all()]; see('margin-' + n[:4], D, lambda: q.first.click(), '#margin')
            sh = M.get_by_role('button', name='Shapes', exact=True); sh.click(); M.get_by_role('button', name='Arrow', exact=True).wait_for(); g.wait_for_timeout(200); bk(g); assert not M.get_by_role('button', name='Arrow', exact=True).count() and g.evaluate(HASH) == '#margin', 'Back closes the panel of the bar'
            c.close(); print('WIDE' if wide else 'fits', w, ts, wide, flush=True); assert not wide
        print('ok every drawer closes with Back')
    if on('votdfit'):
        # Jan 2 has a long reference (Lamentations 3:22). At 320 px / 200% the
        # card used to scroll sideways when More or Share took focus, cutting off
        # the heading and verse. Fix the date so this runs on every release.
        c, g = trial(b, prefs={'ts': 2, 'theme': 'paper'}, viewport={'width': 320, 'height': 720}, timezone_id='UTC', fixed_date=datetime(2027, 1, 2, 12, tzinfo=timezone.utc), ls={'vnext-me': {'skip': 1}})
        card = g.locator('[data-votd]').first
        card.get_by_text('Lamentations 3:22', exact=True).wait_for()
        def card_fits():
            return card.evaluate("""e => {
              const b = e.getBoundingClientRect();
              return {scroll: e.scrollLeft, clipped: [...e.querySelectorAll('button,p')].filter(x => {
                const r = x.getBoundingClientRect(); return r.left < b.left-1 || r.right > b.right+1;
              }).map(x => x.ariaLabel || x.textContent.slice(0,30))};
            }""")
        for action in ('More for the verse of the day', 'Share the verse'):
            button = card.get_by_role('button', name=action, exact=True)
            button.scroll_into_view_if_needed()
            before = card_fits(); assert before == {'scroll': 0, 'clipped': []}, (action, before)
            button.click(); g.locator(D).last.wait_for(); still(g)
            after = card_fits(); assert after == {'scroll': 0, 'clipped': []}, (action, after)
            g.screenshot(path=str(OUT / ('votd-320-' + action.split()[0] + '.png')))
            bk(g); shut(g)
            after = card_fits(); assert after == {'scroll': 0, 'clipped': []}, (action, after)
        c.close(); print('ok the long daily verse fits at 200% and stays in place after focus')
    if on('large'):
        FIT = FITS
        for w in (390, 320):
            c, g = trial(b, prefs={'ts': 2, 'theme': 'paper'}, viewport={'width': w, 'height': 700})
            def fit(n): g.wait_for_timeout(300); g.screenshot(path=str(OUT / f'large-{w}-{n}.png')); bad, s, m = g.evaluate(FIT); print('fits' if not bad and max(s, m) <= w else 'WIDE', w, n, bad[:5], s, m, flush=True); return bad or max(s, m) > w
            r = [fit('home')]; r += [(tab(g, n), fit(n))[1] for n in ('Read', 'Library', 'Search', 'Journal')]; btn(g, 'New', exact=True).click(); g.get_by_role('menuitem', name='Note', exact=True).click(); g.locator('.ProseMirror').wait_for(); g.locator('.ProseMirror').click(); g.keyboard.type('x'); r.append(fit('note')); assert not any(r)
            assert g.evaluate("document.querySelector('nav[aria-label=Main]')") is not None; c.close()
        print('ok large text')
    if on('boot'):
        for th in ('eink', 'dark'):
            c, g = trial(b, boot=True, prefs={'theme': th}); g.wait_for_selector('#boot', state='attached'); assert g.locator('#boot svg').count() == 2; g.wait_for_timeout(250); g.screenshot(path=str(OUT / f'boot-{th}.png')); g.wait_for_selector('#boot', state='detached'); g.get_by_text('Continue reading').wait_for(); c.close()
        print('ok start picture')
    left = [e for e in page_errors if not noise(e)]; assert not left, left; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
