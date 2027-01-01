"""A book of the Library beside the live app, box against box, with the rules of study_look.py: a commentary and the books that come with the app, turned pages, the slider, picked words, marks, Contents and its search, and every drawer.
python3 next/tests/book_look.py [name,name]   LOOK=eink,dark,paper,tablet,side,large,largest   LINES=how many differences to print   OUT=a folder for pictures, live and trial side by side   SOFT=1 only tells"""
import base64, difflib, io, json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from testsite import *
from PIL import Image
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
SRC = (R / 'next/tests/study_look.py').read_text(); exec(SRC[SRC.index('\nREAD = '):SRC.index('\ndef both(')]); exec(SRC[SRC.index('\nKNOWN = '):SRC.index('\nbad = {}')])
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = [x for x in (sys.argv[1] if len(sys.argv) > 1 else '').split(',') if x]; LINES = int(os.environ.get('LINES') or 30); OUT = Path(os.environ.get('OUT') or '/tmp/out'); OUT.mkdir(parents=True, exist_ok=True)
LOOKS = {'eink': ('eink', 390, 1100, 1), 'dark': ('dark', 390, 1100, 1), 'small': ('white', 320, 700, 1), 'paper': ('paper', 1280, 1000, 1), 'tablet': ('white', 820, 1180, 1), 'side': ('eink', 844, 390, 1), 'large': ('white', 390, 1100, 1.3), 'largest': ('dark', 390, 1400, 1.75)}
# the same tap in both: the visible one of that name, the last when a drawer lies over the page
def hit(g, n, k=0):
    rx = re.compile(n) if isinstance(n, str) and n.startswith('^') else n
    for role in ('button', 'menuitem', 'tab', 'radio'):
        l = g.get_by_role(role, name=rx, exact=isinstance(rx, str)).locator('visible=true')
        if l.count(): l.nth(k if k >= 0 else l.count() + k).click(); return
    raise Exception(f'nothing called {n}')
def step(f, L, M):
    for g in (L, M):
        g.bring_to_front()
        if callable(f): f(g)
        else: hit(g, *(f if isinstance(f, tuple) else (f,)))
        g.wait_for_timeout(700)
typed = lambda label, t: lambda g: g.get_by_label(label, exact=True).locator('visible=true').last.fill(t)
blur = lambda g: g.evaluate('document.activeElement?.blur()')
# a paragraph in the middle of the page, tapped in its middle, where no link stands
SPOT = """([sel, n]) => { const s = document.querySelector('#ur-scroll') ?? document.querySelector('.uhtml').parentElement, r = s.getBoundingClientRect(), x = r.left + r.width / 2, L = [...s.querySelectorAll(sel)].filter(e => { const q = e.getBoundingClientRect(); return q.bottom > r.top + 60 && q.top < r.bottom - 60 }), e = L[Math.min(n, L.length - 1)], q = e.getBoundingClientRect();
  for (let y = Math.max(q.top, r.top) + 4; y < Math.min(q.bottom, r.bottom); y += 3) { const t = document.elementFromPoint(x, y); if (t && e.contains(t) && !t.closest('a,button,mark,sup')) return [x, y] } return [x, q.top + 8] }"""
def para(n=1):
    def f(g): x, y = g.evaluate(SPOT, ['p', n]); g.mouse.click(x, y); g.wait_for_timeout(500)
    return f
def link(sel, n=0):
    def f(g): g.evaluate("([s, n]) => [...document.querySelectorAll(s.split('|').map(x => '#ur-html ' + x + ', .uhtml ' + x).join())].filter(e => !e.closest('#ur-scv'))[n].click()", [sel, n]); g.wait_for_timeout(900)
    return f
def named(t): # the first link of these words
    def f(g): g.evaluate("t => [...document.querySelectorAll('#ur-html a, .uhtml a')].filter(e => !e.closest('#ur-scv') && e.textContent.trim() === t)[0].click()", t); g.wait_for_timeout(1500)
    return f
def key(k, n=1): return lambda g: [(g.keyboard.press(k), g.wait_for_timeout(450)) for _ in range(n)]
quiet = '^(Page slider|Page \\d)'
def slide(f, up=False): # the thumb is held at a part of the way
    def h(g):
        b = g.get_by_role('slider', name='Go to page').bounding_box(); y = b['y'] + 22; v = g.get_by_role('slider', name='Go to page').evaluate('e => (+e.value) / (+e.max)'); x = lambda p: b['x'] + 22 + (b['width'] - 44) * p
        g.mouse.move(x(v), y); g.mouse.down(); [g.mouse.move(x(v + (f - v) * k / 8), y) for k in range(1, 9)]; g.wait_for_timeout(500)
        if up: g.mouse.up(); g.wait_for_timeout(900)
    return h
