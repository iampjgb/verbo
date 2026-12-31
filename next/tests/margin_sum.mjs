// Proves that the trial's summary of a Margin Bible chapter (next/src/margin/sum.ts) gives exactly what the live app's own gives:
// mbNear, mbSum, mbKinds, mbVs, and what mbVerses (the pencils in Read), mbPvVals (the drawer "Your margin"), mbItems, mbGroups, mbName and mbTitle make of them.
// Run from the repository root: node next/tests/margin_sum.mjs
// As margin_same.mjs: the live app's lines are taken from app.js and run in a sandbox; core.ts and sum.ts are loaded with Node's own type stripping.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join as pj, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import vm from 'node:vm'
import mod from 'node:module'

process.removeAllListeners('warning') // the type stripping says it is new; that is known
const HERE = dirname(fileURLToPath(import.meta.url)), NEXT = pj(HERE, '..'), ROOT = pj(NEXT, '..')

// ---- the live app's functions
const app = readFileSync(process.env.V3_APP || pj(ROOT, 'app.js'), 'utf8').split('\n')
const take = (w, deeper = /^[ \t]/) => {
  const i = app.findIndex(l => l.startsWith(w)); if (i < 0) throw new Error('Not found in app.js: ' + w)
  const out = [app[i]]; for (let j = i + 1; j < app.length && deeper.test(app[j]); j++) out.push(app[j])
  return out.join('\n')
}
const WANT = [
  'const MB_CW = ', 'const mbNew = ', 'const MB_WT = ', 'const mbMeas = ', 'const MB_FN = ', '{ const C = Array.from(', 'const mbTk = ', 'const mbTok = ', 'const mbKey = ',
  'function mbLay(', 'const mbStep = ', 'const MB_PP = ', 'const MB_SH = ', 'const mbRot = ', 'function mbSegs(', 'const mbWH = ', 'const mbPts = ',
  'function mbSegs0(', 'const MB_FID = ', 'const mbTxH = ', 'function mbBox(', 'const MB_KR = ', 'function mbCheck(', 'const mbMarks = ',
  'function mbNear(', 'function mbSum(', 'const mbKinds = ', 'const mbVs = ',
]
// methods of the app, as an object: their lines start with two spaces; the rest of a method is indented deeper
const METHODS = ['  mbHere(b, c){', '  mbVerses(verses, b, c){', '  mbName(k){', '  mbPvVals(R){', '  mbItems(){', '  mbGroups(){', '  mbTitle(ver, bi, c){']
const code = WANT.map(w => take(w)).join('\n') + '\nconst APP = {\n' + METHODS.map(w => take(w, /^ {3,}/)).join(',\n') + '\n}'
const BOOK = JSON.parse(app.find(l => l.startsWith('const D = ')).match(/^const D = (\{"books":\[.*?\]\])/)[1] + '}').books
const ctx = vm.createContext({ console, BOOK })
vm.runInContext(code + `
const D = { books: BOOK }, VERS = { BSB: { ab: 'BSB' }, KJV: { ab: 'KJV' }, WEB: { ab: 'WEB' }, ASD: { ab: 'ASD' }, ADB: { ab: 'ADB' } }
const bkName = (b, v) => b + ' in ' + v
let MBS = {}, BY = {}
const mbBy = () => BY
globalThis.V = { mbLay, mbCheck, mbNear, mbSum, mbKinds, mbVs, mbTok, APP, set: (s, by) => { MBS = s; BY = by } }`, ctx, { filename: 'app.js' })
const V = ctx.V

// ---- the trial's functions
const dir = mkdtempSync(pj(tmpdir(), 'mbsum-'))
let C, S
try {
  const json = readFileSync(pj(NEXT, 'src/margin/widths.json'), 'utf8')
  writeFileSync(pj(dir, 'core.mjs'), mod.stripTypeScriptTypes(readFileSync(pj(NEXT, 'src/margin/core.ts'), 'utf8').replace(/^import W0 from '\.\/widths\.json'$/m, 'const W0 = ' + json.trim())))
  writeFileSync(pj(dir, 'sum.mjs'), mod.stripTypeScriptTypes(readFileSync(process.env.MB_SUM || pj(NEXT, 'src/margin/sum.ts'), 'utf8')).replace(/from '\.\/core'/, "from './core.mjs'"))
  C = await import(pathToFileURL(pj(dir, 'core.mjs')).href)
  S = await import(pathToFileURL(pj(dir, 'sum.mjs')).href)
} finally { rmSync(dir, { recursive: true, force: true }) }

