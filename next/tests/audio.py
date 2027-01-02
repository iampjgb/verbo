"""Bible audio in the trial, beside the live app.  The recordings are never fetched: a silent sound file is given out in their place.  VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, random, re, struct, subprocess, sys, zlib
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); SEED = int(os.environ.get('SEED', random.randrange(10**6))); print('seed', SEED); rnd = random.Random(SEED); PART = os.environ.get('PART', '')
def wav(sec, rate=4000): n = sec * rate; return b'RIFF' + struct.pack('<I', 36 + n) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, rate, rate, 1, 8) + b'data' + struct.pack('<I', n) + b'\x80' * n
W = wav(420); CRC = f'{zlib.crc32(W):08x}'
bsb = lambda b: json.loads((R / f'data/bsb/{b}.json').read_text()); T = lambda n, b, c: json.loads((R / f'data/audio/{n}{b}.json').read_text())[str(c)]

# --- the addresses are the live app's, all 3,567 of them, and those of the archive too; the times come from the same files
live = (R / 'app.js').read_text(); L = lambda k: next(x for x in live.split('\n') if x.startswith(k)); names = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]; ch = [x[1] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
js = f"const D={{books:{json.dumps([[n] for n in names])}}},AU_PREF={{nar:'H'}};" + '\n'.join(map(L, ('const AU_CODE', 'function auBi', 'const AU_NAR', 'const AU_WRONG', 'function auNar', 'function auUrl', 'function auMir'))) + f";const C={json.dumps(ch)};console.log(JSON.stringify(C.flatMap((n,b)=>Array.from({{length:n}},(_,i)=>['H','S','G'].map(k=>[auUrl(D.books[b][0],i+1,k),auMir(D.books[b][0],i+1,k)])))))"
st = (R / 'next/src/audio/start.ts').read_text().split('\n'); ke = (R / 'next/src/audio/keep.ts').read_text(); pick = lambda k: next(x for x in st if x.startswith(k)).replace('export ', '')
ts = f"const BOOKS:any={json.dumps([[n] for n in names])};type Nar='H'|'S'|'G';" + '\n'.join(map(pick, ('const CODE', 'export const code', 'export const wrong', 'export const url'))) + '\n' + re.search(r'const archive = .*?\n}', ke, re.S)[0] + f"\nconst C={json.dumps(ch)};console.log(JSON.stringify(C.flatMap((n,b)=>Array.from({{length:n}},(_,i)=>(['H','S','G'] as Nar[]).map(k=>{{const w=k==='G'&&wrong(b,i+1)?'H':k as Nar;return [url(b,i+1,w),archive(b,i+1,w)]}})))))"
run = lambda s: json.loads(subprocess.run(['node', '-e', s], capture_output=True, text=True, check=True).stdout)
strip = "const m=require('node:module');(0,eval)(m.stripTypeScriptTypes(" + json.dumps(ts) + "))"
a, z = run(js), run(strip); assert len(a) == 1189 and a == z, next(x for x in zip(a, z) if x[0] != x[1]); print('ok addresses')

asked, bad = [], set()
def sound(r):
    u = r.request.url; asked.append(u)
    if any(x in u for x in bad): return r.abort() if WEBKIT else r.fulfill(status=404, body='')
    m = re.match(r'bytes=(\d+)-(\d*)', r.request.headers.get('range') or ''); h = {'content-type': 'audio/wav', 'accept-ranges': 'bytes'}
    if not m: return r.fulfill(status=200, headers=h, body=W)
    a = int(m[1]); z = int(m[2]) if m[2] else len(W) - 1; r.fulfill(status=206, headers={**h, 'content-range': f'bytes {a}-{z}/{len(W)}'}, body=W[a:z + 1])
arch = {'ok': True}
def archive(r): asked.append(r.request.url); r.fulfill(status=200, headers={'access-control-allow-origin': '*'}, body=W if arch['ok'] else b'something else')
# This computer's build of Safari's engine may have no sound decoders. Then a stand-in for the <audio> element with the same events takes its place, and the run says so
FAKE = """(() => { if (location.protocol === 'about:') return; if (new Audio().canPlayType('audio/wav')) return; window.__fake = 1;
 class F extends EventTarget { constructor() { super(); Object.assign(this, { paused: true, ended: false, muted: false, seeking: false, readyState: 0, duration: NaN, error: null, defaultPlaybackRate: 1, preload: '', _s: null, _p: 0, _t: 0, _r: 1, _k: 0 }); setInterval(() => this.go(), 200) }
  say(e) { this.dispatchEvent(new Event(e)) } run() { return !this.paused && this.readyState > 2 }
  get currentTime() { return Math.min(this.duration || 0, this._p + (this.run() ? (performance.now() - this._t) / 1000 * this._r : 0)) }
  set currentTime(v) { this._p = Math.max(0, v); this._t = performance.now(); this.ended = false; this.seeking = true; setTimeout(() => { this.seeking = false; this._t = performance.now(); this.say('seeked'); this.say('timeupdate') }, 30) }
  get playbackRate() { return this._r } set playbackRate(r) { this._p = this.currentTime; this._t = performance.now(); this._r = r }
  getAttribute(k) { return k === 'src' ? this._s : null } removeAttribute() { this._s = null; this.load() } get src() { return this._s ? new URL(this._s, location.href).href : '' } set src(u) { this._s = u; this.load() }
  load() { const k = ++this._k; Object.assign(this, { readyState: 0, duration: NaN, error: null, ended: false, _p: 0, _r: this.defaultPlaybackRate, paused: true }); if (!this._s) return;
   fetch(this._s, { mode: 'no-cors' }).then(() => { if (k !== this._k) return; this.duration = 420; this.readyState = 4; this._t = performance.now(); this.say('loadedmetadata'); if (!this.paused) this.say('playing') }, () => { if (k !== this._k) return; this.error = { code: 4 }; this.say('error') }) }
  play() { const was = this.paused; if (this.ended) this._p = 0; this.ended = false; if (was) this._t = performance.now(); this.paused = false; if (was) { this.say('play'); if (this.readyState > 2) this.say('playing') } return Promise.resolve() }
  pause() { if (this.paused) return; this._p = this.currentTime; this.paused = true; setTimeout(() => this.say('pause'), 0) }
  go() { if (!this.run()) return; if (this.currentTime >= this.duration) { this._p = this.duration; this.ended = true; this.paused = true; this.say('timeupdate'); this.say('pause'); this.say('ended') } else this.say('timeupdate') } }
 window.Audio = F; window.__M = F.prototype })();"""
INIT = FAKE + """(() => { if (location.protocol === 'about:') return;
 const K = Audio; window.Audio = function (...a) { return window.__a = new K(...a) }; window.__plays = [];
 let tap = false; addEventListener('click', () => { tap = true; Promise.resolve().then(() => setTimeout(() => { tap = false }, 0)) }, true);
 window.__M = window.__M || HTMLMediaElement.prototype; const play = __M.play; __M.play = function () { __plays.push(tap); return play.call(this) };
 window.__ms = {}; if ('mediaSession' in navigator) { const s = MediaSession.prototype.setActionHandler; MediaSession.prototype.setActionHandler = function (k, f) { __ms[k] = f; s.call(this, k, f) } }
 // the phone's voice: says nothing, ends when the test wants
 window.__vox = window.__vox || []; window.__said = []; const P = SpeechSynthesis.prototype; let cur = null;
 window.SpeechSynthesisUtterance = function (t) { this.text = t }; P.getVoices = () => __vox; P.speak = u => { cur = u; __said.push([u.text, u.lang, u.rate, u.voice ? u.voice.name : '', tap]); setTimeout(() => cur === u && u.onstart && u.onstart({}), 5) }; P.cancel = () => { cur = null };
 Object.defineProperty(P, 'speaking', { configurable: true, get: () => !!cur }); Object.defineProperty(P, 'pending', { configurable: true, get: () => false }); window.__end = () => { const u = cur; cur = null; u && u.onend && u.onend({}) };
})()"""
def visit(b, place=(42, 3, 16), vox=(), init='', sw='block', w=390, h=844, **prefs):
    c = b.new_context(viewport={'width': w, 'height': h}, service_workers=sw); c.route('https://openbible.com/**', sound); c.route('https://archive.org/**', archive); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script(f"window.__vox = {json.dumps([dict(name=n, lang=l, localService=True) for n, l in vox])};" + INIT + ";" + init + ";if (location.protocol !== 'about:' && !localStorage['vnext-place']) { localStorage['vnext-place'] = " + json.dumps(json.dumps(dict(zip('bcv', place)))) + "; localStorage['vnext-prefs'] = " + json.dumps(json.dumps(prefs)) + " }")
    asked.clear(); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(1200); return c, g
B = lambda g, n: g.get_by_role('button', name=n, exact=isinstance(n, str))
title = lambda g: g.locator('section[aria-label="Read aloud"] button').first.inner_text().split('\n')[0]
def says(g, t, ms=9000): g.wait_for_function("t => { const e = document.querySelector('section[aria-label=\"Read aloud\"] button span'); return e && e.innerText === t }", arg=t, timeout=ms)
def loud(g): g.wait_for_function("window.__a && !__a.muted && !__a.paused && __a.readyState > 1")
at = lambda g, t: g.evaluate('t => { __a.currentTime = t }', t)
now = lambda g: g.evaluate('__a.currentTime')
bgc = lambda g, i: g.evaluate("i => getComputedStyle(document.getElementById(i)).backgroundColor", i)

with sync_playwright() as pw:
    b = launch(pw)
    if PART in ('', '1'):
        # --- nothing is asked for before the tap; the sound begins inside it, silent until the verse is reached
        c, g = visit(b); assert not asked and not g.evaluate('!!window.__a'), asked
        if g.evaluate('!!window.__fake'): print('no sound decoders here: a stand-in plays the part of the audio element')
        g.evaluate("() => { const n = document.querySelector('[aria-label=\"Read aloud\"]'); n.addEventListener('click', () => 0); }"); B(g, 'Read aloud').click()
        assert g.evaluate('__plays[0]') is True, 'play() inside the tap'; loud(g); h = T('h', 42, 3)
        assert asked[0] == 'https://openbible.com/audio/hays/BSB_43_Jhn_003_H.mp3?n=1', asked[:2]; assert h[15] / 10 - .5 < now(g) < h[15] / 10 + 3, now(g); says(g, 'John 3:16'); assert bgc(g, 'v999-16') != bgc(g, 'v999-17'); print('ok starts at the verse at the top')

        # --- the verse goes along with the sound, and stays on the screen; somebody who scrolls away is left alone
        for v in rnd.sample(range(18, 37), 3): at(g, h[v - 1] / 10 + .1); says(g, f'John 3:{v}'); assert bgc(g, f'v999-{v}') != bgc(g, f'v999-{v - 1}')
        g.wait_for_timeout(2200); y = g.evaluate("i => { const r = document.getElementById(i).getBoundingClientRect(); return [r.top, r.bottom] }", f'v999-{v}'); assert 50 < y[0] and y[1] < 700, y
        g.mouse.move(200, 400); g.mouse.wheel(0, -2500); g.wait_for_timeout(500); s0 = g.evaluate("document.querySelector('[data-reader]').scrollTop"); at(g, h[34] / 10 + .1 if v != 35 else h[33] / 10 + .1); g.wait_for_timeout(1500); s1 = g.evaluate("document.querySelector('[data-reader]').scrollTop"); top = g.evaluate("document.querySelector('[data-reader]').scrollHeight"); assert abs(s1 - s0) < 2000, (s0, s1); print('ok follows')

        # --- verse by verse, pause, and the buttons of the lock screen
        at(g, h[4] / 10 + .1); says(g, 'John 3:5'); B(g, 'Next verse').click(); says(g, 'John 3:6'); loud(g); assert h[5] / 10 - .3 < now(g) < h[5] / 10 + 2; B(g, 'Previous verse').click(); B(g, 'Previous verse').click(); says(g, 'John 3:4'); loud(g)
        B(g, 'Pause').click(); says(g, 'Paused · John 3:4'); assert g.evaluate('__a.paused'); t = now(g); g.wait_for_timeout(400); assert now(g) == t; B(g, 'Play').click(); says(g, 'John 3:4'); loud(g); assert abs(now(g) - t) < 1.5
        if g.evaluate("'mediaSession' in navigator"):
            g.wait_for_function("navigator.mediaSession.metadata.artwork[0].src.startsWith('data:image/png')"); m = g.evaluate("(m => [m.title, m.artist, m.album, m.artwork[0].sizes])(navigator.mediaSession.metadata)"); assert m[:3] == ['John 3:4', 'Hays · BSB', 'Verbo'], m
            assert g.evaluate("__ms.previoustrack === null && __ms.nexttrack === null"); t = now(g); g.evaluate('__ms.seekforward({})'); assert 9 < now(g) - t < 12; g.evaluate('__ms.seekbackward({ seekOffset: 5 })'); assert 3 < now(g) - t < 8
            g.evaluate('__ms.pause()'); assert g.evaluate('__a.paused'); g.evaluate('__ms.play()'); loud(g); print('ok lock screen')
        # --- the next chapter at the end, also into the next book, and the end of the Bible
        at(g, 419.7); says(g, 'John 4:1'); g.wait_for_function("__a.src.includes('Jhn_004_H')"); assert not g.evaluate('__a.muted'); g.wait_for_timeout(2200); y = g.evaluate("document.getElementById('v1000-1').getBoundingClientRect().top"); assert 50 < y < 700, y
        B(g, 'Stop listening').click(); g.wait_for_selector('section[aria-label="Read aloud"]', state='detached'); assert g.evaluate('__a.paused') and B(g, 'Read aloud').count(); print('ok next chapter'); c.close()

        c, g = visit(b, (39, 17, 1)); B(g, 'Read aloud').click(); loud(g); assert g.evaluate('__plays[0]') and now(g) < 3
        # the BSB has no Matthew 17:21: going back from 22 lands on 20, and repeating 21 repeats a verse that is there (the live app gets stuck in both)
        m = T('h', 39, 17); assert m[20] == m[21]; at(g, m[21] / 10 + .1); says(g, 'Matthew 17:22'); B(g, 'Previous verse').click(); says(g, 'Matthew 17:20'); B(g, 'Next verse').click(); says(g, 'Matthew 17:22')
        B(g, re.compile('^Open player')).click(); B(g, 'Loop off').click(); B(g, 'Loop chapter').click(); B(g, 'Loop verse').wait_for(); at(g, m[22] / 10 - .6); g.wait_for_timeout(1500); assert m[21] / 10 - .3 < now(g) < m[21] / 10 + 3, (now(g), m[20:24])
        # a verse that is repeated at the very end of the chapter doesn't run into the next one
        n = len(m); g.locator('.auv').last.click(); loud(g); at(g, 419.9); g.wait_for_timeout(1500); assert m[n - 1] / 10 - .5 < now(g) < m[n - 1] / 10 + 4 and 'Mat_017' in g.evaluate('__a.src'), now(g)
        B(g, 'Loop verse').click(); B(g, 'Loop off').click(); at(g, 419.7); g.wait_for_timeout(1500); assert now(g) < 5 and 'Mat_017' in g.evaluate('__a.src'); B(g, 'Loop chapter').click(); B(g, 'Loop verse').click(); print('ok loops')
        # speed is kept in the next chapter; the sleep timer
        B(g, 'Speed 1 times').click(); assert g.evaluate('__a.playbackRate') == 1.25; at(g, 419.5); g.wait_for_function("__a.src.includes('Mat_018')"); g.wait_for_timeout(700); assert g.evaluate('__a.playbackRate') == 1.25
        B(g, 'Sleep timer, off').click(); B(g, 'Sleep timer: 15 minutes').wait_for(); g.wait_for_timeout(500); assert not g.evaluate('__a.paused'); g.evaluate('(() => { const n = Date.now; Date.now = () => n() + 16 * 6e4 })()'); g.wait_for_function('__a.paused'); g.get_by_text('Sleep timer: stopped').wait_for()
        B(g, 'Play').click(); loud(g)
        for x in ('Sleep timer, off', 'Sleep timer: 15 minutes', 'Sleep timer: 30 minutes', 'Sleep timer: 60 minutes'): B(g, x).click()
        B(g, 'Sleep timer: stops at the end of the chapter').wait_for(); at(g, 419.7); g.wait_for_function('__a.paused'); g.wait_for_timeout(500); assert 'Mat_018' in g.evaluate('__a.src'); B(g, 'Play').click(); loud(g); assert now(g) < 5; print('ok speed and sleep'); c.close()

        # --- a phone that ignores the first jumps, as iPhones do: no sound until the verse is really reached; and one that never jumps says so
        SLOW = """;(() => { const d = Object.getOwnPropertyDescriptor(__M, 'currentTime'); let n = 0; Object.defineProperty(__M, 'currentTime', { configurable: true, get() { return d.get.call(this) }, set(v) { if (++n > window.__deaf) d.set.call(this, v) } });
          window.__heard = []; setInterval(() => { const a = window.__a; if (a && !a.muted && !a.paused) __heard.push(d.get.call(a)) }, 20) })();"""
        c, g = visit(b, init='window.__deaf = 4;' + SLOW); B(g, 'Read aloud').click(); loud(g); g.wait_for_timeout(500); assert min(g.evaluate('__heard')) >= h[15] / 10 - .3, min(g.evaluate('__heard')); c.close()
        if not WEBKIT: # and one that pauses when the sound is turned on
            c, g = visit(b); B(g, 'Read aloud').click(); g.evaluate("__a.addEventListener('volumechange', () => { if (!__a.muted && !window.__once) { __once = 1; setTimeout(() => __a.pause(), 100) } })"); g.wait_for_function('window.__once'); g.wait_for_timeout(900); assert not g.evaluate('__a.paused'); says(g, 'John 3:16'); c.close()
        c, g = visit(b, init='window.__deaf = 1e9;' + SLOW); B(g, 'Read aloud').click(); g.get_by_text('Your phone didn’t jump to that verse').wait_for(timeout=20000); loud(g); g.wait_for_function("document.querySelector('section[aria-label=\"Read aloud\"] button span').innerText === 'John 3:1'"); print('ok jumps'); c.close()

    if PART in ('', '2'):
        # --- the player: verses, readers, Focus, the bar of the time; and it opens by its address
        c, g = visit(b); B(g, 'Read aloud').click(); loud(g); B(g, 'Read aloud is on. Open the player').click(); g.get_by_role('heading', name=re.compile('^John 3')).wait_for(); g.wait_for_function("!document.documentElement.dataset.mv && document.querySelectorAll('.auv').length == 36 && document.querySelector('.auv[aria-current=true]')", timeout=8000); assert g.locator('.auv[aria-current=true]').inner_text().startswith('16'), g.locator('.auv[aria-current=true]').inner_text()[:40]; h = T('h', 42, 3)
        g.locator('.auv').nth(17).click(); loud(g); assert h[17] / 10 - .3 < now(g) < h[17] / 10 + 2
        B(g, re.compile('^Voice: Hays')).click(); g.get_by_role('radio', name='Souer, BSB recording').click(); g.wait_for_function("__a.src.endsWith('/souer/BSB_43_Jhn_003.mp3?n=1')"); loud(g); s = T('s', 42, 3); g.wait_for_function('t => __a.currentTime > t', arg=s[17] / 10 - .3); assert now(g) < s[17] / 10 + 4; assert g.evaluate("JSON.parse(localStorage['vnext-audio']).nar") == 'S'
        g.get_by_label('Position in the chapter').fill(str(round(s[24] / 10 + 1))); g.wait_for_function("document.querySelector('.auv.on').innerText.startsWith('25')"); B(g, 'Focus: a dark page while it reads').click(); assert g.evaluate("getComputedStyle(document.querySelector('.aup')).backgroundColor") == 'rgb(18, 18, 18)'
        g.mouse.move(200, 300); g.mouse.wheel(0, 600); B(g, 'Back to the verse being read').click(); g.wait_for_timeout(800); y = g.locator('.auv.on').bounding_box()['y']; assert 100 < y < 500, y
        B(g, 'Close the player').click(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500); y = g.evaluate("document.getElementById('v999-25').getBoundingClientRect().top"); assert 40 < y < 700, y; print('ok player'); c.close()
        c, g = visit(b); g.goto('about:blank'); g.goto(NEXT + '#player'); B(g, 'Play').wait_for(); assert not asked[1:] and not g.evaluate('!!window.__a'); B(g, 'Play').click(); loud(g); assert g.evaluate('__plays[0]'); B(g, 'Close the player').click(); g.wait_for_selector('.verse'); c.close(); print('ok opened by its address')

        # --- Gilbert's file with the wrong chapter is read by Hays; a recording that doesn't load goes to Hays, then to the phone's voice, for that chapter only
        c, g = visit(b, (41, 13, 1), vox=[('Samantha', 'en-US')]); g.evaluate("localStorage['vnext-audio'] = '{\"nar\":\"G\"}'"); g.goto('about:blank'); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(900); B(g, 'Read aloud').click(); loud(g); assert 'gilbert/BSB_42_Luk_013_G' in g.evaluate('__a.src')
        at(g, 419.7); g.wait_for_function("__a.src.includes('hays/BSB_42_Luk_014_H')"); g.get_by_text('has the wrong chapter. Playing Hays.').wait_for(); bad.add('gilbert/BSB_42_Luk_015'); at(g, 419.7); g.wait_for_function("__a.src.includes('hays/BSB_42_Luk_015_H')", timeout=15000); g.get_by_text('The Gilbert recording didn’t load').wait_for()
        bad.update({'gilbert/BSB_42_Luk_016', 'hays/BSB_42_Luk_016'}); loud(g); at(g, 419.7); g.wait_for_function('__said.length', timeout=15000); L16 = bsb(41)['16']; assert g.evaluate('__said[0]')[:4] == [L16[0], 'en-US', 1, 'Samantha']; g.get_by_text('Using your phone’s voice').wait_for(); says(g, 'Luke 16:1')
        for _ in range(len(L16)): g.evaluate('__end()'); g.wait_for_timeout(40)
        g.wait_for_function("__a.src.includes('gilbert/BSB_42_Luk_017_G')"); bad.clear(); print('ok other readers'); c.close()

        # --- the phone's voice: begins inside the tap, verse after verse, on into the next chapter, joined verses once
        asd = lambda b, c: json.loads((R / f'data/asd/{b}.json').read_text())[str(c)]
        c, g = visit(b, (64, 1, 24), vox=[('Samantha', 'en-US'), ('Angelo', 'fil-PH')], ver='ASD'); B(g, 'Read aloud').click(); s0 = g.evaluate('__said[0]'); J = asd(64, 1); i = J.index(s0[0]); assert s0[1] == 'fil-PH' and s0[4] is True, s0; g.wait_for_timeout(500)
        for x in [x for x in J[i + 1:] if x] + asd(65, 1)[:1]: n = g.evaluate('__said.length'); g.evaluate('__end()'); g.wait_for_function('n => __said.length > n', arg=n); assert g.evaluate('__said.at(-1)[0]') == x
        assert not [u for u in asked if 'http' in u] and not B(g, 'How to add a voice').count(); B(g, re.compile('^Open player')).click(); B(g, 'Speed 1 times').click(); g.wait_for_timeout(200); assert g.evaluate('__said.at(-1)')[2] == 1.25; B(g, 'Pause').click(); n = g.evaluate('__said.length'); B(g, 'Play').click(); g.wait_for_timeout(200); assert g.evaluate('__said.length') == n + 1; c.close()
        J = [(bk, ch) for bk in (39, 40, 41, 0, 5) for ch in range(1, 25) if '' in json.loads((R / f'data/asd/{bk}.json').read_text()).get(str(ch), ['x'])[1:]]; bk, cc = rnd.choice(J); X = asd(bk, cc)
        c, g = visit(b, (bk, cc, 1), vox=[('Angelo', 'fil-PH')], ver='ASD'); B(g, 'Read aloud').click(); g.wait_for_function('__said.length')
        for _ in range(len([x for x in X if x]) - 1): n = g.evaluate('__said.length'); g.evaluate('__end()'); g.wait_for_function('n => __said.length > n', arg=n)
        assert g.evaluate('__said.map(x => x[0])') == [x for x in X if x], (bk, cc); print('ok phone voice'); c.close()

        # --- without a Filipino voice it says so, and offers the BSB; another version goes on at the same verse
        c, g = visit(b, vox=[('Samantha', 'en-US')], ver='ADB'); B(g, 'Read aloud').click(); g.get_by_text('No Filipino voice').wait_for(); B(g, re.compile('^Open player')).click(); g.get_by_text('This phone has no Filipino voice, so Ang Dating Biblia').wait_for(); B(g, 'How to add a voice').click(); g.get_by_text('search for Text-to-speech').wait_for()
        B(g, 'Listen to the BSB in English').click(); loud(g); assert abs(now(g) - T('h', 42, 3)[15] / 10) < 3; assert not g.get_by_text('This phone has no Filipino voice').count(); B(g, 'Back to ADB').click(); g.wait_for_function('__a.paused'); print('ok no Filipino voice'); c.close()

    if PART in ('', '3'):
        # --- saving a chapter: a copy that can jump from the archive, checked; otherwise the plain one. In the trial's own store, never in the live app's
        KEEP = "async u => { const q = await (await caches.open('vnext-audio')).match(new URL('./~audio' + u, location.href).href); return q ? q.type : '' }"; HU = '/audio/hays/BSB_43_Jhn_003_H.mp3'
        def crc(g): g.route('**/data/audio/crc1.json', lambda r: r.fulfill(json={k: [CRC * 150] * 66 for k in 'HS'}))
        c, g = visit(b); crc(g); g.evaluate("caches.open('verbo-audio-opq').then(c => c.put('https://openbible.com/audio/hays/BSB_43_Jhn_003_H.mp3', new Response('live')))")
        B(g, 'Read aloud').click(); loud(g); B(g, re.compile('^Open player')).click(); arch['ok'] = False; B(g, 'Save John 3 audio for listening offline').click(); B(g, 'Remove the saved audio of John 3').wait_for(); assert g.evaluate(KEEP, HU) == 'opaque' and 'https://archive.org/download/cover-to-cover-audio-bsb-hays/JHN_003.mp3' in asked
        B(g, 'Remove the saved audio of John 3').click(); B(g, 'Save John 3 audio for listening offline').wait_for(); assert g.evaluate(KEEP, HU) == ''; arch['ok'] = True; B(g, 'Save John 3 audio for listening offline').click(); B(g, 'Remove the saved audio of John 3').wait_for(); assert g.evaluate(KEEP, HU) == 'default'
        # a plain copy is saved again, so it can jump, once it is played with internet
        SU = '/audio/souer/BSB_43_Jhn_003.mp3'; g.evaluate("async u => (await caches.open('vnext-audio')).put(new URL('./~audio' + u, location.href).href, await fetch('https://openbible.com' + u, { mode: 'no-cors' }))", SU); assert g.evaluate(KEEP, SU) == 'opaque'; B(g, re.compile('^Voice')).click(); g.get_by_role('radio', name=re.compile('Souer')).click()
        for _ in range(60):
            if g.evaluate(KEEP, SU) == 'default': break
            g.wait_for_timeout(200)
        assert g.evaluate(KEEP, SU) == 'default' and any('bsb_souer_NT.zip/JHN%2F3.mp3' in u for u in asked)
        B(g, 'Close the player').click(); B(g, 'Stop listening').click(); B(g, 'Home').click(); B(g, 'Trial').click(); B(g, 'Erase the trial from this device').click(); B(g, re.compile('^Yes, erase')).click(); g.wait_for_timeout(1500); assert g.evaluate("caches.keys()") == ['verbo-audio-opq'] and not g.evaluate("localStorage['vnext-audio']"); print('ok saving'); c.close()

        # --- the saved chapter without internet, through the offline worker: in the parts the phone asks for, and it can jump
        c, g = visit(b, sw='allow'); g.wait_for_function('navigator.serviceWorker.controller'); g.reload(); g.wait_for_selector('.verse'); g.wait_for_timeout(1500)
        W8 = bytes(range(200)); g.evaluate("async ([u, w]) => (await caches.open('vnext-audio')).put(new URL('./~audio' + u, location.href).href, new Response(new Uint8Array(w)))", ['/audio/hays/BSB_01_Gen_001_H.mp3', list(W8)])
        part = lambda r: g.evaluate("async r => { const q = await fetch('https://openbible.com/audio/hays/BSB_01_Gen_001_H.mp3', r ? { headers: { Range: r } } : {}); return [q.status, q.headers.get('content-range'), [...new Uint8Array(await q.arrayBuffer())]] }", r)
        assert part('bytes=10-19') == [206, 'bytes 10-19/200', list(W8[10:20])] and part('bytes=190-') == [206, 'bytes 190-199/200', list(W8[190:])] and part('bytes=-5')[2] == list(W8[195:]) and part('bytes=500-')[0] == 416 and part(None)[0] == 200
        g.evaluate("async ([u, n]) => { const w = new Uint8Array(n); w.fill(128); const h = Uint8Array.from(atob(%r), c => c.charCodeAt(0)); w.set(h); await (await caches.open('vnext-audio')).put(new URL('./~audio' + u, location.href).href, new Response(w, { headers: { 'Content-Type': 'audio/wav' } })) }" % __import__('base64').b64encode(W[:44]).decode(), [HU, len(W)])
        g.evaluate("Promise.all(['h42', 'h0'].map(x => fetch('../v3/data/audio/' + x + '.json')))"); g.wait_for_timeout(500); WEBKIT or c.set_offline(True); g.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false })"); asked.clear() # the testing tool can't take Safari's engine offline: there the page only believes it, and nothing may be asked for
        B(g, 'Read aloud').click(); loud(g); h = T('h', 42, 3); assert abs(now(g) - h[15] / 10) < 3 and g.evaluate('__a.src') == 'https://openbible.com' + HU and not asked, asked
        B(g, 'Next verse').click(); says(g, 'John 3:17'); print('ok offline'); before = len(page_errors); c.close(); del page_errors[before:]

    if PART in ('', '5'):
        # --- a memory verse from Hays' recording: begun inside the tap, heard from its first word to its last, again for as often as chosen, and read by the phone when the recording can't be had
        V = lambda i, bk, ch, v: {'id': f'm{i}', 'b': bk, 'c': ch, 'v': v, 'v2': v, 'ver': 'BSB', 'tx': f'words of {bk}', 'at': i, 's': 0, 'due': '2026-01-01', 'last': '', 'up': 1}
        MEM = "if (location.protocol !== 'about:' && !localStorage['vnext-mem']) localStorage['vnext-mem'] = JSON.stringify({ list: %s })" % json.dumps([V(0, 'John', 3, 16), V(1, 'Psalms', 23, 1)])
        c, g = visit(b, vox=[('Samantha', 'en-US')], init=MEM); B(g, 'Read aloud').click(); loud(g); g.evaluate("window.__bible = __a; location.hash = 'memorize'"); B(g, re.compile(r'^John 3:16')).click(); g.get_by_text('Hays, recorded Bible').wait_for()
        n = g.evaluate('__plays.length'); B(g, 'Play once, change').click(); B(g, 'Listen to John 3:16').click(); g.wait_for_function('window.__a !== window.__bible && !__a.muted && !__a.paused'); st, en = T('h', 42, 3)[15] / 10, T('h', 42, 3)[16] / 10; t = g.evaluate('__a.currentTime')
        assert g.evaluate(f'__plays[{n}]'), 'the sound begins inside the tap'; assert st - .3 <= t <= st + 1.5, (st, t); assert g.evaluate('__bible.paused'), 'the Bible player pauses'; assert asked[-1].endswith('BSB_43_Jhn_003_H.mp3?n=1'), asked[-3:]
        for k in (2, 3): g.evaluate(f'__a.currentTime = {en - .4}'); g.get_by_text(f'Time {k} of 3').first.wait_for(); g.wait_for_function(f'!__a.muted && __a.currentTime < {st + 2}')
        g.evaluate(f'__a.currentTime = {en - .4}'); g.wait_for_function('__a.paused'); assert not g.evaluate('__said.length')
        B(g, 'Back').click(); B(g, re.compile('^Psalms 23:1')).click(); bad.add('Psa_023'); B(g, 'Listen to Psalms 23:1').click(); g.wait_for_function('__said.length > 0'); assert g.evaluate('__said[0][0]') == 'words of Psalms'; bad.clear(); c.close(); print('ok memory verses from the recording')
    if PART in ('', '4'):
        # --- accessibility, at large letters too, and the wide screen
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th, w, hh, big in (('eink', 390, 844, 1), ('dark', 390, 844, 1.4), ('paper', 1366, 1024, 1)):
            c, g = visit(b, vox=[('Samantha', 'en-US'), ('Daniel', 'en-GB')], w=w, h=hh, theme=th, ts=big); g.emulate_media(reduced_motion='reduce'); g.evaluate(AX)
            def ax(k): g.wait_for_timeout(500); r = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160))]))"); assert not r, (th, k, r); assert g.evaluate('document.documentElement.scrollWidth <= innerWidth'), (th, k)
            B(g, 'Read aloud').click(); loud(g); ax('mini'); B(g, re.compile('^Open player')).click(); ax('player'); B(g, re.compile('^Voice')).click(); ax('voice'); B(g, 'Close').click(); g.wait_for_selector('dialog', state='detached'); B(g, 'Focus: a dark page while it reads').click(); ax('focus')
            small = g.evaluate("[...document.querySelectorAll('.aup button')].map(e => [e.ariaLabel || e.innerText, e.offsetWidth, e.offsetHeight]).filter(x => x[2] < 34 || x[1] < 34)"); assert not small, small; c.close()
        print('ok accessibility')
    left = [e for e in page_errors if not noise(e)]; assert not left, left; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
