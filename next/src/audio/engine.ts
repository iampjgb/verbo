import { BOOKS, CHAPTERS, LANG, bookName, chapterAt, textFile, verses } from '../lib/bible'
import { peek, want } from '../lib/data'
import { get, put } from '../lib/store'
import { toast } from '../ui/toast'
import { cover } from './cover'
import { check, fresh, held, keep, drop, type Kept } from './keep'
import { S, begin, el, fits, go, hush, nar, rec, said, saved, set, speak, voice, wrong, type Nar } from './start'

// What reads aloud, after start.ts made the sound begin: the verse times, jumping, the next chapter, loops, the sleep timer and the lock screen
export const NARS: [Nar, string][] = [['H', 'Hays'], ['S', 'Souer'], ['G', 'Gilbert']]
export const narName = (n: Nar) => NARS.find(x => x[0] === n)![1]
const file = (n: Nar, b: number) => `audio/${n.toLowerCase()}${b}.json`, OLD = (b: number) => `audio/${b || '0b'}.json`
type Times = Record<string, number[]>
// where each verse starts, in tenths of a second. Offline with only the older times saved, Hays uses those
const times = () => { const n = nar(); return (peek<Times>(file(n, S.b)) ?? (n === 'H' ? peek<Times>(OLD(S.b)) : undefined))?.[S.c] }
const text = () => verses(S.ver, S.b, S.c)
export const count = () => text()?.length || times()?.length || 1
// the start of a verse in seconds: from the verse times, or by its share of the chapter's letters
export function start(v: number): number {
  const T = times(), A = text(), d = el().duration || 0
  if (T?.[v - 1] != null) return T[v - 1] / 10
  if (!A || !d || !isFinite(d)) return 0
  let all = 0, to = 0; A.forEach((x, i) => { all += x.length; if (i < v - 1) to += x.length }); return d * to / all
}
// the end of a verse: where the next one that is read begins. A verse the reader leaves out starts together with the next
function end(v: number) { const t = start(v), n = count(); for (let i = v + 1; i <= n; i++) if (start(i) > t + .05) return start(i); return el().duration || 1e9 }
function at(t: number) { const n = count(); let v = 1; for (let i = 2; i <= n; i++) if (start(i) <= t + .05) v = i; else break; return v }
// the verse before or after that is really read: not one that is joined, or left out
function beside(d: 1 | -1) {
  const A = text(), n = count(); let v = S.v + d
  while (v > 0 && v <= n && (A?.[v - 1] === '' || (rec() && times() && (d < 0 ? start(v) >= start(S.v) : start(v) <= start(S.v))))) v += d
  return v < 1 || v > n ? S.v : v
}

let run = 0, hop = 0, aim = 0, loop = 0, told = '', blob = '', wired = false, stopAt = 0, timer = 0, posAt = 0
let from = 0, back = 0, up = 0 // where the verse that was jumped to starts, until the sound is past it; and how often the phone fell back before it; up: when the sound was turned on
const same = () => { const k = run; return () => k === run }

