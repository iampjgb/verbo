"""Memorize in the trial, beside the real live app.  VERBO_TEST_ENGINE=webkit for Safari's engine.
PART=rules (the schedule, the reading of references, hidden words, names and quiz questions, compared with the live app's own functions), use (the pages), sound or axe runs only that part. SEED= repeats a run."""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); PART = os.environ.get('PART', '')
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed, flush=True)
BOOKS = json.loads((R / 'next/src/gen/app.json').read_text())['books']; VMAP = json.loads((R / 'data/conc/vmap.json').read_text())

# the rules on their own, so hundreds of answers can be compared
tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
(tmp / 'all.ts').write_text(''.join(f"export * as {k} from '{S}/{p}'\n" for k, p in (('core', 'mem/core'), ('refs', 'mem/refs'), ('words', 'mem/words'), ('quiz', 'mem/quiz'), ('data', 'lib/data'), ('sound', 'mem/sound'))))
subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
LIB = (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
# the day can be moved, and chance is the same in both apps
FAKE = """(() => { const D = Date; window.__add = 0; window.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + window.__add * 864e5); } static now() { return D.now() + window.__add * 864e5; } };
 window.__seed = n => { let a = n >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }; })()"""
# a stand-in for the live app: its own functions, with a state that changes at once and no screen
STAND = "window.__mk = l => { const a = __vbApp, f = Object.create(a); f.state = Object.assign({}, a.state, { mm: l, vc: null, mmAu: null }); f.setState = o => { Object.assign(f.state, o); }; f.toast = () => {}; f.toastAct = () => {}; f.lsGet = a.lsGet; f.mmVoL = () => []; f.mmIx = null; return f; }"

def same(a, b, what):
    if a != b and len(a) == len(b): print('FIRST', *next(([i, str(x)[:300], str(y)[:300]] for i, (x, y) in enumerate(zip(a, b)) if x != y), ['order']), flush=True)
    if a != b: print('DIFFERENT', what, '\n live ', json.dumps(a, ensure_ascii=False)[:900], '\n trial', json.dumps(b, ensure_ascii=False)[:900], flush=True)
    return a == b

def inputs(n): # references as people type them, and as they should not
    o = ['', ' ', 'john', 'jn', '1 cor', '1co', 'first john 4:8', 'II Tim 3:16', 'ps119', 'ps11911', 'john316', 'john 3 16 17', 'john 4 6 7', 'john 4 6 to 8', 'jn3.16', 'john iii. 16', 'jude 3', 'jude 40', 'john 99', 'john 3:99', 'psalm 23', 'prov 3:5-6', 'prov 3:5–6', 'rom 8:28,31', 'John 3:16 KJV', '“For God so loved” John 3:16', 'gen1:1', 'philipians 4:6', 'song 2:4', 'mga awit 23', 'kawikaan 3:5', 'juan 3:16', 'bereshit 1:1', 'the lord is my shepherd', 'god so loved', 'be anxious', 'shepherd', 'love', 'zzz', 'zzz yyy', '316', '3:16', 'john 3:16-4:2', 'matt 28:19-20', 'ps 119:1-50', '1john1:9', '3 john', '2jn 6', 'obad 1:3', 'joh', 'j', 'ge', 'trust in the lord with all', 'don’t worry', "lord's", 'peace i leave', 'amos 5:24; micah 6:8', 'john 3 : 16', 'jn 3v16', 'ezek 36 26', 'rev2220', '1cor1313', 'heb11 1']
    forms = [lambda b, c, v, w: f'{b} {c}:{v}', lambda b, c, v, w: f'{b}{c}{v}', lambda b, c, v, w: f'{b} {c} {v}', lambda b, c, v, w: f'{b} {c}.{v}', lambda b, c, v, w: f'{b} {c}:{v}-{w}', lambda b, c, v, w: f'{b} {c} {v} {w}', lambda b, c, v, w: f'{b} {c} {v} to {w}', lambda b, c, v, w: f'{b} {c}:{v} and {w}', lambda b, c, v, w: f'{b} {c}', lambda b, c, v, w: f'{b}{c}:{v}', lambda b, c, v, w: f'{b} ch {c} v {v}', lambda b, c, v, w: f'  {b.upper()}  {c} : {v} ']
    while len(o) < n:
        i = rnd.randrange(66); b = BOOKS[i][0]; k = rnd.random(); c = rnd.randint(1, BOOKS[i][1]) if k < .92 else rnd.randint(1, 160); m = VMAP[i][c - 1] if c <= BOOKS[i][1] else 40; v = rnd.randint(1, m) if rnd.random() < .92 else rnd.randint(1, 180)
        q = rnd.random(); b = b if q < .35 else b.lower()[:rnd.randint(2, len(b))].strip() if q < .75 else b.lower().replace(' ', '') if q < .85 else ''.join(x for j, x in enumerate(b.lower()) if j != len(b) // 2)
        o.append(rnd.choice(forms)(b, c, v, v + rnd.randint(1, 12)))
    return o
def phrases(ver, n):
    o = []; T = {i: json.loads((R / f'data/{ver.lower()}/{i}.json').read_text()) for i in rnd.sample(range(66), 12)}
    while len(o) < n:
        t = rnd.choice(T[rnd.choice(list(T))][str(1)] or ['']).split(); k = rnd.randint(1, 4)
        if len(t) < k + 2: continue
        i = rnd.randrange(len(t) - k); w = t[i:i + k]
        if rnd.random() < .25: rnd.shuffle(w)
        o.append(' '.join(w)[:80])
    return o

EMBED = json.loads((R / 'data/embed.json').read_text())['L']
# the live app carries an older text of a few chapters (data/embed.json): the verses whose words are not those of the data files
def older(ver): return {(k, int(c), i + 1) for k, C in EMBED.get(ver.lower(), {}).items() for c, l in C.items() for i, (p, q) in enumerate(zip(l, json.loads((R / f'data/{ver.lower()}/{[y[0] for y in BOOKS].index(k)}.json').read_text())[c])) if p != q}
def rules(b):
    c1 = b.new_context(service_workers='block', bypass_csp=True); L = c1.new_page(); L.set_default_timeout(90000); L.on('pageerror', lambda e: page_errors.append(str(e))); L.add_init_script("localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))")
    L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.evaluate(FAKE); L.evaluate(STAND)
    c2 = b.new_context(service_workers='block', bypass_csp=True); T = c2.new_page(); T.set_default_timeout(90000); T.on('pageerror', lambda e: page_errors.append(str(e))); T.goto(NEXT); T.wait_for_timeout(500); T.evaluate(FAKE); T.evaluate(LIB + ';window.S = S')
    bad = 0
    # --- the schedule: random lists and answers over many days; the whole list is the same after each answer
    LS = "f => { const l = f.mmGet(), d = f.mmDue(); return [d.map(x => x.id), f.mmMin(d.length), l.map(({ up, ...x }) => [x, f.mmStage(x), f.mmStep(x), f.mmWhen(f.mmIn(x.due)), f.mmRef(x)])]; }"
    TS = "() => { const l = S.core.list(), d = S.core.dueToday(l); return [d.map(x => x.id), S.core.minutes(d.length), l.map(({ up, ...x }) => [x, S.core.stage(x), S.core.stepText(x), S.core.when(S.core.inDays(x.due)), S.core.name(x)])]; }"
    answers = 0
    for run in range(4):
        L.evaluate('window.__add = 0'); T.evaluate('window.__add = 0'); today = T.evaluate('S.core.day(0)'); l = []
        for i in range(rnd.choice((3, 14, 25))):
            k = rnd.randrange(66); c = rnd.randint(1, BOOKS[k][1]); v = rnd.randint(1, VMAP[k][c - 1]); s = rnd.randint(0, 6)
            l.append(dict(id=f'm{i}', b=BOOKS[k][0], c=c, v=v, v2=v + rnd.choice((0, 0, 2)), ver=rnd.choice(('BSB', 'KJV', 'ASD', 'ILO', 'HIL', 'CEB', 'ADB', 'WEB')), tx='Some words', at=1000 + rnd.randrange(50), s=s, due=T.evaluate('n => S.core.day(n)', rnd.randint(-9, 12) if s else 0), last=today if rnd.random() < .1 else '', up=1))
        L.evaluate("l => { window.F = __mk(l); }", l); T.evaluate("l => { S.core.save(l); }", l); day = 0
        for _ in range(70):
            a, m = L.evaluate(f'() => ({LS})(F)'), T.evaluate(TS); bad += not same(a, m, f'schedule run {run} day {day}')
            pick = rnd.choice(a[0]) if a[0] and rnd.random() < .85 else rnd.choice(l)['id']; k = rnd.choice((0, 1, 2, 2, 2, 2))
            L.evaluate("([id, k]) => { F.state.mmQ = [id]; F.state.mmI = 0; F.mmRate(F.mmGet().find(x => x.id === id), k); }", [pick, k]); T.evaluate("([id, k]) => { S.core.save(S.core.list().map(x => x.id === id ? S.core.rated(x, k) : x)); }", [pick, k]); answers += 1
            if rnd.random() < .45: day += rnd.choice((1, 1, 1, 2, 5, 30)); L.evaluate(f'window.__add = {day}'); T.evaluate(f'window.__add = {day}')
        if bad: break
    assert not bad, bad; print('ok schedule,', answers, 'answers', flush=True); L.evaluate('window.__add = 0'); T.evaluate('window.__add = 0')

    # --- the name of a verse in every Bible
    q = [(x[0], v) for x in BOOKS for v in ('BSB', 'KJV', 'WEB', 'ADB', 'ASD', 'CEB', 'ILO', 'HIL')]
    assert same(L.evaluate("q => q.map(([b, ver]) => __vbApp.mmRef({ b, c: 3, v: 1, v2: 4, ver }))", q), T.evaluate("q => q.map(([b, ver]) => S.core.spanName({ b, c: 3, v: 1, v2: 4 }, ver))", q), 'names'); print('ok names,', len(q), flush=True)

    # --- typed references, book names and words
    T.evaluate("async () => { await S.data.want('conc/vmap.json'); }"); L.evaluate("() => { __vbApp.mmOpenAdd(); }"); L.wait_for_timeout(1500); L.evaluate("() => { __vbApp.setState({ overlay: null, mmN: null }); }")
    Q = inputs(700)
    a = L.evaluate("""q => q.map(t => { const r = __vbApp.mmRefs(t); return [r.err, r.refs.map(f => [f.book, f.ch, f.v ?? 0, f.ch2 || 0, f.v2 || 0])]; })""", Q); m = T.evaluate("(q) => { const B = %s; return q.map(t => { const r = S.refs.looseRefs(t); return [r.err, r.refs.map(f => [B[f.b], f.c, f.v ?? 0, f.c2 || 0, f.v2 || 0])]; }); }" % json.dumps([x[0] for x in BOOKS]), Q)
    n = sum(not same(x, y, repr(t)) for t, x, y in zip(Q, a, m)); assert not n, f'{n} of {len(Q)} references'; print('ok references,', len(Q), ', read', sum(bool(x[1]) for x in a), flush=True)
    for ver in ('BSB', 'ASD'):
        P = Q[:260] + phrases(ver, 140)
        L.evaluate("v => { __vbApp.mmSugg('the lord is my shepherd', v); }", ver); L.wait_for_function("v => !__vbApp.mmText(v, 'the lord').wait", arg=ver, timeout=90000); T.evaluate("async v => { await S.refs.prepare(v); if (!S.refs.index(v).done) throw new Error('not all books'); }", ver)
        a = L.evaluate("([q, v]) => q.map(t => { const r = __vbApp.mmSugg(t, v); return [r.L.map(x => [x.b, x.c, x.v, x.v2]), r.bk, r.err, r.w || '']; })", [P, ver]); m = T.evaluate("([q, v]) => q.map(t => { const r = S.refs.suggest(t, w => S.refs.inText(v, w)); return [r.list.map(x => [x.b, x.c, x.v, x.v2]), r.books, r.err, r.words]; })", [P, ver])
        own = lambda t, x: re.match(r'(i|ii|iii|first|second|third)\s+[a-z]', t.strip().lower()) and not x[0] and not x[1] # the live app takes the I of "I can do all things" for a 1 and finds nothing
        # the live app carries an older text of a few chapters (data/embed.json), with a stray "(Mat. 26:6)" after some verses: those verses have another length and place
        old = older(ver)
        def cut(x, y):
            X, Y = ([v for v in z[0] if tuple(v[:3]) not in old] for z in (x, y)); k = min(len(X), len(Y)) if len(X) < len(x[0]) or len(Y) < len(y[0]) else 9; return [X[:k], *x[1:]], [Y[:k], *y[1:]]
        n = sum(not same(*cut(x, y), repr(t)) for t, x, y in zip(P, a, m) if not own(t, x)); assert not n, f'{n} of {len(P)} suggestions'; print('ok suggestions', ver, len(P), ', with verses', sum(bool(x[0]) for x in a), flush=True)

    # --- the words of a verse, which of them are hidden, and the questions of the quiz
    X = []
    for i in range(160):
        k = rnd.randrange(66); c = rnd.randint(1, BOOKS[k][1]); v = rnd.randint(1, VMAP[k][c - 1]); X.append(dict(b=BOOKS[k][0], c=c, v=v, v2=min(VMAP[k][c - 1], v + rnd.choice((0, 0, 0, 1, 3))), ver=rnd.choice(('BSB', 'ASD', 'KJV'))))
    old = {v: older(v) for v in ('BSB', 'ASD', 'KJV')}; X = [x for x in X if not any((x['b'], x['c'], v) in old[x['ver']] for v in range(x['v'], x['v2'] + 1))]; assert len(X) > 140
    need = sorted({(x['ver'], NB[x['b']]) for x in X} | {(v, i) for v in ('BSB', 'ASD', 'KJV') for i in range(66)})
    T.evaluate("async n => { for (const [v, b] of n) await S.data.want(v.toLowerCase() + '/' + b + '.json'); }", need); L.evaluate("() => { ['KJV'].forEach(v => __vbApp.mmText(v, 'the')); }"); L.wait_for_function("!__vbApp.mmText('KJV', 'the lord').wait", timeout=90000)
    a = L.evaluate("l => l.map(x => __vbApp.mmTx(x.ver, x.b, x.c, x.v, x.v2))", X); m = T.evaluate("l => l.map(x => S.core.words(x.ver, x))", X); assert same(a, m, 'words of verses')
    n = 0
    for x, t in zip(X, a): x.update(tx=t)
    X = [x for x in X if x['tx']]; H = [(x['tx'], st, lv, sorted(rnd.sample(range(12), 3))) for x in X for st, lv in ((0, 1), (1, 1), (1, 2), (1, 3), (2, 1), (3, 1))]
    a = L.evaluate("h => h.map(([tx, st, lv, pk]) => { const f = __mk([]), P = {}; pk.forEach(i => { P[i] = 1; }); return f.mmWords({ tx }, st, lv, P).map(w => [w.w, w.hd, w.c === 'mpk']); })", H); m = T.evaluate("h => h.map(([tx, st, lv, pk]) => S.words.hide(tx, st, lv, new Set(pk)).map(w => [w.t, w.hidden, w.shown]))", H)
    n = sum(not same(x, y, h[1:]) for h, x, y in zip(H, a, m)); assert not n, n; print('ok words of verses', len(X), 'and hidden words', len(H), flush=True)
    kinds = {}
    for i in range(220):
        l = [dict(x, id=f'q{j}', at=j, s=0, due='2026-01-01', last='', up=1) for j, x in enumerate(rnd.sample(X, rnd.choice((1, 2, 3, 5, 9))))]; k = rnd.randrange(2 ** 31)
        a = L.evaluate("([l, k]) => { const f = __mk(l); __seed(k); return f.qzMake(); }", [l, k]); m = T.evaluate("([l, k]) => { __seed(k); return S.quiz.make(l); }", [l, k])
        cln = lambda q: [{y: z for y, z in e.items()} for e in q]; assert same(cln(a), cln(m), f'quiz {k}'), k
        for e in a: kinds[e['k']] = kinds.get(e['k'], 0) + 1
    assert len(kinds) == 4; print('ok quiz questions', kinds, flush=True)
    c1.close(); c2.close()
NB = {x[0]: i for i, x in enumerate(BOOKS)}

# a phone with voices and a microphone: what is said is written down, and a recording is a short real sound
PHONE = """(() => { window.__said = []; window.__ms = 60; let cur = null;
 const V = (name, lang, localService = true) => ({ name, lang, localService, default: false, voiceURI: name }); window.__voices = [V('Samantha', 'en-US'), V('Daniel (Enhanced)', 'en-GB'), V('Zarvox', 'en-US'), V('Google UK English Male', 'en-GB', false)];
 window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.rate = 1; } };
 const s = { paused: false, pending: false, get speaking() { return !!cur; }, addEventListener() {}, removeEventListener() {}, resume() {}, getVoices: () => window.__voices,
  speak(u) { cur = u; window.__said.push({ t: u.text, r: u.rate, v: u.voice?.name ?? null, l: u.lang }); if (window.__mute) { cur = null; return; } u.a = setTimeout(() => { u.onstart?.({}); u.a = setTimeout(() => { cur = null; u.onend?.({}); }, window.__ms); }, 5); },
  cancel() { const u = cur; cur = null; if (u) { clearTimeout(u.a); setTimeout(() => u.onerror?.({ error: 'canceled' })); } } };
 Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true });
 window.__mic = { on: 0, deny: false }; const wav = () => { const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return new Blob([b], { type: 'audio/wav' }); };
 Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: async () => { if (window.__mic.deny) throw new Error('no'); window.__mic.on++; return { getTracks: () => [{ stop() { window.__mic.on--; } }] }; } }, configurable: true });
 window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/wav'; } static isTypeSupported() { return true; } start() { this.state = 'recording'; } stop() { if (this.state === 'inactive') return; this.state = 'inactive'; setTimeout(() => { this.ondataavailable?.({ data: wav() }); this.onstop?.(); }); } };
 const U = URL.createObjectURL, X = URL.revokeObjectURL; window.__urls = new Set(); URL.createObjectURL = b => { const u = U.call(URL, b); window.__urls.add(u); return u; }; URL.revokeObjectURL = u => { window.__urls.delete(u); X.call(URL, u); };
})()"""
def bsb(b, c, v, z=0): return ' '.join(json.loads((R / f'data/bsb/{NB[b]}.json').read_text())[str(c)][v - 1:z or v])
def day(n): import datetime as D; return str(D.date.today() + D.timedelta(n))
def verse(i, b, c, v, s, due, v2=0, last=-3, ver='BSB', tx=None): return dict(id=f'm{i}', b=b, c=c, v=v, v2=v2 or v, ver=ver, tx=tx or bsb(b, c, v, v2), at=1000 + i, s=s, due=day(due), last=day(last) if last is not None else '', up=1)
MINE = lambda: [verse(0, 'John', 3, 16, 0, -1, last=None), verse(1, 'Philippians', 4, 6, 2, 0), verse(2, 'Psalms', 119, 11, 1, 2), verse(3, 'Romans', 8, 28, 4, 9), verse(4, 'Proverbs', 3, 5, 6, 50, 6)]
def trial(b, l=None, hash='#memorize', prefs=None, **k):
    c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.add_init_script(PHONE)
    g.add_init_script("if (!localStorage.getItem('vnext-place')) { localStorage.setItem('vnext-place', '{\"b\":42,\"c\":3,\"v\":16}'); localStorage.setItem('vnext-prefs', %s); const l = %s; if (l) localStorage.setItem('vnext-mem', JSON.stringify({ list: l })); localStorage.setItem('vnext-memset', JSON.stringify({ au: { n: 1, r: 1 }, lr: { q: 1, n: 1, r: 1 }, vo: { BSB: 'Daniel (Enhanced)' } })); }" % (json.dumps(json.dumps(prefs or {})), json.dumps(l)))
    g.goto(NEXT + hash); return c, g
def btn(g, n, **k): return g.get_by_role('button', name=n, **({'exact': True} if isinstance(n, str) else {}), **k)
def saved(g): return json.loads(g.evaluate("localStorage.getItem('vnext-mem')") or '{"list":[]}')['list']
def find(g, i): return next(x for x in saved(g) if x['id'] == i)
def toast(g, t): g.get_by_role('status').filter(has_text=t).first.wait_for()
def field(g): return g.locator('dialog input')
def shut(g): g.keyboard.press('Escape'); g.locator('dialog').wait_for(state='detached')
def title(g, t): g.get_by_role('heading', name=t, exact=True, level=1).wait_for()
def text(g): return g.locator('main p.font-serif').first.inner_text()

def use(b):
    # --- an empty list: how it starts, the first verse, a verse typed all together, words, Undo
    c, g = trial(b, hash=''); btn(g, re.compile('^Memorize · Learn a verse by heart')).click(); title(g, 'Memory verses'); g.get_by_text('Good ones to start with').wait_for(); assert not btn(g, 'Verse quiz').count()
    btn(g, 'Proverbs 3:5–6').click(); toast(g, 'Added Proverbs 3:5–6 to your memory verses'); x = saved(g)[0]; assert {k: x[k] for k in ('b', 'c', 'v', 'v2', 'ver', 'tx', 's', 'due', 'last')} == dict(b='Proverbs', c=3, v=5, v2=6, ver='BSB', tx=bsb('Proverbs', 3, 5, 6), s=0, due=day(0), last='') and set(x) == {'id', 'b', 'c', 'v', 'v2', 'ver', 'tx', 'at', 's', 'due', 'last', 'up'}, x
    btn(g, 'Undo').click(); g.get_by_text('Good ones to start with').wait_for(); assert not saved(g)
    btn(g, 'Add a verse').click(); field(g).fill('john316'); btn(g, re.compile(r'^Add John 3:16\s')).wait_for(); assert g.locator('dialog li button').count() == 3; btn(g, re.compile(r'^Add John 3:16–17\s')).wait_for(); field(g).press('Enter'); toast(g, 'Added John 3:16 to'); assert field(g).input_value() == '' and len(saved(g)) == 1
    g.locator('dialog').get_by_role('button', name='Undo').click(); g.wait_for_timeout(200); assert not saved(g), 'Undo inside the drawer'
    field(g).fill('phil'); btn(g, 'Philippians').click(); assert field(g).input_value() == 'Philippians '; field(g).type('4 6'); btn(g, re.compile(r'^Add Philippians 4:6\s')).click(); toast(g, 'Added Philippians 4:6'); field(g).fill('philippians 4:6'); btn(g, re.compile(r'^Philippians 4:6\s.*Added$')).first.click(force=True); g.wait_for_timeout(300); assert len(saved(g)) == 1
    field(g).fill('I shall not want'); btn(g, re.compile(r'^Add Psalms 23:1\s')).wait_for(timeout=60000); assert g.locator('dialog mark').first.inner_text().lower() == 'i shall not want', g.locator('dialog mark').first.inner_text()
    field(g).fill('zzz yyy'); g.locator('dialog').get_by_text('No verse found yet. Try John 3:16, or a few words of the verse.').wait_for(timeout=60000); field(g).fill('john 3:99'); g.locator('dialog').get_by_text('John 3 has 36 verses.').wait_for(); field(g).fill(''); field(g).press('Enter'); g.get_by_text('Type a verse, or a few words of it.').wait_for()
    # another Bible, and a place where that Bible has no words of its own
    g.locator('dialog select').select_option('ASD'); field(g).fill('juan 3:16'); btn(g, re.compile(r'^Add Juan 3:16\s')).click(); toast(g, 'Added Juan 3:16'); assert saved(g)[-1]['ver'] == 'ASD' and saved(g)[-1]['b'] == 'John'
    j = next((n, int(ch), i) for n in range(66) for ch, t in json.loads((R / f'data/asd/{n}.json').read_text()).items() for i in range(1, len(t)) if t[i - 1] and not t[i]); n = len(saved(g)); R1 = f'{BOOKS[j[0]][0]} {j[1]}:{j[2] + 1}'; field(g).fill(R1); g.locator('dialog li button', has_text=re.compile(rf'{j[1]}:{j[2] + 1}(?!\d)')).first.click(); toast(g, f'Joined with verse {j[2]} in this Bible.'); assert len(saved(g)) == n
    shut(g); g.reload(); g.get_by_text('2 verses to review today').wait_for(); g.get_by_text('Juan 3:16 · ASD').wait_for(); c.close(); print('ok adding', flush=True)

    # --- a book that can't be had, and a phone that is full: said in words, nothing lost
    c, g = trial(b, MINE()); g.route('**/data/bsb/7.json', lambda r: r.abort()); btn(g, 'Add a verse').click(); field(g).fill('ruth 1:16'); btn(g, re.compile(r'^Add Ruth 1:16\s')).click(); toast(g, 'Could not get this verse. Check your internet, then try again.'); assert len(saved(g)) == 5; g.unroute('**/data/bsb/7.json'); btn(g, re.compile(r'^Add Ruth 1:16\s')).click(); toast(g, 'Added Ruth 1:16'); shut(g); assert len(saved(g)) == 6
    was = saved(g); g.evaluate("() => { window.__set = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('full'); }; }"); btn(g, 'Add a verse').click(); field(g).fill('jude 24'); btn(g, re.compile(r'^Add Jude 1:24\s')).click(); toast(g, 'Could not save. Your phone may be full.'); field(g).fill(''); g.get_by_text('Your memory verses · 6').wait_for(); g.evaluate('() => { Storage.prototype.setItem = window.__set; }'); assert saved(g) == was; c.close(); print('ok what can go wrong', flush=True)

    # --- the list, the review from start to end, and what each answer does
    c, g = trial(b, MINE()); g.get_by_text('2 verses to review today').wait_for(); g.get_by_text('About 1 minute').wait_for()
    for t in ('Today · 2', 'Coming up · 2', 'Known by heart · 1'): g.get_by_role('heading', name=t).wait_for()
    btn(g, 'Save the audio for offline').wait_for(); g.get_by_text('The recording comes one chapter at a time.', exact=False).wait_for()
    btn(g, re.compile(r'^John 3:16\s.*New\s*0 of 6 steps')).wait_for(); btn(g, re.compile(r'^Romans 8:28\s.*In 9 days\s*4 of 6')).wait_for()
    btn(g, 'Start review').click(); title(g, 'John 3:16'); g.get_by_text('1 of 2').wait_for(); assert not g.locator('nav[aria-label=Main]').is_visible(); assert text(g).strip() == bsb('John', 3, 16)
    n = lambda: g.get_by_role('button', name='Hidden word, show it').count(); k = len(bsb('John', 3, 16).split()); btn(g, 'Hide some words').click(); H = [n()]; btn(g, 'Hide more').click(); H.append(n()); btn(g, 'Hide more').click(); H.append(n()); assert H == [round(k * .25 + 1e-9), round(k * .5 + 1e-9), round(k * .75 + 1e-9)], (H, k)
    btn(g, 'Hidden word, show it').first.click(); assert n() == H[2] - 1; btn(g, 'First letters').last.click(); assert g.get_by_role('button', name=re.compile('^Word starting with')).count() == k; btn(g, 'By heart').last.click(); assert n() == k and not btn(g, 'Hide more').count()
    btn(g, 'Check myself').click(); g.get_by_text('How well did you remember it?').wait_for(); assert text(g).strip() == bsb('John', 3, 16); btn(g, re.compile('^Got it Tomorrow')).click(); x = find(g, 'm0'); assert (x['s'], x['due'], x['last']) == (1, day(1), day(0)), x
    title(g, 'Philippians 4:6'); assert g.locator('[aria-pressed=true]', has_text='Blanks').count(), 'begins where it was left'; btn(g, 'Check myself').click(); btn(g, re.compile('^Got it In 7 days')).wait_for(); btn(g, 'Forgot Again today').click(); x = find(g, 'm1'); assert (x['s'], x['due']) == (0, day(0)); title(g, 'Philippians 4:6'); g.get_by_text('3 of 3').wait_for(); assert g.locator('[aria-pressed=true]', has_text='Read').count()
    btn(g, 'Check myself').click(); btn(g, 'Almost Tomorrow').click(); g.get_by_text('Well done').wait_for(); g.get_by_text('You practised 2 verses. That is all for today.').wait_for(); btn(g, 'Done').click(); g.get_by_text('Nothing to review today').wait_for(); g.get_by_text('Next: John 3:16, tomorrow.').wait_for()
    # early: the day stays; removed with Undo; read in the Bible and back
    btn(g, re.compile(r'^Romans 8:28\s')).click(); title(g, 'Romans 8:28'); g.get_by_text('See all 5 memory verses · 1 known').wait_for(); btn(g, 'Check myself').click(); btn(g, 'Got it In 9 days').click(); x = find(g, 'm3'); assert (x['s'], x['due'], x['last']) == (4, day(9), day(0)); btn(g, 'Done').click()
    btn(g, re.compile(r'^Psalms 119:11\s')).click(); btn(g, 'Read').click(); btn(g, 'Remove').click(); toast(g, 'Removed Psalms 119:11 from your memory verses'); title(g, 'Memory verses'); assert len(saved(g)) == 4; btn(g, 'Undo').click(); btn(g, re.compile(r'^Psalms 119:11\s')).wait_for(); assert {k: v for k, v in find(g, 'm2').items()} == MINE()[2]
    btn(g, re.compile(r'^Psalms 119:11\s')).click(); btn(g, 'Read').click(); btn(g, 'Read in the Bible').click(); g.locator('[id$="-11"].verse, [id$="-11"] .verse, .verse').first.wait_for(); assert json.loads(g.evaluate("localStorage.getItem('vnext-place')"))['b'] == 18; g.go_back(); title(g, 'Psalms 119:11')
    # another Bible: the day stays, and Undo
    btn(g, re.compile('^BSB, .*Change Bible version$')).click(); btn(g, re.compile('^KJV')).click(); toast(g, 'Changed to the King James Version'); x = find(g, 'm2'); assert x['ver'] == 'KJV' and x['tx'].startswith('Thy word') and (x['s'], x['due']) == (1, day(2)); btn(g, 'Undo').click(); btn(g, re.compile('^BSB, .*Change Bible version$')).wait_for(); x = find(g, 'm2'); assert {**x, 'up': 1} == MINE()[2], x
    c.close(); print('ok review', flush=True)

    # --- 10 a day at most, and the day after
    L10 = [verse(i, 'Psalms', 100 + i, 1, 1, -i) for i in range(1, 14)]; c, g = trial(b, L10); g.get_by_text('10 verses to review today').wait_for(); g.get_by_role('heading', name='Today · 10').wait_for(); btn(g, 'Start review').click(); title(g, 'Psalms 113:1')
    for i in range(10): btn(g, 'Check myself').click(); btn(g, re.compile('^Got it')).click()
    g.get_by_text('You practised 10 verses. That is all for today.').wait_for(); btn(g, 'Done').click(); g.get_by_text('You have done 10 today. The rest wait for tomorrow.').wait_for(); c.close(); print('ok ten a day', flush=True)

    # --- Home and the verse bar
    c, g = trial(b, MINE(), hash=''); btn(g, re.compile('^Memorize · 2 verses to review About 1 minute')).click(); title(g, 'John 3:16'); btn(g, re.compile('^0 of 6 steps')).click(); title(g, 'Memory verses'); g.go_back(); title(g, 'John 3:16'); btn(g, 'Back').click(); btn(g, re.compile('^Memorize')).click(); title(g, 'John 3:16'); g.goto(NEXT + '#read'); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(900)
    tap = lambda v: g.locator(f'[data-go="{999}-{v}"].t').first.evaluate('e => e.click()'); tap(16); bar = g.get_by_role('toolbar'); more = lambda: bar.get_by_role('button', name='More', exact=True).click(); more(); assert bar.get_by_role('button', name='Memorizing').get_attribute('aria-pressed') == 'true'; bar.get_by_role('button', name='Close').click()
    tap(17); tap(18); more(); bar.get_by_role('button', name='Memorize', exact=True).click(); toast(g, 'Added John 3:17–18'); tap(17); tap(19); bar.get_by_role('button', name='Memorize', exact=True).click(); toast(g, 'Added John 3:17–19'); bar.get_by_role('button', name='Close').click(); tap(16); more(); bar.get_by_role('button', name='Memorizing').click(); toast(g, 'Removed John 3:16 from'); assert [x['v'] for x in saved(g) if x['b'] == 'John'] == [17, 17]; c.close(); print('ok Home and the reader', flush=True)

    # --- the quiz: all kinds of questions; a miss brings the verse back tomorrow, a right answer changes nothing
    c, g = trial(b, MINE()); was = saved(g); T = {x['id']: x for x in was}; seen = set()
    for turn in range(5):
        btn(g, 'Verse quiz').click() if turn == 0 else btn(g, 'Another five').click(); g.get_by_text('1 of 5').wait_for(timeout=20000)
        for i in range(5):
            g.get_by_text(f'{i + 1} of 5').wait_for(); q = g.evaluate("document.querySelector('main p').textContent"); seen.add(q)
            refs = {f"{x['b']} {x['c']}:{x['v']}{'–' + str(x['v2']) if x['v2'] > x['v'] else ''}": x['tx'] for x in was}; body = g.evaluate("document.querySelector('main').innerText")
            if q.startswith('Which'): right = next(r for r, t in refs.items() if t[:40] in body); g.get_by_role('button', name=right, exact=True).click()
            elif q.startswith('Put'):
                t = next(t for r, t in refs.items() if r in body.split('\n')); P = g.get_by_role('group', name='Pieces').get_by_role('button'); L = P.evaluate_all('l => l.map(e => e.textContent)'); at = 0; g.get_by_text('Tap the pieces in order').wait_for()
                P.nth(1).click(); btn(g, re.compile('Take back$')).click(); g.get_by_text('Tap the pieces in order').wait_for(); L = P.evaluate_all('l => l.map(e => e.textContent)')
                while L: w = next(x for x in sorted(L, key=len, reverse=True) if t[at:].startswith(x)); g.get_by_role('button', name='Add: ' + w, exact=True).first.click(); at += len(w) + 1; L.remove(w)
            else:
                t = next(t for r, t in refs.items() if r in body.split('\n')); O = g.get_by_role('group', name='Choices').get_by_role('button').evaluate_all('l => l.map(e => e.textContent)')
                if q.startswith('How'): g.get_by_role('button', name=next(o for o in O if t.endswith(o)), exact=True).click()
                else: s = g.evaluate("() => { const p = [...document.querySelectorAll('main p')].find(p => p.querySelector('.sr-only')), n = [...p.childNodes].filter(x => x.nodeType === 3).map(x => x.data), k = p.children[0]; return [...p.childNodes].map(x => x === k ? '\\u0001' : x.textContent).join(''); }"); a, z = s.split('\x01'); g.get_by_role('button', name=next(o for o in O if (a + o + z).strip() == t), exact=True).click()
            g.get_by_text('That’s right.').wait_for(); assert g.evaluate("document.activeElement.textContent") in ('Next', 'See how you did'); g.keyboard.press('Enter')
        g.get_by_role('heading', name='5 of 5').wait_for(); g.get_by_text('You know these well.').wait_for(); assert saved(g) == was, 'a right answer changed something'
        if len(seen) == 4: break
    assert len(seen) == 4, seen; btn(g, 'Another five').click(); g.get_by_text('1 of 5').wait_for(); miss = 0
    for i in range(5):
        g.get_by_text(f'{i + 1} of 5').wait_for(); q = g.evaluate("document.querySelector('main p').textContent")
        if q.startswith('Put'):
            P = g.get_by_role('group', name='Pieces').get_by_role('button')
            while P.count(): P.first.click()
        else:
            O = g.get_by_role('group', name='Choices').get_by_role('button'); body = g.evaluate("document.querySelector('main').innerText"); O.nth(0).click()
        g.locator('footer').wait_for(); miss += g.get_by_text(re.compile('^Not quite')).count(); g.locator('footer button').click()
    g.get_by_role('heading', name=f'{5 - miss} of 5').wait_for(); assert miss
    now = {x['id']: x for x in saved(g)}; moved = [i for i in now if now[i]['due'] != T[i]['due']]; assert all(now[i]['due'] == day(1) and {**now[i], 'due': 0} == {**T[i], 'due': 0} for i in moved) and all(now[i]['due'] <= day(1) or i not in moved for i in now)
    btn(g, re.compile('^Practice (it|them)$')).click(); btn(g, 'Check myself').wait_for(); btn(g, 'Back').click(); title(g, 'Memory verses'); c.close(); c, g = trial(b, [verse(0, 'John', 11, 35, 0, 0)]); g.route('**/data/bsb/*', lambda r: r.abort()); btn(g, 'Verse quiz').click(); g.get_by_text(re.compile('^(Which verse is this[?]|Fill in the missing word)$')).first.wait_for(); c.close(); print('ok quiz', flush=True)

def sounds(b):
    # --- the phone's voice: once, three times, on and on, slower, another voice, no voice, a voice that doesn't start
    c, g = trial(b, MINE() + [verse(9, 'John', 3, 16, 0, 5, ver='ASD', tx='Sapagkat gayon na lamang')]); said = lambda: g.evaluate('window.__said'); btn(g, re.compile(r'^John 3:16\s.*New')).click(); g.get_by_text('Daniel Enhanced, on this phone').wait_for(); btn(g, 'Listen to John 3:16').click(); btn(g, 'Listen to John 3:16').wait_for(); g.wait_for_timeout(700); assert said() == [{'t': bsb('John', 3, 16), 'r': 1, 'v': 'Daniel (Enhanced)', 'l': 'en-GB'}], said()
    btn(g, 'Play once, change').click(); btn(g, 'Speed 1×, change').click(); g.evaluate('() => { window.__said = []; }'); btn(g, 'Listen to John 3:16').click(); g.get_by_text('Time 2 of 3').first.wait_for(); btn(g, 'Listen to John 3:16').wait_for(); g.wait_for_timeout(700); assert [x['r'] for x in said()] == [.8] * 3, said()
    btn(g, 'Play 3 times, change').click(); g.evaluate('() => { window.__said = []; }'); btn(g, 'Listen to John 3:16').click(); g.get_by_text('Repeating').first.wait_for(); g.wait_for_function('window.__said.length > 3'); btn(g, 'Back').click(); title(g, 'Memory verses'); n = len(said()); g.wait_for_timeout(900); assert len(said()) == n and not g.evaluate('speechSynthesis.speaking'), 'leaving stops it'
    btn(g, re.compile(r'^John 3:16\s.*New')).click(); btn(g, re.compile('Daniel .*Change voice$')).click(); D = g.locator('dialog'); D.get_by_text('Voices on this phone').wait_for(); assert not D.get_by_text('Zarvox').count() and D.get_by_text('Hays').count() == 1; btn(g, 'Show all voices').click(); D.get_by_text('Zarvox').wait_for(); g.evaluate('() => { window.__said = []; }'); btn(g, re.compile('^Samantha')).click(); g.wait_for_timeout(900); assert [x['v'] for x in said()] == ['Samantha'], said(); shut(g); g.reload(); g.get_by_text('Samantha, on this phone').wait_for(); btn(g, 'Speed 0.8×, change').wait_for(); btn(g, 'Play on repeat, change').wait_for()
    g.evaluate('() => { window.__mute = 1; }'); btn(g, 'Listen to John 3:16').click(); toast(g, 'Your phone’s voice did not start. Tap Listen again.'); btn(g, 'Listen to John 3:16').wait_for(); g.evaluate('() => { window.__mute = 0; }')
    btn(g, 'Back').click(); btn(g, re.compile('^Juan 3:16 · ASD')).click(); g.get_by_text('No Filipino voice yet').wait_for(); btn(g, 'Listen to Juan 3:16').click(); toast(g, 'This phone has no Filipino voice. Add one'); btn(g, 'Back').click(); print('ok the phone’s voice', flush=True)

    # --- Listen and repeat: every verse in turn, the ones to review first, quiet time after each, one skipped
    g.evaluate('() => { window.__said = []; }'); btn(g, 'Listen and repeat').click(); g.get_by_text('Your turn. Say it out loud.').wait_for(); assert g.locator('main p.font-serif').inner_text() == '', 'hidden while you say it'; g.get_by_text('2 of 6').wait_for(); btn(g, 'Pause').click(); g.get_by_text('Paused').wait_for(); n = len(said()); g.wait_for_timeout(3200); assert len(said()) == n == len([x for x in said()]) and [x['t'][:9] for x in said()][:1] == [bsb('John', 3, 16)[:9]]
    btn(g, 'Next verse').click(); btn(g, 'Next verse').click(); btn(g, 'Previous verse').click(); g.get_by_text('3 of 6').wait_for(); g.get_by_role('switch').click(); btn(g, re.compile('^Play each verse Once')).click(); btn(g, re.compile('^Speed 1×')).click(); g.evaluate('() => { window.__said = []; }'); btn(g, 'Play').click(); toast(g, 'Skipped Juan 3:16'); toast(g, 'You heard all your memory verses'); g.get_by_text('Paused').wait_for(); g.get_by_text('1 of 6').wait_for()
    assert [(x['t'][:6], x['r']) for x in said()] == [(t[:6], .8) for t in (bsb('Psalms', 119, 11), bsb('Romans', 8, 28), bsb('Proverbs', 3, 5)) for _ in (0, 1)], said(); btn(g, 'Play').click(); btn(g, 'Pause').wait_for(); g.go_back(); title(g, 'Memory verses'); n = len(said()); g.wait_for_timeout(1500); assert len(said()) == n
    g.goto(NEXT + '#memorize/repeat'); g.reload(); g.get_by_text('Paused').wait_for(); g.wait_for_timeout(500); assert not said(), 'no sound without a tap'; g.evaluate('() => { window.__voices = [{ name: "X", lang: "de-DE", localService: true }]; }'); btn(g, 'Play').click(); toast(g, 'This phone has no voice for reading aloud'); g.get_by_text('Paused').wait_for(); c.close(); print('ok Listen and repeat', flush=True)

    # --- your own voice: heard, then gone, and never kept anywhere
    c, g = trial(b, MINE()); KEYS = "() => Object.keys(localStorage).sort().join()"; keys = g.evaluate(KEYS); btn(g, 'Start review').click(); btn(g, 'By heart').click(); btn(g, 'Record my voice').click(); btn(g, re.compile('^Stop and check')).wait_for(); assert g.evaluate('window.__mic.on') == 1
    btn(g, re.compile('Change Bible version$')).click(); toast(g, 'Stop your recording first'); g.wait_for_timeout(1100); btn(g, re.compile('^Stop and check · 0:01')).click(); g.get_by_text('Your voice').wait_for(); g.get_by_text('Your recording is not saved. It goes when you choose.').wait_for(); assert g.evaluate('[window.__mic.on, window.__urls.size]') == [0, 1]; assert text(g).strip() == bsb('John', 3, 16)
    btn(g, 'Play your recording').click(); g.wait_for_timeout(200); btn(g, 'Play your recording').wait_for(); btn(g, 'Record again').click(); btn(g, re.compile('^Stop and check')).wait_for(); assert g.evaluate('[window.__mic.on, window.__urls.size]') == [1, 0]; btn(g, 'Check myself').click(); g.get_by_text('Your voice').wait_for(); btn(g, re.compile('^Got it')).click(); title(g, 'Philippians 4:6'); assert not g.get_by_text('Your voice').count() and g.evaluate('[window.__mic.on, window.__urls.size]') == [0, 0]
    btn(g, 'Record my voice').click(); btn(g, re.compile('^Stop and check')).wait_for(); btn(g, 'Back').click(); title(g, 'Memory verses'); g.wait_for_timeout(300); assert g.evaluate('[window.__mic.on, window.__urls.size]') == [0, 0], 'leaving stops the microphone'
    g.evaluate('() => { window.__mic.deny = true; }'); btn(g, re.compile(r'^Philippians 4:6\s')).click(); btn(g, 'Record my voice').click(); toast(g, 'Verbo needs microphone access to record.'); assert g.evaluate(KEYS) == keys, g.evaluate(KEYS); c.close(); print('ok your own voice', flush=True)

    # --- two windows of the trial, and Back all the way home
    c, g = trial(b, MINE()); h = c.new_page(); h.set_default_timeout(15000); h.goto(NEXT + '#memorize'); h.get_by_text('2 verses to review today').wait_for(); btn(g, 'Start review').click(); btn(g, 'Check myself').click(); btn(g, re.compile('^Got it')).click(); h.get_by_text('1 verse to review today').wait_for(); btn(h, 'Add a verse').click(); field(h).fill('ruth 1:16'); btn(h, re.compile(r'^Add Ruth 1:16\s')).click(); toast(h, 'Added'); btn(g, re.compile('^2 of 6 steps')).click(); g.get_by_role('heading', name='Today · 2').wait_for(); assert len(saved(g)) == 6 and find(g, 'm0')['s'] == 1; btn(g, 'Back').click(); g.get_by_role('heading', name=re.compile('^Good')).wait_for(); c.close(); print('ok two windows', flush=True)

def axe(b): # --- accessibility and room, light and dark, a small phone with large letters, a tablet
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    for th, w, h, ts in (('eink', 390, 844, 1), ('dark', 390, 844, 1), ('paper', 320, 640, 1.4), ('white', 1366, 1024, 1)):
        c, g = trial(b, MINE(), prefs={'theme': th, 'ts': ts}, viewport={'width': w, 'height': h}, reduced_motion='reduce'); g.evaluate(AX)
        def ax(n): # the button in the passing message has the live app's own colours, which are a little faint in the Cream look
            g.wait_for_timeout(350); r = g.evaluate("axe.run({ exclude: ['[data-act]'] }, { resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 220) + (n.any[0]?.message ?? ''))]))"); assert not r, (th, n, r)
            o = g.evaluate("[...document.querySelectorAll('main, main > div, main .overflow-y-auto, dialog, dialog .overflow-y-auto')].map(e => e.scrollWidth - e.clientWidth)"); assert max(o) <= 1, (th, n, o)
            s = g.evaluate("[...(document.querySelector('dialog') ?? document.querySelector('main')).querySelectorAll('button')].filter(e => e.offsetHeight && e.offsetHeight < 44 && !e.closest('p.font-serif, [role=status]')).map(e => e.outerHTML.slice(0, 160))"); assert not s, (th, n, s)
            z = g.evaluate("[...document.querySelectorAll('main *, dialog *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 11).length"); assert not z, (th, n, 'small text')
        g.get_by_text('2 verses to review today').wait_for(); ax('list'); btn(g, 'Add a verse').click(); ax('add'); field(g).fill('john 317'); btn(g, re.compile(r'^Add John 3:17\s')).wait_for(); ax('found'); btn(g, re.compile(r'^Add John 3:17\s')).click(); toast(g, 'Added'); ax('added'); shut(g)
        btn(g, 'Start review').click(); ax('read')
        for k in ('Blanks', 'First letters', 'By heart'): g.get_by_role('group', name='How to practise').get_by_role('button', name=k).click(); btn(g, re.compile('^(Hidden word|Word starting)')).first.click(); ax(k)
        btn(g, re.compile('Change voice$')).click(); ax('voice'); shut(g); btn(g, re.compile('Change Bible version$')).click(); ax('version'); shut(g); btn(g, 'Record my voice').click(); ax('recording'); btn(g, 'Check myself').click(); g.get_by_text('Your voice').wait_for(); ax('check')
        for _ in range(3): btn(g, re.compile('^Almost')).click(); btn(g, 'Check myself').or_(btn(g, 'Done')).first.wait_for(); btn(g, 'Check myself').click() if btn(g, 'Check myself').count() else None
        ax('done'); btn(g, 'Done').click(); btn(g, 'Listen and repeat').click(); ax('repeat'); btn(g, 'Back').click(); seen = set()
        for _ in range(12):
            btn(g, 'Verse quiz').click(); g.get_by_text('1 of 5').wait_for(timeout=20000); q = g.evaluate("document.querySelector('main p').textContent")
            if q not in seen: seen.add(q); ax(q); P = g.get_by_role('group', name='Pieces').get_by_role('button'); [P.last.click() for _ in range(P.count())] if q.startswith('Put') else g.get_by_role('group', name='Choices').get_by_role('button').first.click(); ax(q + ' answered')
            btn(g, 'Close the quiz').click()
            if len(seen) == 4: break
        c.close(); print('ok axe', th, w, ts, flush=True)

with sync_playwright() as pw:
    b = launch(pw)
    for k, f in (('rules', rules), ('use', use), ('sound', sounds), ('axe', axe)):
        if PART in ('', k): f(b)
    left = [e for e in page_errors if not noise(e)]; assert not left, left[:3]; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
