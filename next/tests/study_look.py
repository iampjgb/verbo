"""The study pages of the trial beside the live app, box against box: every word, picture and filled or outlined box must stand at the same place, in the same size and colour.
python3 next/tests/study_look.py [name,name]   LOOK=eink,dark,large   LINES=how many differences to print for a page   PICS=1 prints small pictures into the log"""
import base64, difflib, io, json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = [x for x in (sys.argv[1] if len(sys.argv) > 1 else '').split(',') if x]; LINES = int(os.environ.get('LINES') or 40)
# look: theme, width, height, size of the app's text. Phones are drawn long, so more of a page is compared
LOOKS = {'eink': ('eink', 390, 1500, 1), 'dark': ('dark', 390, 1500, 1), 'white': ('white', 375, 1400, 1), 'paper': ('paper', 1280, 1000, 1), 'tablet': ('paper', 820, 1180, 1), 'side': ('eink', 844, 390, 1), 'large': ('white', 390, 1500, 1.3), 'largest': ('dark', 390, 1500, 1.75)}
# the page on top, not what a page covers
tap = lambda n: lambda g: g.locator('.vb > .page:last-of-type button:not([aria-hidden=true]), #root button:not([aria-hidden=true]), dialog button', has_text=re.compile(r'^\s*' + n)).locator('visible=true').first.click()
prof = lambda i, t='about': dict(profId=i, pgTab=t)
# name, the live app's page and what it needs, the trial's address, what is tapped in both
PAGES = [('people', 'people', {}, 'people', []), ('places', 'people', {}, 'people', [tap('Places')]), ('person', 'profile', prof('fp671'), 'people/fp671', []), ('family', 'profile', prof('fp671', 'family'), 'people/fp671/family', []), ('life', 'profile', prof('fp671', 'life'), 'people/fp671/life', []), ('verses', 'profile', prof('fp671', 'verses'), 'people/fp671/verses', []), ('topics', 'profile', prof('fp671', 'verses'), 'people/fp671/verses', [tap('By topic')]), ('more', 'profile', prof('fp671'), 'people/fp671', [tap('Read more')]), ('woman', 'profile', prof('fp1652'), 'people/fp1652', []), ('place', 'profile', prof('fl637'), 'people/fl637', []), ('event', 'profile', prof('fe100'), 'people/fe100', []),
    ('events', 'events', {}, 'events', []), ('lives', 'events', {}, 'events', [tap('Lives')]), ('gen', 'gen', {}, 'gen', []), ('genlist', 'gen', {}, 'gen', [tap('List')]),
    ('things', 'things', {}, 'things', []), ('food', 'food', {}, 'food', []), ('foods', 'food', {}, 'food', [tap('Foods')]), ('facts', 'food', {}, 'food', [tap('Did you')]), ('recipe', 'food', {}, 'food', [tap('Ezekiel’s bread')]), ('media', 'media', {}, 'media', []), ('sound', 'media', {}, 'media', [tap('Sound')]), ('picture', 'mview', {'mv': {'l': list(range(1739)), 'k': 0}}, 'media/0', []), ('thing', 'thing', {'thId': 'o11.6.2.4', 'thTab': 'about', 'thMore': {}}, 'things/o11.6.2.4', []), ('thingverses', 'thing', {'thId': 'o11.6.2.4', 'thTab': 'verses', 'thMore': {}}, 'things/o11.6.2.4', [tap('Verses')]), ('thingwords', 'thing', {'thId': 'o11.6.2.4', 'thTab': 'words', 'thMore': {}}, 'things/o11.6.2.4', [tap('Words')]),
    ('conc', 'conc', {}, 'conc', []), ('concgreek', 'conc', {}, 'conc', [tap('Greek')]), ('word', 'concW', {'ccW': 'grace', 'ccF': 'all', 'ccT': 'all', 'ccB': None, 'ccMore': 0}, 'conc/grace', []), ('used', 'words', {}, 'used', []), ('usedbook', 'words', {}, 'used', [tap('One book')]), ('usedgreek', 'words', {}, 'used', [tap('Hebrew, Greek')]), ('greekletters', 'alph', {}, 'letters', [tap('Greek')]), ('seven', 'alph', {}, 'letters', [tap('Numbers'), tap('7$')]), ('concnum', 'conc', {}, 'conc', [tap('Hebrew'), tap('By number')]), ('letters', 'alph', {}, 'letters', []), ('numbers', 'alph', {}, 'letters', [tap('Numbers')]), ('letter', 'alph', {}, 'letters', [tap('(ב\\s*)?Bet')]),
    ('charts', 'charts', {}, 'charts', []), ('harmony', 'harmony', {}, 'charts/parallel', []), ('harmonyot', 'harmony', {}, 'charts/parallel', [tap('Old Testament')]), ('money', 'money', {}, 'charts/money', []), ('length', 'money', {}, 'charts/money', [tap('Length')]), ('hcal', 'hcal', {}, 'hcal', []), ('feasts', 'hcal', {}, 'hcal', [tap('Feasts')]), ('year', 'hcal', {}, 'hcal', [tap('Year')]),
    ('trivia', 'triv', {}, 'trivia', []), ('quiz', 'triv', {}, 'trivia', [tap('Answer it')]), ('answer', 'triv', {}, 'trivia', [tap('Answer it'), tap('A young donkey')]), ('feast', 'hcal', {}, 'hcal', [tap('Feasts'), tap('Passover')]), ('coin', 'money', {}, 'charts/money', [tap('Denarius')]), ('weight', 'money', {}, 'charts/money', [tap('Weight')]), ('chart', 'harmEv', {'harmE': 18, 'harmM': None, 'harmAt': None}, 'charts/event/18', []), ('trivfacts', 'triv', {}, 'trivia', [tap('Facts')]), ('score', 'triv', {}, 'trivia', [tap('My score')])]
