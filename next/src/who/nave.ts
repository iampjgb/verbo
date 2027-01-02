import type { Ent, Ents } from '../study/data'
import { bare } from '../study/data'
import { label, short, topicFile, type Index, type Names, type Sub } from '../study/topics'
import { allOf, refText, type At } from './lists'

// By topic on a profile: the entries of Nave's Topical Bible for this person or place (pgTopics and pgLife in app.js).
// Where Nave's numbers several people of one name, the one with most of these verses is this one; a long entry is put in the parts of a life.
export type Row = { t: string; full: string; refs: number[][] } | { note: string }
export type See = { name: string; id: number }
export type Card = { key: string; name: string; rows: Row[]; n: number }
export type Group = { cards: Card[]; parts: boolean; see: See[] }
export type Other = { t: string; s: string; rows: Row[]; see: See[] }
export type Topics = { groups: Group[]; others: Other[]; named: number; n: number; note: string; under: string; need: string | null; lone: { t: string; seen: Set<string>; all: boolean } | null }
type Entry = { note: string } | { t: string; x: Sub }
type G0 = { t: string; num: number; rows: Entry[]; see: (See & { num: number })[]; hits: number }

const sent = (t: string) => { t = t.trim(); if (t && t === t.toUpperCase() && /[A-Z]/.test(t)) { t = t.toLowerCase(); t = (t[0].toUpperCase() + t.slice(1)).replace(/\b(god|jesus|christ|israel|lord|holy spirit|jerusalem)\b/g, w => w.replace(/\b\w/g, c => c.toUpperCase())) } return t }
const cap = (t: string) => sent(t.trim().replace(/\s+\.(?=\S)/g, '. ').replace(/\s+\./g, '.')).replace(/\b([A-Z])([A-Z]{2,})\b/g, (_, a: string, b: string) => a + b.toLowerCase())
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const COMMON = new Set('ruler rulers king kings time egypt also called with from that this which their father son sons israel during under reign death people land'.split(' '))
export const topicOf = (I: Index, f: Ent) => { const n = bare(f.name), i = I.findIndex(t => t[0] === n); return i >= 0 ? i : f.name === 'Jesus Christ' ? I.findIndex(t => t[0] === 'Jesus, the Christ') : -1 }
export const line = (E: Ents, I: Index, N: Names | undefined, x: Sub, id: number): Row => ({ t: short(label(E, I, N, x[0], id)), full: sent(x[0]), refs: x[1] })

// the parts of a life: the events of this person in order, each without the person's own name
type Life = { names: string[]; books: Set<number>; part: (at: number) => number }
export function lifeOf(E: Ents, f: Ent, at: At): Life | null {
  const evs = (E.prof.p[f.n]?.e ?? []).flatMap(e => { const p = E.prof.ev[e], x = E.get('fe' + e); return x && p?.v?.length && !/^Lifetime of\b/i.test(x.name) ? [{ name: x.name, at: p.v[0] }] : [] }).sort((a, b) => a.at - b.at); if (evs.length < 2) return null
  const own = bare(f.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), nm = (n: string) => { const t = n.replace(new RegExp(`\\b${own}(’s|'s)?\\b`, 'g'), '').replace(/\s+of\s*$/i, '').replace(/^\s*(of|the|and)\s+/i, '').replace(/\s{2,}/g, ' ').trim(); return t ? t[0].toUpperCase() + t.slice(1) : n }
  return { names: evs.map(e => /^birth$/i.test(nm(e.name)) ? 'Birth and early life' : nm(e.name)), books: new Set(evs.map(e => at(e.at)[0])), part: g => { let k = 0; evs.forEach((e, i) => { if (e.at <= g) k = i }); return k } }
}
let starts: { vm: number[][]; at: Map<number, number> } | null = null
const verseNo = (vm: number[][], r: number[]) => { // the verse's number in the whole Bible
  if (starts?.vm !== vm) { const at = new Map<number, number>(); let g = 0; vm.forEach((cs, b) => cs.forEach((n, c) => { at.set(b * 1000 + c + 1, g); g += n })); starts = { vm, at } }
  const s = starts.at.get(r[0] * 1000 + r[1]); return s == null ? null : s + Math.max(r[2] || 1, 1) - 1
}

