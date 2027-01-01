import { BOOKS, quote } from '../lib/bible'
import lists from './lists.json'
import { X, failed } from './files'

// The people, places and events of the live app (nedFact, whoOf, xPersonTag, xPersonTopic, tpKind there), as far as Search needs them
export type Ent = { id: string; k: 'p' | 'l' | 'e'; name: string; low: string; base: string; alt: string; who: string; desc: string; count: number; verses: string[] }
type Raw = [string, string, number | string, string[], string?, string?, string?]
type People = { b: Record<string, string>; ev: Record<string, { y?: number; n?: string; v?: string[] }>; w: Record<string, [string, string]>; n: [string, string, string, string[]][] }
type Prof = { p: ({ a?: string[]; b?: number; d?: number } | null)[]; pl: ({ t?: string; a?: string[] } | null)[]; ev: ({ y?: number; a?: string[] } | null)[] }
type Topic = [string, number, number]
export const TOPICS = 'topics/index.json'
const P0 = 3069
export const baseOf = (n: string) => n.replace(/\s*\(.*\)\s*$/, '').trim().toLowerCase()
const nrm = (t: string) => t.toLowerCase().replace(/\s*\(.*\)\s*$/, '').replace(/[^a-z ]/g, ' ').replace(/\b(the|of)\b/g, ' ').replace(/\s+/g, ' ').trim()
const push = <K,>(m: Map<K, Ent[]>, k: K, f: Ent) => { const l = m.get(k); if (l) { if (!l.includes(f)) l.push(f) } else m.set(k, [f]) }