# what a page is made of: [what it is, what it shows, x, y, width, height, how it looks]
READ = """root => { const out = [], r1 = v => Math.round(v * 2) / 2, P = document.querySelector(root) ?? document.body, B = P.getBoundingClientRect(), H = innerHeight;
 const clear = c => !c || c === 'transparent' || /, 0\\)$/.test(c) || /\\/ 0\\)$/.test(c), in_ = r => r.width > .5 && r.height > .5 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < innerWidth;
 const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data].join('.') };
 const pr = document.createElement('i'); pr.style.background = 'var(--bg)'; P.append(pr); const paper = rgb(getComputedStyle(pr).backgroundColor); pr.remove();
 const shut = e => { for (let p = e, free = 0; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < .02) return 1; if (/hidden|auto|scroll|clip/.test(s.overflowX + s.overflowY) && p !== e && !free) { const a = p.getBoundingClientRect(), b = e.getBoundingClientRect(); if (b.right <= a.left || b.left >= a.right - 1 || b.bottom <= a.top || b.top >= a.bottom || a.width <= 1) return 1 } if (s.position === 'fixed') free = 1 /* the live app's rail: what is fixed isn't cut off by the parts around it */ } return 0 };
 P.normalize(); // words that React keeps in pieces are one line of text again
 const w = document.createTreeWalker(P, NodeFilter.SHOW_TEXT);
 const T = []; // the words, line by line: how a sentence is cut into pieces of the page is no difference
 for (let n; (n = w.nextNode());) { const v = n.nodeValue, e = n.parentElement; if (!v.trim() || /^(SCRIPT|STYLE|OPTION)$/.test(e.tagName)) continue; const s = getComputedStyle(e), er = e.getBoundingClientRect(); if (shut(e) || er.width <= 1 && s.position === 'absolute') continue; const look = `${parseFloat(s.fontSize).toFixed(1)} ${s.fontWeight} ${s.fontFamily.split(',')[0].replace(/"/g, '')} ${rgb(s.color)} ${s.fontStyle[0]}`, g = document.createRange(); let cur = null, m; const re = /\\S+/g;
  const clip = []; for (let p = e; p && p !== document.documentElement; p = p.parentElement) { const q = getComputedStyle(p); if (/hidden|auto|scroll|clip/.test(q.overflowX + q.overflowY)) clip.push(p.getBoundingClientRect()); if (q.position === 'fixed') break }
  while ((m = re.exec(v))) { g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); for (const r of g.getClientRects()) { if (!in_(r) || clip.some(c => r.right <= c.left + 1 || r.left >= c.right - 1 || r.bottom <= c.top + 1 || r.top >= c.bottom - 1)) continue; if (cur && Math.abs(cur.y - r.top) < 1 && r.left >= cur.x + cur.w - 3 && r.left - cur.x - cur.w < 9) { if (cur.at !== m.index) cur.t += ' ' + m[0]; cur.w = r.right - cur.x } else { cur = { t: m[0], x: r.left, y: r.top, w: r.width, h: r.height, look }; T.push(cur) } cur.at = m.index } } }
 T.sort((a, b) => a.y - b.y || a.x - b.x); const J = [];
 for (const t of T) { const o = J.find(o => o.look === t.look && Math.abs(o.y - t.y) < 1 && Math.abs(o.h - t.h) < 1 && t.x - o.x - o.w > -2 && t.x - o.x - o.w < 7); if (o) { o.t += (t.x - o.x - o.w > 1.5 ? ' ' : '') + t.t; o.w = t.x + t.w - o.x } else J.push(t) }
 for (const t of J) out.push(['t', t.t.slice(0, 60), r1(t.x), r1(t.y), r1(t.w), r1(t.h), t.look]);
 for (const e of P.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (!in_(r)) continue; const s = getComputedStyle(e); if (/gradient/.test(s.backgroundImage) && / 1px$/.test(s.backgroundSize) && !shut(e)) { const low = /100%$/.test(s.backgroundPosition), m = /(rgba?\\([^)]*\\)|color\\([^)]*\\))/.exec(s.backgroundImage); out.push(['line', '', r1(r.left), r1(low ? r.bottom - 1 : r.top), r1(r.width), 1, m ? rgb(m[1]) : '']) }
  const svg = e.tagName === 'svg', img = e.tagName === 'IMG' || /url\\(/.test(s.backgroundImage) && !/data:image\\/svg/.test(s.backgroundImage), box = !e.closest('svg') && (!clear(s.backgroundColor) || ['Top', 'Right', 'Bottom', 'Left'].some(k => parseFloat(s['border' + k + 'Width']) && s['border' + k + 'Style'] !== 'none' && !clear(s['border' + k + 'Color'])) || s.boxShadow !== 'none'); if (!(svg || img || box || /^(INPUT|SELECT)$/.test(e.tagName)) || shut(e) || (r.height >= H - 1 && r.width >= B.width - 1)) continue;
  const bs = s.borderImageSource !== 'none' ? [1, 1, 1, 1] : ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' || clear(s['border' + k + 'Color']) ? 0 : parseFloat(s['border' + k + 'Width'])), some = bs.filter(x => x).length, one = some && some < 4, on = !clear(s.backgroundColor) && !e.closest('svg') ? rgb(s.backgroundColor) : '', flat = !on || on === paper || on === '0.0.0.0';
  if (!svg && !img && !e.closest('svg')) {
   if (some && some < 4) { if (bs[0] && !bs[2]) out.push(['line', '', r1(r.left), r1(r.top), r1(r.width), bs[0], rgb(s.borderTopColor)]); if (bs[2] && !bs[0]) out.push(['line', '', r1(r.left), r1(r.bottom - bs[2]), r1(r.width), bs[2], rgb(s.borderBottomColor)]) }
   if (flat && (!some || some < 4) && s.boxShadow === 'none' && !/^(INPUT|SELECT)$/.test(e.tagName)) continue;
   if (on && r.height <= 3 && r.width > 12) { out.push(['line', '', r1(r.left), r1(r.top), r1(r.width), r1(r.height), on]); continue }
   if (/^(INPUT|SELECT)$/.test(e.tagName) && flat && !some) { out.push(['input', e.placeholder || '', r1(r.left), r1(r.top), r1(r.width), r1(r.height), e.type === 'range' ? '' : parseFloat(s.fontSize).toFixed(1)]); continue }
  }
  out.push([svg ? 'icon' : img ? 'pic' : e.tagName === 'INPUT' ? 'input' : 'box', e.tagName === 'INPUT' ? e.placeholder : '', r1(r.left), r1(r.top), r1(r.width), r1(r.height), svg ? rgb(s.color) : `${clear(s.backgroundColor) ? '-' : rgb(s.backgroundColor)} b${one ? '0000' : bs.join('')} ${!one && bs.some(x => x) ? rgb(s['border' + ['Top', 'Right', 'Bottom', 'Left'][bs.findIndex(x => x)] + 'Color']) : ''} r${Math.min(parseFloat(s.borderTopLeftRadius) || 0, r1(Math.min(r.width, r.height) / 2))}${s.boxShadow !== 'none' ? ' sh' : ''}${e.tagName === 'INPUT' ? ' ' + parseFloat(s.fontSize).toFixed(1) : ''}`]) }
 return out }"""