// iPhones ignore a jump made too early, or play on from the old place. The sound stays off until the place has truly moved on inside the verse
function jump(v: number, wary = false) {
  const a = el(), mine = ++aim, live = same(); clearInterval(hop); loop = from = 0; set({ v }); meta()
  const st = start(v), pre = wary ? 1.2 : st > .2 ? .2 : 0, to = end(v)
  if (!st) { a.muted = false; try { a.currentTime = 0 } catch { /* not loaded yet: it starts there anyway */ } if (S.playing && a.paused) void go(); return }
  from = st; let tried = 0, was = -1, stuck = 0, last = Date.now()
  const move = () => { tried = Date.now(); was = -1; a.muted = true; try { a.currentTime = Math.max(0, st - pre) } catch { /* tried again below */ } if (a.paused) void go() }
  const done = () => { clearInterval(hop); aim++; a.muted = false; up = Date.now(); if (a.paused && S.playing) void go(); set({ load: false }) }
  move()
  hop = window.setInterval(() => {
    if (mine !== aim || !live() || !S.playing || !rec()) return clearInterval(hop)
    const t = a.currentTime, w = Date.now() - tried, d = Date.now() - last; last = Date.now()
    if (!a.seeking && t >= st - pre - .15 && t < to) {
      if (was < 0 || t < was) was = t; else if (t - was > .1 && w > 120 && (!wary || t >= st - .1)) return done()
      if (w < 4000) return
    } else was = -1
    if (!a.seeking && a.readyState >= 3) stuck += d // waiting for the internet doesn't count
    if (stuck > 7000) { from = 0; done(); void lost(v, st); return }
    if (w > (a.seeking ? 8000 : 500) && a.readyState >= 1) move()
  }, 50)
}
// the phone didn't jump: the saved copy is played from memory, and when that isn't possible it says so instead of leaving the wrong verse without a word
async function lost(v: number, t: number) {
  const live = same(), a = el(), b = S.have === 2 && !a.src.startsWith('blob:') ? await held(S.b, S.c, nar()) : null
  if (!live() || !S.playing) return
  if (b) { if (blob) URL.revokeObjectURL(blob); a.muted = true; a.src = blob = URL.createObjectURL(b); a.playbackRate = S.rate; void go(); a.addEventListener('loadedmetadata', () => { if (live()) { a.currentTime = t; a.muted = false; set({ v }) } }, { once: true }); return }
  const k = `${S.b} ${S.c} ${nar()}`; if (told === k) return; told = k
  toast(navigator.onLine !== false ? 'Your phone didn’t jump to that verse. It plays on from here.' : nar() === 'G' ? 'Without internet, Gilbert’s chapters can only play from the start. Hays and Souer can jump to a verse.' : 'This saved chapter can only play from the start. Play it once with internet to fix that.')
}

// after the sound began: everything that belongs to this chapter
async function chapter() {
  run++; loop = from = back = 0; clearInterval(hop); aim++; const live = same(), { b, c, ver } = S, tf = textFile(ver, b)
  set({ novoice: false })
  void look()
  if (rec()) {
    const n = nar(), a = el(); if (!S.alt && saved().nar === 'G' && wrong(b, c)) toast(`Gilbert’s recording of ${BOOKS[b][0]} ${c} has the wrong chapter. Playing Hays.`)
    meta()
    await Promise.all([want(file(n, b)).then(() => { if (n === 'H' && !peek(file(n, b))) return want(OLD(b)) }), want(tf), a.readyState >= 1 || S.v === 1 ? 0 : new Promise(r => a.addEventListener('loadedmetadata', r, { once: true }))])
    if (!live() || !rec()) return
    if (S.playing && a.muted) jump(S.v)
  } else {
    set({ pos: 0, dur: 0 })
    if (!text()) { await want(tf); if (!live()) return; if (!text()) { set({ playing: false, load: false }); toast('This chapter couldn’t be loaded. Check your internet, then try again.'); return } if (S.playing) speak() }
    meta(); if (fits().length || !('speechSynthesis' in window)) missing(); else setTimeout(() => { if (live()) missing() }, 1500) // some browsers give their voices a moment later
  }
}
const missing = () => set({ novoice: !!LANG[S.ver] && !voice() })
async function look() { const live = same(), { b, c } = S, n = nar(), k = await check(b, c, n); if (!live() || n !== nar()) return; set({ have: k }); if (k === 1 && rec() && await fresh(b, c, n) && live() && n === nar()) set({ have: 2 }) }

function open(b: number, c: number, v: number) {
  set({ b, c, v, alt: '', load: S.playing, pos: 0, dur: 0, have: 0 }); told = ''
  if (S.playing) { if (rec()) { hush(); begin(v > 1) } else { el().pause(); speak() } }
  follow(); void chapter()
}
// the same chapter again with another voice or version
function anew() {
  run++; clearInterval(hop); if (rec()) hush(); else { const a = el(); a.pause(); a.removeAttribute('src'); a.load() }
  loaded = S.playing; if (loaded) { set({ load: true }); if (rec()) begin(S.v > 1); else speak() }
  void chapter()
}
let loaded = false // what is chosen isn't loaded yet, so Play loads it

