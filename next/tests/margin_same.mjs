// Proves that the trial's Margin Bible functions (next/src/margin/core.ts) give exactly what the live app's own (app.js on main) give.
// Run from the repository root: node next/tests/margin_same.mjs
// It reads the live app's code with git, takes only the lines it needs, and runs them in a sandbox. core.ts is loaded with Node's own type stripping.
// Every case is run through both, and any difference is printed. The exit code is 1 when anything differs.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join as pj, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import vm from 'node:vm'
import mod from 'node:module'

process.removeAllListeners('warning') // the type stripping says it is new; that is known
const HERE = dirname(fileURLToPath(import.meta.url)), NEXT = pj(HERE, '..'), ROOT = pj(NEXT, '..')

// ---- the live app's functions, from main
// the live app as it stands in this checkout, the same one the browser tests run beside. V3_APP= names another copy
const app = readFileSync(process.env.V3_APP || pj(ROOT, 'app.js'), 'utf8').split('\n')
// a line that starts with this text, and the lines under it that are indented (the rest of the same function)
const WANT = [
  'const MB_CW = ', 'const mbNew = ', 'const MB_WT = ', 'const mbMeas = ', 'const MB_FN = ', '{ const C = Array.from(', 'const mbTk = ', 'const mbTok = ', 'const mbKey = ',
  'function mbLay(', 'function mbShift(', 'const mbStep = ', 'const MB_PP = ', 'const MB_SH = ', 'const mbRot = ', 'function mbSegs(', 'const mbWH = ', 'const mbPts = ',
  'function mbSegs0(', 'const MB_FID = ', 'const mbTxH = ', 'function mbBox(', 'function mbRub(', 'function mbPath(', 'const MB_KR = ', 'function mbCheck(', 'function mbJoin(',
  'const mbMarks = ', 'function mbXf(', 'const mbIn = ', 'const mbHex = ', 'const mbHsl = ', 'const mbLum = ', 'const mbTone = {}; function mbDark(', 'function mbPaper(',
  'const MB_C = ', 'const MB_W = ', 'const mbInk = ', 'const mbTop = {}', 'const MB_HUE = ', 'function mbName(', 'const PN_R = ', 'function pnWide(', 'function pnClean(', 'const PN_W = ', 'const pnWs = ', 'const pnPx = ',
]
const code = WANT.map(w => {
  const i = app.findIndex(l => l.startsWith(w)); if (i < 0) throw new Error('Not found in app.js: ' + w)
  const out = [app[i]]; for (let j = i + 1; j < app.length && /^[ \t]/.test(app[j]); j++) out.push(app[j])
  return out.join('\n')
}).join('\n')
const ctx = vm.createContext({ console })
vm.runInContext(code + `
Date.now = () => 1767000000000
globalThis.V = { MB_PAL, mbName, mbInk, mbMax, pnWide, pnClean, pnWs, pnPx, MB_W, mbPts, mbXf, mbIn, mbLay, mbShift, mbSegs, mbBox, mbRub, mbPath, mbCheck, mbJoin, mbMarks, mbMeas, mbTk, mbTok, mbKey, mbDeg, mbRot, mbTxH, mbDark, mbPaper, MB_WT, MB_KR, MB_FID, MB_FN, MB_BL, MB_LS, MB_FS, MB_CW, MB_CH, MB_TW, MB_PH, MB_GAP, MB_PP, MB_SH }`, ctx, { filename: 'app.js (main)' })
const V = ctx.V

// ---- the trial's functions
const dir = mkdtempSync(pj(tmpdir(), 'mbsame-'))
// MB_CORE: the path of another copy of core.ts, to see that a change in it is caught
let C
try {
  const ts = readFileSync(process.env.MB_CORE || pj(NEXT, 'src/margin/core.ts'), 'utf8'), json = readFileSync(pj(NEXT, 'src/margin/widths.json'), 'utf8')
  const js = mod.stripTypeScriptTypes(ts.replace(/^import W0 from '\.\/widths\.json'$/m, 'const W0 = ' + json.trim()))
  writeFileSync(pj(dir, 'core.mjs'), js)
  C = await import(pathToFileURL(pj(dir, 'core.mjs')).href)
} finally { rmSync(dir, { recursive: true, force: true }) }
Date.now = () => 1767000000000 // the same clock on both sides: a record with no time of its own gets this one