def both(L, M, page):
    name, p, st, to, do = page
    L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(500); L.evaluate("([p, s]) => __vbApp.setState({ tab: 'library' }, () => __vbApp.push(p, s))", [p, st]); L.wait_for_timeout(2300); [(f(L), L.wait_for_timeout(1300)) for f in do]
    M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT + '#library/' + to); M.wait_for_timeout(2300); [(f(M), M.wait_for_timeout(1300)) for f in do]
KNOWN = {'Show the full list, 13,366 words': 'Show the full list, 13,364 words', 'Show the full list, 13,366': 'Show the full list, 13,364'} # the live app also counts two numbers that have no word
def compare(a, b, big=False): # big: with large text the same letters may round to a pixel more. It pairs the same words and boxes by their order down the page
    a, b = [sorted(l, key=lambda x: (x[0] != 't', x[3] // 4, x[2])) for l in (a, b)]; out = []
    a = [[i[0], KNOWN.get(i[1], i[1]), *i[2:]] for i in a]
    for kind in ('t', 'rest'):
        x = [i for i in a if (i[0] == 't') == (kind == 't')]; y = [i for i in b if (i[0] == 't') == (kind == 't')]
        key = (lambda i: i[1]) if kind == 't' else (lambda i: (i[0], round(i[4] / 8), round(i[5] / 8)))
        for op, i, j, k, l in difflib.SequenceMatcher(None, [key(i) for i in x], [key(i) for i in y], False).get_opcodes():
            if op == 'equal':
                for m, n in zip(x[i:j], y[k:l]):
                    if m[0] == 't' and re.search('[\u0590-\u05ff]', m[1]) and m[6] == n[6] and all(abs(m[q] - n[q]) <= (4 if big else 2) for q in (2, 3, 4, 5)): continue # the trial says which words are Hebrew, so a computer without a Hebrew typeface may take another one
                    if any(abs(m[q] - n[q]) > (1 if m[0] in ('line', 'icon') or m[0] == 't' and big else .5) for q in (2, 3, 4, 5)) or m[6] != n[6]: out.append((m[3], m, n))
            else: out += [(m[3], m, None) for m in x[i:j]] + [(n[3], None, n) for n in y[k:l]]
    return sorted(out, key=lambda o: o[0]), len(a)
# the two pictures laid on each other, in squares of 20: what the boxes can't say (a drawn icon, a line that is cut off, something drawn over a picture)
OVER = """async ([a, b]) => { const im = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return [g.getImageData(0, 0, c.width, c.height).data, c.width, c.height] };
 const [p, w, h] = await im(a), [q] = await im(b), n = {}; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, d = Math.abs((p[i] - q[i]) * .3 + (p[i + 1] - q[i + 1]) * .59 + (p[i + 2] - q[i + 2]) * .11); if (d > 28) { const k = (x / 20 | 0) + ',' + (y / 20 | 0); n[k] = (n[k] ?? 0) + 1 } }
 return Object.entries(n).filter(e => e[1] > 14).map(([k, v]) => [...k.split(',').map(z => z * 20), v]) }"""
def over(L, M):
    L.evaluate("k => { const w = document.createTreeWalker(document.body, 4); for (let n; (n = w.nextNode());) for (const [a, b] of k) if (n.nodeValue.includes(a)) n.nodeValue = n.nodeValue.replace(a, b) }", [['13,366', '13,364']])
    shot = [] # Hebrew letters are hidden first: this computer draws them in another typeface when a page says they are Hebrew
    for g in (L, M): g.bring_to_front(); g.mouse.move(0, 0); g.evaluate("() => { const w = document.createTreeWalker(document.body, 4); for (let n; (n = w.nextNode());) if (/[\\u0590-\\u05ff]/.test(n.nodeValue)) n.parentElement.style.setProperty('-webkit-text-fill-color', 'transparent') }"); g.wait_for_timeout(150); shot.append(base64.b64encode(g.screenshot(animations='disabled', caret='hide')).decode())
    o = M.evaluate(OVER, shot)
    if o and os.environ.get('CUT'): # the first places that differ, as small pictures in the log
        for x, y, _ in o[:3]:
            for w, g in (('live', L), ('trial', M)): print(f'CUT {x}-{y}-{w} ' + base64.b64encode(g.screenshot(animations='disabled', caret='hide', clip=dict(x=max(0, x - 40), y=max(0, y - 30), width=120, height=80))).decode())
    return o
def line(o):
    _, m, n = o
    if not n: return f'  only live   {m}'
    if not m: return f'  only trial  {n}'
    return f"  {m[0]} «{m[1][:34]}» live {m[2:6]} trial {n[2:6]}" + ('' if m[6] == n[6] else f' | {m[6]} | {n[6]}')
bad = {}
with sync_playwright() as pw:
    b = launch(pw)
    for th in (os.environ.get('LOOK') or 'eink').split(','):
        THEME, W_, H_, TS = LOOKS[th]
        c = b.new_context(viewport={'width': W_, 'height': H_}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
        for g in (L, M): g.set_default_timeout(15000); g.add_init_script('Math.random = () => .3'); g.clock.set_fixed_time(FIXED_DATE); g.on('pageerror', lambda e: page_errors.append(str(e)))
        L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-disp',{ts:%s});S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % (THEME, TS))
        M.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs')){localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s',ts:%s}));localStorage.setItem('vnext-offready','1');localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}" % (THEME, TS))
        for page in PAGES:
            n = page[0]
            if ONLY and n not in ONLY: continue
            try: both(L, M, page); L.bring_to_front(); x = L.evaluate(READ, '.vb > .page:last-of-type') + (L.evaluate(READ, '.rnav') if W_ >= 1000 else []); M.bring_to_front(); y = [i for i in M.evaluate(READ, '#root') if not (i[0] == 'box' and i[2:5] == [0, 0, 92] and i[5] >= H_ - 1)] # the rail's own box is the root that is read in the live app
            except Exception as e: print('FAIL', th, n, [(w, g.url[-40:], g.evaluate("[...document.querySelectorAll('button')].filter(b => b.offsetParent).slice(0, 12).map(b => b.textContent.slice(0, 20))")) for w, g in (('live', L), ('trial', M))], str(e)[:300].replace('\n', ' '), flush=True); bad[f'{th} {n}'] = 'fail'; continue
            d, of = compare(x, y, TS != 1); print(f'{"same" if not d else "DIFF"} {th} {n}: {len(d)} of {of}', flush=True); [print(line(o)) for o in d[:LINES]]
            if d: bad[f'{th} {n}'] = len(d)
            if TS == 1:
                o = over(L, M)
                if o: print(f'OVER {th} {n}: {len(o)} squares differ', o[:12], flush=True); bad.setdefault(f'{th} {n}', f'{len(o)} squares')
            if os.environ.get('PICS'):
                for w, g in (('live', L), ('trial', M)): g.bring_to_front(); print(f'PIC {th}-{n}-{w} ' + base64.b64encode(g.screenshot(type='jpeg', quality=60, animations='disabled')).decode())
        c.close()
    print('different:', bad); errs = [e for e in page_errors if not noise(e)]; print(errs[:5])
if not os.environ.get('SOFT'): assert not bad and not errs, bad
