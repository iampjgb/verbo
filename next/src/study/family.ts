import G from './gen.json'

// The family records as the live app shows them: data/prof.json, what data/people2.json adds (ppProf in app.js), then the corrections read verse by verse (ppFix).
// f father, m mother, s husband or wife, c children, sib brothers and sisters, hs half-brothers and half-sisters
export type P = { a?: string[]; b?: number; d?: number; bp?: number; dp?: number; f?: number[]; m?: number[]; s?: number[]; sib?: number[]; hs?: number[]; c?: number[]; e?: number[]; g?: string[]; kv?: string[]; v?: number[] }
export type Ev = { y?: number; k?: number; pp?: number[]; pl?: number[]; du?: string; v?: number[] }
export type Prof = { p: P[]; pl: { t?: string; e?: number[]; kv?: string[]; v?: number[] }[]; ev: Ev[] }
type New = [string, string, string, string[], string[], { s?: number[]; f?: number[]; c?: number[] }?]
export type Extra = { r: Record<string, string>; t: Record<string, string>; b: Record<string, string>; kv: Record<string, string[]>; k: Record<string, string[]>; f: Record<string, number[]>; m: Record<string, number[]>; w: Record<string, [string, string]>; ev: Record<string, { n?: string; v?: string[]; y?: number; g?: number[] }>; n: New[] }
type Kin = 'f' | 'm' | 's' | 'sib' | 'c'

const at = (P: P[], i: number) => P[i] ??= {}
const put = (P: P[], i: number, k: Kin, x: number) => { const l = at(P, i)[k] ??= []; if (!l.includes(x)) l.push(x) }
const out = (P: P[], i: number, k: Kin, x: number) => { const o = at(P, i); if (o[k]) { o[k] = o[k]!.filter(y => y !== x); if (!o[k]!.length) delete o[k] } }

export function addPeople(j: Prof, m: Extra) {
  const P = j.p, n0 = P.length
  for (const [i, n] of Object.entries(m.b)) { const o = at(P, +i); o.a = [n, ...(o.a ?? []).filter(a => a !== n)] }
  for (const [i, k] of Object.entries(m.kv)) if (!at(P, +i).kv?.length) P[+i].kv = k
  for (const [i, k] of Object.entries(m.k)) at(P, +i).kv = k.slice()
  for (const k of ['f', 'm'] as const) for (const [i, l] of Object.entries(m[k])) for (const x of l) { put(P, +i, k, x); put(P, x, 'c', +i) }
  m.n.forEach((x, k) => {
    const id = n0 + k, r = x[5] ?? {}
    P[id] = { kv: x[4] }
    r.s?.forEach(y => { put(P, id, 's', y); put(P, y, 's', id) })
    r.f?.forEach(y => { put(P, id, 'f', y); put(P, y, 'c', id) })
    r.c?.forEach(y => { put(P, id, 'c', y); if (!P[y]?.m?.length) put(P, y, 'm', id) })
  })
  for (const [i, c] of Object.entries(m.ev)) { const e = j.ev[+i]; if (!e) continue; if (c.y != null) { e.y = c.y; e.k = c.y + .9 } if (c.g) e.v = c.g }
}

export function fixFamilies(P: P[]) {
  const ups = (i: number) => [...at(P, i).f ?? [], ...at(P, i).m ?? []], hit = new Set<number>(), gone = new Set<string>(), mark = (p: number) => at(P, p).c?.forEach(c => hit.add(c))
  for (const [c, p] of G.PP_CUT) { mark(p); at(P, p).c?.forEach(q => { gone.add(`${c}|${q}`); gone.add(`${q}|${c}`) }); out(P, c, 'f', p); out(P, c, 'm', p); out(P, p, 'c', c) }
  for (const k of ['f', 'm'] as const) for (const [c, p] of G.PP_ADD[k]) { put(P, c, k, p); put(P, p, 'c', c); hit.add(c); mark(p) }
  for (const [a, b] of G.PP_UNWED) { out(P, a, 's', b); out(P, b, 's', a) }
  for (const [a, b] of G.PP_WED) { put(P, a, 's', b); put(P, b, 's', a) }
  // brothers and sisters again, for everyone whose parents changed: half when a father or a mother is known for both and differs
  for (const i of [...hit]) ups(i).forEach(mark)
  for (const i of [...hit].sort((a, b) => a - b)) {
    const o = at(P, i), kin: number[] = [], far = (o.sib ?? []).filter(q => !gone.has(`${i}|${q}`) && !ups(q).some(p => ups(i).includes(p)))
    for (const p of ups(i)) for (const q of at(P, p).c ?? []) if (q !== i && !kin.includes(q)) kin.push(q)
    const dif = (q: number, k: 'f' | 'm') => !!o[k]?.length && !!at(P, q)[k]?.length && !o[k]!.some(x => at(P, q)[k]!.includes(x))
    const hs = kin.filter(q => dif(q, 'f') || dif(q, 'm')), sib = [...far, ...kin.filter(q => !hs.includes(q))]
    if (sib.length) o.sib = sib; else delete o.sib
    if (hs.length) o.hs = hs; else delete o.hs
  }
  for (const [a, b] of G.PP_NOSIB) { out(P, a, 'sib', b); out(P, b, 'sib', a) }
  for (const [a, b] of G.PP_SIB) { put(P, a, 'sib', b); put(P, b, 'sib', a) }
}

// where the Bible names two fathers both are listed, each with its verse
const two = (i: number, up: boolean) => (G.FAM_TWO as [number, number, string][]).filter(x => x[up ? 0 : 1] === i).map(x => ({ n: x[up ? 1 : 0], ref: x[2] }))
export type Rel = { n: number; ref?: string }
const both = (l: number[] | undefined, i: number, up: boolean): Rel[] => { const t = two(i, up); return [...t, ...(l ?? []).filter(x => !t.some(y => y.n === x)).map(n => ({ n }))] }
export function familyOf(P: P[], i: number) {
  const o = P[i] ?? {}, kids = both(o.c, i, false), used = new Set<number>()
  const groups = (o.s ?? []).map(sp => { const mine = kids.filter(k => P[k.n]?.m?.includes(sp) || P[k.n]?.f?.includes(sp)); mine.forEach(k => used.add(k.n)); return { with: sp as number | null, kids: mine } })
  const rest = kids.filter(k => !used.has(k.n))
  if (rest.length) groups.push({ with: null, kids: rest })
  return { parents: [...both(o.f, i, true), ...(o.m ?? []).map(n => ({ n }) as Rel)], sib: o.sib ?? [], half: o.hs ?? [], groups, note: (G.FAM_NOTE as Record<string, string>)[i] ?? '', n: (o.f?.length ?? 0) + (o.m?.length ?? 0) + (o.s?.length ?? 0) + (o.sib?.length ?? 0) + (o.hs?.length ?? 0) + (o.c?.length ?? 0) }
}
