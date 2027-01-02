"""Compare and word by word (src/read/Compare.tsx) beside v3: the same picture, dot by dot, and what every button does.
  python3 next/tests/reader_compare.py            ONLY=pictures|grammar|opening|pages|functions|everyone   LOOK=dark   CASE=grk   OUT=/tmp/pictures   VERBO_TEST_ENGINE=webkit
Only the part between the top bar and the bottom menu is compared: those two belong to the reader and the app."""
import os, re
os.environ.setdefault('OUT', '/tmp/reader-compare')
from pair import *
ONLY, LOOK, CASE = (os.environ.get(k, '') for k in ('ONLY', 'LOOK', 'CASE'))
BK = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
IL = {'tr': True, 'me': True, 'gr': False, 'side': False}
HL = {'John 3:16': 'gold', 'John 3:18': 'blue', 'Matthew 17:20': 'green', 'Matthew 17:21': 'pink', 'Numbers 1:8': 'green', 'Numbers 11:9': 'gold'}
# name: (book, chapter, verse), left, right, what else
CASES = {
    'kjv': (('John', 3, 16), 'BSB', 'KJV', {}), 'red-hl': (('John', 3, 14), 'BSB', 'WEB', {'hl': HL}),
    'heads': (('Genesis', 1, 24), 'BSB', 'ASD', {}), 'joined': (('Genesis', 5, 21), 'ASD', 'CEB', {}), 'joined-left': (('Numbers', 1, 5), 'HIL', 'BSB', {'hl': HL}), 'joined-both': (('Numbers', 11, 7), 'ASD', 'CEB', {'hl': HL}), 'joined-heads': (('Numbers', 7, 11), 'BSB', 'HIL', {}),
   
    'psalm': (('Psalms', 51, 1), 'ASD', 'KJV', {}), 'ilo': (('1 Chronicles', 6, 76), 'ILO', 'BSB', {}), 'gap': (('Matthew', 17, 19), 'BSB', 'KJV', {'hl': HL}),
    'about': (('Luke', 1, 1), 'BSB', 'KJV', {}), 'small': (('John', 3, 16), 'BSB', 'KJV', {'fs': 14}), 'big': (('John', 3, 16), 'BSB', 'KJV', {'fs': 26}),
    'grk': (('John', 3, 16), 'BSB', 'GRK', {}), 'grk-plain': (('John', 3, 16), 'BSB', 'GRK', {'il': {'tr': False, 'me': False}}), 'grk-all': (('John', 3, 16), 'KJV', 'GRK', {'il': {'gr': True}, 'hl': HL}),
    'grk-side': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True}}), 'grk-side-all': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True, 'gr': True}}), 'grk-side-plain': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True, 'tr': False, 'me': False}}),
    'grk-about': (('John', 1, 1), 'BSB', 'GRK', {}), 'heb': (('Genesis', 1, 1), 'BSB', 'GRK', {}), 'heb-all': (('Genesis', 1, 3), 'BSB', 'GRK', {'il': {'gr': True}}), 'heb-plain': (('Psalms', 23, 1), 'BSB', 'GRK', {'il': {'tr': False, 'me': False}}),
    'aram': (('Daniel', 2, 4), 'BSB', 'GRK', {}), 'aram-side': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True}}), 'aram-side-all': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True, 'gr': True}}), 'aram-side-plain': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True, 'tr': False, 'me': False}}),
    'aram-only': (('Daniel', 3, 1), 'BSB', 'GRK', {}),
}
WIDE = ['kjv', 'heads', 'joined', 'joined-both', 'about', 'grk', 'grk-side', 'grk-side-all', 'heb', 'heb-all', 'aram', 'aram-side', 'aram-side-all', 'aram-side-plain']
TURN = []
LIMIT = .0005 # the edge of a letter here and there

def go_live(g, at, a, b2, x):
    il = {**IL, **x.get('il', {})}
    # React's state must be committed before openPassage reads the versions.
    # Flush the test setup synchronously rather than returning a promise whose
    # only resolver is a callback in React's queue (Chromium can collect it).
    g.evaluate("""([at, a, b, il, fs, hl]) => {
      const app = window.__vbApp;
      window.ReactDOM.flushSync(() => app.setState({ tab: 'read', stack: [], overlay: null, sel: null, toast: null, playing: false, layout: 'compare', ver: a, ver2: b, fs, hl, ilSay: il.tr, ilM: il.me, ilG: il.gr, ilSide: il.side }));
      if (app.state.layout !== 'compare' || app.state.ver !== a || app.state.ver2 !== b || app.state.fs !== fs) throw new Error('Compare test setup did not commit');
      app.barsOn(); app.openPassage(at[0], at[1], at[2], { quiet: 1 });
    }""", [list(at), a, b2, il, x.get('fs', 18), x.get('hl', {})])
