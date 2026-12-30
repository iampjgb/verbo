import { BOOKS } from '../lib/bible'
import type { Ent, Ents } from '../study/data'

// The line from Adam to Jesus out of data/gen/lines1.json, and everyone else through their father in the family records.
// The live app's genData, line for line where it decides who belongs where: tests/who.py compares the two.
export type Name = [number, string, string, string?] // person, name, verse, a few words
export type Section = { t: string; n?: string; p?: Name[]; two?: { t: string; n?: string; p: Name[] }[] }
export type Lines = { k: string; t: string; s: string; sec: Section[] }[]
export type Way = { v: '' | 'm' | 'l'; p: number[] }                 // a way up to Adam; m follows Matthew, l Luke
export type Steps = { n: number; all: number; c: boolean }           // steps along a path, with the kings Matthew skips, and whether Luke's Cainan is in it
export type Pair = { v: '' | 'm' | 'l'; c: number; a: Steps; b: Steps; pa: number[]; pb: number[] } // c is the closest ancestor both share
export type Line = ReturnType<typeof build>
export const ADAM = 79, DAVID = 671, JOSEPH = 1701, JESUS = 1576

let made: { E: Ents; G: Line } | null = null
export function lineOf(E: Ents, L: Lines): Line { if (made?.E !== E) made = { E, G: build(E, L) }; return made.G }