const again = (t: number) => { from = 0; el().currentTime = t; void go() }
function ended() {
  if (sleepNow(true)) return
  if (S.rep === 'verse') return rec() ? again(start(loop || S.v)) : speak()
  if (!rec()) { const v = beside(1); if (v !== S.v) { set({ v }); follow(); meta(); return speak() } }
  if (S.rep === 'chapter') { set({ v: 1 }); follow(); return rec() ? again(0) : speak() }
  const next = CHAPTERS[chapterAt(S.b, S.c) + 1]
  if (next) open(next.b, next.c, 1); else set({ playing: false, load: false })
}
// while listening outside the reader, the place to go on reading moves along
function follow() { if (!document.querySelector('[data-reader]')) put('place', { b: S.b, c: S.c, v: S.v }) }

function tick() {
  const a = el(); if (!S.on || !rec() || a.seeking) return
  const t = a.currentTime; if (sleepNow(false)) return
  if (Math.abs(t - S.pos) >= .5) set({ pos: t })
  if (a.muted) return // on its way to a verse
  if (S.rep === 'verse') { loop ||= S.v; if (t >= end(loop) - .15) { a.currentTime = start(loop); return } }
  if (from && t < from - 1) { if (back++ < 2) return jump(S.v, true); from = 0 }
  if (t >= from) from = 0
  const v = from ? S.v : at(t); if (v !== S.v) { set({ v }); follow(); meta() } else if (Date.now() - posAt > 5000) place()
}

