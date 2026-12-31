import { bare, esc, type Ent, type Ents } from './data'

// Nave's Topical Bible. index: [name, entries, references]; a letter file: { topic: [[words, [[book, chapter, verse, last verse]], 1 when it only points to another topic]] }
export type Index = [string, number, number][]
export type Sub = [string, number[][], number]
export type Names = Record<string, string>
export const topicFile = (I: Index, id: number) => `topics/${/[A-Z]/.test(I[id][0][0].toUpperCase()) ? I[id][0][0].toUpperCase() : '0'}.json`

const nrm = (t: string) => t.toLowerCase().replace(/\s*\(.*\)\s*$/, '').replace(/[^a-z ]/g, ' ').replace(/\b(the|of)\b/g, ' ').replace(/\s+/g, ' ').trim()
let names: Map<string, Ent[]> | null = null
function called(E: Ents, n: string): Ent[] { // people and places of this name, also by "also called" and turned round ("Way, Appian")
  if (!names) {
    names = new Map(); const add = (k: string, f: Ent) => { const l = names!.get(k); if (!l) names!.set(k, [f]); else if (!l.includes(f)) l.push(f) }
    for (const f of E.list) if (f.kind !== 'event') { const b = nrm(f.name); add(b, f); for (const m of f.desc.matchAll(/(?:called also|also called)\s+([A-Z][a-z'-]+)/g)) if (nrm(m[1]) !== b) add(nrm(m[1]), f) }
  }
  const a = names.get(nrm(n)) ?? [], c = /^([^,(]+),\s*([^,(]+)$/.exec(n.trim()), b = c ? names.get(nrm(`${c[2]} ${c[1]}`)) ?? [] : []
  return b.length ? [...a, ...b.filter(f => !a.includes(f))] : a
}
const kinds = new Map<number, 'p' | 'l' | 't'>()
export function kindOf(E: Ents | null, I: Index, i: number): 'p' | 'l' | 't' {
  if (!E) return 't'
  let k = kinds.get(i)
  if (!k) { const c = called(E, I[i][0]), top = (t: string) => Math.max(0, ...c.filter(f => f.kind === t).map(f => f.count)); k = !c.length ? 't' : top('place') > top('person') || I[i][0] === 'Canaan' ? 'l' : 'p'; kinds.set(i, k) }
  return k
}
// the person or place a topic is about, when that is certain
export function about(E: Ents | null, I: Index, i: number): Ent | null { if (!E || kindOf(E, I, i) === 't') return null; const c = called(E, I[i][0]).filter(f => bare(f.name) === bare(I[i][0])); return c.length === 1 ? c[0] : null }

// a label without its number, with "Also called X" taken out: "Also called EBAL -A son of Joktan" (tpClean)
function cleaned(l: string): { h: string; names: string[]; num: boolean } {
  const l0 = l.trim(), sep = /\s*,\s*(?:and\s+|or\s+)?|\s+and\s+|\s+or\s+/, tc = (w: string) => w.split(' ').map((x, i) => i && /^(OF|THE|AND)$/.test(x) ? x.toLowerCase() : x[0] + x.slice(1).toLowerCase()).join(' ')
  let t = l0.replace(/^\d+\.\s*/, '').replace(/^\(([^()]*)\)\.?$/, '$1').trim(), nm: string[] = []
  let m = t.match(/\b(?:[Aa]lso\s+called|[Cc]alled\s+also|[Cc]alled),?\s+([A-Z][A-Z'\u2019-]+(?:\s+[A-Z][A-Z'\u2019-]+)*(?:(?:\s*,\s*(?:and\s+|or\s+)?|\s+and\s+|\s+or\s+)[A-Z][A-Z'\u2019-]+(?:\s+[A-Z][A-Z'\u2019-]+)*)*)\b\.?/)
  if (m && (/'S$/.test(m[1]) || (m.index! > 1 && t[m.index! - 1] === '('))) m = null
  else if (m) nm = m[1].split(sep).map(tc)
  else { m = t.match(/^(?:[Aa]lso\s+called|[Cc]alled\s+also|[Cc]alled)\s+([A-Z][a-z'\u2019-]+(?:(?:\s*,\s*|\s+and\s+|\s+or\s+)[A-Z][a-z'\u2019-]+)*)\.?$/); if (m) nm = m[1].split(sep) }
  if (m) t = t.slice(0, m.index) + ' ' + t.slice(m.index! + m[0].length)
  t = t.replace(/\s+/g, ' ').replace(/^[\s,;:.\-\u2013\u2014]+|[\s,;:\-\u2013\u2014]+$/g, '').replace(/\s*,\s*,\s*/g, ', ').trim()
  if (m) t = t.replace(/^(a|an)\s+/i, '').replace(/^\([^()]*\)$/, '').replace(/^(in|at|to|of|by|from|with)$/i, '')
  if (t === t.toUpperCase() && /[A-Z]/.test(t)) { t = t.toLowerCase(); t = t[0].toUpperCase() + t.slice(1); t = t.replace(/\b(god|jesus|christ|israel|lord|holy spirit|jerusalem)\b/g, w => w.replace(/\b\w/g, c => c.toUpperCase())) }
  return { h: t ? t[0].toUpperCase() + t.slice(1) : '', names: nm, num: /^\(?\d+\.\s/.test(l0) }
}
const P = 'of|in|to|for|at|by|from|with|near|against|upon|on|over|concerning|about|among|unto|toward|towards'
// Nave's entries leave out the topic's own name ("Rahab the harlot lived in"); data/topics/name.json says which one completes them (navLab)
export function label(E: Ents | null, I: Index, N: Names | undefined, raw: string, id: number): string {
  raw = raw.replace(/\[\d+\]/g, '').replace(/,?\s*\(?which see\)?/g, '').replace(/:\s*see after the following subtopic/i, '').trim()
  if ((raw.match(/\)/g) ?? []).length > (raw.match(/\(/g) ?? []).length) raw = raw.replace(/\)\s*$/, '')
  if (/^\((?:[^()]|\([^()]*\))*\)$/.test(raw)) raw = raw.slice(1, -1); else if (raw[0] === '(' && !raw.includes(')')) raw = raw.slice(1)
  const c = cleaned(raw), n = N?.[id] ?? '', topic = kindOf(E, I, id) === 't'; let t = c.h
  t = t.replace(/^\([^()]*\)\s*[-\u2013\u2014]\s*/, '').replace(/\s+([,.;])/g, '$1').replace(/,?\s*(?:mentioned|spoken of|referred to|named|recorded)\s+(?:in|by|at)$/i, '').replace(/^And\s+(?=[a-z])/, '').replace(/\)\s*\.(?=[A-Z])/g, '). ')
  if (/identical with one$/.test(t)) t = t.replace(/\bone$/, 'the one in these verses') // also where "mentioned in" was taken off, which the live app means to do and misses
  t = t.replace(/\babraham\b/, 'Abraham').replace(/' s\b/g, "'s")
  if (c.names.length) t = t.replace(/[.,;]\s*(?:in|at)$/i, '').replace(/^\(A\. V\.\)\s*in$/i, '')
  const nb = I[id][0].replace(/\s*\(.*$/, '')
  if (nb && !nb.includes(',') && /^Of\s+\S/.test(t) && (topic || c.num)) t = `${nb} of ${topic ? t.slice(3) : t.slice(3).replace(/^[a-z](?=[a-z]+$)/, z => z.toUpperCase())}`
  t = t.replace(/\b[A-Z][A-Z'\u2019-]+\b/g, (w: string, i: number) => /^(II|III|IV|VI|VII|BC|AD)$/.test(w) ? w : i && /^(OF|THE|AND|IN|TO|FOR|A|AT|BY|ON)$/.test(w) ? w.toLowerCase() : w.toLowerCase().replace(/(^|-)[a-z]/g, m => m.toUpperCase()))
  const m0 = /^([A-Z][a-z]+(?:s|ed)),\s+(?=\S)/.exec(t); if (m0 && !(E && called(E, m0[1]).length)) t = t.replace(m0[0], m0[1] + ' ')
  t = t.replace(/^(?:scriptures|unclassified sciptures) relating to$/i, 'General verses').replace(/^practiced by$/i, 'People who practiced it').replace(/^(?:exemplified|illustrated) by$/i, 'Examples').replace(/^(?:made|built) of$/i, 'What it was made of').replace(/^R\. ?V\.?$/i, '').replace(/((?:appears only|, as|^Rendered .*|^Interpreted .*|\bV\.) in)$/i, '$1 these verses')
  if (n) t = t.replace(new RegExp(`\\b(${P}),\\s+(?=(\\S+))`, 'g'), (_, p: string, nx: string) => `${p} ${n}${new RegExp(`^(${P}|and|or|who|when|while|after|before|during|is|are|was|were|shall|should|will|may|must|not)$`).test(nx) || /^[a-z]{3,}s$/.test(nx) ? ' ' : ', '}`).replace(new RegExp(`\\b(${P})$`), (_, p: string) => `${p} ${n}`)
  else t = t.replace(/^general scriptures concerning$/i, 'General verses').replace(/[\s,]+(?:of|for|concerning)$/i, '')
  t = t.replace(/[\s,;:]+$/, '').trim()
  if (/^(general|unclassified) scriptures (concerning|relating to)( |$)/i.test(t)) t = `${/^g/i.test(t) ? 'General' : 'Other'} verses${n ? ` about ${n}` : ''}`
  if (!t) t = c.names.length ? `Also called ${c.names.join(', ').replace(/, ([^,]*)$/, ' and $1')}` : 'Verses'
  else if (c.names.length) t += `, also called ${c.names.join(' and ')}`
  return t[0].toUpperCase() + t.slice(1)
}
export function short(t: string): string { if (t.length <= 84) return t; const h = t.slice(0, 84), c = Math.max(h.lastIndexOf(';'), h.lastIndexOf(',')); return c >= 24 ? h.slice(0, c) : h.replace(/\s+\S*$/, '') + '\u2026' }

// the topics of a verse, or of a chapter when v is 0: the ones named most often first
export function topicsOf(TV: Record<string, number[]>, I: Index, c: number, v: number): number[] {
  const n = new Map<number, number>(), add = (k: string) => TV[k]?.forEach(t => n.set(t, (n.get(t) ?? 0) + 1))
  if (v) { add(`${c}:${v}`); add(String(c)) } else for (const k of Object.keys(TV)) if (k === String(c) || k.startsWith(c + ':')) add(k)
  return [...n.keys()].sort((a, b) => n.get(b)! - n.get(a)! || (I[a][0] < I[b][0] ? -1 : 1))
}
export const covers = (r: number[], b: number, c: number, v: number) => r[0] === b && r[1] === c && (!v || !r[2] || (v >= r[2] && v <= (r[3] || r[2])))
// why a topic lists this verse: the entry that names it, the closest one when several do
export function why(E: Ents | null, I: Index, N: Names | undefined, subs: Sub[] | undefined, id: number, b: number, c: number, v: number): string {
  let best: Sub | null = null, w = 1e9
  for (const x of subs ?? []) if (!x[2]) for (const r of x[1]) { if (r[0] !== b || r[1] !== c) continue; const a = r[2] || 1, z = r[2] ? r[3] || r[2] : 999; if (v >= a && v <= z && z - a < w) { w = z - a; best = x } }
  const l = best ? short(label(E, I, N, best[0], id)) : ''
  return l === 'Verses' ? '' : l
}
export const rxOf = (n: string) => new RegExp(`\\b${esc(n)}\\b`, 'i')