function build(E: Ents, L: Lines) {
  const sec = (L.find(x => x.k === 'adam') ?? L[0]).sec, V: Record<number, string> = {}, NM: Record<number, string> = { 57: 'Abraham' }, X: Record<number, 1> = {}, T: number[] = []
  const put = (x: Name) => { V[x[0]] ||= x[2]; NM[x[0]] ||= x[1]; return x[0] }
  let two: NonNullable<Section['two']> = []
  for (const g of sec) if (g.two) two = g.two; else g.p!.forEach(x => T.push(put(x)))
  // Matthew skips these; 1 Chronicles 3 has them
  const add = (l: number[], after: number, m: Name[]) => { l.splice(l.indexOf(after) + 1, 0, ...m.map(x => { X[x[0]] = 1; return put(x) })) }
  const cut = (l: number[]) => l.filter(i => i !== JOSEPH && i !== JESUS), M = cut(two[0].p.map(put)), K = cut(two[1].p.map(put))
  add(M, 1477, [[121, 'Ahaziah', '1 Chronicles 3:11'], [1617, 'Joash', '1 Chronicles 3:11'], [214, 'Amaziah', '1 Chronicles 3:12']]); add(M, 1715, [[1472, 'Jehoiakim', '1 Chronicles 3:15']])
  const on: Record<number, 1> = {}; for (const i of [...T, ...M, ...K, JOSEPH, JESUS]) on[i] = 1
  const fx = (i: number): Ent | undefined => E.get('fp' + i), first = (i: number) => fx(i)?.verses[0], kid: Record<number, number[]> = {}, pa: Record<number, number> = {}
  const key = (i: number) => { const v = first(i); if (!v) return 9e9; const a = v.split('.').map(Number); return a[0] * 1e6 + a[1] * 1e3 + a[2] }
  E.prof.p.forEach((p, i) => {
    if (!p?.f || on[i] || !fx(i)) return
    const f = p.f[0]; if (i === 1924 || (f === 312 && /^Cainan/.test(fx(i)!.name))) return
    (kid[f] ??= []).push(i); pa[i] = f
  })
  for (const l of Object.values(kid)) l.sort((a, b) => key(a) - key(b))
  const cn: Record<number, number> = {}, cnt = (i: number, d = 0): number => cn[i] ??= d > 90 ? 0 : (kid[i] ?? []).reduce((a, x) => a + 1 + cnt(x, d + 1), 0)
  const kids = (i: number) => kid[i] ?? [], has = (i: number) => { let n = 0; while (!on[i]) { if (pa[i] == null || ++n > 90) return false; i = pa[i] } return true }
  // every way up to Adam: one, or two for Joseph and Jesus (Matthew through Solomon, Luke through Nathan)
  const tr = [...T].reverse(), up = (l: number[], k: number) => l.slice(0, k + 1).reverse()
  const ups = (i: number): Way[] => {
    let k = T.indexOf(i); if (k >= 0) return [{ v: '', p: up(T, k) }]
    k = M.indexOf(i); if (k >= 0) return [{ v: 'm', p: [...up(M, k), ...tr] }]
    k = K.indexOf(i); if (k >= 0) return [{ v: 'l', p: [...up(K, k), ...tr] }]
    if (i === JOSEPH || i === JESUS) { const h = i === JESUS ? [JESUS, JOSEPH] : [JOSEPH]; return [{ v: 'm', p: [...h, ...up(M, M.length), ...tr] }, { v: 'l', p: [...h, ...up(K, K.length), ...tr] }] }
    return pa[i] == null ? [{ v: '', p: [i] }] : ups(pa[i]).map(u => ({ v: u.v, p: [i, ...u.p] }))
  }
  // the four kings Matthew skips are left out of a count unless one of them is an end of the path
  const len = (p: number[]): Steps => { const n = p.length - 1, x = X[p[0]] || X[p[n]] ? 0 : p.filter(i => X[i]).length; return { n: n - x, all: n, c: p.includes(2440) && p.includes(312) } }
  // two people: one entry for each Gospel that gives a different line, with the way down to each from the ancestor they share
  const pair = (a: number, b: number): Pair[] => {
    const A = ups(a), B = ups(b), dual = A.length > 1 || B.length > 1, r: Pair[] = []
    for (const v of ['m', 'l'] as const) {
      const x = A.length > 1 ? A.find(u => u.v === v)! : A[0], y = B.length > 1 ? B.find(u => u.v === v)! : B[0], S = new Set(y.p), c = x.p.find(i => S.has(i)); if (c == null) continue
      const p1 = x.p.slice(0, x.p.indexOf(c) + 1), p2 = y.p.slice(0, y.p.indexOf(c) + 1); r.push({ v, c, a: len(p1), b: len(p2), pa: p1, pb: p2 })
    }
    const same = r.length === 2 && (!dual || (r[0].c === r[1].c && r[0].pa.join() === r[1].pa.join() && r[0].pb.join() === r[1].pb.join()))
    return same ? [{ ...r[0], v: '' }] : r
  }
  const NOTE: Record<number, string> = { [JESUS]: 'Born of Mary (Matthew 1:16). Luke 3:23 says people thought of him as Joseph’s son.', [DAVID]: 'From here the line splits. Matthew follows Solomon and Luke follows Nathan.' }
  return {
    ups, pair, len, T, M, K, V, on, X, fx, kids, pa, cnt, has, key,
    name: (i: number) => NM[i] || (fx(i)?.name ?? '').replace(/\s*\(.*$/, ''),
    ref: (i: number): { b: number; c: number; v: number; t: string } | null => {
      const m = V[i]?.match(/^(.*) (\d+):(\d+)$/); if (m) return { b: BOOKS.findIndex(x => x[0] === m[1]), c: +m[2], v: +m[3], t: V[i] }
      const v = first(i); if (!v) return null; const [b, c, n] = v.split('.').map(Number); return { b, c, v: n, t: `${BOOKS[b][0]} ${c}:${n}` }
    },
    note: (i: number) => X[i] ? 'Matthew 1 leaves this name out. 1 Chronicles 3 has it.' : NOTE[i] ?? '',
  }
}

// ---------- counting generations, in words (gcVals): the answer, its lines, and what to show in the tree
const GO = { m: 'In Matthew', l: 'In Luke', '': '' }, gen = (n: number) => `${n} ${n === 1 ? 'generation' : 'generations'}`
export type Count = { n: string; h: string; s: string; rows: { t: string; v: string }[]; notes: string[]; go: { to: number; ids: Record<number, 1>; both: boolean } | null }
export function count(G: Line, a: number, b: number): Count {
  const R0 = a === b ? [] : G.pair(a, b), dir = (x: Pair) => x.pa.length === 1 || x.pb.length === 1, R = R0.some(dir) ? R0.filter(dir) : R0, o: Count = { n: '', h: '', s: '', rows: [], notes: [], go: null }, nm = G.name
  if (!R.length) return { ...o, h: a === b ? 'The same person' : 'No shared line', s: 'Choose two different people.' }
  const r = R[0], str = R.every(dir)
  if (str) {
    const young = r.pa.length === 1 ? b : a, old = young === a ? b : a, ns = R.map(x => (x.pa.length === 1 ? x.b : x.a).n)
    if (ns.length > 1 && ns[0] !== ns[1]) { o.n = `${ns[0]} or ${ns[1]}`; o.h = 'generations'; o.s = `${nm(young)} comes after ${nm(old)}. The two Gospels give different lines.`; R.forEach((x, i) => o.rows.push({ t: GO[x.v], v: gen(ns[i]) })) }
    else { o.n = String(ns[0]); o.h = ns[0] === 1 ? 'generation' : 'generations'; o.s = `${nm(young)} comes after ${nm(old)}. ${ns[0] + 1} names, counting both.` }
  } else {
    const cs = R.map(x => x.c), one = cs.every(x => x === cs[0]); o.h = one ? `Both come from ${nm(cs[0])}` : 'Two shared ancestors'; o.s = one ? 'The closest ancestor they share.' : 'It depends on which Gospel you follow.'
    for (const x of R) {
      const m = R.length > 1 ? GO[x.v] + ', ' : '', way = (p: number[], l: Steps, who: number) => { const via = p.length > 2 ? p[p.length - 2] : null; o.rows.push({ t: `${m ? m + 'to' : 'To'} ${nm(who)}${via != null && via !== who ? `, through ${nm(via)}` : ''}`, v: gen(l.n) }) }
      if (cs[0] !== cs[1] && R.length > 1) o.rows.push({ t: GO[x.v] + ', both come from', v: nm(x.c) })
      way(x.pa, x.a, a); way(x.pb, x.b, b)
    }
  }
  if (R.length < R0.length) { const z = R0.find(x => !dir(x))!, v = { m: 'Matthew', l: 'Luke', '': '' }; o.s += ` This is ${v[R[0].v]}’s line. ${v[z.v]}’s goes another way from ${nm(z.c)}.` }
  const notes: string[] = []
  for (const x of R) for (const c of [x.a, x.b]) {
    if (c.all !== c.n) { const t = c.all - c.n; notes.push(`Matthew leaves out ${t === 1 ? 'a king' : ['', '', 'two', 'three', 'four'][t] + ' kings'} named in 1 Chronicles 3. With ${t === 1 ? 'him' : 'them'} it is ${c.all}.`) }
    if (c.c) notes.push('Luke 3:36 adds Cainan after Arphaxad, which makes it one more.')
  }
  o.notes = [...new Set(notes)]
  const ids: Record<number, 1> = {}; for (const x of R) for (const i of [...x.pa, ...x.pb]) ids[i] = 1
  o.go = { to: r.pa.length === 1 ? b : r.pb.length === 1 ? a : r.c, ids, both: !str }
  return o
}
export const QUICK: [number, number, ('m' | 'l')?][] = [[ADAM, 2193], [2193, 57], [57, DAVID], [ADAM, DAVID], [DAVID, JESUS, 'm'], [DAVID, JESUS, 'l']]
export const quick = (G: Line, [a, b, v]: typeof QUICK[number]) => ({ t: `${G.name(a)} to ${G.name(b)}${v ? `, in ${v === 'm' ? 'Matthew' : 'Luke'}` : ''}`, n: G.pair(a, b).find(y => !v || y.v === v)!.b.n })

// ---------- a person's place between Adam and Jesus, for the Family tab (gcPlace)
export type Spot = { h: string; line: ({ name: string; me?: boolean } | { n: string })[]; t: string }
export function spotOf(G: Line, k: number): Spot | null {
  if (!G.has(k)) return null
  const nm = G.name(k), A = ADAM, J = JESUS, DV = DAVID, st: Spot['line'] = [], T = (i: number, me = false) => st.push({ name: G.name(i), me }), N = (n: number | string) => st.push({ n: String(n) })
  const two = (x: number, y: number) => { const r = G.pair(x, y); return r.length > 1 && r[0].b.n !== r[1].b.n ? `${r[0].b.n} or ${r[1].b.n}` : String(r[0].b.n) }, d = (x: number, y: number) => G.pair(x, y)[0].b.n
  let t = ''
  if (G.T.includes(k)) {
    if (k !== A) { T(A); N(d(A, k)) } T(k, true); if (k !== DV) { N(d(k, DV)); T(DV) } N(two(DV, J)); T(J); const q = G.pair(k, J)
    t = `${k === A ? `The first name in the line. David is ${gen(d(k, DV))} after him.` : `${gen(d(A, k))} after Adam${k === DV ? '.' : ` and ${d(k, DV)} before David.`}`} Jesus is ${q[0].b.n} after him in Matthew, ${q[1].b.n} in Luke.`
  } else if (k === J || k === JOSEPH) { T(A); N(d(A, DV)); T(DV); N(two(DV, k)); T(k, true); if (k !== J) { N(1); T(J) } const q = G.pair(DV, k); t = `${q[0].b.n} generations after David in Matthew, ${q[1].b.n} in Luke.` }
  else if (G.on[k]) { const L = G.K.includes(k), p = G.pair(k, J), u = p.find(x => x.v === (L ? 'l' : 'm')) ?? p[0]; T(A); N(d(A, DV)); T(DV); N(d(DV, k)); T(k, true); N(u.b.n); T(J); t = `${gen(d(DV, k))} after David and ${u.b.n} before Jesus, in ${L ? 'Luke' : 'Matthew'}’s list.${G.X[k] ? ' Matthew leaves this name out. 1 Chronicles 3 has it.' : ''}` }
  else { const p = G.ups(k)[0].p, j = p.find(i => G.on[i])!, n = p.indexOf(j); if (j !== A) { T(A); N(G.pair(A, j)[0].b.n) } T(j); N(n); T(k, true); t = `${gen(G.pair(A, k)[0].b.n)} after Adam. This branch leaves the line to Jesus at ${G.name(j)}, ${gen(n)} earlier.` }
  return { h: G.on[k] ? k === A || k === J ? 'Adam to Jesus' : `${nm}, from Adam to Jesus` : `${nm} in the family tree`, line: st, t }
}