// ---- comparing
let cases = 0, bad = 0
const shown = []
// the same value, key by key; ids made new by rub are left out
const canon = (v, noId) => JSON.stringify(v, (k, x) => noId && k === 'i' ? undefined : x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(q => [q, x[q]])) : typeof x === 'number' && !isFinite(x) ? String(x) : x)
let order = 0, threw = 0 // same values with keys in another order; cases where both threw
function same(what, a, b, noId = false) {
  cases++
  const x = canon(a, noId), y = canon(b, noId)
  if (x !== y) { bad++; if (shown.length < 25) shown.push(`${what}\n    live:  ${y?.slice(0, 600)}\n    trial: ${x?.slice(0, 600)}`); return false }
  if (!noId && JSON.stringify(a) !== JSON.stringify(b)) order++
  if (typeof b === 'string' && b.startsWith('throws ')) threw++
  return true
}
// both sides get their own copy: a function that changes its input must not change the other side's
const both = (f, g, ...args) => { let x, y, ex, ey; try { x = f(...structuredClone(args)) } catch (e) { ex = 'throws ' + e.message } try { y = g(...structuredClone(args)) } catch (e) { ey = 'throws ' + e.message } return [ex ?? x, ey ?? y] }
// the live app's function, called with plain values (both() already gave it its own copy)
const live = f => (...a) => f(...a)

// a repeatable random
let seed = 12345
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const R = (a, b) => +(a + rnd() * (b - a)).toFixed(2), pick = l => l[Math.floor(rnd() * l.length)]

// ---- 1. constants, fonts and letter widths
same('constants', [C.CW, C.CH, C.TW, C.PH, C.GAP, C.LS, C.SIZES, C.FONTS, C.BASE, [...C.PAPERS], [...C.SHAPES]], [V.MB_CW, V.MB_CH, V.MB_TW, V.MB_PH, V.MB_GAP, V.MB_LS, V.MB_FS, V.MB_FN, V.MB_BL, V.MB_PP, V.MB_SH])
same('KEY', C.KEY.source, V.MB_KR.source); same('FID', C.FID.source, V.MB_FID.source)
{
  const fonts = Object.keys(V.MB_WT), chars = new Set('?\u00e9\u4e2d\u05d0x '); for (const f of fonts) for (const c of Object.keys(V.MB_WT[f])) chars.add(c)
  same('width table fonts', fonts.sort(), Object.keys(V.MB_WT).sort())
  for (const f of fonts) for (const c of chars) same(`measure ${f} ${JSON.stringify(c)}`, C.measure(f, 1000, c), V.mbMeas(f, 1000, c))
  same('measure a sentence', C.measure('r', 17, 'In the beginning God created the heavens and the earth.'), V.mbMeas('r', 17, 'In the beginning God created the heavens and the earth.'))
}

// ---- 2. looks and saved names
const LOOKS = ['s', 'm', 'l', 'cs', 'cm', 'cl', 'f0-17-162', 'f1-18-170', 'f3-22-200', 'cf2-16-140', 'f9-30-260', 'f7-12-120', 'f8-24-180', 'f5-14-150', 'cf4-20-162', 'f6-11-100', 'f9-31-300', 'x', '', 'f10-17-162', 'cf0-15-162']
for (const t of LOOKS) {
  const [a, b] = both(C.look, live(V.mbTok), t); same('look ' + t, a, b)
  const mid = a.mid, o = { f: a.f, fs: a.fs, lh: a.lh }; const [x, y] = both(C.token, live(V.mbTk), o, mid); same('token ' + t, x, y)
}
same('key', C.key('BSB', 'm', 42, 3), V.mbKey('BSB', 'm', 42, 3))
for (const k of ['mb/BSB/m/42/3', 'mb/BSB/cf1-18-170/0/1', 'mb/bsb/m/42/3', 'mb/BSB/q/42/3', 'mb/BSB/m/420/3', 'mb/BSB/m/4/1000', 'mb/0/0/42/3', 'mb/KJV/cl/65/22', 'mb/ASD/f9-30-260/18/119']) same('KEY ' + k, C.KEY.test(k), V.MB_KR.test(k))
for (const f of ['mbfphoto1', 'mbf', 'mbf-a_b', 'mbfx y', 'mbf' + 'a'.repeat(80), 'mbf' + 'a'.repeat(81), 'xmbf1']) same('FID ' + f, C.FID.test(f), V.MB_FID.test(f))