def go_trial(g, at, a, b2, x, theme, **more):
    g.evaluate("""([p, q, v, hl]) => { for (const [k, o] of [['place', p], ['prefs', q], ['view', v], ['hl', hl]]) localStorage.setItem('vnext-' + k, JSON.stringify(o)); }""",
        [{'b': BK.index(at[0]), 'c': at[1], 'v': at[2]}, {'theme': theme, 'ver': a, 'fs': x.get('fs', 18), **more}, {'layout': 'compare', 'ver2': b2, 'il': {**IL, **x.get('il', {})}}, x.get('hl', {})])
    g.goto(NEXT + '?' + str(TURN.append(1) or len(TURN)) + '#read'); g.wait_for_selector('[data-reader] section [data-go]')
# the text above has parts of a dot in its height, and v3 keeps other chapters above than the trial: both verses are put on the same part of a dot
FRAC = """([id, y]) => { const s = document.querySelector('.cmpsc') || document.querySelector('[data-reader]'), e = document.getElementById(id) || s.querySelector(id); if (!e) return null;
 const t = () => e.getBoundingClientRect().top; if (y == null) return t(); const f = s.firstElementChild; f.style.paddingTop = parseFloat(getComputedStyle(f).paddingTop) + ((y - t()) % 1 + 1) % 1 + 'px'; const d = Math.round(t() - y); s.scrollTop += d; for (let n = 0; n < 6 && t() !== y; n++) f.style.paddingTop = parseFloat(f.style.paddingTop) + y - t() + .001 + 'px'; return [t(), d]; }"""
# where the page of the trial ends: the higher of its two columns
END = "() => { const b = document.querySelector('[data-reader]').firstElementChild, P = b.style.clipPath.match(/-?[\\d.]+px/g).map(parseFloat); return b.getBoundingClientRect().top + Math.min(P[9], P[15]) - 1; }"
def place(g): return g.evaluate("""() => { const s = document.querySelector('[data-reader]'); return s.scrollTop; }""")
def ids(at): i = sum(x[1] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books'][:BK.index(at[0])]) + at[1] - 1; return f'v{i}-{at[2]}', f'c{i}'

def pictures(b):
    bad = []
    for theme, size, names in (('eink', (390, 844), list(CASES)), ('dark', (390, 844), list(CASES)), ('eink', (1280, 800), WIDE), ('dark', (1280, 800), WIDE), ('eink', (320, 640), ['kjv', 'joined', 'grk', 'aram-side-all'])):
        if LOOK and LOOK != theme: continue
        names = [n for n in names if not CASE or n in CASE.split(',')]
        if not names: continue
        (c1, A), (c2, B) = pair(b, theme, size)
        for n in names:
            at, a, b2, x = CASES[n]; go_live(A, at, a, b2, x); go_trial(B, at, a, b2, x, theme)
            for g in (A, B): settle(g, 4)
            for g in (A, B): g.add_style_tag(content='[role=status],.vbtoast,.updbar{visibility:hidden!important}'); g.mouse.move(5, 5)
            A.evaluate('__vbApp.barsOn()'); settle(A)
            v, ch = ids(at); sel = f'[data-chh="{at[0]} {at[1]}"]' if at[2] == 1 else f'[data-v="{at[2]}"]:not([data-i])'
            el = ch if at[2] == 1 else v
            # the trial must have the verse right under the bar. v3 is moved to the same place: it sometimes stops with the verse half under its bar (seen in v3 itself: 65 px too far), and the parts of a dot differ
            y = B.evaluate(FRAC, [el, None]); off = y - (157 if b2 == 'GRK' else 101) - (14 if at[2] == 1 else 2)
            def same():
                for _ in range(4): # moving v3 makes its bars slide away now and then: they come back, and it is moved again
                    A.evaluate("document.querySelector('.cmpsc').dispatchEvent(new WheelEvent('wheel', { bubbles: true }))"); A.evaluate(FRAC, [sel, B.evaluate(FRAC, [el, None])]); settle(A, 2); settle(B)
                    if not A.evaluate("document.body.hasAttribute('data-bars-off')"): break
                    A.evaluate('__vbApp.barsOn()'); settle(A)
            same()
            wide = size[0] > 999; end = int(B.evaluate(END)); clip = (92 if wide else 0, 57, size[0] - (92 if wide else 0), min(end, size[1] - (0 if wide else 72)) - 57) # the trial's page ends at a whole line, v3 scrolls on (the owner's decision of December 30)
            part = compare(f'{n}-{theme}-{size[0]}', A, B, clip)
            if part > LIMIT or abs(off) > 1: bad.append((n, theme, size[0], round(part, 5), off))
            if n in ('kjv', 'grk'): # a verse is picked
                for g in (A, B): g.locator('[data-reader] [aria-pressed]' if g is B else '.cmpsc [aria-pressed]').filter(has_text='For God so loved the world').first.click()
                for g in (A, B): settle(g, 2)
                same()
                part = compare(f'{n}-picked-{theme}-{size[0]}', A, B, (clip[0], 57, clip[2] - (440 if wide else 0), min(380, clip[3] - 240, end - 57))) if not wide else 0 # v3 opens Study beside the text there
                if part > LIMIT: bad.append((n, 'picked', theme, size[0], round(part, 5)))
        c1.close(); c2.close()
    print('pictures that differ:', bad or 'none'); return bad

def grammar(b):
    """every grammar code of the whole Bible, and the language of every verse and chapter, worked out by both apps"""
    import subprocess, tempfile
    tmp = Path(tempfile.mkdtemp()); src = (R / 'next/src/read/ilx.ts').as_posix()
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'IL', fileName: () => 's.js' }, outDir: '%s' } })" % (src, tmp / 'out')], cwd=R / 'next', check=True)
    js = re.sub(r'^var IL ?=', 'window.IL =', (tmp / 'out/s.js').read_text(), flags=re.M)
    v3 = (R / 'app.js').read_text(); v3 = 'const ILX = { d: {}, st: {} }, ilOT = b => books.indexOf(b) < 39;' + v3[v3.index('const ilForm'):v3.index('// Verse-level cross-references')] # v3's own lines, run as they are
    c = b.new_context(bypass_csp=True, service_workers='block'); g = c.new_page(); g.goto(URL + 'manifest.webmanifest'); g.evaluate(js + ';window.IL = IL')
    r = g.evaluate("async books => {" + v3 + """ const bad = []; let codes = 0, verses = 0; const seen = new Set();
      for (let i = 0; i < 66; i++) { const W = await (await fetch('/v3/data/ilx/' + i + '.json')).json(), ot = i < 39; ILX.d[books[i]] = W; const chs = new Set();
        for (const [k, ws] of Object.entries(W)) { verses++; chs.add(+k.split(':')[0]); if (ot && IL.mixed(ws) !== ilAram(ws)) bad.push([i, k, IL.mixed(ws), ilAram(ws)]);
          for (const w of ws) { if (IL.form(w, ot) !== ilForm(w[0], ot) || IL.gloss(w) !== ilGloss(w[2])) bad.push([i, k, w]); const q = ot + w[4]; if (seen.has(q)) continue; seen.add(q); codes++; const x = IL.grammar(w[4], ot), y = ilParse(w[4], ot, false); if (x !== y) bad.push([w[4], x, y]); } }
        for (const ch of chs) if (IL.language(i, ch, W) !== ilChLang(books[i], ch)) bad.push([i, ch, IL.language(i, ch, W)]); }
      return { codes, verses, n: bad.length, bad: bad.slice(0, 12) }; }""", BK)
    c.close(); assert r['codes'] > 1000 and r['verses'] > 30000 and not r['n'], r; print('ok grammar', r['codes'], 'codes,', r['verses'], 'verses')