// get: a file that is here already. need: the file that is still missing
export function topicsFor(E: Ents, f: Ent, I: Index, N: Names | undefined, vm: number[][], at: At, summary: string, get: (p: string) => Record<string, Sub[]> | undefined): Topics {
  const out: Topics = { groups: [], others: [], named: 0, n: 0, note: '', under: '', need: null, lone: null }; let j = topicOf(I, f); if (j < 0) return out
  const subsOf = (i: number) => { const p = topicFile(I, i), F = get(p); if (!F) { out.need = p; return null } return F[i] ?? [] }, name = bare(f.name)
  const seeOf = (x: Sub) => { const m = /^See\s+([^,]+?)(?:,\s*(?:number\s+)?([a-z]+|\d+))?(?:\s+and\b.*)?\s*$/i.exec(x[0].trim()); if (!m) return null; const nm = m[1].trim(), n = !m[2] ? 0 : /^\d+$/.test(m[2]) ? +m[2] : NUM.indexOf(m[2].toLowerCase()); return { name: nm, id: I.findIndex(z => z[0].toLowerCase() === nm.toLowerCase()), num: n > 0 ? n : 0 } }
  let subs = subsOf(j), only = 0; if (!subs) return out
  // a topic that only says "See X": the entries of X
  if (subs.length && !subs.some(x => x[1].length) && subs.some(x => x[2])) {
    const r = seeOf(subs.find(x => x[2])!)
    if (r && r.id >= 0) { const s = subsOf(r.id); if (!s) return out; out.under = cap(I[r.id][0]); out.note = `Nave’s lists ${name} under ${out.under}${r.num ? `, number ${r.num}` : ''}.`; subs = s; j = r.id; only = r.num }
  }
  const all = allOf(E, f, at), mine = new Set(all.map(r => r.join('.'))), hits = (r: number[]) => { let n = 0; const a = r[2] || 1; for (let v = a; v <= (r[3] || a) && v - a < 200; v++) if (mine.has(`${r[0]}.${r[1]}.${v}`)) n++; return n }
  const gs: G0[] = []; let g: G0 | null = null; const fresh = (t: string, num: number) => { g = { t, num, rows: [], see: [], hits: 0 }; gs.push(g); return g }
  for (const x of subs) {
    const nm = /^\s*(\d+)\.\s*/.exec(x[0]), add = (h: G0) => { for (const r of x[1]) h.hits += hits(r) }
    if (x[2]) { const r = seeOf(x), h: G0 = g ?? fresh('', 0); if (r && !h.see.some(z => z.name.toLowerCase() === r.name.toLowerCase())) h.see.push(r); continue }
    if (nm) { const h = fresh(label(E, I, N, x[0], j), +nm[1]); if (x[1].length) { h.rows.push({ t: 'Verses', x }); add(h) } continue }
    const h: G0 = g ?? fresh('', 0); if (/see after the following subtopic/i.test(x[0])) continue
    if (!x[1].length) h.rows.push({ note: label(E, I, N, x[0], j) }); else { add(h); h.rows.push({ t: label(E, I, N, x[0], j), x }) }
  }
  let L = gs.filter(z => z.rows.length || z.t || z.see.length); if (only) L = L.filter(z => z.num === only)
  const numbered = L.filter(z => z.num).length, nR = (z: G0) => z.rows.filter(r => 'x' in r).length; out.named = only ? 0 : numbered
  // which of them is this one: the one with most of the verses, else the one whose words are in the summary
  let me = -1; const single = (n: number[]) => { const best = Math.max(0, ...n); return best > 0 && n.filter(x => x === best).length === 1 ? n.indexOf(best) : -1 }
  if (numbered > 1) {
    const text = `${summary} ${f.desc}`.toLowerCase(), h = L.map(z => z.hits); me = single(h)
    if (me < 0) { const skip = new Set([...COMMON, ...name.toLowerCase().match(/[a-z]+/g) ?? []]); me = single(L.map(z => z.num ? (z.t.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter(w => !skip.has(w) && new RegExp(`\\b${w}\\b`).test(text)).length : 0)) }
  }
  out.n = me >= 0 ? nR(L[me]) : L.reduce((a, z) => a + (nR(z) || (z.see.length ? 1 : 0)), 0)
  const row = (r: Entry): Row => 'note' in r ? r : { t: short(r.t), full: sent(r.x[0]), refs: r.x[1] }, life = f.kind === 'person' ? lifeOf(E, f, at) : null
  const parts = (z: G0): { name: string; rows: Entry[] }[] | null => {
    const rr = z.rows.flatMap(r => 'x' in r ? [r] : []); if (!life || rr.length < 8) return null
    const P = life.names.map(name => ({ name, rows: [] as Entry[] })), later = { name: 'Named later in the Bible', rows: [] as Entry[] }
    for (const r of rr) { const q = r.x[1][0], n = verseNo(vm, q); if (n == null || !life.books.has(q[0])) later.rows.push(r); else P[life.part(n)].rows.push(r) }
    return P.filter(p => p.rows.length).length < 2 || later.rows.length * 2 > rr.length ? null : [...P, later].filter(p => p.rows.length)
  }
  const group = (z: G0, i: number): Group => {
    const ps = i === me || numbered < 2 ? parts(z) : null
    return { parts: !!ps, see: z.see, cards: ps ? ps.map((p, k) => ({ key: `${j}:${k}`, name: p.name, n: p.rows.length, rows: p.rows.map(row) })) : z.rows.length || z.t ? [{ key: `${j}:g${i}`, name: z.t ? short(z.t) : '', n: nR(z), rows: z.rows.map(row) }] : [] }
  }
  if (me >= 0) {
    out.groups = [group(L[me], me)]
    out.others = L.filter((_, i) => i !== me).map(z => { const rr = z.rows.flatMap(r => 'x' in r ? [r] : []), r0 = rr[0]?.x[1][0]; return { t: z.t ? short(z.t) : 'Untitled', s: rr.length === 1 && rr[0].x[1].length === 1 ? refText(r0) : rr.length ? `${rr.length} ${rr.length === 1 ? 'entry' : 'entries'}` : z.see.length ? `See ${cap(z.see[0].name)}` : '', rows: z.rows.map(row), see: z.see } })
  } else out.groups = L.map(group)
  // a profile with a single entry has no view by topic: its words stand above the verses
  const g0 = out.groups[0], q = g0?.cards.length === 1 ? g0.cards[0] : null, r1 = q?.rows[0]
  if (all.length && !out.note && out.n === 1 && out.groups.length === 1 && q && !g0.see.length && q.rows.length === 1 && r1 && 'refs' in r1) {
    const src = L[Math.max(0, me)].rows[0], t = 't' in src && src.t !== 'Verses' ? src.t : q.name, seen = new Set<string>(); let ok = !!t
    for (const r of r1.refs) { if (!r[2]) ok = false; for (let n = r[2]; ok && n <= (r[3] || r[2]); n++) { const k = `${r[0]}.${r[1]}.${n}`; if (mine.has(k)) seen.add(k); else if (n === r[2]) ok = false } }
    if (ok) out.lone = { t, seen, all: all.every(r => seen.has(r.join('.'))) }
  }
  return out
}
export const seeName = (s: See) => cap(s.name)