// ---- 3. lay: real chapters, every look, with and without the center margin
const BOOK = JSON.parse(app.find(l => l.startsWith('const D = ')).match(/^const D = (\{"books":\[.*?\]\])/)[1] + '}').books
const heads = {}
const headsOf = (file, b, c) => { const H = heads[file] ??= JSON.parse(readFileSync(pj(ROOT, 'data', file), 'utf8')), o = {}; for (const [v, t, k] of H[BOOK[b][0]]?.[c] ?? []) if (!k) (o[v] ??= []).push(t); return o }
const CHAPTERS = [['BSB', 42, 3], ['BSB', 0, 1], ['BSB', 18, 119], ['BSB', 18, 23], ['BSB', 22, 8], ['BSB', 63, 1], ['BSB', 44, 16], ['KJV', 42, 3], ['KJV', 18, 119], ['KJV', 12, 1], ['ASD', 42, 3], ['ASD', 0, 1], ['ASD', 18, 119]]
const pages = {}
for (const [ver, b, c] of CHAPTERS) {
  const T = JSON.parse(readFileSync(pj(ROOT, 'data', ver.toLowerCase(), b + '.json'), 'utf8'))[c], H = headsOf(ver === 'ASD' ? 'heads-asd.json' : 'heads.json', b, c), title = BOOK[b][0] + ' ' + c
  for (const t of LOOKS.slice(0, 16)) {
    const L = C.look(t), o = { f: L.f, fs: L.fs, lh: L.lh }, [a, z] = both(C.lay, live(V.mbLay), title, T, H, o, L.mid)
    same(`lay ${ver} ${BOOK[b][0]} ${c} ${t}`, a, z); pages[`${ver}/${t}/${b}/${c}`] = Array.isArray(z) ? z : a // the live app's pages are used below
  }
}
// a chapter with verses missing, joined verses (empty) and headings only
{
  const T = ['First words here.', '', 'Third, with a very-very-long-hyphenated-word-that-must-be-cut-somewhere-in-the-middle\u2014and a dash.', 'Supercalifragilisticexpialidocious'.repeat(4), ''], H = { 1: ['A heading'], 2: ['Two', 'headings'], 4: ['Before a long word'], 5: ['At the end'] }
  for (const t of ['s', 'cm', 'f8-24-180', 'cf9-30-260']) { const L = C.look(t), [a, z] = both(C.lay, live(V.mbLay), 'A very long title that goes on and on to wrap', T, H, { f: L.f, fs: L.fs, lh: L.lh }, L.mid); same('lay odd ' + t, a, z) }
}

// ---- 4. marks: their lines, boxes, pieces and what rubbing leaves
const COLORS = ['ink', 'blue', 'red', 'yellow', '#2358a8', '#c22e4c', '#ffd84a', '#000000', '#ffffff', '#7a7a7a']
function stroke(t, n, o = {}) { const p = [], q = !!o.q; let x = R(-40, 300), y = R(0, 600); for (let i = 0; i < n; i++) { x += R(-12, 14); y += R(-6, 8); p.push(+x.toFixed(2), +y.toFixed(2)); if (q) p.push(R(0, 1)) } return { i: 'm' + Math.floor(rnd() * 1e9).toString(36), t, c: pick(COLORS), w: t === 'hl' ? pick([9, 14, 21]) : pick([1.1, 1.3, 2.1, 3.6, 2.8]), p, ...o } }
function shape(k, a) { const x = R(-20, 280), y = R(0, 600); return { i: 's' + Math.floor(rnd() * 1e9).toString(36), t: 'pen', c: pick(COLORS), w: pick([1.3, 2.1, 3.6]), k, p: [x, y, +(x + R(-80, 120)).toFixed(2), +(y + R(-60, 90)).toFixed(2)], ...(a ? { a } : {}) } }
const MARKS = []
for (let r = 0; r < 60; r++) {
  for (const n of [1, 2, 3, 5, 12]) { MARKS.push(stroke('pen', n)); MARKS.push(stroke('hl', n)); MARKS.push(stroke('ul', n)) }
  MARKS.push(stroke('pen', 8, { q: 1 }), stroke('pen', 2, { q: 1 }), stroke('pen', 1, { q: 1 }), stroke('ul', 6, { s: 1 }), stroke('ul', 2, { s: 1 }), stroke('hl', 4, { b: 1 }), stroke('pen', 4, { j: 1 }), stroke('pen', 3, { j: 1, q: 1 }), stroke('pen', 5, { o: 1, g: 1 }))
}
for (const k of C.SHAPES) for (const a of [0, 30, -45, 90, 179.9, 12.5]) for (let r = 0; r < 4; r++) MARKS.push(shape(k, a))
MARKS.push({ i: 'z1', t: 'pen', c: 'ink', w: 2, k: 'line', p: [10, 10, 10, 10] }, { i: 'z2', t: 'pen', c: 'ink', w: 2, k: 'circle', p: [10, 10, 10, 10] }, { i: 'z3', t: 'pen', c: 'ink', w: 2, k: 'arrow', p: [0, 0, 0, 0], a: 20 })
const TX = [], MD = []
for (let r = 0; r < 30; r++) {
  TX.push({ i: 't' + r, t: 'tx', c: pick(COLORS), w: pick([12, 14, 18, 30]), p: [R(-30, 300), R(0, 600)], u: pick([20, 60, 140, 260]), m: pick(['A note', 'Two lines\nof writing that goes on for a while', 'x', '', ' ', '\ud83d\ude00']), ...(r % 3 ? { a: pick([15, -30, 90, 200]) } : {}) })
  MD.push({ i: 'd' + r, t: 'md', c: 'ink', w: 1, p: [R(-30, 300), R(0, 600)], d: pick(['img', 'aud', 'doc']), f: 'mbf' + r, u: pick([20, 80, 160]), h: pick([1, 40, 120]), m: 'name.jpg', ...(r % 2 ? { cp: pick(['A caption', 'A longer caption that wraps over more than one line, as long ones do']) } : {}), ...(r % 3 ? { a: pick([10, -45, 180]) } : {}) })
}
for (const s of [...MARKS, ...TX, ...MD]) {
  const [a, b] = both(C.box, live(V.mbBox), s); same(`box ${s.t}${s.k ? ' ' + s.k : ''} ${s.i}`, a, b)
  if (s.t !== 'tx' && s.t !== 'md') { const [x, y] = both(C.path, live(V.mbPath), s); same(`path ${s.t}${s.k ? ' ' + s.k : ''}${s.q ? ' q' : ''}${s.s ? ' s' : ''}${s.j ? ' j' : ''} ${s.i}`, x, y) }
  if (s.k) { const [x, y] = both(C.segs, live(V.mbSegs), s); same(`segs ${s.k} ${s.i}`, x, y) }
  if (s.t === 'tx') { const [x, y] = both(C.txH, live(V.mbTxH), s); same('txH ' + s.i, x, y) }
}
// the colors to choose from, their names, and the five pens of the writing bar
same('palette', C.PAL, V.MB_PAL)
for (const c of [...V.MB_PAL.pen.flat(), ...V.MB_PAL.hl.flat(), 'ink', 'blue', 'red', 'green', 'purple', 'orange', 'yellow', 'pink', '#000000', '#7f7f7f', '#ffffff', '#a0522d', 'rose', ''].concat(Array.from({ length: 60 }, (_, i) => '#' + ((i * 2654435761) >>> 8 & 0xffffff).toString(16).padStart(6, '0'))))
  for (const hl of [false, true]) same(`color name ${c} ${hl}`, C.colorName(c, hl), V.mbName(c, hl))
