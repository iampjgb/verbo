"""What a book of the Library does in the trial: pages turned by taps, keys and a swipe, the slider and the way back, words that are picked and marked, notes, Contents with its search and its marks, reading aloud, and the place that is kept. Where the live app can be asked, it says the same.
python3 next/tests/book.py   VERBO_TEST_ENGINE=webkit for Safari's engine"""
import json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); BK = NEXT + '#library/cm/mhc/42/3'
AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
VOICE = "window.__said = []; class U { constructor(t) { this.text = t } } window.SpeechSynthesisUtterance = U; Object.defineProperty(window, 'speechSynthesis', { value: { speak(u) { window.__said.push(u.text); setTimeout(() => window.__said.length < 3 && u.onend && u.onend(), 60) }, cancel() { window.__hush = (window.__hush || 0) + 1 } } });"

def run(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila', has_touch=True, reduced_motion='reduce'); L, M = c.new_page(), c.new_page()
    for g in (L, M): g.set_default_timeout(10000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}")
    M.add_init_script(VOICE + "navigator.clipboard || Object.defineProperty(navigator, 'clipboard', { value: {} }); navigator.clipboard.writeText = async t => { window.__copy = t }; if (!localStorage.getItem('vnext-place')) { localStorage.setItem('vnext-offready', '1'); localStorage.setItem('vnext-swtip', '1'); localStorage.setItem('vnext-place', JSON.stringify({ b: 42, c: 3, v: 16 })) }")
    L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.evaluate("() => __vbApp.openWork('cm-mhc-42', 2)"); L.wait_for_function("() => document.querySelector('#ur-html')?.dataset.nm === '1'", timeout=60000); L.wait_for_timeout(600); old = L.evaluate("JSON.stringify(Object.keys(localStorage).filter(k => !k.startsWith('vnext-')).sort().map(k => [k, localStorage.getItem(k)]))")
    def start(u=BK): M.goto('about:blank'); M.goto(u); M.locator('.uhtml p').first.wait_for(timeout=60000); M.wait_for_timeout(900)
    M.bring_to_front(); start()
    B = lambda n, **k: M.get_by_role('button', name=n, **k).locator('visible=true'); D = lambda n, **k: M.locator('dialog[open]').last.get_by_role('button', name=n, **k); K = M.keyboard
    SC, ls = M.locator('[role=region]:has(> .uhtml)'), lambda k: M.evaluate("k => JSON.parse(localStorage.getItem('vnext-' + k))", k)
    top = lambda: M.evaluate("Math.round(document.querySelector('.uhtml').parentElement.scrollTop)"); sec = lambda: M.evaluate("+document.querySelector('.uhtml').dataset.sec"); quiet = lambda: M.locator('footer button[aria-expanded]').last
    def shut(): D('Close', exact=True).click(); M.wait_for_selector('dialog[open]', state='detached'); M.wait_for_timeout(250)
    def tap(x, y=400): M.mouse.click(x, y); M.wait_for_timeout(500)
    def spot(n=1): # a line of a paragraph in the middle of the page, away from links
        return M.evaluate("""n => { const s = document.querySelector('.uhtml').parentElement, r = s.getBoundingClientRect(), x = r.left + r.width / 2; const near = e => { const q = e.getBoundingClientRect(); return q.bottom > r.top + 60 && q.top < r.bottom - 120 }, A = [...s.querySelectorAll('.uhtml p')].filter(near), L = A.length ? A : [...s.querySelectorAll('.uhtml li, .uhtml h2, .uhtml h3')].filter(near), e = L[Math.min(n, L.length - 1)], q = e.getBoundingClientRect(); for (let y = Math.max(q.top, r.top) + 4; y < q.bottom; y += 3) { const t = document.elementFromPoint(x, y); if (t && e.contains(t) && !t.closest('a,button,mark,sup')) return [x, y] } }""", n)
    def pick(n=1): x, y = spot(n); tap(x, y); M.get_by_role('toolbar', name='Selected text').wait_for(); return M.evaluate("String(getSelection())")
    bar = M.get_by_role('toolbar', name='Selected text')

    # --- a page at a time, as far as in the live app
    a = [L.evaluate("() => { const s = document.querySelector('#ur-scroll'), y = s.scrollTop; __vbApp.urTurn(1); return Math.round(s.scrollTop) }") for _ in range(3)]; z = []
    for f in (lambda: tap(370), lambda: K.press('ArrowRight'), lambda: K.press('Space')): f(); M.wait_for_timeout(400); z.append(top())
    assert a == z, ('the pages are as long as in the live app', a, z)
    a = [L.evaluate("() => { const s = document.querySelector('#ur-scroll'); __vbApp.urTurn(-1); return Math.round(s.scrollTop) }") for _ in range(3)]; w = z; z = []
    for f in (lambda: tap(20), lambda: K.press('ArrowLeft'), lambda: K.press('Shift+Space')): f(); M.wait_for_timeout(400); z.append(top())
    assert a == z and z[2] == 0, ('and back', a, z); z = w; n0 = quiet().inner_text(); assert re.match(r'Page \d+ of \d,\d\d\d$', n0), n0
    K.press('ArrowLeft'); M.wait_for_timeout(500); assert sec() == 1 and top() > 1000, 'before the first page: the end of the section before'; K.press('ArrowRight'); M.wait_for_timeout(500); assert sec() == 2 and top() == 0
    SWIPE = "async ([a, b]) => { const e = document.querySelector('.uhtml p'), f = (t, x) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, composed: true, pointerId: 5, isPrimary: true, pointerType: 'touch', clientX: x, clientY: 420, buttons: 1 })), h = (t, x) => { const o = new Touch({ identifier: 5, target: e, clientX: x, clientY: 420 }); e.dispatchEvent(new TouchEvent(t, { bubbles: true, cancelable: true, touches: t === 'touchend' ? [] : [o], targetTouches: t === 'touchend' ? [] : [o], changedTouches: [o] })) }; f('pointerdown', a); h('touchstart', a); for (let i = 1; i <= 8; i++) { const x = a + (b - a) * i / 8; f('pointermove', x); h('touchmove', x); await new Promise(r => setTimeout(r, 16)) } f('pointerup', b); h('touchend', b) }"
    try: M.evaluate(SWIPE, [330, 60]); M.wait_for_timeout(900); assert top() == z[0], ('a swipe', top(), z); M.evaluate(SWIPE, [60, 330]); M.wait_for_timeout(900); assert top() == 0, ('a swipe back', top())
    except Exception as e:
        if 'TouchEvent' not in str(e) and 'Touch' not in str(e): raise
        print('   (this engine makes no touches: the swipe is not tried)')
    print('ok pages:', z)

    # --- the slider: opened from the line under the page, moved with the keys, and the way back
    quiet().click(); S = M.get_by_role('slider', name='Go to page'); S.wait_for(); assert quiet().get_attribute('aria-expanded') == 'true'; S.focus(); v = int(S.input_value()); K.press('ArrowRight'); M.wait_for_timeout(1500)
    assert B(re.compile('^Back to page')).count() == 1 and int(M.get_by_role('slider', name='Go to page').input_value()) == v + 1, (v, S.input_value()); B(re.compile('^Back to page')).click(); M.wait_for_timeout(600); assert top() == 0 and sec() == 2 and not B(re.compile('^Back to page')).count()
    r = S.bounding_box(); M.mouse.move(r['x'] + 22 + (r['width'] - 44) * v / int(S.get_attribute('max')), r['y'] + 22); M.mouse.down(); M.mouse.move(r['x'] + r['width'] * .5, r['y'] + 22, steps=8); M.wait_for_timeout(300); M.get_by_text(re.compile('^Started on page')).wait_for(); M.mouse.up(); M.wait_for_timeout(1200); assert sec() > 5, sec(); far = quiet().inner_text()
    B('Dismiss').click(); M.wait_for_timeout(300); assert not B(re.compile('^Back to page')).count(); quiet().click(); M.wait_for_timeout(300); assert not M.get_by_role('slider', name='Go to page').locator('visible=true').count() or quiet().get_attribute('aria-expanded') == 'false'; print('ok the slider and the way back:', n0, '->', far)

    # --- words that are picked
    start(); q = pick(); assert len(q) > 20 and top() == 0; tap(*spot()); M.wait_for_timeout(400); assert not bar.count(), 'the same paragraph again puts it down'
    pick(); B('Highlight green').click(); M.wait_for_timeout(300); h = ls('bookhl')['list']; assert len(h) == 1 and h[0]['c'] == 'green' and h[0]['work'] == 'cm-mhc-42' and h[0]['sec'] == 2 and not bar.count(); assert M.locator('mark.uhx').count()
    M.locator('mark.uhx').first.click(position={'x': 3, 'y': 6}); bar.wait_for(); B('Highlight blue').click(); M.wait_for_timeout(300); assert [x['c'] for x in ls('bookhl')['list']] == ['blue'], 'another colour, no second mark'
    M.locator('mark.uhx').first.click(position={'x': 3, 'y': 6}); bar.wait_for(); B('Copy', exact=True).click(); M.wait_for_timeout(200); t = M.evaluate('window.__copy'); assert t.startswith('“') and re.search(r'”\n— Matthew Henry.*, John 3$', t), t[-80:]
    M.locator('mark.uhx').first.click(position={'x': 3, 'y': 6}); bar.wait_for(); B('Remove', exact=True).click(); M.wait_for_timeout(300); assert ls('bookhl')['list'] == [] and not M.locator('mark.uhx').count()
    pick(); B('Bookmark this page').click(); M.wait_for_timeout(300); assert len(ls('bookbm')['list']) == 1; pick(); assert B('Bookmark this page').get_attribute('aria-pressed') == 'true'; B('Bookmark this page').click(); M.wait_for_timeout(300); assert ls('bookbm')['list'] == []; print('ok marks: a colour, another colour, copied with its source, taken off; a bookmark on and off')
    M.evaluate("() => { const w = document.createTreeWalker(document.querySelector('.uhtml'), 4); for (let n = w.nextNode(); n; n = w.nextNode()) { const i = n.data.indexOf('gospel'); if (i >= 0 && !n.parentElement.closest('a')) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 6); getSelection().removeAllRanges(); getSelection().addRange(r); return } } }"); bar.wait_for(); B('Look up', exact=True).click(); d = M.locator('dialog[open]').last; d.get_by_role('heading', name='gospel', exact=True).wait_for(); d.get_by_role('button', name=re.compile(r'^Matthew 4:23|^\w+ \d+:\d+')).first.wait_for(timeout=60000)
    l = L.evaluate("async () => { __vbApp.lkOpen('look', 'gospel'); for (let i = 0; i < 200; i++) { await new Promise(r => setTimeout(r, 100)); const s = [...document.querySelectorAll('.vb > .sheet')].pop(); if (s && s.querySelectorAll('button').length > 6) { await new Promise(r => setTimeout(r, 1500)); return [...s.querySelectorAll('button b')].map(e => e.textContent) } } }"); M.wait_for_timeout(1500); m = [x for x in d.locator('button b').all_inner_texts()]; assert l and l == m, ('looked up', l, m); shut(); print('ok look up, as in the live app:', m[:4])

    # --- a note on the words, its sign in the text, and words added to a note that is there
    q = pick(); B('Note', exact=True).click(); d = M.locator('dialog[open]').last; x = d.get_by_role('textbox').first; x.wait_for(); M.wait_for_timeout(500); x.fill('Born again'); M.wait_for_timeout(900); D('Done', exact=True).click(); M.wait_for_selector('dialog[open]', state='detached'); M.wait_for_timeout(400)
    h = ls('bookhl')['list']; assert len(h) == 1 and h[0]['nid'] and h[0]['c'] == 'gold'; g = M.locator('.uhtml .nsign'); g.first.wait_for(); g.first.click(); M.locator('dialog[open]').last.get_by_role('button', name=re.compile('Born again')).click(); M.wait_for_selector('.ned'); assert 'Born again' in M.locator('.ned').inner_text(); M.go_back(); M.locator('.uhtml p').first.wait_for(); M.wait_for_timeout(700)
    K.press('ArrowRight'); M.wait_for_timeout(500); y = top(); pick(0); B('Note', exact=True).click(); d = M.locator('dialog[open]').last; d.get_by_role('heading', name='Add to note', exact=True).wait_for(); d.locator('button:has(span.block)').nth(1).click(); M.wait_for_selector('.ned'); M.wait_for_timeout(500); assert M.locator('.ned .blink[data-q]').count() == 1, 'the words came as a link'; M.go_back(); M.locator('.uhtml p').first.wait_for(); M.wait_for_timeout(900); assert abs(top() - y) < 40, ('Back from the note: the same page', y, top()); print('ok notes: a new one, its sign, words added to one that is there')

    # --- Contents: the marks, one taken away and brought back, and the search
    start(); pick(); B('Highlight pink').click(); M.wait_for_timeout(300); pick(0); B('Bookmark this page').click(); M.wait_for_timeout(300)
    B(re.compile('^Contents, 3 marks')).click(); D(re.compile('^My marks')).click(); M.wait_for_timeout(300); d = M.locator('dialog[open]').last; rows = d.locator('[data-low-panel] button:has(svg):has(span.font-serif)'); n = rows.count(); assert n == 3, n
    D('Bookmarks', exact=True).click(); M.wait_for_timeout(200); assert rows.count() == 1; D('Remove bookmark').click(); M.wait_for_timeout(300); assert ls('bookbm')['list'] == [] and d.get_by_text('No bookmarks yet.').count(); B('Undo', exact=True).last.click(); M.wait_for_timeout(300); assert len(ls('bookbm')['list']) == 1
    D('Highlights', exact=True).click(); M.wait_for_timeout(200); assert rows.count() == 1; rows.first.focus(); K.press('Delete'); M.wait_for_timeout(400); assert len(ls('bookhl')['list']) == 1; B('Undo', exact=True).last.click(); M.wait_for_timeout(300); assert len(ls('bookhl')['list']) == 2
    D('Contents', exact=True).click(); d.get_by_label('Search in this book').fill('bronze serpent'); M.wait_for_timeout(600); hits = d.locator('button', has=M.locator('mark.uhl')); l = L.evaluate("q => { const A = __vbApp; A.back(); A.setState({ overlay: 'urtoc', urQ: q }); return new Promise(r => setTimeout(() => r([...document.querySelectorAll('.vb > .sheet mark')].length), 900)) }", 'bronze serpent')
    k = hits.count(); print('   search in the book: live', l, 'trial', k)
    d.get_by_label('Search in this book').fill('brazen serpent'); M.wait_for_timeout(600); assert hits.count() > 0; hits.first.click(); M.wait_for_selector('dialog[open]', state='detached'); M.wait_for_timeout(700); e = M.locator('mark.uhl'); assert e.count() == 1 and e.inner_text().lower() == 'brazen serpent' and e.is_visible(); r = e.bounding_box(); assert 60 < r['y'] < 800, r; assert B('Back to the text').count(); B('Back to the text').click(); M.wait_for_timeout(600); assert sec() == 2 and top() == 0; print('ok Contents: marks, Undo, and the search opens the words')

    # --- how far you are, another size of the text, a phone that is turned, and the place that is kept
    K.press('ArrowRight'); M.wait_for_timeout(300); K.press('ArrowRight'); M.wait_for_timeout(1100); WORDS = "() => { const t = document.querySelector('.uhtml'), y = t.parentElement.getBoundingClientRect().top + 20; for (const e of t.children) if (e.getBoundingClientRect().bottom > y) return e.textContent.slice(0, 50) }"; w = M.evaluate(WORDS)
    for name, rx in (('Percent of the book', r'^\d+% of the book$'), ('Pages left in the section', r'left in this section$|^Last page'), ('Off', r'^$'), ('Page', r'^Page \d')):
        B('Text and display').click(); D(re.compile('^Reading progress')).click(); o = M.locator('dialog[open]').last.get_by_role('option'); got = o.all_inner_texts(); o.filter(has_text=re.compile('^' + name.split()[0])).first.click(); M.wait_for_timeout(200); shut(); assert re.search(rx, quiet().inner_text()), (name, quiet().inner_text(), got)
    M.set_viewport_size({'width': 844, 'height': 390}); M.wait_for_timeout(900); assert M.evaluate(WORDS) == w, ('turned', w, M.evaluate(WORDS)); M.set_viewport_size({'width': 390, 'height': 844}); M.wait_for_timeout(900); assert M.evaluate(WORDS) == w, ('turned back', w, M.evaluate(WORDS))
    M.reload(); M.locator('.uhtml p').first.wait_for(); M.wait_for_timeout(1200); assert M.evaluate(WORDS) == w, ('after a reload', w, M.evaluate(WORDS)); print('ok progress, turning the phone, and a reload')

    # --- read aloud: the page's words, then the next page's; a second tap is quiet
    y = top(); pick(0); B('Listen', exact=True).click(); M.wait_for_function('window.__said.length >= 3', timeout=8000); s = M.evaluate('window.__said'); assert len(s[0]) > 100 and s[0] != s[1] and top() > y; B('Back', exact=True).first.click(); M.wait_for_timeout(500); assert M.evaluate('window.__hush') >= 1; print('ok read aloud')

    # --- a table or a picture with the whole screen, a footnote, a verse; and every part can be read by a screen reader
    bad = []
    for th in ('eink', 'dark'):
        M.evaluate("t => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t }))", th); start(NEXT + '#library/cm/cal/44/9'); M.evaluate(AX)
        def ax(n): M.wait_for_timeout(400); r = M.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 2).map(n => n.html.slice(0, 200) + ' ' + (n.any[0]?.message ?? ''))]))"); r = [v for v in r if v[0] != 'heading-order']; r and bad.append((th, n, r))
        ax('page'); M.evaluate("document.querySelector('.uhtml a.ufn').click()"); M.locator('dialog[open][aria-label="Note"]').wait_for(); ax('footnote'); shut(); pick(0); ax('picked'); B('Close selection tools').click(); M.wait_for_timeout(300); quiet().click(); ax('slider'); quiet().click(); B(re.compile('^Contents')).click(); ax('contents'); D(re.compile('^My marks')).click(); ax('marks'); shut(); B('Text and display').click(); D(re.compile('^Reading progress')).click(); ax('progress'); K.press('Escape'); M.wait_for_timeout(300)
        if M.locator('dialog[open]').count(): shut()
    assert not bad, bad
    print('ok screen reader')
    assert old == M.evaluate("JSON.stringify(Object.keys(localStorage).filter(k => !k.startsWith('vnext-')).sort().map(k => [k, localStorage.getItem(k)]))") or print('   the live app itself saved something in this test'); c.close()

with sync_playwright() as p:
    b = launch(p); run(b); errs = [e for e in page_errors if not noise(e)]; assert not errs, errs[:4]
print('ALL OK', flush=True); os._exit(0)
