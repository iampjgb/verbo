// The flood as a short film, drawn live. Words: Genesis 7:1-4 and 7:11-24, Berean Standard Bible, every word.
// The voices are the public domain BSB recordings that Listen plays. Barry Hays reads the story; a second reader has God's words.
import * as THREE from 'three'
import { GEN } from './genesis.js'
import { NAMES } from './ark-life.js'
// | splits a caption. The numbers are seconds in Hays' reading: where each caption starts, then where the verse ends. They were
// measured word by word (github.com/BSB-publishing/bsb-align, MIT), but three are estimates: 18.35 and 20.3 in verse 2 and 25.72 in verse 3
const V_ = {
  1: [[4.22, 6.22, 9.42, 12.68], 'Then the LORD said to Noah,|“Go into the ark, you and all your family,|because I have found you righteous in this generation.'],
  2: [[13.54, 18.35, 20.3, 25.16], 'You are to take with you seven pairs of every kind of clean animal,|a male and its mate;|a pair of every kind of unclean animal, a male and its mate;'],
  3: [[25.72, 31.16, 34.28], 'and seven pairs of every kind of bird of the air, male and female,|to preserve their offspring on the face of all the earth.'],
  4: [[35.34, 39, 41.84, 44.28, 46.48], 'For seven days from now I will send rain on the earth|for forty days and forty nights,|and I will wipe from the face of the earth|every living thing I have made.”'],
  11: [[83.39, 86.01, 89.03, 92.35, 94.57], 'In the six hundredth year of Noah’s life,|on the seventeenth day of the second month,|all the fountains of the great deep burst forth,|and the floodgates of the heavens were opened.'],
  12: [[95.41, 97.47, 99.79], 'And the rain fell upon the earth|for forty days and forty nights.'],
  13: [[100.93, 104.05, 107.49, 110.63], 'On that very day Noah entered the ark,|along with his sons Shem, Ham, and Japheth,|and his wife, and the three wives of his sons—'],
  14: [[111.43, 115.05, 118.09], 'they and every kind of wild animal, livestock,|crawling creature, bird, and winged creature.'],
  15: [[119.23, 121.43, 125.02], 'They came to Noah to enter the ark,|two by two of every creature with the breath of life.'],
  16: [[125.41, 129.45, 132.05, 134.03], 'And they entered, the male and female of every living thing,|as God had commanded Noah.|Then the LORD shut him in.'],
  17: [[135.63, 139.13, 142.53], 'For forty days the flood kept coming on the earth,|and the waters rose and lifted the ark high above the earth.'],
  18: [[143.61, 148.33, 150.91], 'So the waters continued to surge and rise greatly on the earth,|and the ark floated on the surface of the waters.'],
  19: [[152.13, 155.89, 159.43], 'Finally, the waters completely inundated the earth,|so that all the high mountains under all the heavens were covered.'],
  20: [[160.99, 163.77, 165.63], 'The waters rose and covered the mountaintops|to a depth of fifteen cubits.'],
  21: [[166.71, 170.59, 172.73, 177.13], 'And every living thing that moved upon the earth perished—|birds, livestock, animals,|every creature that swarms upon the earth, and all mankind.'],
  22: [[178.09, 180.39, 183.97], 'Of all that was on dry land,|everything that had the breath of life in its nostrils died.'],
  23: [[184.95, 188.85, 193.17, 195.57, 199.23], 'And every living thing on the face of the earth was destroyed—|man and livestock, crawling creatures and birds of the air;|they were blotted out from the earth,|and only Noah and those with him in the ark remained.'],
  24: [[200.31, 204.27], 'And the waters prevailed upon the earth for 150 days.'],
}
const join = C => C.reduce((a, c) => a + (!a || a.endsWith('—') ? '' : ' ') + c, '')
const ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u) }, mix = (a, b, u) => a + (b - a) * u, seg = (u, a, b) => ease((u - a) / (b - a)), soft = u => { const k = .12; return u < k ? u * u / (2 * k) / (1 - k) : u > 1 - k ? 1 - (1 - u) ** 2 / (2 * k) / (1 - k) : (u - k / 2) / (1 - k) }
// one shot: k the place in the story, v the verses it holds, a and b the camera [turn, tilt, distance, x, y, z], d what moves
const SH = [
  { n: 'God speaks to Noah', gap: 3.7, k: 'seven', v: [1], a: [.25, 1.50, 8.9, 8.2, .72, 31.2], b: [.12, 1.53, 6.6, 7.9, .75, 31.8], noah: 1, d: { storm: [.10, .16] }, m: { wind: .10 }, an: .2 },
  { k: 'seven', v: [2, 3], a: [.50, 1.26, 21, 2.6, .1, 33.5], b: [.30, 1.33, 17, 9.4, .1, 31.6], d: { storm: [.16, .26] }, m: { wind: .10 }, an: 1 },
  { k: 'build', v: [4], a: [.92, 1.45, 118, 4, 3, 0], b: [.80, 1.47, 104, 4, 4, 0], d: { storm: [.22, .62] }, m: { wind: .2 } },
  { n: 'The flood begins', gap: 2.6, k: 'rain', v: [11], a: [1.12, 1.45, 132, 3, 6, 0], b: [.98, 1.46, 112, 3, 6, 0], jets: [.50, .66], d: { storm: [.62, 1], rain: (u) => seg(u, .74, .95) }, m: { wind: .26 } },
  { k: 'rain', v: [12], a: [.46, 1.42, 52, 1, 3, 16], b: [.40, 1.44, 44, 1, 3.4, 15], jets: [-1, 0], d: { storm: [1, 1], rain: [1, 1] }, m: { wind: .2 } },
  { n: 'On that very day', gap: 1, k: 'day', v: [13], a: [.36, 1.36, 27, -.4, 2.4, 20], b: [.26, 1.42, 19, -.1, 4.2, 16], fam: 1, d: { storm: [.9, .9], rain: [.8, .8] }, m: { wind: .14 }, an: .2 },
  { k: 'come', v: [14, 15], a: [.42, 1.33, 44, -2, 1, 22], b: [.24, 1.39, 31, -.8, 2.8, 18], d: { storm: [.9, .92], rain: [.8, .85] }, m: { wind: .14 }, an: 1 },
  { n: 'The LORD shuts the door', gap: 1, k: 'shut', v: [16], a: [.34, 1.42, 29, 0, 4.4, 11], b: [.12, 1.50, 17, 0, 6.2, 11.6], door: [.66, .90], d: { storm: [.92, .95], rain: [.85, .9], water: [-.86, -.70] }, m: { wind: .14 } },
  { n: 'The ark is lifted', gap: 1, k: 'lift', v: [17], a: [.92, 1.44, 122, 4, 4, 0], b: [1.08, 1.41, 138, 4, 3, 0], d: { storm: [1, 1], rain: [1, 1], water: u => mix(-.7, 6.2, seg(u, 0, .62)), land: u => 14 * seg(u, .5, 1), sea: u => .25 + .75 * seg(u, .3, 1) }, m: { wind: .18 } },
  { k: 'lift', v: [18], a: [.36, 1.53, 60, 12, 7, 6], b: [.60, 1.50, 74, 8, 7, 4], d: { storm: [1, 1], rain: [1, .9], water: [6.2, 6.2], land: [18, 26], sea: [1.15, 1.25] }, m: { wind: .22 } },
  { n: 'The mountains are covered', gap: 1, k: 'cover', v: [19, 20], a: [.62, 1.45, 176, 0, 10, 0], b: [.86, 1.40, 206, 0, 4, 0], d: { storm: [.42, .66], rain: [.42, .5], water: [6.2, 6.2], land: u => mix(16, 124, seg(u, .02, .84)), sea: [1.1, 1] }, m: { wind: .24 } },
  { n: 'Only those in the ark remain', gap: 1.2, k: 'left', v: [21, 22], a: [-1.05, 1.24, 230, 0, 0, 0], b: [-.86, 1.14, 330, 0, 0, 0], d: { storm: [.8, .74], rain: [.5, .3], water: [6.2, 6.2], land: [150, 150], sea: [1, .8] }, m: { wind: .2 } },
  { k: 'left', v: ['23a'], a: [2.32, 1.50, 60, 0, 9, 210], b: [2.10, 1.47, 60, 0, 11, 210], d: { storm: [.78, .72], rain: [.32, .15], water: [6.2, 6.2], land: [150, 150], sea: [.8, .7] }, m: { wind: .18 } },
  { in: [2, [-9.6, .5, 3.20, -.05], [-12.6, .1, 3.12, -.06]], v: ['23b'], m: { hold: .22 }, d: {}, an: .35 },
  { k: 'left', v: [24], tail: 4, a: [.94, 1.42, 150, 2, 6, 0], b: [1.02, 1.34, 215, 2, 4, 0], d: { storm: [.55, .42], rain: [0, 0], water: [6.2, 6.2], land: [150, 150], sea: [.7, .5] }, m: { wind: .14 } },
]
// God speaks from 'Go into the ark' (7:1) to 'I have made' (7:4). In Hays' reading both ends are measured.
// The other readers have no times, so there the two ends are estimates, by how long each reading is. To move them, change these seconds: [start, end]
export const GOD = { from: 6.22, to: 46.48, nudge: { S: [0, 0], G: [0, 0] } }, SECOND = 'S'
// lay the shots end to end. A block is one unbroken piece of a reading: it starts anew at each part title and when the voice changes
export const LINES = [], SHOTS = [], BLOCKS = []; let T_ = .6
{ let B = null; for (const s of SH) { const o = { ...s, t0: T_ }; let first = 1; if (s.n) { T_ += s.gap ?? 1.2; B = null }
  for (const r of s.v) { const v = parseInt(r), part = String(r).slice(String(v).length), [q, txt] = V_[v], C = txt.split('|'); let L = null
    C.forEach((c, i) => { if (part === 'a' && i > 2 || part === 'b' && i < 3) return; const who = v <= 4 && !(v === 1 && !i) ? 'G' : 'N', a = q[i], e = v === 1 && !i ? 5.56 : q[i + 1]
      if (B?.who !== who) { if (B) T_ = B.t1 + .12; B = { who, a0: a - .12, t0: T_ }; BLOCKS.push(B) }
      const t = B.t0 + a - B.a0; if (first && !s.n) { o.t0 = Math.max(SHOTS.at(-1).c1 + .05, t - .3); SHOTS.at(-1).t1 = o.t0 } first = 0
      if (L?.who !== who) { L = { v, who, t0: t, c: [] }; LINES.push(L) } L.c.push({ t, s: c }); L.t1 = t + e - a; o.c1 = L.t1; B.a1 = e + .2; B.t1 = B.t0 + B.a1 - B.a0; T_ = B.t1 }) }
  T_ += s.tail ?? 0; o.t1 = T_; SHOTS.push(o) } }