# what is on the page now: every line of text of chapter i, by its place in the text, that shows whole (seen) or is cut by an edge of the page, and what of other chapters shows
# ink: the room above and below the letters doesn't count as cut; .1 is for the rounding of the sums
PAGE = """i => { const s = document.querySelector('[data-reader]'), b = s.firstElementChild, P = b.style.clipPath.match(/-?[\\d.]+px/g).map(parseFloat), r = b.getBoundingClientRect();
 const bar = Math.max(...[...s.parentElement.children].filter(e => e !== s && getComputedStyle(e).position === 'absolute' && e.getBoundingClientRect().top < 200 && !e.matches('[role=toolbar]')).map(e => e.getBoundingClientRect().bottom)), edge = q => q.left < r.left + P[2] ? [Math.max(bar, r.top + P[1]), r.top + P[15]] : [Math.max(bar, r.top + P[7]), r.top + P[9]], top = Math.min(r.top + P[1], r.top + P[7]), end = Math.max(r.top + P[15], r.top + P[9]); // each column has its own edges
 const seen = [], all = [], cut = []; let other = 0, n = 0;
 for (const c of b.children) { const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), g = document.createRange(), mine = +c.dataset.ch === i; if (!mine) { const q = c.getBoundingClientRect(); if (q.bottom < top - 200 || q.top > end + 200) continue; }
  while (w.nextNode()) { if (!w.currentNode.nodeValue.trim()) continue; g.selectNodeContents(w.currentNode); if (mine) n++; let k = 0; for (const q of g.getClientRects()) { if (!q.width || !q.height) continue; k++; const [top, end] = edge(q), ink = q.height * .18, id = n + '.' + k; if (mine) all.push(id);
    if (q.bottom - ink <= top + .1 || q.top + ink >= end - .1) continue; if (q.top + ink >= top - 1 && q.bottom - ink <= end + 1) { if (mine) seen.push(id); else other++; } else cut.push(w.currentNode.nodeValue.slice(0, 40) + ' ' + [q.top, q.bottom, top, end].map(Math.round)); } } }
 const h = document.getElementById('c' + i).getBoundingClientRect(); return { seen, all, cut, other, y: s.scrollTop, title: h.top >= top && h.bottom <= end, room: end - top }; }"""