def word(g): # two taps on a word of the page
    x, y = g.evaluate("""() => { const r = (document.querySelector('#ur-html') ?? document.querySelector('.uhtml')), w = document.createTreeWalker(r, 4), b = r.parentElement.getBoundingClientRect(); for (let n = w.nextNode(); n; n = w.nextNode()) { const m = /\\bgrace\\b|\\bfaith\\b|\\blove\\b|\\bwater\\b/.exec(n.data); if (!m || n.parentElement.closest('a')) continue; const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); const q = g.getBoundingClientRect(); if (q.top < b.top + 10 || q.bottom > b.bottom - 10) continue; getSelection().removeAllRanges(); getSelection().addRange(g); return [q.left, q.top] } return [0, 0] }"""); g.wait_for_timeout(600)
CM, PP, CO, WA = ('cm-mhc-42', 2), ('pre-pilgrims-progress', 2), ('pre-confessions', 3), ('pre-wars', 3)
# name, the book and its section, what is tapped, and 1 when only the drawer on top is compared
PAGES = [('cm', CM, [], 0), ('cm2', CM, [key('ArrowRight', 2)], 0), ('cm3', CM, [key('ArrowRight', 3), key('ArrowLeft')], 0), ('verse', CM + ('v16',), [], 0), ('pp', PP, [], 0), ('pp2', PP, [key('ArrowRight', 2)], 0), ('title', ('pre-pilgrims-progress', 0), [], 0), ('co', CO, [], 0), ('wa', WA, [key('ArrowRight', 1)], 0), ('cal', ('cm-cal-44', 8), [], 0), ('sco', ('cm-sco-42', 0), [], 0), ('mh', ('cm-mh-42', 2), [], 0), ('tdv', ('cm-tdv-18', 22), [], 0),
    ('slider', CM, [quiet], 0), ('held', CM, [quiet, slide(.4)], 0), ('heldpp', PP, [quiet, slide(.7)], 0), ('jumped', PP, [quiet, slide(.6, True)], 0), ('jumpback', PP, [quiet, slide(.6, True), '^Back to page'], 0),
    ('picked', CM, [para()], 0), ('pickedslider', CM, [para(), quiet], 0), ('word', CM, [word], 0), ('green', CM, [para(), 'Highlight green'], 0), ('again', CM, [para(), 'Highlight green', link('mark.uhx')], 0), ('marked', CM, [para(), 'Bookmark this page', para()], 0),
    ('toc', CM, ['^Contents'], 1), ('tocpp', PP, ['^Contents'], 1), ('tocopen', CM, ['^Contents', ('^Expand ', 0)], 1), ('tocshut', PP, ['^Contents', ('^Collapse ', 0)], 1), ('tocfind', PP, ['^Contents', typed('Search in this book', 'burden'), blur], 1), ('tocnone', PP, ['^Contents', typed('Search in this book', 'xyzzy'), blur], 1), ('tocmarks', CM, ['^Contents', '^My marks'], 1), ('marks', CM, [para(), 'Highlight pink', para(0), 'Bookmark this page', '^Contents', '^My marks'], 1), ('marksbm', CM, [para(), 'Highlight pink', '^Contents', '^My marks', 'Bookmarks'], 1), ('toccount', CM, [para(), 'Highlight pink', '^Contents'], 1), ('found', PP, ['^Contents', typed('Search in this book', 'burden'), '^The First Part'], 0),
    ('aa', CM, ['Text and display'], 1), ('progress', CM, ['Text and display', '^Reading progress'], 1), ('foot', ('cm-cal-44', 8), [link('a.ufn')], 1), ('look', CM, [word, 'Look up'], 1), ('note', CM, [para(), 'Note', blur], 1), ('ref', CM, [link('a.uref')], 1),
    # the small drawers that open from a book: only as tall as what they hold, and taller after a tap on their top
    ('refverse', CM, [named('ver. 1-21')], 1), ('refmore', CM, [named('ver. 1-21'), '^Make the drawer'], 1), ('who', CM, [named('Nicodemus')], 1), ('whomore', CM, [named('Nicodemus'), '^Make the drawer'], 1), ('where', WA, [key('ArrowRight', 1), named('Jerusalem')], 1), ('whosverse', CM, [named('Nicodemus'), '^John 3:1'], 1)]