let list: Ent[] | null = null, ix = new Map<string, Ent>(), bases = new Map<string, number>(), names = new Map<string, Ent[]>()
const opt = <T,>(f: string): T | null | undefined => { const j = X<T>(f); return j ?? (failed(f) ? null : undefined) } // null: do without it
export function ents(): Ent[] | null {
  if (list) return list
  const d = X<{ p: Raw[]; pl: Raw[]; ev: [string, string, string[]][] }>('fact.json'), who = opt<{ p: Record<string, [string]>; l: Record<string, [string]> }>('who.json'), px = opt<{ n: number; x: Raw[] }>('map/places.json'), m = opt<People>('people2.json')
  if (!d || who === undefined || px === undefined || m === undefined) return null
  const w: Record<string, [string]> = { ...(who?.p ?? {}) }, wl = who?.l ?? {}, add = m && d.p.length === P0 ? [...m.n.map(x => [x[0], x[1], x[3]] as const), ...(lists.newP as [string, string, string[]][])] : []
  if (add.length) { Object.assign(w, m!.w); for (const [k, v] of Object.entries(lists.who)) w[k] = [v] }
  const ev = d.ev.map((x, i) => { const c = add.length ? m!.ev[i] : undefined; return [c?.n ?? x[0], '', c?.v ?? x[2]] as const })
  const eat = (t: string) => String(t || '').replace(/^(?:'?=|[.;])\s*/, ''), out: Ent[] = []
  const put = (id: string, k: Ent['k'], name: string, alt: string, wh: string, desc: string, count: number, verses: string[]) => out.push({ id, k, name, low: name.toLowerCase(), base: baseOf(name), alt, who: wh, desc, count, verses })
  d.p.forEach((x, k) => put('fp' + k, 'p', x[0], add.length ? m!.b[k] || '' : '', w[k]?.[0] ?? '', eat(x[1]), +x[2] || 0, x[3] || []))
  add.forEach((x, i) => { const k = P0 + i; put('fp' + k, 'p', x[0], m!.b[k] || '', x[1], '', x[2].length, x[2]) })
  const pl = px && px.n === d.pl.length ? [...d.pl.map((x, k) => [x, k] as const), ...px.x.map((x, i) => [x, px.n + i] as const)] : d.pl.map((x, k) => [x, k] as const)
  pl.forEach(([x, k]) => put('fl' + k, 'l', x[0], '', wl[k]?.[0] ?? '', k < d.pl.length ? lists.notPl.includes(k) ? '' : eat(x[1]) : x[1] || '', +x[2] || 0, x[3] || []))
  ev.forEach((x, k) => put('fe' + k, 'e', x[0], '', '', '', (x[2] || []).length, x[2] || []))
  ix = new Map(out.map(f => [f.id, f])); bases = new Map(); names = new Map()
  for (const f of out) {
    if (f.k === 'e') continue
    if (f.k === 'p') bases.set(f.base, (bases.get(f.base) ?? 0) + 1)
    const b = nrm(f.name); push(names, b, f)
    for (const a of f.desc.matchAll(/(?:called also|also called)\s+([A-Z][a-z'\-]+)/g)) { const k = nrm(a[1]); if (k !== b) push(names, k, f) }
  }
  return list = out
}
export const ent = (id: string) => ix.get(id)

let prof: Prof | null = null
export function profs(): Prof | null {
  if (prof) return prof
  const j = X<Prof>('prof.json'), m = opt<People>('people2.json')
  if (!j || m === undefined) return null
  if (m && j.p.length === P0) {
    const p = j.p.slice()
    for (const [i, a] of Object.entries(m.b)) { const o = p[+i] ?? {}; p[+i] = { ...o, a: [a, ...(o.a ?? []).filter(x => x !== a)] } }
    j.p = p
    for (const [i, c] of Object.entries(m.ev)) { const e = j.ev[+i]; if (e && c.y != null) e.y = c.y }
  }
  return prof = j
}

export const year = (y: number) => y <= 0 ? `${1 - y} BC` : `AD ${y}` // 0 is 1 BC
export function span(b?: number, d?: number): string {
  if (b == null && d == null) return ''
  if (b != null && d != null) return b <= 0 && d <= 0 ? `about ${1 - b}–${1 - d} BC` : b > 0 && d > 0 ? `about AD ${b}–${d}` : `about ${1 - b} BC–AD ${d}`
  return b != null ? 'born about ' + year(b) : 'died about ' + year(d!)
}
const short = (t: string) => { const c = t.replace(/\s*\([^)]*\)?/g, '').replace(/\s+/g, ' ').trim().split(/(?<=[.;])\s/)[0] || ''; return c.length > 90 ? c.slice(0, 88).replace(/\s+\S*$/, '') + '…' : c }
// who or what this is, in one line; when nothing is known beyond the verse, the verse itself
export function whoOf(f: Pick<Ent, 'who' | 'desc' | 'verses'>, text: (b: number, c: number, v: number) => string): string {
  if (f.who) return f.who
  const d = short(f.desc); if (/[a-z]{4}/.test(d.replace(/^(?:\d )?[A-Z][a-z]+\.? ?/, ''))) return d
  const r = String(f.verses[0] ?? '').split('.').map(Number), t = r.length < 3 ? '' : text(r[0], r[1], r[2])
  return t ? quote(t.length > 110 ? t.slice(0, 108).replace(/\s+\S*$/, '') + '…' : t) : ''
}
// what tells people with the same name apart: life span or role, other name, first verse
export function tagOf(f: Ent, long: boolean, text: (b: number, c: number, v: number) => string): string {
  const pr = profs()?.p[+f.id.slice(2)] ?? {}, sp = span(pr.b, pr.d), a = (pr.a ?? []).filter(x => x !== f.name), role = sp && !(long && f.who) ? '' : whoOf(f, text).replace(/\.$/, '')
  const p = f.verses[0]?.split('.'), fv = p && BOOKS[+p[0]] ? `${BOOKS[+p[0]][0]} ${p[1]}:${p[2]}` : ''
  const parts = [long && f.who ? f.who : sp || (role.length > 48 ? role.slice(0, 46).replace(/\s+\S*$/, '') + '…' : role), a.length && !(long && f.who) ? 'also called ' + a[0] : '']
  if ((bases.get(f.base) ?? 0) > 1 || !parts.some(Boolean)) parts.push(fv)
  return parts.filter(Boolean).join(' · ')
}

let top: { at: Map<string, number>; by: Map<string, number[]> } | null = null
export function topicIx(T: Topic[]) {
  if (top) return top
  const at = new Map<string, number>(), by = new Map<string, number[]>()
  T.forEach((t, i) => { at.set(t[0].toLowerCase(), i); if (t[1]) { const k = nrm(t[0]), l = by.get(k); if (l) l.push(i); else by.set(k, [i]) } })
  return top = { at, by }
}
// the topic about this person, when no one else has the same name
export function topicOf(f: Ent): number | null {
  const T = X<Topic[]>(TOPICS)
  if (!T || f.k !== 'p' || bases.get(f.base) !== 1) return null
  const hit = topicIx(T).by.get(nrm(f.name))
  return hit?.length === 1 ? hit[0] : null
}
const kinds = new Map<number, 'p' | 'l' | 't'>()
export function topicKind(i: number): 'p' | 'l' | 't' {
  const had = kinds.get(i); if (had) return had
  const T = X<Topic[]>(TOPICS); if (!T || !list) return 't'
  const n = T[i][0], a = names.get(nrm(n)) ?? [], c = /^([^,(]+),\s*([^,(]+)$/.exec(n.trim()), b = c ? names.get(nrm(c[2] + ' ' + c[1])) ?? [] : [], l = b.length ? [...a, ...b] : a
  let pc = 0, lc = 0
  for (const f of l) if (f.k === 'p') pc = Math.max(pc, f.count); else lc = Math.max(lc, f.count)
  const k = l.length ? lc > pc || n === 'Canaan' ? 'l' : 'p' : 't'
  kinds.set(i, k); return k
}