def opening(b):
    """a chapter or a verse opens where it should, however late its text, its words, what stands above it and the letters come"""
    AT = "id => { const e = document.getElementById(id), b = [...document.querySelectorAll('[data-cmpver],[role=group][aria-label^=Lines]')].pop(); return e && b && +(e.getBoundingClientRect().top - b.getBoundingClientRect().bottom).toFixed(1); }"
    for at in (('John', 3, 1), ('John', 3, 16), ('Romans', 8, 1), ('Acts', 7, 30), ('Genesis', 1, 1), ('Ezra', 4, 1), ('Psalms', 119, 90), ('Daniel', 2, 25), ('Revelation', 22, 1)):
        if CASE and at[0] not in CASE: continue
        for b2, slow in (('GRK', 0), ('GRK', 1), ('KJV', 1)):
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:600])); wait = []
            g.add_init_script(GUARD); g.goto(NEXT); g.evaluate("([p, v]) => { localStorage.setItem('vnext-place', JSON.stringify(p)); localStorage.setItem('vnext-view', JSON.stringify(v)); }", [{'b': BK.index(at[0]), 'c': at[1], 'v': at[2]}, {'layout': 'compare', 'ver2': b2, 'il': IL}])
            if slow: g.route(re.compile(r'/data/|/fonts/|\.woff2'), lambda r: wait.append(r))
            g.goto(NEXT + '?cold#read', wait_until='commit'); v, ch = ids(at); el, want = (ch, 14) if at[2] == 1 else (v, 2); got = []
            for k in range(40 if slow else 24): # one file every 200 ms, the last ones asked for first
                if wait: wait.pop(k * 7 % len(wait)).continue_()
                g.wait_for_timeout(200)
            while wait: wait.pop().continue_(); g.wait_for_timeout(50)
            for _ in range(5): got.append(g.evaluate(AT, el)); g.wait_for_timeout(300)
            assert all(x is not None and abs(x - want) <= 1.5 for x in got), (at, b2, 'slow' if slow else 'cold', got)
            c.close()
        print('ok opening', *at)

def pages(b):
    """nothing scrolls: pages turn, whole, and every line of a chapter is on one of them"""
    sizes = ((390, 844), (320, 640), (1280, 800)); more = {'il': {'gr': True}}
    todo = [(('John', 3, 1), 'BSB', 'KJV', {}), (('John', 3, 1), 'BSB', 'GRK', more), (('Ezra', 4, 1), 'BSB', 'GRK', more), (('Ezra', 4, 1), 'BSB', 'GRK', {'il': {'gr': True, 'side': True}}), (('Ezra', 4, 1), 'BSB', 'CEB', {}), (('Numbers', 7, 1), 'BSB', 'HIL', {})]
    for size in sizes:
        for at, a, b2, x in todo:
            if CASE and at[0] not in CASE: continue
            c = b.new_context(viewport={'width': size[0], 'height': size[1]}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:600]))
            g.add_init_script(GUARD); g.goto(NEXT); go_trial(g, at, a, b2, x, 'eink'); g.wait_for_timeout(1500); i = int(ids(at)[1][1:]); name = f'{at[0]} {b2} {size[0]}{" side" if x.get("il", {}).get("side") else ""}'
            seen, ys, cut, small = set(), [], [], 0
            for n in range(150):
                p = g.evaluate(PAGE, i); cut += p['cut']; assert not p['other'], (name, 'another chapter shows', n, p['other']); assert n or p['title'], (name, 'the chapter begins its page'); assert p['seen'], (name, 'empty page', n, ys); seen |= set(p['seen']); ys.append(p['y'])
                g.keyboard.press(('ArrowRight', 'ArrowDown', 'PageDown', ' ')[n % 4]); g.wait_for_timeout(60)
                if g.evaluate(PAGE, i + 1)['title']: break # its name shows: a last page may be so short that it stands near the top, but hidden
            left = [z for z in p['all'] if z not in seen]; q = g.evaluate(PAGE, i + 1); assert q['title'] and not q['other'], (name, 'the next chapter begins its page')
            back = 0
            for n in range(200):
                g.keyboard.press(('ArrowLeft', 'ArrowUp', 'PageUp', 'Shift+ ')[n % 4]); g.wait_for_timeout(60); p = g.evaluate(PAGE, i); back += 1; assert not p['other'], (name, 'back', n)
                if p['title']: break
            assert back == len(ys), (name, back, len(ys)); assert not left and not cut, (name, 'not on any page', left[:8], len(left), 'cut', cut[:6], len(cut)); print('ok pages', name, len(ys)); c.close()
    # with the paper curling: a swipe sideways and up, the wheel, and nothing moves by a fraction of a page
    for b2 in ('KJV', 'GRK'):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', has_touch=True); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:600]))
        g.add_init_script(GUARD); g.goto(NEXT); go_trial(g, ('John', 3, 16), 'BSB', b2, {}, 'eink'); g.wait_for_timeout(1500); Y = lambda: g.evaluate("document.querySelector('[data-reader]').scrollTop"); rest = lambda: (g.wait_for_function("!document.querySelector('[data-leaf]')"), g.wait_for_timeout(150))
        st = g.evaluate("() => { const e = document.querySelector('[data-paged]'), q = getComputedStyle(e); return [q.overflowY, q.touchAction]; }"); assert st == ['hidden', 'pinch-zoom'], st
        r = g.evaluate("() => { const t = document.getElementById('v999-16').getBoundingClientRect().top, b = [...document.querySelectorAll('[data-cmpver],[role=group][aria-label^=Lines]')].pop().getBoundingClientRect().bottom; return t - b; }"); assert 0 <= r <= 6, r
        y = [Y()]
        def drag(x0, y0, x1, y1, n=8): g.mouse.move(x0, y0); g.mouse.down(); [(g.mouse.move(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n), g.wait_for_timeout(16)) for k in range(1, n + 1)]; g.mouse.up(); g.wait_for_timeout(80); rest()
        drag(330, 500, 40, 480); y.append(Y()); assert y[1] > y[0] + 200, y; drag(60, 500, 350, 480); y.append(Y()); drag(200, 650, 205, 300); y.append(Y()); assert y[3] > y[2] + 200, y
        drag(200, 300, 205, 650); y.append(Y()); g.mouse.move(200, 500); g.mouse.wheel(0, 30); g.wait_for_timeout(400); assert Y() == y[-1], 'a small wheel step moves nothing'; g.mouse.wheel(0, 300); g.wait_for_timeout(80); rest(); assert Y() > y[-1] + 200; assert g.locator('[data-bars=on]').count()
        y = Y(); g.evaluate("() => { document.querySelector('[data-reader]').scrollTop += 77; }"); g.wait_for_timeout(300); assert Y() == y, 'whatever moves it, the page goes back to its place'
        for _ in range(6): # to a page with a verse that begins low on it
            g.keyboard.press('ArrowRight'); g.wait_for_timeout(80); rest(); n = g.evaluate("() => { const s = document.querySelector('[data-reader]').firstElementChild, z = s.getBoundingClientRect().top + parseFloat(s.style.clipPath.match(/-?[\\d.]+px/g)[15]); return [...s.querySelectorAll('[data-at]')].filter(e => e.getBoundingClientRect().top > 400 && e.getBoundingClientRect().bottom <= z + 1).map(e => e.id).pop(); }")
            if n: break
        g.locator('#' + n + ' [role=button]').first.click(); g.get_by_role('toolbar').wait_for(); g.wait_for_timeout(500); u = g.evaluate("n => [document.getElementById(n).getBoundingClientRect().bottom, document.querySelector('[role=toolbar]').getBoundingClientRect().top]", n); assert u[0] <= u[1], ('the menu covers the verse', u)
        g.keyboard.press('ArrowRight'); y = Y(); g.wait_for_timeout(300); assert Y() == y; g.get_by_role('toolbar').get_by_role('button', name='Close').click(); g.wait_for_timeout(400); assert g.evaluate("document.querySelector('[data-reader]').getBoundingClientRect().top") == 0; c.close(); print('ok turning', b2)