for (let h = 0; h < 360; h += 7) for (const l of [.1, .3, .5, .7, .9]) { same(`ink ${h} ${l}`, C.ink(h, .72, l), V.mbInk(h, .72, l)); same(`lightest ${h}`, C.lightest(h), V.mbMax(h)) }
for (const k of ['pen', 'cil', 'hl']) for (const w of [.6, 1, 2.1, 3.3, 7, 9, 14, 20, 34]) { same(`pnWs ${k} ${w}`, C.pnWs(k, w), V.pnWs(k, w)); same(`pnPx ${k} ${w}`, C.pnPx(k, w, 1.4), V.pnPx(k, w, 1.4)) }
{ const livePens = (l, P) => V.pnClean(V.pnWide(structuredClone(l), 2.1, [1.2, 2.4, 4.6]), [{ k: 'pen', c: P.col.pen, w: P.wi.pen === 0 || P.wi.pen === 2 ? V.MB_W.pen[P.wi.pen] : 1.2 }, { k: 'pen', c: P.col.pen === 'ink' ? 'blue' : 'ink', w: 2.4 }, { k: 'pen', c: P.col.pen === 'red' ? 'green' : 'red', w: 4.6 }, { k: 'cil', c: 'ink', w: 2.4 }, { k: 'hl', c: P.col.hl, w: V.MB_W.hl[P.wi.hl] || 14 }])
  const sets = [undefined, null, [], 'x', [{ k: 'pen', c: 'blue', w: 2.1 }, { k: 'pen', c: 'ink', w: 2.1 }, { k: 'pen', c: 'red', w: 2.1 }], [{ k: 'hl', c: 'pink', w: 50 }, { k: 'cil', c: '#123456', w: .1 }, null, { k: 'pen', c: 'averyveryverylongname', w: 2 }, { k: 'bad', c: 'ink', w: 2 }, { k: 'pen', c: 'ink', w: 3 }], [{ k: 'pen', c: 'ink', w: NaN }, { k: 'pen', c: 'ink', w: 2.1 }, { k: 'pen', c: 'ink', w: 2.1 }, { k: 'cil', c: 'ink', w: 2.4 }, { k: 'hl', c: 'yellow', w: 14 }]]
  for (const l of sets) for (const col of [{ pen: 'blue', hl: 'yellow' }, { pen: 'ink', hl: '#ffe58a' }, { pen: 'red', hl: 'pink' }]) for (const wi of [{ pen: 0, hl: 0 }, { pen: 1, hl: 2 }, { pen: 2, hl: 1 }]) same(`pens ${JSON.stringify(l)} ${col.pen} ${wi.pen}`, C.pensOf(l, col, wi), livePens(l, { col, wi })) }