export const LONG = T_, PARTS = SHOTS.map((s, i) => s.n ? { n: s.n, t: s.t0 } : 0).filter(Boolean)
// the captions must be the verses, word for word
export const same = () => Object.entries(V_).every(([v, q]) => join(q[1].split('|')) === GEN['7:' + v].replace(/— /g, '—').trim())

// the recordings. iPhones start a sound only inside a tap, may ignore a jump made too early, and can be slow to fill up after one. So each
// player is started silently at the tap and simply runs up to its place, where it waits. It jumps only when its place is far away, one jump at a time
class Reading {
  constructor(url) { this.url = url; this.el = {}; this.now = null }
  // inside the tap: start a player for each reader
  wake(ns) { for (const n of new Set(ns)) { let p = this.el[n]; if (!p || p.a.error) p = this.el[n] = this.make(n); if (this.now?.p !== p) { p.a.muted = true; this.go(p) } } }
  make(n) { const a = new Audio(), p = { a, hold: null, sk: 0, w0: performance.now(), stops: 0 }; a.preload = 'auto'; a.addEventListener('loadedmetadata', () => { p.got ??= performance.now() - p.w0 }); a.addEventListener('waiting', () => { if (this.now?.p === p && this.now.on) p.stops++ }); a.src = this.url(n); return p }
  go(p) { p.pl = performance.now(); p.a.play().then(() => { p.no = 0 }, e => { if (e?.name === 'NotAllowedError') p.no = 1 }) }
  len(n) { const d = this.el[n]?.a.duration; return d > 0 && d < 1e5 ? d : 0 }
  // seconds that are here already, from the place it stands on
  ahead(n) { const a = this.el[n]?.a; if (!a) return 0; for (let i = 0; i < a.buffered.length; i++) if (a.buffered.start(i) <= a.currentTime + .2 && a.buffered.end(i) > a.currentTime) return a.buffered.end(i) - a.currentTime; return 0 }
  near(n, t) { const a = this.el[n]?.a; return !!a && !a.error && !a.seeking && a.readyState >= 3 && Math.abs(a.currentTime - t) < .6 }
  // where a player should wait for its turn
  aim(n, t) { const p = this.el[n]; if (!p || this.now?.p === p || p.hold !== null && Math.abs(p.hold - t) < .05) return; p.hold = t; p.sk = 0 }
  tick() { const now = performance.now(); for (const n in this.el) { const p = this.el[n], a = p.a; if (this.now?.p === p || a.error) continue; if (p.hold === null) { if (!a.paused && a.currentTime > .05) a.pause(); continue } if (a.readyState < 1 || a.seeking) continue
    const d = p.hold - a.currentTime; if (d < .06 && d > -.6) { if (!a.paused) a.pause(); if (d < -.1) try { a.currentTime = p.hold } catch (e) { } } else if (d > 0 && d <= (p.sk ? 2.5 : 9) && !(this.solo && this.now) && !(d > .8 && (this.now?.on || this.hurry) && this.ahead(n) > d + 3)) { if (a.paused && now - p.pl > 1000) this.go(p) } else if (!p.sk || now - p.sk > 6000) { p.sk = now; a.pause(); try { a.currentTime = p.hold } catch (e) { } } } }
  to(n, t) { const p = this.el[n]; this.rest(); if (!p) return; const a = p.a, d = t - a.currentTime, q = this.now = { p, a, t, l: -1, w: performance.now(), h: 0, tries: 0 }; p.hold = null
    if (!a.seeking && d < .1 && d > -.6 && a.readyState >= 1) a.muted = false; else { a.muted = true; if (!(d > 0 && d < 3)) this.jump() } if (a.paused) this.go(p) }
  jump() { const q = this.now; q.h = performance.now(); q.l = -1; if (q.a.readyState >= 1) { q.tries++; try { q.a.currentTime = Math.max(0, q.t - .05) } catch (e) { } } }
  // where the reading is, null while it is on its way, -1 when it can't be had, -2 when the phone stopped it
  at() { const q = this.now, now = performance.now(); if (!q) return null; const a = q.a, t = a.currentTime; if (a.error || q.p.no) return -1; if (a.ended) return 1e6
    if (!q.on) { if (a.paused && now - q.p.pl > 1000) this.go(q.p); if (a.seeking || a.readyState < 1) return null
      if (t >= q.t - .65 && t < q.t + 2.5) { if (q.l >= 0 && t > q.l + .02 && t >= q.t - .1) { q.on = 1; q.m = now; q.r = 0; q.p.heard ??= now - q.p.w0; a.muted = false } if (q.l < 0 || !q.on) q.l = q.l < 0 ? t : q.l } else if (!(t < q.t && q.t - t < 3) && q.tries < 4 && now - q.h > 2500) this.jump(); if (!q.on) return null }
    if (a.paused) { this.solo = 1; if (now - q.p.pl < 400) return t; if (++q.r > 4) return -2; a.muted = false; this.go(q.p); return null }
    if (t !== q.k) { q.k = t; q.m = now; q.r = 0 } else if (now - q.m > 500) return null; return t }
  // the voice that was speaking stops, and waits where it is
  rest() { if (this.now) { this.now.a.pause(); this.now.a.muted = true; this.now = null } }
  stop() { this.rest(); for (const n in this.el) this.el[n].a.pause() }
  // what became of a player, in plain words
  tell(n) { const p = this.el[n]; if (!p) return 'not asked to read.'; const a = p.a, s = x => (x / 1000).toFixed(1).replace('.0', '') + ' seconds'
    if (a.error) return a.error.code === 2 ? 'the connection broke while it was loading.' : a.error.code === 3 ? 'the phone couldn’t play the file.' : 'the site didn’t give the file.'
    if (p.heard) return `read, after ${s(p.heard)}${p.stops ? `. It stopped to load ${p.stops === 1 ? 'once' : p.stops + ' times'}` : ''}.`; if (p.no) return 'the phone didn’t let the sound start.'
    return p.got ? `the file came after ${s(p.got)}, ${this.ahead(n) > 6 ? 'but the phone didn’t start it in time.' : 'but not enough of it in time.'}` : `nothing came in ${s(performance.now() - p.w0)}.` }
  drop() { this.now = null; for (const n in this.el) { const a = this.el[n].a; a.pause(); a.removeAttribute('src'); a.load() } this.el = {} }
}
export class Film {
  // h: { caption(text, line), time(T), part(name), fade(0..1), end(), wait(on), novoice(), stopped() }; url: where a reader's recording is
  constructor(V, h, url) { this.V = V; this.h = h; this.T = 0; this.on = 0; this.play = 0; this.voice = url ? 1 : 0; this.rd = url ? new Reading(url) : null; this.god = SECOND; this.nudge = JSON.parse(JSON.stringify(GOD.nudge)); this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; V.x.push(this) }
  open(T = 0) { this.keep = { mode: this.V.mode }; this.on = 1; this.T = T; this.i = -1; this.l = -1; this.V.pv = 'first'; this.shot(1); this.V.dirty = 1 }
  close() { if (!this.on) return; this.pause(); this.on = 0; this.rd?.drop(); this.day(); for (const I of this.V.story.fams || []) I.visible = false; this.V.vis(); this.V.lift = 0; this.V.sound.film = null; if (this.jets) this.jets.visible = false; this.l = -1 }
  // call it inside the tap
  start() { if (this.T >= LONG - .1) this.T = 0; this.play = 1; this.now = 0; this.sub = 0; this.fresh(); this.V.dirty = 1 }
  pause() { this.play = 0; if (this.rd) { this.notes(); this.rd.stop() } this.bk = null; this.h.wait?.(0) }
  // inside the tap: wake the players and send each to its place
  fresh() { this.bk = this.late = null; this.wt = 0; if (this.play && this.voice) { this.rd.wake(['H', this.god]); this.prime() } }
  // the reader of block b: the second one steps aside when his reading is late
  who(b) { return b.who === 'N' || this.sub ? 'H' : this.god }
  // a second reader's place is worked out from how long both readings are
  sized(b) { const n = this.who(b); return n === 'H' || this.rd.len(n) && this.rd.len('H') }
  // which reader has block b, and which seconds of that reading
  src(b) { const n = this.who(b); if (n === 'H') return ['H', b.a0, b.a1, 1]; const k = this.sized(b) ? this.rd.len(n) / this.rd.len('H') : 1, d = this.nudge[n], a = GOD.from * k + d[0] - .12, z = GOD.to * k + d[1] + .25; return [n, a, z, (z - a) / (b.a1 - b.a0)] }
  spot(b, T) { const [n, a0, , k] = this.src(b); return [n, a0 + (Math.max(T, b.t0) - b.t0) * k] }
  // each player waits at the next thing it has to say
  prime() { const seen = {}; for (const b of BLOCKS) { if (b.t1 < this.T + .01) continue; const n = this.who(b); if (seen[n]) continue; seen[n] = 1; if (b === this.bk || !this.sized(b)) continue; if (n === 'H' && this.bk && this.who(this.bk) !== 'H' && !this.sure) continue; this.rd.aim(...this.spot(b, this.T)) } }
  notes() { if (!this.rd || !Object.keys(this.rd.el).length) return; this.said = Object.keys(this.rd.el).map(n => [n, this.rd.tell(n)]); if (this.sub && this.rd.el.H?.heard && this.god !== 'H') this.said.push(['', 'The second reader was late, so Hays read God’s words.']) }
  // go to the start of the line that is nearest
  seek(T) { const p = this.play; this.rd?.rest(); this.bk = null; this.sub = 0; let b = 0; LINES.forEach((L, i) => { if (Math.abs(L.t0 - T) < Math.abs(LINES[b].t0 - T)) b = i }); const s = SHOTS.find(q => Math.abs(q.t0 - T) < 1.5); this.T = T < 2 ? 0 : s ? s.t0 : LINES[b].t0 - .05; this.fresh(); this.l = -1; this.shot(1); this.h.time(this.T); this.V.dirty = 1; if (!p) this.words() }
  // one line on or back, for the arrow keys
  skip(d) { const L = d > 0 ? LINES.find(q => q.t0 > this.T + .3) : [...LINES].reverse().find(q => q.t0 < this.T - 1.2); this.seek(L ? L.t0 : d > 0 ? LONG - 1 : 0) }
  setVoice(v) { this.voice = v && this.rd ? 1 : 0; this.rd?.stop(); this.h.wait?.(0); this.fresh() }
  shot(now) { const i = SHOTS.findIndex(q => this.T < q.t1), s = SHOTS[i < 0 ? SHOTS.length - 1 : i]; if (s === this.s && !now) return s; const V = this.V; this.s = s; this.i = i; V.eo = V.ei = undefined
    this.day(); if (s.in) { V.story.off(); V.pv = 'first'; V.go(s.in[0], ...s.in[1]); V.ex = 1; this.home() } else { if (V.mode !== 'story') { V.setMode('story') } V.story.on(s.k, 1); V.far = 500 }
    V.ex = 1; return s }
  words() { const L = LINES.find(q => this.T >= q.t0 - .06 && this.T < q.t1 + .3); if (!L) return this.h.caption('', null); let c = L.c[0]; for (const q of L.c) if (this.T >= q.t - .06) c = q; this.h.caption(c.s, L) }
  step(dt) { if (!this.on) return; const V = this.V, now = performance.now(); if (!this.fake) { dt = Math.min(.5, (now - (this.now || now)) / 1000); this.now = now } // real time, also on a slow phone
    if (this.play) { if (this.voice) this.speak(dt); else this.T += dt
      if (this.T >= LONG) { this.T = LONG; this.play = 0; this.notes(); this.rd?.stop(); this.h.end() } }
    const s = this.shot(), u = Math.max(0, Math.min(1, (this.T - s.t0) / (s.t1 - s.t0))), c = this.still ? .55 : soft(u); this.h.time(this.T); this.words(); V.dirty = 1
    // fades: short between shots, longer into a new part
    const f = Math.min((this.T - s.t0) / (s.n ? .9 : .35), (s.t1 - this.T) / (s.tail ? 2.6 : .4)); this.h.fade(1 - ease(f)); this.h.part(s.n && this.T - s.t0 < Math.min(4, (s.gap ?? 1.2) + 1.6) ? s.n : '')
    if (s.in) { const [, a, b] = s.in, w = V.w; w.x = mix(a[0], b[0], c); w.y = mix(a[1], b[1], c); w.yaw = mix(a[2], b[2], c); w.pit = mix(a[3], b[3], c); V.lift = V.cv.clientHeight * .05 }
    else { const o = V.orb, q = s.a.map((x, i) => mix(x, s.b[i], c)), wide = V.asp > 1.1 ? .80 : 1; o.th = q[0]; o.ph = q[1]; o.r = q[2] * wide; o.t.set(q[3], q[4], q[5]); Object.assign(V.orbT, { th: o.th, ph: o.ph, r: o.r }); V.orbT.t.copy(o.t); V.lift = V.cv.clientHeight * .10
      const v = V.story.v; for (const k in s.d) { const x = s.d[k]; v[k] = typeof x === 'function' ? x(u) : mix(x[0], x[1], u) } v.door = s.door ? seg(u, ...s.door) : V.story.s.door; if (s.fam) this.walk(u * (s.t1 - s.t0)); V.story.herd?.forEach(h => h.visible = !!V.story.s.herd && !s.noah); if (s.noah) this.stand(u); this.water(s, u); V.story.apply() }
    this.mixer(s, u, dt) }
  // the picture follows the reading. When a reading is late, it waits a few seconds at most, then goes on with captions until the voice is back
  speak(dt) { const rd = this.rd, b = BLOCKS.find(q => this.T >= q.t0 - .001 && this.T < q.t1 - .001); this.prime(); rd.tick()
    if (this.late) { // join again at the start of a line, once the reading is there
      const L = this.late; if (L.t0 && this.T >= L.t0 - .04 && this.T < L.t0 + .3 && rd.near('H', L.at)) { this.late = null; this.bk = L.b; this.wt = 0; rd.to('H', L.at); this.T = L.t0; this.h.late?.(0); return }
      if (!L.t0 || this.T > L.t0) { const q = LINES.find(x => x.t0 > this.T + 4); if (q) { L.b = BLOCKS.find(x => q.t0 >= x.t0 - .001 && q.t0 < x.t1); L.t0 = q.t0; L.at = this.spot(L.b, q.t0)[1] } else L.t0 = 1e9 } if (L.at) rd.aim('H', L.at); if (rd.el.H?.a.error || rd.el.H?.no) this.lose(); this.T += dt; return }
    if (!b) { const n = BLOCKS.find(q => q.t0 > this.T); this.T = n ? Math.min(n.t0, this.T + dt) : this.T + dt; return }
    const second = this.who(b) !== 'H', here = q => { const [n, at] = this.spot(q, this.T); return this.sized(q) && rd.near(n, at) && rd.ahead(n) > 3 }
    // at the very start both readers may take a few seconds to arrive
    if (b === BLOCKS[0] && this.bk !== b && this.T < b.t0 + .05) { const g = BLOCKS[1]; if (this.wt < 5 && !(here(b) && (this.who(g) === 'H' || here(g) || rd.el[this.god]?.a.error || rd.el[this.god]?.no)) && !rd.el.H?.a.error && !rd.el.H?.no) { this.wt += dt; rd.hurry = 1; if (this.wt > .8) this.h.wait?.(1); return } rd.hurry = 0; this.h.wait?.(0); if (this.wt >= 5 && !rd.near('H', this.spot(b, this.T)[1]) && !rd.el.H?.a.error && !rd.el.H?.no) return this.slow() }
    if (this.bk !== b) { // a second reader has to be at his place already, or Hays goes on without a pause
      const mid = this.T > b.t0 + .5; if (second) { const n = this.who(b); if (!here(b)) { this.wt += dt; if (rd.el[n]?.a.error || rd.el[n]?.no || this.wt > (mid ? 8 : 1)) { this.sub = 1; this.wt = 0 } else if (this.wt > 1.2) this.h.wait?.(1); return } }
      this.bk = b; this.wt = 0; this.sure = 0; this.sp = 0; rd.to(...this.spot(b, this.T)) }
    const [, a0, a1, k] = this.src(b), t = rd.at()
    if (t === null) { this.wt += dt; if (this.wt > 1.2) this.h.wait?.(1); if (this.wt > (second ? 2.5 : 5)) { this.wt = 0; this.bk = null; rd.rest(); if (second) this.sub = 1; else this.slow() } }
    else if (t === -2) { this.pause(); this.h.stopped?.() }
    else if (t < 0) { this.bk = null; this.wt = 0; if (second) { this.sub = 1; rd.rest() } else this.lose() }
    else { this.wt = 0; this.h.wait?.(0); if (second && !this.sure && (this.sp += dt) > 6 && rd.ahead(this.god) > 8) this.sure = 1
      if (t >= a1) { this.T = b.t1; const x = BLOCKS[BLOCKS.indexOf(b) + 1]; this.bk = null; rd.rest(); if (x && x.t0 - b.t1 < .02 && this.who(x) === 'H' && this.sized(x)) rd.aim(...this.spot(x, x.t0)) }
      else { const to = b.t0 + (t - a0) / k; this.T += dt; this.T += Math.abs(to - this.T) > .4 ? to - this.T : (to - this.T) * Math.min(1, dt * 5); this.T = Math.max(b.t0, Math.min(b.t1 - .002, this.T)) } } }
  slow() { this.wt = 0; this.bk = null; this.rd.rest(); this.sub = 1; this.late = {}; this.notes(); this.h.wait?.(0); this.h.late?.(1) }
  // no voice to be had at all
  lose() { this.notes(); this.rd.stop(); this.voice = 0; this.late = null; this.h.wait?.(0); this.h.novoice?.() }
  // light and legs back to a still day outside
  day() { for (const I of this.V.story.fams || []) { const a = I.geometry.attributes.iD; for (let i = 0; i < I.count; i++) a.array.set([1, 1, 0, 0], i * 4); a.needsUpdate = true } }
  // all eight together on the upper deck, by lamplight
  home() { const V = this.V, st = V.story, F = V.m.nav.F[2], P = { noah: [[-18.6, .15, .05]], nwife: [[-18.9, -.75, .2]], shem: [[-19.5, 1.25, -.25]], swife: [[-20.3, 1.95, -.35]], ham: [[-19.9, -1.75, .3]], hwife: [[-20.7, -2.3, .4]], japheth: [[-20.6, .55, -.1]], jwife: [[-20.9, -.55, .1]] }; for (const n of V.m.life || []) if (n.userData.who) n.visible = false
    for (const I of st.fams || []) { const a = I.geometry.attributes.iD; for (let i = 0; i < I.count; i++) a.array.set([.17, 0, 0, 0], i * 4); a.needsUpdate = true; st.L.set(I, I.userData.n, NAMES[I.userData.n].map(w => [P[w][0][0], P[w][0][1], F, P[w][0][2], 1, 1])); I.visible = true } }
  // Noah alone in front, the others behind him by the ark
  stand(u) { const st = this.V.story; for (const I of st.fams || []) if (I.userData.n === 'noah') st.L.set(I, 'noah', [[7.9, -32.4, -.88, -1.32 + .10 * Math.sin(u * 3), 1, 1, 0, 0]]) }
  // the eight go up the ramp, two by two
  walk(t) { const V = this.V, st = V.story, o = V.m.nav.out, HB = V.m.nav.HB; if (!st.fams) return; const O = { noah: [[0, -1]], nwife: [[0, 1]], shem: [[1, -1]], swife: [[1, 1]], ham: [[2, -1]], hwife: [[2, 1]], japheth: [[3, -1]], jwife: [[3, 1]] }; st.L.t.value = this.still ? 0 : t
    for (const I of st.fams) { const n = I.userData.n, a = I.geometry.attributes.iD; const rows = NAMES[n].map((w, i) => { const [r, sd] = O[w][0], far = 8.6 + r * 2.5 + (sd > 0 ? .5 : 0) - t * .92, y = -HB + 1 - far, on = y > o.y0, z = on ? Math.min(o.z1, o.z0 + (y - o.y0) / (o.y1 - o.y0) * (o.z1 - o.z0)) : o.z0, bob = this.still ? 0 : Math.abs(Math.sin(t * 2.6 + r * 1.7 + sd)) * .035; a.array[i * 4 + 2] = .5; a.array[i * 4 + 3] = 5.2; return [sd * .72, y, z + bob, Math.PI / 2 + Math.sin(t * 1.3 + r * 2 + sd) * .06, far < .4 ? .001 : 1, 1] }); a.needsUpdate = true; st.L.set(I, n, rows) } }
  // springs that break out of the ground
  water(s, u) { if (!s.jets) { if (this.jets) this.jets.visible = false; return } const V = this.V; if (!this.jets) { const G = this.jets = new THREE.Group(), U = this.ju = { t: { value: 0 }, a: { value: 0 }, amb: V.u.amb }; for (const [x, z, k] of [[-40, 34, 1], [26, 46, 1.25], [58, 26, .9], [-14, 62, 1.1], [74, 60, 1.3], [8, 30, .6], [46, 27, .8], [-22, 27, .7], [90, 24, 1], [6, 80, 1.2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 15).translate(0, 7.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, sd: { value: x } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: `uniform float t,a,sd;uniform vec3 amb;varying vec2 u;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=u.x*2.-1.,y=u.y/max(a,.02);if(y>1.)discard;float w=.10+.55*y*y,core=smoothstep(w,w*.2,abs(x)),n=vn(vec2(x*7.+sd,y*7.-t*5.))*.55+vn(vec2(x*19.+sd,y*21.-t*9.))*.45;float foot=smoothstep(.95,.1,abs(x))*smoothstep(.13,0.,y);float al=(core*smoothstep(.18+.45*y,.75,n+.2)*(1.-y*y)+foot*n*.8)*min(a*3.,1.)*.9;gl_FragColor=vec4(vec3(.80,.86,.90)*amb*(.75+.35*n),al);}` })); m.position.set(x, -.9, z); m.scale.setScalar(k); m.frustumCulled = false; m.renderOrder = 4; m.userData.u = m.material.uniforms; G.add(m) } V.scene.add(G) }
    this.jets.visible = true; const a = s.jets[0] < 0 ? 1 : seg(u, ...s.jets); this.ju.t.value += this.play && !this.still ? .016 : 0; for (const m of this.jets.children) { m.userData.u.t.value = this.ju.t.value; m.userData.u.a.value = a; m.rotation.y = V.orb.th } }
  // the sounds of each shot, kept under the voice
  mixer(s, u, dt) { const S = this.V.sound, v = this.V.story.v, L = LINES.find(q => this.T >= q.t0 && this.T < q.t1), talk = this.voice && L ? (L.who === 'G' ? .26 : .34) : 1, r = s.in ? 0 : s.d.rain ? v.rain : 0, sea = s.in ? 0 : s.d.sea ? .12 + .3 * Math.min(1, v.sea) : 0, k = this.play ? talk : 0
    S.film = { hiss: (r * .17 + (s.in ? .035 : 0)) * k, pour: (r * .19 + (s.jets ? (s.jets[0] < 0 ? 1 : seg(u, ...s.jets)) * .15 : 0) + (s.in ? .05 : 0)) * k, sea: sea * k, wind: (s.m.wind || 0) * k, hold: (s.m.hold || 0) * k }
    if (!this.play || !S.is || !S.c) return; const hit = (n, at, f) => { const key = SHOTS.indexOf(s) + n; if (u >= at && (this.done ||= {})[key] !== this.run) { this.done[key] = this.run; if (u < at + .12) f() } }; this.run ??= 1
    if (s.door) { hit('d', s.door[0], () => S.play(S.cr[3], .34 * talk, .62)); hit('e', s.door[1] - .02, () => S.fx('slam', .6)) }
    if (s.jets && s.jets[0] > 0) hit('j', s.jets[0], () => S.fx('burst', .34 * talk))
    if (s.an) { this.nx = (this.nx ?? 1) - dt; if (this.nx <= 0) { const A = s.fam ? ['step'] : s.in ? ['sheep', 'dove'] : ['sheep', 'ox', 'goat', 'dove', 'donkey']; S.fx(A[Math.random() * A.length | 0], (s.in ? .10 : .16) * talk * (s.fam ? 1.6 : 1), Math.random() * 1.4 - .7); this.nx = s.fam ? .42 : (1.4 + Math.random() * 2.6) / s.an ** .5 } }
    if (s.in || s.d.sea && v.land > 8) { this.ck = (this.ck ?? 1.2) - dt; if (this.ck <= 0) { S.play(S.cr[Math.random() * 4 | 0], (s.in ? .26 : .18) * talk, .7 + Math.random() * .35, Math.random() - .5); this.ck = 2 + Math.random() * 3 } } }
}