def start(b, at, a='BSB', b2='KJV', x={}, theme='eink', size=(390, 844), **k):
    c = b.new_context(viewport={'width': size[0], 'height': size[1]}, service_workers='block', **k); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e)[:600]))
    g.add_init_script(GUARD); g.goto(NEXT); go_trial(g, at, a, b2, x, theme); g.wait_for_timeout(1200); return c, g
def functions(b0):
    start = lambda *a, **k: globals()['start'](b0, *a, **k)
    X = {}
    btn = lambda g, n: g.get_by_role('button', name=n)
    saved = lambda g, k: g.evaluate("k => JSON.parse(localStorage.getItem('vnext-' + k) || 'null')", k)
    TOP = "() => { const s = document.querySelector('[data-reader]'), t = document.querySelector('[role=group][aria-label^=Lines]') ? 157 : 101; for (const e of s.querySelectorAll('[data-at]')) { const r = e.getBoundingClientRect(); if (r.bottom > t + 24) return [e.id, Math.round(r.top - t)]; } }"
    CHS = "() => [...document.querySelectorAll('section[data-ch]')].map(e => +e.dataset.ch)"
    near = lambda x, v, d=1: abs(int(x[0].split('-')[1]) - v) <= d

    # --- the second Bible, changing places, and choosing at the left what stands at the right
    c, g = start(('John', 3, 16)); btn(g, re.compile('^Right version, KJV')).click(); d = g.locator('dialog'); assert d.get_by_role('heading', name='Compare with').count() and d.get_by_role('button', pressed=True).count() == 1
    d.get_by_role('button', name=re.compile('World English Bible')).click(); btn(g, re.compile('^Right version, WEB')).wait_for(); g.get_by_text('Comparing with World English Bible').wait_for(); g.wait_for_timeout(900)
    assert saved(g, 'view')['ver2'] == 'WEB' and near(g.evaluate(TOP), 16), g.evaluate(TOP)
    btn(g, 'Swap the two versions').click(); g.wait_for_timeout(900); assert (saved(g, 'prefs')['ver'], saved(g, 'view')['ver2']) == ('WEB', 'BSB') and near(g.evaluate(TOP), 16)
    btn(g, re.compile('^Left version')).click(); g.locator('dialog').get_by_role('button', name=re.compile('Berean')).click(); g.wait_for_timeout(1200); assert (saved(g, 'prefs')['ver'], saved(g, 'view')['ver2']) == ('BSB', 'WEB'), 'the two change places'
    btn(g, re.compile('^Right version')).click(); g.locator('dialog').get_by_role('button', name=re.compile('^Orig')).click(); btn(g, re.compile('^Right version, Greek')).wait_for(); g.wait_for_timeout(900); assert near(g.evaluate(TOP), 16), g.evaluate(TOP)
    btn(g, 'Swap the two versions').click(); g.get_by_text('Greek can be compared, not read on its own').wait_for(); assert saved(g, 'prefs')['ver'] == 'BSB'; print('ok versions')

    # --- word by word: the lines are kept, a word opens its drawer and stays marked until the drawer closes
    v = '#v999-16 ~ div '; assert g.locator(v + 'button').first.inner_text().split() == ['οὕτως', 'houtōs', 'Thus']
    btn(g, re.compile('^Grammar')).click(); btn(g, re.compile('^Meaning')).click(); btn(g, re.compile('^Transliteration')).click(); btn(g, re.compile('^Side by side')).click(); g.wait_for_timeout(400)
    assert g.locator(v + 'button').first.inner_text().split() == ['οὕτως', 'adv'] and saved(g, 'view')['il'] == {'tr': False, 'me': False, 'gr': True, 'side': True} and near(g.evaluate(TOP), 16)
    g.reload(); g.wait_for_selector(v + 'button'); g.wait_for_timeout(1000); assert btn(g, re.compile('^Grammar')).get_attribute('aria-pressed') == btn(g, re.compile('^Side by side')).get_attribute('aria-pressed') == 'true' and near(g.evaluate(TOP), 16)
    lit = lambda: g.locator('[data-w]').evaluate_all("l => l.filter(e => getComputedStyle(e).boxShadow !== 'none').map(e => e.dataset.w)")
    w = g.locator(v + 'button').nth(2); w.click(); g.locator('dialog').wait_for(); g.wait_for_timeout(1500); assert 'Strong’s G25' in g.locator('dialog').inner_text(), g.locator('dialog').inner_text()[:80]; assert lit() == ['999-16-2'], lit()
    g.keyboard.press('Escape'); g.wait_for_timeout(700); assert not g.locator('dialog').count() and not lit(); w.focus(); g.keyboard.press('Enter'); g.locator('dialog').wait_for(); g.keyboard.press('Escape'); c.close(); print('ok word by word')

    # --- picking verses at either side, a highlight, the letter of the cross-references, the keyboard
    c, g = start(('John', 3, 16)); g.locator('#v999-16 > span').nth(1).click(); on = lambda: g.locator('[data-reader] [aria-pressed=true]').evaluate_all('l => l.map(e => e.dataset.go)'); assert on() == ['999-16']; g.get_by_role('toolbar').wait_for()
    g.locator('#v999-17 [role=button]').first.click(); assert on() == ['999-16', '999-17']; btn(g, 'Highlight gold').click(); g.wait_for_timeout(300); assert saved(g, 'hl') == {'John 3:16': 'gold', 'John 3:17': 'gold'} and on() == ['999-16', '999-17'], 'as in v3, the menu stays'; btn(g, 'Close verse tools').click(); g.wait_for_timeout(200); assert not on()
    bg = lambda i: g.evaluate("i => getComputedStyle(document.getElementById(i)).backgroundColor", i); assert bg('v999-16') == 'rgb(254, 244, 204)' and bg('v999-18') == 'rgba(0, 0, 0, 0)'
    g.locator('#v999-18 [role=button]').first.focus(); g.keyboard.press('Enter'); assert on() == ['999-18']; g.keyboard.press('Enter'); assert not on()
    g.locator('#v999-16 [data-x]').click(); g.locator('[aria-label="Study sections"] [aria-pressed=true]', has_text='Cross-refs').wait_for(); g.locator('dialog button', has_text=re.compile(r'^\S.* \d+:\d+')).first.click(); g.get_by_role('button', name=re.compile(r'^Open .*\d$')).click(); g.wait_for_timeout(1500); assert not g.evaluate(TOP)[0].startswith('v999') and g.locator('[data-cmpver]').count(); c.close(); print('ok verses')

    # --- joined verses are one row, and a mark on a verse without words of its own shows on its passage
    c, g = start(('Numbers', 11, 8), 'ASD', 'CEB', {'hl': {'Numbers 11:9': 'green'}}); assert g.evaluate("getComputedStyle(document.getElementById('v127-8')).backgroundColor") == 'rgb(217, 240, 220)' and re.match('8–9', g.locator('#v127-8').inner_text()); c.close(); print('ok joined')

    # --- on and on in both directions, across chapters and books; the bars stay, and the place is saved
    for b2, at, to in (('KJV', ('John', 20, 1), 24), ('GRK', ('Malachi', 4, 1), 34)):
        c, g = start(at, 'BSB', b2, reduced_motion='reduce'); seen = set(); first = int(ids(at)[1][1:])
        for d, n in (('ArrowRight', to), ('ArrowLeft', to + 12)):
            for k in range(n): g.keyboard.press(d); g.wait_for_timeout(110); L = g.evaluate(CHS); assert L == list(range(L[0], L[-1] + 1)) and len(L) <= 14, L; k % 3 or g.wait_for_timeout(250); q = saved(g, 'place'); seen.add((q['b'], q['c'])) # the place is saved once the page rests
        assert len({q[0] for q in seen}) == 2 and len(seen) >= 3, seen; g.wait_for_timeout(1200); t0 = g.evaluate(TOP); g.wait_for_timeout(900); assert t0 == g.evaluate(TOP); assert g.locator('[data-bars=on]').count() and g.locator('[data-cmpver]').bounding_box()['y'] == 57
        pl = saved(g, 'place'); assert g.evaluate("([b, c]) => document.querySelector('[data-bars] [aria-label*=chapter]').getAttribute('aria-label').includes(' ' + c + ',')", [pl['b'], pl['c']]); g.reload(); g.wait_for_selector('[data-reader] section [data-go]'); g.wait_for_timeout(1500); assert saved(g, 'place') == pl, (pl, saved(g, 'place')); c.close(); print('ok on and on', b2, len(seen), 'chapters')

    # --- the focus may land on a verse of another page: that page is shown. While a drawer or the menu is open, nothing turns
    c, g = start(('John', 3, 1), reduced_motion='reduce'); Y = lambda: g.evaluate("document.querySelector('[data-reader]').scrollTop"); y = Y(); g.locator('#v999-1 [role=button]').first.focus(); SHOWN = ("() => { const r = document.activeElement.getClientRects()[0]; return r.top >= 101 && r.bottom < 772; }")
    for _ in range(24): g.keyboard.press('Tab'); g.wait_for_function(SHOWN)
    assert Y() > y; g.evaluate('document.activeElement.blur()'); btn(g, re.compile('^Right version')).click(); g.locator('dialog[open]').wait_for(); g.wait_for_timeout(600); y = Y(); g.keyboard.press('ArrowRight'); g.wait_for_timeout(300); assert abs(Y() - y) < 2, (y, Y()); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    g.evaluate("document.querySelector('[data-reader]').parentElement.inert = true"); g.keyboard.press('ArrowRight'); g.wait_for_timeout(300); assert Y() == y; g.evaluate("document.querySelector('[data-reader]').parentElement.inert = false"); g.keyboard.press('ArrowRight'); g.wait_for_timeout(300); assert Y() > y; c.close(); print('ok focus and drawers')

    # --- listening: the page turns when the voice comes to a verse that isn't on it, and stays where the person turned to
    VOICE = '''window.__said = []; let cur = null; const P = SpeechSynthesis.prototype; window.SpeechSynthesisUtterance = function (t) { this.text = t }; P.getVoices = () => [{ name: 'Sam', lang: 'en-US', localService: true, default: true, voiceURI: 'Sam' }]; P.speak = u => { cur = u; __said.push(u.text); setTimeout(() => cur === u && u.onstart && u.onstart({}), 5) }; P.cancel = () => { cur = null };
      Object.defineProperty(P, 'speaking', { configurable: true, get: () => !!cur }); Object.defineProperty(P, 'pending', { configurable: true, get: () => false }); window.__end = () => { const u = cur; cur = null; u && u.onend && u.onend({}) };'''
    for b2 in ('BSB', 'GRK'):
        c, g = start(('John', 3, 1), 'KJV', b2); g.add_init_script(VOICE); g.reload(); g.wait_for_selector('[data-reader] section [data-go]'); g.wait_for_timeout(1500); btn(g, re.compile('^Read aloud')).first.click(); now = lambda: int(re.search(r'3:(\d+)', btn(g, re.compile('^Open player')).get_attribute('aria-label'))[1]); btn(g, re.compile('^Open player')).wait_for(); g.wait_for_timeout(1500); ys = set()
        for k in range(14):
            n = now(); r = g.evaluate("n => { const e = document.getElementById('v999-' + n).getBoundingClientRect(), b = document.querySelector('[data-reader]').firstElementChild, P = b.style.clipPath.match(/-?[\\d.]+px/g).map(parseFloat), y = b.getBoundingClientRect().top; return [e.top, e.bottom, y + P[1], y + P[15], document.querySelector('section[aria-label=\"Read aloud\"]').getBoundingClientRect().top]; }", n); assert r[0] < r[3] - 2 and r[1] > r[2] + 2 and r[3] <= r[4] + 1, (b2, n, r); ys.add(g.evaluate("document.querySelector('[data-reader]').scrollTop")); g.evaluate('__end()'); g.wait_for_timeout(1100)
        assert now() >= 14 and len(ys) >= 3, (now(), ys); [(g.wait_for_function("!document.querySelector('[data-leaf]')"), g.keyboard.press('ArrowLeft'), g.wait_for_timeout(200), g.wait_for_function("!document.querySelector('[data-leaf]')"), g.wait_for_timeout(300)) for _ in range(2)]; y = g.evaluate(TOP); g.evaluate('__end()'); g.wait_for_timeout(2600); assert g.evaluate(TOP) == y, (y, g.evaluate(TOP), 'the person turned back: the voice goes on alone') # by the verse at the top: a chapter may be added above meanwhile; c.close()
    print('ok listening')

    # --- a verse that was opened is marked until the next tap, as in v3
    c, g = start(('John', 3, 1)); btn(g, re.compile('go to a chapter')).click(); g.locator('dialog input').fill('Matthew 17:21'); g.keyboard.press('Enter'); g.wait_for_timeout(1500); box = lambda: g.evaluate("getComputedStyle(document.getElementById('v945-21')).boxShadow"); assert '1.5px inset' in box(), box(); g.locator('#v945-22 [role=button]').first.click(); g.wait_for_timeout(300); assert '1.5px inset' not in box(); c.close(); print('ok opened verse')

    # --- the place is kept when the layout changes and changes back
    for b2 in ('KJV', 'GRK'):
        c, g = start(('Psalms', 119, 100), 'BSB', b2); lay = lambda k: (g.evaluate("k => { const v = JSON.parse(localStorage.getItem('vnext-view')); v.layout = k; localStorage.setItem('vnext-view', JSON.stringify(v)); dispatchEvent(new StorageEvent('storage', { key: 'vnext-view' })); }", k), g.wait_for_timeout(1800))
        assert near(g.evaluate(TOP), 100), g.evaluate(TOP)
        for _ in range(2): lay('single'); assert not g.locator('[data-cmpver]').count(); lay('compare'); assert g.locator('[data-cmpver]').count() and near(g.evaluate(TOP), 100, 2), g.evaluate(TOP)
        c.close()
    print('ok place kept')

    # --- the introduction and the chapters that tell the same
    c, g = start(('Luke', 1, 1)); btn(g, re.compile('^Parallels: Matthew 1')).click(); g.wait_for_function("() => { const v = JSON.parse(localStorage.getItem('vnext-view')); return v.layout === 'split' && v.res.startsWith('par:'); }"); c.close(); c, g = start(('Luke', 1, 1)); btn(g, re.compile('^About Luke')).click(); g.wait_for_timeout(700); assert g.evaluate('location.hash') == '#library/intro/41'; g.go_back(); g.wait_for_selector('[data-cmpver]'); c.close(); print('ok ways out')

    # --- files that can't be loaded
    c, g = start(('John', 3, 1)); g.route('**/data/ilx/*', lambda r: r.abort()); g.route('**/data/web/*', lambda r: r.abort())
    btn(g, re.compile('^Right version')).click(); g.locator('dialog').get_by_role('button', name=re.compile('^Orig')).click(); g.get_by_text('The Greek words for John aren’t on this phone yet.').first.wait_for(); g.unroute('**/data/ilx/*'); g.locator('section[data-ch="999"]').get_by_role('button', name='Try again').click(); g.wait_for_selector('[data-w]')
    btn(g, re.compile('^Right version')).click(); g.locator('dialog').get_by_role('button', name=re.compile('^WEB')).click(); g.get_by_text(re.compile('World English Bible for John .* isn’t on this phone yet')).first.wait_for(); assert g.locator('#v999-1').inner_text().count('Pharisees'); g.unroute('**/data/web/*'); g.locator('section[data-ch="999"]').get_by_role('button', name='Try again').click(); g.wait_for_function("() => document.getElementById('v999-1').innerText.split('Nicodemus').length === 3"); c.close(); print('ok failed files')