def shown(g): g.wait_for_timeout(200)
def both(L, M, page):
    bk, sec, *fid = page[1]
    L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(400)
    if bk.startswith('pre-'): L.wait_for_function("() => (__vbApp.state.libUser || []).some(x => x.id === 'pre-confessions') && !__vbApp.state.libImp", timeout=60000); L.evaluate("k => __vbApp.clsGet(k)", bk)
    L.evaluate("() => { __vbApp.setState({ hls: [], bms: [], notes: [], libUser: (__vbApp.state.libUser || []).map(x => ({ ...x, pos: null })) }) }"); L.evaluate("([k, s, f]) => __vbApp.openWork(k, s, f)", [bk, sec, fid[0] if fid else None]); L.wait_for_function("() => document.querySelector('#ur-html')?.dataset.nm === '1'", timeout=60000); L.wait_for_timeout(900)
    M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT); M.wait_for_timeout(300); M.evaluate("() => { for (const k of ['bookhl', 'bookbm', 'shelf', 'urprog']) localStorage.removeItem('vnext-' + k) }")
    M.goto('about:blank'); M.goto(NEXT + '#library/' + (f"bk/{bk}/{sec}" if bk.startswith('pre-') else 'cm/{1}/{2}/{0}'.format(sec + 1, *bk.split('-')[1:]) + (f'/{fid[0][1:]}' if fid else ''))); M.locator('.uhtml > *').first.wait_for(state='attached', timeout=60000); M.wait_for_timeout(1800)
    for f in page[2]: step(f, L, M)
    for g in (L, M): g.evaluate("() => { if (!document.querySelector('.ubar[role=toolbar], [role=toolbar][aria-label=\"Selected text\"]')) getSelection().removeAllRanges() }"); g.wait_for_timeout(300)
bad = {}
with sync_playwright() as pw:
    b = launch(pw)
    for th in (os.environ.get('LOOK') or 'eink').split(','):
        THEME, W_, H_, TS = LOOKS[th]
        c = b.new_context(viewport={'width': W_, 'height': H_}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
        for g in (L, M): g.set_default_timeout(8000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-disp',{ts:%s});S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % (THEME, TS))
        M.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs')){localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s',ts:%s}));localStorage.setItem('vnext-offready','1');localStorage.setItem('vnext-swtip','1');localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}" % (THEME, TS))
        for page in PAGES:
            n, low = page[0], page[3]
            if ONLY and n not in ONLY: continue
            try: both(L, M, page); L.bring_to_front(); x = L.evaluate(READ, '.vb > .sheet:last-of-type' if low else '.page:has(> #ur-scroll)'); M.bring_to_front(); y = M.evaluate(READ, 'dialog[open] [data-low-panel]' if low else 'div:has(> [role=region] > .uhtml)')
            except Exception as e: print('FAIL', th, n, str(e)[:500].replace('\n', ' '), flush=True); bad[f'{th} {n}'] = 'fail'; x = y = None
            if x and y: x, y = ([i for i in z if not (i[0] == 'box' and i[6].startswith(('0.0.0.107', '12.13.11.209')))] for z in (x, y)) # the darker page behind a small menu
            P = []
            for g in (L, M): g.bring_to_front(); P.append(Image.open(io.BytesIO(g.screenshot(animations='disabled'))).convert('RGB'))
            for g in (L, M): g.mouse.up()
            i = Image.new('RGB', (P[0].width * 2 + 12, P[0].height), 'red'); i.paste(P[0], (0, 0)); i.paste(P[1], (P[0].width + 12, 0)); i.save(OUT / f'{th}-{n}.png')
            if n in (os.environ.get('SHOW') or '').split(','): o = io.BytesIO(); i.resize((i.width * 3 // 4, i.height * 3 // 4)).save(o, 'JPEG', quality=60); print('PICTURE', f'{th}-{n}', base64.b64encode(o.getvalue()).decode(), flush=True)
            if x is None: continue
            tall = [g.evaluate("() => { const l = [...document.querySelectorAll('#ur-scroll, [role=region]')].filter(e => e.offsetParent && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > innerHeight / 2); return l[0]?.scrollHeight - l[0]?.clientHeight }") for g in (L, M)] # how far the page goes down
            if not low and tall[0] and abs(tall[0] - tall[1]) > 1: print('LONG', th, n, tall); bad.setdefault(f'{th} {n}', f'{tall} long')
            d, of = compare(x, y, TS != 1); print(f'{"same" if not d else "DIFF"} {th} {n}: {len(d)} of {of}', flush=True); [print(line(o)) for o in d[:LINES]]
            if d: bad[f'{th} {n}'] = len(d)
            if TS == 1:
                o = over(L, M)
                if o: print(f'OVER {th} {n}: {len(o)} squares differ', o[:12], flush=True); bad.setdefault(f'{th} {n}', f'{len(o)} squares')
        c.close()
    print('different:', bad); errs = [e for e in page_errors if not noise(e)]; print(errs[:5])
if not os.environ.get('SOFT'): assert not bad and not errs, bad
