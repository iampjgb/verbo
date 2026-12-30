import { bare, file, type Ent, type Ents } from './data'
import type { Near } from './text'

// The dictionary article of a person or place: Tyndale, Easton's or Smith's
export type Tie = Record<string, [number, number, number, number?]> // article, its first and last paragraph
export type Src = 't' | 'e' | 's'
export type Book = [string, string[]][]
export type Eas = Record<string, { t?: string[]; b?: number[]; m?: string }>
export const NAME: Record<Src, [string, string]> = { t: ['Tyndale', '2023'], e: ['Easton’s', '1897'], s: ['Smith’s', '1884'] }
export const sources = (f: Ent, TM?: Tie, SM?: Tie): Src[] => [...(TM?.[f.id] ? ['t' as const] : []), ...(f.desc ? ['e' as const] : []), ...(SM?.[f.id] ? ['s' as const] : [])]
export function fileOf(k: Src, f: Ent): string { return k === 's' ? 'smith.gz' : k === 'e' ? 'eas.json' : `tyn/c${Math.floor((file<Tie>('tyn/map1.json')?.[f.id]?.[0] ?? 0) / 150)}-1.gz` }
// its paragraphs, and what the name means when the article opens with that. F is the file the article is in
export function article(k: Src, f: Ent, F: unknown): { ps: string[]; mean: string } | null {
  let ps: string[] = [], mean = ''
  if (k === 'e') { // whole from data/eas.json, because data/fact.json keeps only the start of a long entry
    if (!F && /…\s*$/.test(f.desc)) return null
    const e = (F as Eas | undefined)?.[(f.kind === 'person' ? 'p' : 'pl') + f.n]; let b = f.desc
    if (e?.m) { mean = e.m; if (b.startsWith(e.m)) b = b.slice(e.m.length).replace(/^[.\s]+/, '') }
    if (e?.t) ps = e.t.slice(); else if (e?.b) { let a = 0; for (const x of e.b) if (x > a && x < b.length) { ps.push(b.slice(a, x).trim()); a = x } ps.push(b.slice(a).trim()) } else ps = [b]
    if (ps[0]) ps[0] = ps[0].replace(/^'?=/, '')
    return { ps: ps.filter(Boolean), mean }
  }
  const t = file<Tie>(k === 't' ? 'tyn/map1.json' : 'smith-map1.json')?.[f.id]; if (!F || !t) return null
  const all = (F as Book)[k === 't' ? t[0] % 150 : t[0]][1], part = t[2] - t[1] < all.length
  ps = all.slice(t[1], t[2])
  if (k === 't') { if (part) ps[0] = ps[0].replace(/^\* \d+\. /, ''); return { ps, mean } }
  ps = ps.map(x => x.replace(/, “ (?=[a-z])/g, ',” ').replace(/\bch\. (?=\()/g, '')); if (part) ps[0] = ps[0].replace(/^\d+\. /, '')
  const q = ps[0].match(/^\(([^()\d]{2,60})\)[\s,.;:]*/); if (q && ps[0].length > q[0].length + 20) { mean = q[1]; ps[0] = ps[0].slice(q[0].length) }
  ps[0] = ps[0].replace(/^[a-z]/, c => c.toUpperCase())
  return { ps, mean }
}
// who belongs to this person or place: a name in the text means them first, and its own name is not a link
export function nearOf(E: Ents, f: Ent): Near {
  const p = f.kind === 'person' ? E.prof.p[f.n] ?? {} : {}, pl = f.kind === 'place' ? E.prof.pl[f.n] ?? {} : {}
  return { near: new Set([...[p.f, p.m, p.s, p.sib, p.hs, p.c].flatMap(l => (l ?? []).map(i => 'fp' + i)), ...[p.bp, p.dp].filter(i => i != null).map(i => 'fl' + i), ...(p.e ?? pl.e ?? []).map(i => 'fe' + i)]), self: new Set([f.name, bare(f.name), ...p.a ?? []]) }
}
export function keyVerses(E: Ents, f: Ent, all: string[]): string[] {
  let k = (f.kind === 'person' ? E.prof.p[f.n]?.kv : E.prof.pl[f.n]?.kv) ?? []
  if (f.kind === 'place') { k = k.filter(r => all.includes(r)); for (const r of all) { if (k.length > 2) break; if (!k.includes(r)) k = [...k, r] } } // only verses that name it, filled up with its first ones
  else if (!k.length) k = all
  return k.slice(0, 6)
}