// ---- comparing, as in margin_same.mjs
let cases = 0, bad = 0
const shown = []
const canon = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(q => [q, x[q]])) : typeof x === 'number' && !isFinite(x) ? String(x) : x)
function same(what, a, b) {
  cases++
  const x = canon(a), y = canon(b)
  if (x !== y) { bad++; if (shown.length < 20) shown.push(`${what}\n    live:  ${y?.slice(0, 700)}\n    trial: ${x?.slice(0, 700)}`) }
}
let seed = 777
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const R = (a, b) => +(a + rnd() * (b - a)).toFixed(2), pick = l => l[Math.floor(rnd() * l.length)], id = () => 'm' + Math.floor(rnd() * 1e12).toString(36)

// ---- records: real chapters laid out by the live app, with marks of every kind near their lines
const heads = {}
const headsOf = (file, b, c) => { const H = heads[file] ??= JSON.parse(readFileSync(pj(ROOT, 'data', file), 'utf8')), o = {}; for (const [v, t, k] of H[BOOK[b][0]]?.[c] ?? []) if (!k) (o[v] ??= []).push(t); return o }
const laid = (ver, tok, b, c) => { const T = JSON.parse(readFileSync(pj(ROOT, 'data', ver.toLowerCase(), b + '.json'), 'utf8'))[c], L = V.mbTok(tok); return V.mbLay(BOOK[b][0] + ' ' + c, T, headsOf(ver === 'ASD' ? 'heads-asd.json' : 'heads.json', b, c), { f: L.f, fs: L.fs, lh: L.lh }, L.mid) }
const COLORS = ['ink', 'blue', 'red', 'yellow', 'green', '#2358a8']
// a mark somewhere near a line: in the text (on the words), or in a margin
function mark(lines, mid, m) {
  const l = pick(lines.length ? lines : [{ y: R(0, 600), h: 20 }]), y = l.y + R(-6, l.h + 6), inText = rnd() < .5
  const x = mid ? (rnd() < .5 ? R(0, 170) : rnd() < .5 ? R(185, 180 + 12 + m) : R(200 + m, 380 + m)) : inText ? R(0, 300) : pick([R(-120, -14), R(322, 440)])
  const k = rnd()
  const line = (t, n, o = {}) => { const p = []; let a = x, b = y; for (let i = 0; i < n; i++) { p.push(+a.toFixed(2), +b.toFixed(2)); a += R(2, 14); b += R(-3, 3) } return { i: id(), t, c: pick(COLORS), w: t === 'hl' ? pick([9, 14, 21]) : pick([1.3, 2.1, 3.6]), p, ...o } }
  if (k < .3) { const s = line('pen', 2 + Math.floor(rnd() * 8)); return rnd() < .4 ? [s, { ...line('pen', 3), i: id(), p: s.p.map((v, j) => +(v + (j % 2 ? R(-10, 10) : R(-8, 18))).toFixed(2)) }] : [s] } // writing that comes in pieces
  if (k < .4) return [{ i: id(), t: 'pen', c: pick(COLORS), w: 2.1, k: pick(['line', 'arrow', 'box', 'circle', 'brack', 'dbl', 'tri']), p: [x, y, +(x + R(-40, 60)).toFixed(2), +(y + R(-30, 40)).toFixed(2)] }]
  if (k < .55) return [line('hl', 2 + Math.floor(rnd() * 5), rnd() < .6 ? { b: 1 } : {})]
  if (k < .65) return [line('ul', 2 + Math.floor(rnd() * 5), rnd() < .5 ? { b: 1 } : rnd() < .5 ? { s: 1 } : {})]
  if (k < .8) return [{ i: id(), t: 'tx', c: 'ink', w: pick([12, 14, 18]), p: [x, y], u: pick([40, 90, 140]), m: pick(['grace', 'Love one another', 'faith hope love', '\ud83d\ude4f']), ...(rnd() < .25 ? { e: 1 } : {}) }]
  return [{ i: id(), t: 'md', c: 'ink', w: 1, p: [x, y], d: pick(['img', 'aud', 'doc']), f: 'mbf' + id(), u: pick([60, 120]), h: pick([30, 80]), m: 'name' }]
}
function record(ver, tok, b, c, n, extra = {}) {
  const lines = laid(ver, tok, b, c), mid = tok[0] === 'c', m = mid ? pick([60, 96, 140]) : 0
  const ink = lines.map(P => { const o = []; for (let j = 0; j < n; j++) if (rnd() < .7) o.push(...mark(P, mid, m)); return o })
  const r = { v: 1, lines, ink, bl: lines.map(() => 0), gone: {}, at: 1767000000000 + Math.floor(rnd() * 1e9), ...(mid ? { m } : {}), ...extra }
  if (extra.blank) { const at = Math.floor(rnd() * (lines.length + 1)); r.lines.splice(at, 0, []); r.ink.splice(at, 0, [...mark([], false, 0), ...mark([], false, 0)]); r.bl.splice(at, 0, { i: 'b' + id(), p: 'lines' }); delete r.blank }
  return V.mbCheck(JSON.parse(JSON.stringify(r)))
}
const CH = [['BSB', 42, 3], ['BSB', 0, 1], ['BSB', 18, 23], ['BSB', 18, 119], ['KJV', 42, 3], ['ASD', 42, 3], ['BSB', 44, 16], ['KJV', 12, 1]]
const TOKS = ['m', 's', 'l', 'cm', 'cs', 'f1-18-170', 'f3-22-200', 'cf2-16-140']
const RECS = []
for (let r = 0; r < 70; r++) {
  const [ver, b, c] = pick(CH), tok = pick(TOKS), n = pick([0, 1, 2, 4, 8])
  const x = record(ver, tok, b, c, n, r % 5 === 0 ? { wd: 'peace be with you' } : r % 7 === 0 ? { blank: 1 } : {})
  if (x) RECS.push([`mb/${ver}/${tok}/${b}/${c}`, x])
}
// a few more of the same chapter in other looks, so the Journal has older pages under one card
for (let r = 0; r < 6; r++) RECS.push([`mb/BSB/${['s', 'l', 'cm', 'f1-18-170', 'f3-22-200', 'cs'][r]}/42/3`, record('BSB', ['s', 'l', 'cm', 'f1-18-170', 'f3-22-200', 'cs'][r], 42, 3, 3)])
RECS.push(['mb/BSB/m/0/1', { ...record('BSB', 'm', 0, 1, 0), ink: record('BSB', 'm', 0, 1, 0).ink.map(() => []) }]) // nothing written: left out of lists