// the points a mark reaches (what circling counts)
for (const s of [...MARKS, ...TX, ...MD]) { const [a, b] = both(C.pts, live(V.mbPts), s); same(`pts ${s.t}${s.k ? ' ' + s.k : ''} ${s.i}`, a, b) }
// circling marks: the live app's own rule (MarginBible's zend), word for word, beside the trial's circled(). The rule is looked for in app.js, so a change there is noticed
const RULE = "L = this.rec.ink[z.o.i].filter(s => { if (s.b && !s.o && s.t !== 'pen') return false; let q = mbPts(s); if (s.t === 'tx' || s.t === 'md') { const b = mbBox(s); q = q.concat([[(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]]); } return q.filter(v => inn(v[0], v[1])).length > q.length / 2; })"
const INN = "inn = (x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }"
{ const all = app.join('\n'); cases++; if (!all.includes(RULE) || !all.includes(INN)) { bad++; shown.push('circling: the live app\'s rule changed; copy the new one into this test') } }
const liveCircle = (L, P) => { const inn = (x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  return L.filter(s => { if (s.b && !s.o && s.t !== 'pen') return false; let q = V.mbPts(s); if (s.t === 'tx' || s.t === 'md') { const b = V.mbBox(s); q = q.concat([[(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]]); } return q.filter(v => inn(v[0], v[1])).length > q.length / 2; }).map(s => s.i) }
for (let r = 0; r < 400; r++) {
  const cx = R(-40, 340), cy = R(0, 620), rx = R(10, 220), ry = R(10, 260), n = 6 + Math.floor(R(0, 30)), P = []
  for (let k = 0; k < n; k++) { const t = k / n * Math.PI * 2, j = R(.6, 1.2); P.push([+(cx + rx * j * Math.cos(t)).toFixed(2), +(cy + ry * j * Math.sin(t)).toFixed(2)]) }
  const L = [...MARKS.slice(r % 40, r % 40 + 30), ...TX.slice(r % 10, r % 10 + 4), ...MD.slice(r % 10, r % 10 + 4)].map(s => JSON.parse(JSON.stringify(s)))
  same(`circled ${r}`, C.circled(L, P.flat()).map(s => s.i), liveCircle(L, P))
}
// rubbing: circles on the mark, near it and far away
let rubbed = 0
for (const s of [...MARKS, ...TX.slice(0, 3), ...MD.slice(0, 3)]) {
  const P = s.k ? C.segs(s).flat() : s.p, k = s.q && !s.k ? 3 : 2, n = Math.max(1, P.length / k)
  const spots = [[P[0], P[1], 4], [P[0] + 1.5, P[1] - 2, 1.5], [R(-60, 360), R(-20, 640), R(2, 30)], [9999, 9999, 5]]
  for (let j = 0; j < 4; j++) { const i = Math.floor(rnd() * n) * k; spots.push([P[i] + R(-6, 6), P[i + 1] + R(-6, 6), pick([1, 3, 6, 12, 25])]) }
  for (const [x, y, r] of spots) { const [a, b] = both(C.rub, live(V.mbRub), s, x, y, r); if (Array.isArray(b)) rubbed++; same(`rub ${s.t}${s.k ? ' ' + s.k : ''} ${s.i} at ${x},${y} r${r}`, a, b, true) }
}

// ---- 5. records: check() on good, odd and damaged ones
const page0 = pages['BSB/m/42/3'], pageC = pages['BSB/cm/42/3'], ink = P => P.map(() => [])
const good = (lines, m) => ({ v: 1, lines, ink: lines.map((_, i) => i ? [MARKS[i], TX[i]] : [MARKS[0], MARKS[400], MD[1], MD[2]]), bl: lines.map(() => 0), gone: { old1: 1, old2: 1 }, at: 1766000000000, sd: { s: 'right', l: 128, r: 128 }, ...(m ? { m } : {}) })
const RECS = [
  good(page0), good(pageC, 96), good(pageC), good(pages['KJV/f1-18-170/18/119']), good(pages['ASD/cf2-16-140/0/1'], 140),
  { ...good(page0), wd: 'faith hope love' }, { ...good(page0), wd: '   ' }, { ...good(page0), ink: ink(page0), wd: 'no pen here' },
  { ...good(page0), lines: [...page0, []], ink: [...ink(page0), [MARKS[5]]], bl: [...page0.map(() => 0), { i: 'blank1', p: 'dots' }] },
  { ...good(page0), lines: [[], ...page0, [], []], ink: [[], ...ink(page0), [], []], bl: [{ i: 'b-a', p: 'lines' }, ...page0.map(() => 0), { i: 5, p: 'x' }, null] },
  { ...good(page0), lines: [[]], ink: [[]], bl: 'nope' },
  { ...good(page0), sd: { s: 'mid', l: 20, r: 9999 } }, { ...good(page0), sd: { s: 'up', l: 100, r: 100 } }, { ...good(page0), sd: 'left' },
  { ...good(page0), m: 20 }, { ...good(page0), m: 260 }, { ...good(page0), m: '96' }, { ...good(pageC), m: 300 },
  { ...good(page0), at: '1766000000000' }, { ...good(page0), at: 'soon' }, { ...good(page0), at: null }, { ...good(page0), at: 9999 }, { ...good(page0), at: Infinity },
  { ...good(page0), gone: null }, { ...good(page0), gone: ['a', 'b'] }, { ...good(page0), gone: Object.fromEntries(Array.from({ length: 4100 }, (_, i) => ['g' + i, 1])) },
  { ...good(page0), ink: [[...good(page0).ink[0], { i: 'x'.repeat(60), t: 'pen', c: 'blue-very-long-color', w: 2, p: [1, 2, 3, 4] }, { i: 'n1', t: 'pen', c: 'ink', w: 0, p: [1, 2] }, { i: 'n2', t: 'pen', c: 'ink', w: 2, p: [1, 2, 3] }, { i: 'n3', t: 'pen', c: 'ink', w: 2, q: 1, p: [1, 2, 3, 4] }, { i: 'n4', t: 'pen', c: 'ink', w: 2, p: [1, 'x'] }, { i: 'n5', t: 'pen', c: 'ink', w: 2, p: [1, 6000] }, { i: 'n6', t: 'hl', c: 'ink', w: 2, k: 'box', p: [1, 2, 3, 4] }, { i: 'n7', t: 'pen', c: 'ink', w: 2, k: 'star', p: [1, 2, 3, 4] }, { i: 'n8', t: 'pen', c: 'ink', w: 2, k: 'box', p: [1, 2, 3, 4, 5, 6] }, { i: 'n9', t: 'pen', c: 'ink', w: 2, k: 'box', p: [1, 2, 3, 4], a: 400 }, { i: 'n10', t: 'pen', c: 'ink', w: 2, p: [1, 2, 3, 4], a: 30 }, { i: 'n11', t: 'pen', c: 'ink', w: 2, k: 'line', p: [1, 2, 3, 4], a: -190.04 }, null, 5, 'pen', { i: 7, t: 'pen', c: 'ink', w: 2, p: [1, 2] }, { i: 'n12', t: 'mark', c: 'ink', w: 2, p: [1, 2] }, { i: 'n13', t: 'pen', c: 5, w: 2, p: [1, 2] }, { i: 'n14', t: 'pen', c: 'ink', w: 2, p: [1, 2], q: 0, b: 'yes', s: 0, j: true, o: 1, g: 2, e: 1, z: 3 }], ...ink(page0).slice(1)] },
  { ...good(page0), ink: [[{ i: 'm1', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'img', f: 'mbfok', u: 80, h: 40, m: 'x'.repeat(300), cp: 'c'.repeat(600), l: 3, z: 2.5, lv: '123', a: 45 }, { i: 'm2', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'vid', f: 'mbfok', u: 80, h: 40 }, { i: 'm3', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'img', f: 'bad id', u: 80, h: 40 }, { i: 'm4', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'aud', f: 'mbfa', u: 10, h: 40 }, { i: 'm5', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'doc', f: 'mbfd', u: 30, h: 0.5 }, { i: 'm6', t: 'md', c: 'ink', w: 1, p: [1, 2, 3, 4], d: 'doc', f: 'mbfd', u: 30, h: 5 }, { i: 'm7', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'doc', f: 'mbfd', u: 30, h: 5, m: 4, cp: '', l: 'x', z: Infinity, lv: '12x' }, { i: 'm8', t: 'md', c: 'ink', w: 1, p: [1, 2], d: 'img', f: 'mbfz', u: 30, h: 5, lv: '1234567890123' }], ...ink(page0).slice(1)] },
  { ...good(page0), ink: [[{ i: 't1', t: 'tx', c: 'ink', w: 14, p: [1, 2], m: 'Hello', u: 80, a: 1e-9 }, { i: 't2', t: 'tx', c: 'ink', w: 41, p: [1, 2], m: 'Too big', u: 80 }, { i: 't3', t: 'tx', c: 'ink', w: 14, p: [1, 2], m: '  ', u: 80 }, { i: 't4', t: 'tx', c: 'ink', w: 14, p: [1, 2], m: 'x'.repeat(5000), u: 20, e: 1 }, { i: 't5', t: 'tx', c: 'ink', w: 14, p: [1, 2], m: 'x', u: 19 }], ...ink(page0).slice(1)] },
  { ...good(page0), ink: 'none' }, { ...good(page0), ink: [] }, { ...good(page0), ink: [null, 5, [MARKS[1]]] }, { ...good(page0), ink: [...ink(page0), [MARKS[3]], [MARKS[4]]] },
  { ...good(page0), lines: page0.map((P, i) => i ? P : P.map(l => ({ ...l, v: 'x', n: NaN, r: 0, extra: 1 }))) }, { ...good(page0), lines: page0.map(P => P.map(l => ({ ...l, r: 1 }))) },
  // damaged
  null, undefined, 5, 'mb', [], {}, { lines: [], ink: [] }, { lines: 'x', ink: [] }, { lines: [], ink: {} }, { ...good(page0), lines: [[{ k: 'x', s: 'a', y: 0, h: 1 }]] }, { ...good(page0), lines: [[{ k: 't', s: 5, y: 0, h: 1 }]] },
  { ...good(page0), lines: [[{ k: 't', s: 'a', y: 6000, h: 1 }]] }, { ...good(page0), lines: [[{ k: 't', s: 'a', y: 0 }]] }, { ...good(page0), lines: [[null]] }, { ...good(page0), lines: [5] }, { ...good(page0), lines: [[{ k: 'tv', s: 'a', y: 0, h: 1 }]] },
]
RECS.forEach((r, n) => { const [a, b] = both(C.check, live(V.mbCheck), r); same(`check #${n}`, a, b); if (a && typeof a === 'object' && b && typeof b === 'object') { same(`marks #${n}`, C.marks(a), V.mbMarks(b)) } })

// ---- 6. join: overlapping records, blank pages, erased marks, words read from handwriting, another center width
const rec = (lines, f, o = {}) => ({ v: 1, lines, ink: lines.map((_, i) => f(i)), bl: lines.map(() => 0), gone: {}, at: 1766000000000, ...o })
const M = (i, t = 'pen') => ({ ...MARKS[i % MARKS.length], i: 'j' + i, t: MARKS[i % MARKS.length].k ? 'pen' : t })
const P0 = page0, PC = pageC, n0 = P0.length
const A1 = rec(P0, i => [M(i * 3), M(i * 3 + 1)], { gone: { j7: 1, bB: 1 }, wd: 'grace', at: 1 })
const B1 = rec(P0, i => [M(i * 3 + 1), M(i * 3 + 2), M(i * 3 + 7)], { wd: 'peace', at: 2 })
const withBlank = (r, at, id, p = 'plain', more = []) => { const lines = [...r.lines], ink = [...r.ink], bl = [...r.bl]; lines.splice(at, 0, []); ink.splice(at, 0, more); bl.splice(at, 0, { i: id, p }); return { ...r, lines, ink, bl } }
const JOINS = [
  [null, A1], [A1, B1], [B1, A1], [A1, A1], [A1, { ...B1, wd: '' }], [{ ...A1, wd: '' }, B1], [A1, { ...B1, wd: 'grace and peace', at: 0 }], [{ ...A1, wd: 'grace and peace' }, B1],
  [A1, rec(P0, () => [], { wd: 'nothing new', at: 5 })], [{ ...A1, at: 5 }, rec(P0, i => [M(i * 3)], { wd: 'same time', at: 5 })], [{ ...A1, at: 5 }, rec(P0, i => [M(i * 3)], { wd: 'later', at: 6 })], [rec(P0, () => [M(2, 'hl')]), rec(P0, () => [M(3, 'hl')], { wd: 'x' })],
  [withBlank(A1, 1, 'bA', 'lines', [M(50)]), withBlank(B1, 1, 'bB', 'dots', [M(51)])], [withBlank(A1, 0, 'bX'), withBlank(withBlank(B1, 0, 'bX', 'plain', [M(60)]), n0 + 1, 'bY', 'dots', [M(61)])],
  [A1, withBlank(withBlank(B1, 0, 'bZ', 'plain', [M(70)]), 2, 'bW', 'lines', [M(71)])], [withBlank(A1, n0, 'end', 'plain', [M(80)]), withBlank(B1, n0, 'end', 'plain', [M(81), M(80)])],
  [rec(P0, i => [M(i)]), rec(P0.slice(0, 1), () => [M(90)])], [rec(P0.slice(0, 1), () => [M(91)]), rec(P0, i => [M(i + 2)])],
  [rec(PC, i => [M(i), { ...M(i + 100), p: M(i + 100).p.map((v, j) => j % 2 ? v : v + 300) }], { m: 96 }), rec(PC, i => [M(i + 1), { ...M(i + 101), p: M(i + 101).p.map((v, j) => j % 2 ? v : v + 320) }], { m: 140 })],
  [rec(PC, i => [M(i)], { m: 200 }), rec(PC, i => [M(i + 5)], { m: 96 })], [rec(PC, i => [M(i)], { m: 96 }), rec(PC, i => [M(i + 5)])],
  [rec(P0, i => [{ ...TX[i], i: 'tx' + i }, { ...MD[i], i: 'md' + i }]), rec(P0, i => [{ ...TX[i + 1], i: 'tx' + (i + 1) }, { ...MD[i], i: 'md' + i }])],
]
JOINS.forEach(([a, b], n) => { const [x, y] = both(C.join, live(V.mbJoin), a, b); same(`join #${n}`, x, y) })
// shift by itself, and rubbing inside a center-margin record
for (const m of [60, 96, 140, 260]) { const r = rec(PC, i => [M(i), { ...M(i + 3), p: M(i + 3).p.map((v, j) => j % 2 ? v : v + 280) }, { ...TX[i], i: 'sx' + i, p: [400, 30] }], { m: 96 }); const [x, y] = both(C.shift, live(V.mbShift), r, m); same('shift ' + m, x, y) }

// moving, turning and sizing marks (the live app's mbXf), and whether a point is on a note or a picture (mbIn)
{ const T = [{ d: [12, -7], a: 0, k: 1 }, { d: [0, 0], a: 30, k: 1 }, { d: [-3.3, 9], a: -45, k: 1.5 }, { d: [5, 5], a: 0, k: .6 }, { d: [0, 0], a: 179.9, k: 2.25 }]
  const L = [...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(M), ...TX.slice(0, 4).map((s, i) => ({ ...s, i: 'xt' + i })), ...MD.slice(0, 4).map((s, i) => ({ ...s, i: 'xm' + i }))]
  for (const s of L) for (const t of T) { const m = (x, y) => { const z = C.rot(x - 100, y - 50, t.a); return [100 + z[0] + t.d[0], 50 + z[1] + t.d[1]] }, mv = (x, y) => { const z = V.mbRot(x - 100, y - 50, t.a); return [100 + z[0] + t.d[0], 50 + z[1] + t.d[1]] }
    same(`xf ${s.i} ${JSON.stringify(t)}`, C.xf(JSON.parse(JSON.stringify(s)), { m, a: t.a, k: t.k }), V.mbXf(JSON.parse(JSON.stringify(s)), { m: mv, a: t.a, k: t.k })) }
  for (const s of [...TX.slice(0, 4), ...MD.slice(0, 4)]) for (const q of [[s.p[0] + 3, s.p[1] + 3], [s.p[0] - 5, s.p[1]], [s.p[0] + 50, s.p[1] + 20], [s.p[0] + 400, s.p[1]]]) for (const pad of [0, 6]) same(`inside ${s.t} ${q} ${pad}`, C.inside(s, q[0], q[1], pad), V.mbIn(s, q[0], q[1], pad)) }
// ---- 7. other small ones
for (const a of [0, 30, -30, 180, -180, 359.96, 540, -721.25, 179.95, -179.95, 1e-9, 0.04, 400.5]) { const [x, y] = both(C.deg, live(V.mbDeg), a); same('deg ' + a, x, y) }
for (const a of [0, 45, -90, 13.7]) { const [x, y] = both(C.rot, live(V.mbRot), 3.5, -7.25, a); same('rot ' + a, x, y) }
for (const c of COLORS.filter(c => c[0] === '#').concat(['#123456', '#abcdef', '#ff0000', '#00ff00', '#0000ff', '#888888'])) for (const hl of [false, true]) { same(`dark ${c} ${hl}`, C.shown(c, hl, 'dark'), V.mbDark(c, hl)); same(`paper ${c} ${hl}`, C.shown(c, hl, 'eink'), V.mbPaper(c, hl)) }

console.log(`Margin Bible, trial against the live app: ${cases} cases, ${Object.keys(pages).length} pages laid out, ${rubbed} rubs that cut a mark.`)
if (threw) console.log(`Both threw the same error: ${threw} cases.`)
if (order) console.log(`Same values with keys in another order: ${order} (not a difference in what is saved or shown).`)
if (bad) { console.log(`DIFFERENT: ${bad}`); for (const s of shown) console.log('  ' + s); process.exit(1) }
console.log('All the same.')
