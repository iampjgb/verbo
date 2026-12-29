// The plan of the flood film: words, times, shots. Read by ark-film.js, and by filmvoice.py, which makes the sound file from it.
// Words: Genesis 7:1-4 and 7:11-24, Berean Standard Bible, every word. Barry Hays reads the story; Bob Souer has God's words.
import { HAYS, SOUER } from './film-times.js'
// | splits a caption. When each one is said stands in film-times.js, measured in the two recordings
export const V_ = {
  1: 'Then the LORD said to Noah,|“Go into the ark, you and all your family,|because I have found you righteous in this generation.',
  2: 'You are to take with you seven pairs of every kind of clean animal,|a male and its mate;|a pair of every kind of unclean animal, a male and its mate;',
  3: 'and seven pairs of every kind of bird of the air, male and female,|to preserve their offspring on the face of all the earth.',
  4: 'For seven days from now I will send rain on the earth|for forty days and forty nights,|and I will wipe from the face of the earth|every living thing I have made.”',
  11: 'In the six hundredth year of Noah’s life,|on the seventeenth day of the second month,|all the fountains of the great deep burst forth,|and the floodgates of the heavens were opened.',
  12: 'And the rain fell upon the earth|for forty days and forty nights.',
  13: 'On that very day Noah entered the ark,|along with his sons Shem, Ham, and Japheth,|and his wife, and the three wives of his sons—',
  14: 'they and every kind of wild animal, livestock,|crawling creature, bird, and winged creature.',
  15: 'They came to Noah to enter the ark,|two by two of every creature with the breath of life.',
  16: 'And they entered, the male and female of every living thing,|as God had commanded Noah.|Then the LORD shut him in.',
  17: 'For forty days the flood kept coming on the earth,|and the waters rose and lifted the ark high above the earth.',
  18: 'So the waters continued to surge and rise greatly on the earth,|and the ark floated on the surface of the waters.',
  19: 'Finally, the waters completely inundated the earth,|so that all the high mountains under all the heavens were covered.',
  20: 'The waters rose and covered the mountaintops|to a depth of fifteen cubits.',
  21: 'And every living thing that moved upon the earth perished—|birds, livestock, animals,|every creature that swarms upon the earth, and all mankind.',
  22: 'Of all that was on dry land,|everything that had the breath of life in its nostrils died.',
  23: 'And every living thing on the face of the earth was destroyed—|man and livestock, crawling creatures and birds of the air;|they were blotted out from the earth,|and only Noah and those with him in the ark remained.',
  24: 'And the waters prevailed upon the earth for 150 days.',
}
export const ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u) }, mix = (a, b, u) => a + (b - a) * u, seg = (u, a, b) => ease((u - a) / (b - a)), soft = u => { const k = .12; return u < k ? u * u / (2 * k) / (1 - k) : u > 1 - k ? 1 - (1 - u) ** 2 / (2 * k) / (1 - k) : (u - k / 2) / (1 - k) }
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
// God speaks from 'Go into the ark' (7:1) to 'I have made' (7:4)
// lay the shots end to end. A block is one unbroken piece of a reading: it starts anew at each part title and when the voice changes.
// filmvoice.py cuts the pieces (a0 to a1 in the recording) and puts each at t0, so the film's clock and the sound file's are the same
export const LINES = [], SHOTS = [], BLOCKS = []; let T_ = .6
{ let B = null; for (const s of SH) { const o = { ...s, t0: T_ }; let first = 1; if (s.n) { T_ += s.gap ?? 1.2; B = null }
  for (const r of s.v) { const v = parseInt(r), part = String(r).slice(String(v).length), C = V_[v].split('|'); let L = null
    C.forEach((c, i) => { if (part === 'a' && i > 2 || part === 'b' && i < 3) return; const who = v <= 4 && !(v === 1 && !i) ? 'G' : 'N', q = (who === 'G' ? SOUER : HAYS)[v], a = q[i], e = q[i + 1]
      if (B?.who !== who) { if (B) T_ = B.t1 + .12; B = { who, a0: a - .12, t0: T_ }; BLOCKS.push(B) }
      const t = B.t0 + a - B.a0; if (first && !s.n) { o.t0 = Math.max(SHOTS.at(-1).c1 + .05, t - .3); SHOTS.at(-1).t1 = o.t0 } first = 0
      if (L?.who !== who) { L = { v, who, t0: t, c: [] }; LINES.push(L) } L.c.push({ t, s: c }); L.t1 = t + e - a; o.c1 = L.t1; B.a1 = e + .2; B.t1 = B.t0 + B.a1 - B.a0; T_ = B.t1 }) }
  T_ += s.tail ?? 0; o.t1 = T_; SHOTS.push(o) } }
export const LONG = T_, PARTS = SHOTS.map((s, i) => s.n ? { n: s.n, t: s.t0 } : 0).filter(Boolean)