def everyone(b):
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    # --- everyone: axe, on a phone and wide
    for th in ('eink', 'dark'):
        for size in ((390, 844), (1280, 800)):
            for at, b2, x in ((('John', 3, 16), 'KJV', {'hl': HL}), (('Daniel', 2, 4), 'GRK', {'il': {'gr': True}}), (('Daniel', 2, 4), 'GRK', {'il': {'gr': True, 'side': True}})):
                c, g = start(b, at, 'BSB', b2, x, th, size, bypass_csp=True, reduced_motion='reduce'); g.evaluate(AX)
                def ax(w): r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, size, b2, w, r)
                ax('open'); g.get_by_role('button', name=re.compile('^Right version')).click(); g.wait_for_timeout(300); ax('versions'); g.keyboard.press('Escape'); g.wait_for_timeout(300)
                c.close()
    print('ok axe')

if __name__ == '__main__':
    with sync_playwright() as pw:
        b = launch(pw); bad = []
        if ONLY in ('', 'pictures'): bad = pictures(b)
        if ONLY in ('', 'grammar'): grammar(b)
        if ONLY in ('', 'opening'): opening(b)
        if ONLY in ('', 'pages'): pages(b)
        if ONLY in ('', 'functions'): functions(b)
        if ONLY in ('', 'functions', 'everyone'): everyone(b)
        b.close()
    assert not page_errors, page_errors[:3]
    assert not bad, bad
