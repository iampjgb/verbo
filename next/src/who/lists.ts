import { BOOKS } from '../lib/bible'
import { bare, personArt, refOf, span, undelta, year, type Ent, type Ents } from '../study/data'
import { keyVerses } from '../study/dict'
import S from '../study/gen.json'
import type { Line } from './line'

// What the pages of this area list and in which order, as in the live app (ppVals, pgVals, gnVals). No pictures of the page here, so tests/who.py can compare hundreds of answers.

// ---------- people and places, A to Z
export type Kind = 'person' | 'place'
const has = new WeakMap<Ents, Record<Kind, Ent[]>>()
export function named(E: Ents, k: Kind): Ent[] {
  let m = has.get(E); if (!m) { const of = (k: Kind) => E.list.filter(f => f.kind === k && f.count > 0 && /^[A-Za-z]/.test(f.name)).sort((a, b) => a.name.localeCompare(b.name) || b.count - a.count); has.set(E, m = { person: of('person'), place: of('place') }) }
  return m[k]
}
// names that begin with the words come first, then a word inside the name, then the line about them
export function find(l: Ent[], q: string): Ent[] {
  const hit = (f: Ent) => { const n = `${f.name} ${f.alt}`.toLowerCase(), i = n.indexOf(q); return i === 0 ? 0 : i > 0 && /[\s(]/.test(n[i - 1]) ? 1 : i > 0 ? 2 : f.who.toLowerCase().includes(q) ? 3 : 9 }
  return l.map((f): [number, Ent] => [hit(f), f]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || b[1].count - a[1].count).map(x => x[1])
}
export const title = (f: Ent) => f.name + (f.alt && f.alt !== f.name ? ` (${f.alt})` : '')
// who or what this is, in one line: the start of its article when there is no line of its own (whoOf)
export function who(f: Ent): string {
  if (f.who) return f.who
  const c = f.desc.replace(/\s*\([^)]*\)?/g, '').replace(/\s+/g, ' ').trim().split(/(?<=[.;])\s/)[0] ?? '', d = c.length > 90 ? c.slice(0, 88).replace(/\s+\S*$/, '') + '…' : c
  return /[a-z]{4}/.test(d.replace(/^(?:\d )?[A-Z][a-z]+\.? ?/, '')) ? d : ''
}
export const verses = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'verse' : 'verses'}`
export const known = (E: Ents) => [1576, 671, 1924, 57, 2304, 2435, 1661, 0, 2453, 2745, 1623, 2094, 2274].flatMap(n => { const f = E.get('fp' + n); return f && personArt(n) ? [f] : [] })

// ---------- events in time order
export const ERAS = [['beg', 'Beginnings'], ['pat', 'Patriarchs'], ['exo', 'Exodus and the wilderness', 'Exodus'], ['jud', 'Conquest and judges', 'Judges'], ['kin', 'Kings and prophets', 'Kings'], ['exi', 'Exile and return', 'Exile'], ['jes', 'Life of Jesus', 'Jesus'], ['chu', 'The early church', 'Church']] as const
export type Era = typeof ERAS[number][0]
export type When = { f: Ent; y: number; k: number; e: Era }
let evs: { E: Ents; l: When[] } | null = null
export function events(E: Ents): When[] {
  if (evs?.E === E) return evs.l
  const l = E.list.filter(f => f.kind === 'event' && !/^Lifetime of/.test(f.name) && f.verses.length).map((f): When => {
    const y = +(E.prof.ev[f.n]?.y ?? NaN), b = +f.verses[0].split('.')[0], n = f.n
    return { f, y, k: n >= 313 && n < 395 ? n + 1000 : n === 499 ? 478.5 : n, e: b === 43 || b === 47 ? 'chu' : y > -10 ? 'jes' : y >= -605 ? 'exi' : y >= -1094 ? 'kin' : y > -1450 || (b === 5 && y === -1450) ? 'jud' : y >= -1570 ? 'exo' : y >= -1995 ? 'pat' : 'beg' }
  })
  l.sort((a, b) => a.y - b.y || a.k - b.k) // within a year the list's own order: the life of Jesus, then Acts
  evs = { E, l }; return l
}

// ---------- a profile: every verse, the facts at the top, and the words of a name
export type At = (g: number) => [number, number, number]
export const allOf = (E: Ents, f: Ent, at: At | null): number[][] => { const v = (f.kind === 'person' ? E.prof.p : f.kind === 'place' ? E.prof.pl : E.prof.ev)[f.n]?.v; return v && at ? undelta(v).map(at) : f.verses.map(x => x.split('.').map(Number)) }
export type Fact = { l: string; v: string; to?: { kind: Ent['kind'] | 'verse'; id: string } } // to: a person or place, or a verse
export function factsOf(E: Ents, f: Ent, all: number[][]): { tags: string[]; facts: Fact[] } {
  const tags: string[] = [], F: Fact[] = [], ent = (l: string, id: string) => { const x = E.get(id); if (x) F.push({ l, v: x.name, to: { kind: x.kind, id } }) }
  if (f.kind === 'person') {
    const p = E.prof.p[f.n] ?? {}, a = p.a ?? [], s = span(p.b, p.d); if (f.role) F.push({ l: 'Role', v: f.role }); if (f.tribe) F.push({ l: 'Tribe', v: f.tribe })
    if (a.length) tags.push(`Also called ${a.slice(0, 2).join(', ')}${a.length > 2 ? ` +${a.length - 2}` : ''}`); if (p.g?.includes('Genealogy of Jesus') && f.name !== 'Jesus Christ') tags.push('Ancestor of Jesus')
    if (s) F.push({ l: 'Lived', v: s }); if (p.b != null && p.d != null && p.d - p.b > 0 && p.d - p.b < 1000) F.push({ l: 'Age', v: `about ${p.d - p.b - (p.b < 0 && p.d > 0 ? 1 : 0)} years` })
    if (p.bp != null) ent('Born', 'fl' + p.bp); if (p.dp != null) ent('Died', 'fl' + p.dp); if (F.length < 3) { const x = p.f?.find(i => E.get('fp' + i)); if (x != null) ent('Father', 'fp' + x) }
  } else if (f.kind === 'event') { const e = E.prof.ev[f.n] ?? {}; if (e.y != null) F.push({ l: 'When', v: `about ${year(e.y)}` }); if (e.pl?.length) ent('Where', 'fl' + e.pl[0]) }
  F.push({ l: 'In the Bible', v: verses(f.count) })
  if (f.kind === 'person') { // the first verse that names them, and their key passage, when there is room
    const r0 = all.length ? refOf(all[0].join('.')).t : '', k0 = E.prof.p[f.n]?.kv?.[0]
    if (r0 && F.length < 4) F.push({ l: 'First mention', v: r0, to: { kind: 'verse', id: r0 } }); if (k0 && k0 !== r0 && F.length < 4) F.push({ l: 'Key passage', v: k0, to: { kind: 'verse', id: k0 } })
  }
  return { tags, facts: F.slice(0, F.some(x => x.l === 'Lived') ? F.filter(x => /^(Role|Tribe|Lived|Age|Born|Died)$/.test(x.l)).length : 4) }
}
export const keysOf = (E: Ents, f: Ent, all: number[][]) => f.kind === 'event' ? all.slice(0, 6).map(r => refOf(r.join('.')).t) : keyVerses(E, f, all.map(r => refOf(r.join('.')).t))
export const peopleOf = (E: Ents, f: Ent) => f.kind === 'event' ? E.prof.ev[f.n]?.pp ?? [] : [...new Set((E.prof.pl[f.n]?.e ?? []).flatMap(e => E.prof.ev[e]?.pp ?? []))]
export const placesOf = (E: Ents, f: Ent) => f.kind === 'event' ? E.prof.ev[f.n]?.pl ?? [] : []

// ---------- finding a person on the Genealogy page, and choosing one to count from
const kin = (E: Ents, i: number) => { const p = E.prof.p[i] ?? {}; return [p.f, p.m, p.s, p.sib, p.hs, p.c].reduce((n, l) => n + (l?.length ?? 0), 0) }
const starts = (f: Ent, q: string) => f.name.toLowerCase().split(/[\s(]+/).some(w => w.startsWith(q))
export function findKin(E: Ents, q: string): Ent[] { const b = (f: Ent) => +(f.name.toLowerCase().replace(/ \(.*/, '') === q); return E.list.filter(f => f.kind === 'person' && (starts(f, q) || f.name.toLowerCase().startsWith(q))).sort((x, y) => b(y) - b(x) || y.count - x.count) }
export const kinLine = (E: Ents, f: Ent) => { const k = kin(E, f.n); return [f.who, k ? `${k} in the family` : 'No family recorded'].filter(Boolean).join(' · ') }
export function choose(E: Ents, G: Line, q: string): { l: Ent[]; note: string } {
  const nm = (f: Ent) => G.name(f.n).toLowerCase(), l = !q ? [79, 2193, 57, 1319, 1736, 1547, 2108, 671, 2745, 1576].flatMap(i => G.fx(i) ?? []) : E.list.filter(f => f.kind === 'person' && (starts(f, q) || nm(f).startsWith(q))).sort((a, b) => +(nm(b) === q) - +(nm(a) === q) || b.count - a.count), ok = l.filter(f => G.has(f.n))
  return { l: ok.slice(0, 30), note: ok.length > 30 ? `Showing 30 of ${ok.length.toLocaleString('en-US')}. Type more of the name.` : ok.length ? '' : l.length ? `The Bible does not trace ${bare(l[0].name)}’s family back to Adam, so there is nothing to count.` : q ? 'No one by that name. Try another spelling.' : '' }
}
export const refText = (r: number[]) => `${BOOKS[r[0]][0]} ${r[1]}${r[2] ? `:${r[2]}${r[3] > r[2] ? `–${r[3]}` : ''}` : ''}`

// ---------- the family in the short card of a person: where the Bible names two fathers, both with their verse (gpVals)
export type Kin = [string, { i: number; r?: string }[]]
export function kinRows(E: Ents, G: Line, id: number): Kin[] {
  const p = E.prof.p[id] ?? {}, two = (up: boolean) => (S.FAM_TWO as [number, number, string][]).filter(x => x[up ? 0 : 1] === id).map(x => ({ i: x[up ? 1 : 0], r: x[2] }))
  const mix = (t: { i: number; r?: string }[], l: number[] = []) => [...t, ...l.filter(i => !t.some(x => x.i === i)).map(i => ({ i }))].filter(x => G.fx(x.i)), dads = two(true)
  return ([[dads.length > 1 ? 'Father: two accounts' : 'Father', id === 1576 ? [] : mix(dads, p.f)], ['Mother', mix([], p.m)], ['Married to', mix([], p.s)], ['Children', mix(two(false), [...p.c ?? []].sort((a, b) => G.key(a) - G.key(b)))]] as Kin[]).filter(x => x[1].length)
}
export const famNote = (id: number) => (S.FAM_NOTE as Record<string, string>)[id] ?? ''