// ---- 1. near, sum, kinds, verses
const sums = {}
for (const [k, r] of RECS) {
  for (const [gx, gy] of [[14, 13], [14, 3], [0, 0], [40, 40]]) r.ink.forEach((L, i) => same(`near ${k} page ${i} ${gx},${gy}`, S.near(structuredClone(L), gx, gy).map(g => g.map(s => s.i)), V.mbNear(structuredClone(L), gx, gy).map(g => g.map(s => s.i))))
  const a = S.sum(structuredClone(r), k), z = V.mbSum(structuredClone(r), k); sums[k] = z
  same('sum ' + k, a, z); same('kinds ' + k, S.kinds(z.k), V.mbKinds(z.k)); same('verses ' + k, S.verses(z), V.mbVs(z))
}
for (const vs of [{}, { 3: [] }, { 1: [], 2: [] }, { 1: [], 2: [], 3: [] }, { 1: [], 3: [], 4: [], 5: [], 7: [], 9: [], 10: [], 12: [], 20: [], 30: [], 31: [], 32: [], 40: [] }, { 5: [], 6: [], 8: [], 9: [], 11: [] }]) same('verses ' + Object.keys(vs).join(','), S.verses({ vs }), V.mbVs({ vs }))
for (const k of [{}, { hand: 1 }, { hl: 2 }, { hand: 1, ul: 1 }, { tx: 1, emo: 2, sh: 3, img: 1, aud: 2, doc: 1, bl: 1 }, { tx: 2, emo: 1, sh: 1, img: 2, aud: 1, doc: 2, bl: 3, hl: 1 }]) same('kinds ' + JSON.stringify(k), S.kinds(k), V.mbKinds(k))