// what buttons do
export function toggle() {
  if (S.playing) { set({ playing: false, load: false }); clearInterval(hop); el().pause(); hush(); return meta() }
  set({ playing: true })
  if (!loaded) { loaded = true; set({ load: true }); if (rec()) begin(S.v > 1); else speak(); void chapter(); return }
  if (!rec()) speak(); else { const a = el(); void go(); if (a.muted) jump(S.v) }
  meta()
}
export function to(v: number) {
  const was = S.playing; loop = back = 0; set({ v, playing: true, turn: S.turn + 1 }); follow()
  if (!loaded) { set({ playing: false }); return toggle() }
  if (!rec()) { speak(); return meta() }
  const a = el(); if (!was) void go()
  if (a.readyState >= 1) jump(v); else { a.muted = true; void chapter() } // still loading: it jumps when it's in
}
export const step = (d: 1 | -1) => { const v = beside(d); if (v !== S.v) to(v) }
export function seek(x: number) { if (!rec()) return to(x); clearInterval(hop); aim++; const a = el(); a.muted = false; loop = from = 0; a.currentTime = x; set({ pos: x, v: at(x) }); follow(); place() }
export function skip(sec: number) { const a = el(); if (rec() && isFinite(a.duration)) { seek(Math.min(Math.max(0, a.currentTime + sec), Math.max(0, a.duration - .25))); meta() } else step(sec < 0 ? -1 : 1) }
const RATES = [.75, 1, 1.25, 1.5, 2]
export function speed() { const rate = RATES[(RATES.indexOf(S.rate) + 1) % RATES.length]; set({ rate }); const a = el(); a.defaultPlaybackRate = a.playbackRate = rate; if (!rec() && S.playing) speak(); place() }
export function repeat() { loop = 0; set({ rep: ({ off: 'chapter', chapter: 'verse', verse: 'off' } as const)[S.rep] }) }
const SLEEP = [0, 15, 30, 60, -1]
export function sleep() {
  const n = SLEEP[(SLEEP.indexOf(S.sleep) + 1) % SLEEP.length]; clearTimeout(timer); stopAt = n > 0 ? Date.now() + n * 6e4 : 0
  if (n > 0) timer = window.setTimeout(() => sleepNow(false), n * 6e4 + 20)
  set({ sleep: n }); toast(n === 0 ? 'Sleep timer off' : n < 0 ? 'Stops at the end of this chapter' : `Stops in ${n} minutes`)
}
// asked on every step of the sound too, because phones hold timers back while the screen is locked
function sleepNow(over: boolean) {
  const last = over && S.sleep < 0 && (rec() || beside(1) === S.v); if (!last && !(stopAt && Date.now() >= stopAt)) return false
  stopAt = 0; clearTimeout(timer); set({ sleep: 0 }); if (S.playing) toggle(); if (last) { set({ v: 1, pos: 0 }); loaded = false } else toast('Sleep timer: stopped'); return true
}
export function pick(x: { nar?: Nar; tts?: string }) { set({ alt: '', have: 0 }); saved(x.nar ? { nar: x.nar, src: 'rec' } : S.ver === 'BSB' ? { tts: x.tts, src: 'tts' } : { tts: x.tts }); anew(); meta() }
export function version(ver: string) { if (!S.on || S.ver === ver) return; set({ ver, alt: '', have: 0 }); anew(); meta() }
export function stop() {
  run++; aim++; clearInterval(hop); clearTimeout(timer); stopAt = 0; set({ on: false, playing: false, load: false, sleep: 0, alt: '' }); hush()
  const a = el(); a.pause(); a.removeAttribute('src'); a.load(); if (blob) { URL.revokeObjectURL(blob); blob = '' }
  try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none' } catch { /* no lock screen */ }
  art = ''
}
export async function save() {
  const { b, c } = S, n = nar(), name = `${BOOKS[b][0]} ${c}`, here = () => S.b === b && S.c === c && nar() === n
  if (S.getting) return
  if (S.have) { await drop(b, c, n); if (here()) set({ have: 0 }); return toast(`Removed ${name} audio from this phone`) }
  if (navigator.onLine === false) return toast('You’re offline. Connect to download.')
  set({ getting: true }); let k: Kept = 0
  try { k = await keep(b, c, n); void want(file(n, b)); void want(textFile('BSB', b)) } catch { /* said below */ }
  set({ getting: false }); if (k && here()) set({ have: k })
  if (!k) toast('The download didn’t finish. Try again with internet.'); else if (!here() || !/^#player/.test(location.hash)) toast(`${name} is saved for listening offline`)
}

// the lock screen, earphones and the car
let art = ''
export const who = () => { if (rec()) return narName(nar()); const v = voice(); return v ? vName(v.name) : 'Phone voice' }
export function meta() {
  if (!('mediaSession' in navigator) || !S.on) return
  const ms = navigator.mediaSession, dark = saved().focus, fs = Math.min(34, Math.max(17, get('prefs').fs + 5)), k = [S.b, S.c, S.v, S.ver, dark, fs, get('prefs').theme, who(), !!text()].join('|')
  if (k !== art) {
    art = k; const show = (artwork: MediaImage[]) => { if (art === k) ms.metadata = new MediaMetadata({ title: `${bookName(S.b, S.ver)} ${S.c}:${S.v}`, artist: `${who()} · ${S.ver}`, album: 'Verbo', artwork }) }
    const icon = [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
    if (!ms.metadata) show(icon)
    cover(text() ?? [], S.v, dark, fs).then(a => show(a ? [{ src: a.src, sizes: `${a.n}x${a.n}`, type: 'image/png' }] : icon), () => show(icon))
  }
  ms.playbackState = S.playing ? 'playing' : 'paused'; place()
}
function place() { posAt = Date.now(); const a = el(); try { if (rec() && isFinite(a.duration) && a.duration) navigator.mediaSession.setPositionState({ duration: a.duration, playbackRate: a.playbackRate || 1, position: Math.min(a.currentTime, a.duration) }) } catch { /* no lock screen */ } }
// 10 seconds back and forward. iPhones show one pair of buttons only, so the track buttons are taken away
function keys() {
  if (!('mediaSession' in navigator)) return
  const on = (k: MediaSessionAction, f: MediaSessionActionHandler | null) => { try { navigator.mediaSession.setActionHandler(k, f) } catch { /* this browser doesn't have it */ } }
  on('play', () => { if (S.on && !S.playing) toggle() }); on('pause', () => { if (S.playing) toggle() })
  on('seekbackward', d => skip(-(d.seekOffset || 10))); on('seekforward', d => skip(d.seekOffset || 10)); on('previoustrack', null); on('nexttrack', null)
  on('seekto', d => { if (rec() && d.seekTime !== undefined) seek(d.seekTime) })
}

function failed() {
  const a = el(); if (!S.on || !a.getAttribute('src') || !rec()) return
  const n = nar(), on = navigator.onLine !== false
  if (n !== 'H' && on) { toast(`The ${narName(n)} recording didn’t load for this chapter. Playing Hays.`); set({ alt: 'H', have: 0 }) }
  else { toast(on ? 'The recording didn’t load. Using your phone’s voice.' : 'You’re offline. Download a chapter to listen without internet. Using your phone’s voice.'); set({ alt: 'tts' }) }
  anew(); meta()
}
// start.ts calls this once the sound was asked for, and each time after that
export function take() {
  const a = el(); loaded = true
  if (!wired) {
    wired = true; said.end = ended; keys()
    a.addEventListener('timeupdate', tick)
    a.addEventListener('loadedmetadata', () => { set({ dur: a.duration || 0 }); place() })
    a.addEventListener('playing', () => { if (!a.muted) set({ load: false }); meta() })
    a.addEventListener('waiting', () => { if (S.playing) set({ load: true }) })
    a.addEventListener('pause', () => { if (rec() && S.playing && a.paused && !a.ended && a.readyState >= 1) { if (Date.now() - up < 1500) { up = 0; void go(); return } // iPhones can pause when the sound is turned on
      set({ playing: false, load: false }); meta() } }) // a call, or earphones pulled out
    a.addEventListener('play', () => { if (rec() && S.on && !S.playing) { set({ playing: true }); meta() } })
    a.addEventListener('ended', ended); a.addEventListener('error', failed)
    try { speechSynthesis.addEventListener('voiceschanged', () => { if (S.on && !rec()) missing(); set({ n: S.n + 1 }) }) } catch { /* no voices here */ }
  }
  if (a.readyState >= 1) set({ dur: a.duration || 0 })
  if (rec() && !a.paused && a.readyState >= 3 && !a.muted) set({ load: false })
  follow(); void chapter(); if (rec() && a.error) failed(); else if (said.late || (rec() && a.ended && S.playing)) { said.late = false; ended() }
}

// voices: the names without the maker, and where they speak like that
const ODD = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley|Deranged|Hysterical|Pipe Organ)$/i
export const vName = (n: string) => n.replace(/^(Microsoft|Google)\s+/i, '').replace(/\s+Online\s*\(Natural\).*$/i, '').replace(/\s*-\s*English.*$/i, '').replace(/\s*\((Enhanced|Premium)\)$/i, ' $1').trim()
const LAND: Record<string, string> = { US: 'US', GB: 'UK', AU: 'Australia', IE: 'Ireland', IN: 'India', ZA: 'South Africa', NZ: 'New Zealand', CA: 'Canada', SG: 'Singapore', PH: 'Philippines', NG: 'Nigeria', KE: 'Kenya', HK: 'Hong Kong', SC: 'Scotland' }
export function accent(l: string) { const [a, r = ''] = l.replace('_', '-').split('-'), k = r.toUpperCase(); return /^(fil|tl)$/i.test(a) ? 'Filipino' : LAND[k] || k || 'English' }
export function voices(all: boolean) {
  const rank = (v: SpeechSynthesisVoice) => (/(premium|enhanced|natural|neural)/i.test(v.name) ? 0 : /google|microsoft|siri/i.test(v.name) ? 1 : 2) + (v.localService ? 0 : .5) + (/en-(US|GB)|fil|tl/i.test(v.lang) ? 0 : .2)
  const u = fits().filter((v, i, L) => L.findIndex(x => x.name === v.name) === i)
  return all ? u.sort((a, b) => +b.localService - +a.localService || a.name.localeCompare(b.name)) : u.filter(v => !ODD.test(v.name.replace(/\s*\(.*\)$/, ''))).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
}
export function hear(v: SpeechSynthesisVoice) { if (S.playing) toggle(); const u = new SpeechSynthesisUtterance(LANG[S.ver] ? 'Sa pasimula ay naroon na ang Salita.' : 'In the beginning was the Word.'); u.voice = v; u.lang = v.lang; const now = speechSynthesis.speaking; hush(); setTimeout(() => speechSynthesis.speak(u), now ? 80 : 0) }
export const clock = (t: number) => { t = Math.max(0, Math.floor(t)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` }
// the line under the name of the chapter
export function line() { if (rec()) return `Recording · ${narName(nar())}`; const v = voice(), ph = !!LANG[S.ver]; return (v ? ph ? 'Filipino voice' : 'Phone voice' : ph ? 'No Filipino voice on this phone' : 'Phone voice') + (v ? ' · ' + v.name : '') }