// ---- 2. the pencils in Read: every chapter, with all its copies (any version or look) together
const byCh = {}
for (const [k] of RECS) { const x = k.split('/'); (byCh[x[3] + '/' + x[4]] ??= []).push(k) }
let pencils = 0
for (const [ch, K] of Object.entries(byCh)) {
  const L = K.map(k => sums[k]).filter(o => o && o.n), [b, c] = ch.split('/').map(Number)
  const vs = Array.from({ length: 180 }, (_, i) => ({ n: i + 1 }))
  const live = { ...V.APP, state: { mbPen: true, book: BOOK[b][0], ch: c }, mbHere: () => L }; live.mbVerses(vs, BOOK[b][0], c)
  const want = vs.filter(v => v.mbOn).map(v => v.n), got = [...S.pins(L)].sort((x, y) => x - y); pencils += want.length
  same('pencils ' + ch, got, want)
  same('pencil labels ' + ch, vs.filter(v => v.mbOn).map(v => [v.mbA, v.mbK]), got.map(n => ['You wrote beside verse ' + n + '. See your margin', BOOK[b][0] + '|' + c + '|' + n]))
  // the drawer of a pencil: which part of which page, and where Open in Margin Bible goes
  for (const v of want) for (const ver of ['BSB', 'KJV']) {
    const R = {}, P = { ...V.APP, state: { overlay: 'mbpv', mbPv: { b: BOOK[b][0], c, v }, ver }, mbHere: () => L, mbPic: (key, at) => ({ key, at }), mbGo: (key, at) => ({ key, at }) }; P.mbPvVals(R)
    const T = L.filter(o => o.vs[v])
    same(`drawer ${ch}:${v} ${ver}`, [`Your margin, ${BOOK[b][0]} in ${ver} ${c}:${v}`, ...T.map(o => { const q = S.around(o, v), lab = T.length > 1 || o.key.split('/')[1] !== ver; return [lab ? S.name(o.key) : '', lab, q.h, q.at, { key: o.key, at: q.z }] })],
      [R.mbPvT, ...R.mbPvL.map(m => [m.lab, m.hasLab, m.h, m.ref.at, m.go()])])
  }
}

// ---- 3. lists: the Journal and Search
const book = ver => b => BOOK[b][0] + ' in ' + ver
for (const ver of ['BSB', 'KJV']) {
  const ks = RECS.map(x => x[0]), by = {}; ks.forEach(k => { const x = k.split('/'); (by[x[3] + '/' + x[4]] ??= []).push(k) })
  V.set(Object.fromEntries(ks.map(k => [k, sums[k]])), by)
  const P = { ...V.APP, state: { ver }, mbNeed: () => {} }, liveItems = P.mbItems(), mine = S.items(Object.values(by).flat().map(k => sums[k]), book(ver))
  const pickI = x => ({ mb: x.mb, id: x.id, date: x.date, title: x.title, body: x.body })
  same('items ' + ver, mine, liveItems.map(pickI))
  const G = { ...P, mbItems: () => P.mbItems() }, liveG = G.mbGroups(), myG = S.groups(mine)
  same('groups ' + ver, myG.map(g => ({ ...pickI(g), gk: g.gk, vr: g.vr, bi: g.bi, cn: g.cn, more: g.more.map(pickI) })), liveG.map(g => ({ ...pickI(g), gk: g.gk, vr: g.vr, bi: g.bi, cn: g.cn, more: g.more.map(pickI) })))
  for (const k of ks.slice(0, 12)) { const x = k.split('/'); same(`title ${k} ${ver}`, S.title(x[1], x[3], x[4], book(ver)), { ...V.APP, state: { ver } }.mbTitle(x[1], x[3], x[4])) }
}
for (const k of ['mb/BSB/m/42/3', 'mb/BSB/s/42/3', 'mb/BSB/l/42/3', 'mb/KJV/cm/42/3', 'mb/KJV/cs/1/1', 'mb/BSB/cl/1/1', 'mb/ASD/f0-17-162/1/1', 'mb/BSB/f1-18-170/42/3', 'mb/BSB/cf2-16-140/42/3', 'mb/WEB/f9-30-260/0/1', 'mb/BSB/f3-22-200/0/1']) same('name ' + k, S.name(k), V.APP.mbName(k))

console.log(`Margin Bible summaries, trial against the live app: ${cases} cases, ${RECS.length} chapters, ${pencils} pencils.`)
if (bad) { console.log(`DIFFERENT: ${bad}`); for (const s of shown) console.log('  ' + s); process.exit(1) }
console.log('All the same.')
