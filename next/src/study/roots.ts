import { entryOf, letters, num, type Lex } from './words'

// Word families: data/words/roots1.json of the live app. f: families [root number or "", its letters, members]; k: the families of a word; b: what it is built from; h: the Hebrew behind a Greek word; n: how often; o: where, when only once
export type Roots = { f: [string, string, string][]; k: Record<string, number[]>; b: Record<string, string>; h: Record<string, string>; n: Record<string, number>; o: Record<string, string> }
export type Lexes = { G?: Lex; H?: Lex }
export type W = { k: string; id: string; lemma: string; tr: string; gl: string; name: boolean; pos: string; n: number; one: string }
export type Fam = { list: { root: string; text: string; words: string[]; names: string[] }[]; par: string[]; heb: string; root: string | null; text: string; self: boolean; all: number; any: boolean }

const POS: Record<string, string> = { N: 'Noun', V: 'Verb', A: 'Adjective' }
export function word(R: Roots | undefined, X: Lexes, k: string): W | null { // wfW
  const L = X[k[0] as 'G' | 'H'], h = L && entryOf(L, num(k)); if (!h) return null
  const x = h.e, m = String(x[2] || ''), t = m.split(':').pop()!, name = /^N:/.test(m) || (POS[t[0]] === 'Noun' && /^[A-Z]/.test(x[3] || '') && !/^(God|LORD|Lord|Lady|Sheol|Hades|Messiah|Sabbath|Passover|Jubilee)/.test(x[3]))
  return { k, id: h.k, lemma: String(x[0] || '').split(',')[0], tr: letters(x[1]), gl: x[3] || '', name, pos: name ? 'Name' : POS[t[0]] && !/^ADV/i.test(t) ? POS[t[0]] : 'Word', n: R?.n[k] ?? 0, one: R?.o[k] ?? '' }
}
export function family(R: Roots, X: Lexes, k: string): Fam { // wfOf
  const at = (x: string) => word(R, X, x), nm = (x: string) => !!at(x)?.name, by = (a: string, b: string) => +(b === k) - +(a === k) || (R.n[b] || 0) - (R.n[a] || 0), seen = new Set<string>()
  const list = (R.k[k] ?? []).map(q => { const f = R.f[q], m = f[2].split(' ').filter(x => !seen.has(x) && at(x)); for (const x of f[0] ? [...m, f[0]] : m) seen.add(x); return { root: f[0], text: f[1], words: m.filter(x => !nm(x)).sort(by), names: m.filter(nm).sort(by) } }).filter((f, i) => !i || f.words.some(x => x !== k) || f.names.length)
  const f0 = list[0]
  return { list, par: (R.b[k] || '').split(' ').filter(Boolean), heb: R.h[k] || '', root: f0?.root && f0.root !== k ? f0.root : null, text: f0?.text ?? '', self: !!f0 && f0.root === k, all: seen.size, any: !!f0 || !!R.h[k] || !!R.b[k] }
}
// other senses of the same number, and entries that mention it
export type Rel = { id: string; lemma: string; tr: string; gl: string; why: string }
const cited = new Map<string, string[]>()
export function related(X: Lexes, id: string, gl: string, der: string): Rel[] {
  const base = num(id), L = base[0] as 'G' | 'H', own = X[L], out: Rel[] = [], seen = new Set([id]); if (!own) return out
  const add = (k: string, why: string) => { const M = X[k[0] as 'G' | 'H'], h = M && entryOf(M, k); if (h && !seen.has(h.k)) { seen.add(h.k); out.push({ id: h.k, lemma: h.e[0], tr: letters(h.e[1]), gl: h.e[3], why }) } }
  for (const k of der.match(/[GH]\d{1,5}/g) ?? []) if (out.length < 10) add(k, 'It comes from this word')
  const pad = L + base.slice(1).padStart(4, '0')
  for (const k of Object.keys(own)) if (k.startsWith(pad) && k !== pad && out.length < 14 && own[k][3] !== gl) add(k, 'Another sense of the same number')
  let c = cited.get(pad)
  if (!c) { c = []; const re = new RegExp(pad + '(?![0-9])'); for (const k of Object.keys(own)) { if (c.length >= 8) break; if (!k.startsWith(pad) && re.test(String(own[k][4] || ''))) c.push(k) } cited.set(pad, c) }
  for (const k of c) if (out.length < 16) add(k, 'Its dictionary entry mentions this word')
  return out
}

// the box above a long list of verses: a book, chapter or verse however it is typed, and only the ones that have this word (wsFind)
export type Found = { on: boolean; bs: number[]; c: number; v: number; sug: { b: number; a: string; n: number }[]; no: string }
export function findIn(q: string, by: Map<number, number[][]>, names: string[], book: (t: string) => number): Found {
  const R: Found = { on: false, bs: [], c: 0, v: 0, sug: [], no: '' }
  const t = q.toLowerCase().replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim().replace(/^(first|1st|i)\s+(?=[a-z])/, '1 ').replace(/^(second|2nd|ii)\s+(?=[a-z])/, '2 ').replace(/^(third|3rd|iii)\s+(?=[a-z])/, '3 ').replace(/^([1-3])(?=[a-z])/, '$1 ')
  if (!t) return R
  R.on = true
  const m = /^((?:[1-3] )?[a-z][a-z .]*?)\.?(?:\s*(\d{1,3})(\s*[:. ]\s*(\d{1,3})?)?.*)?$/.exec(t), nm = (b: number) => names[b].toLowerCase(), all = names.map((_, i) => i); let L: number[] = []
  if (!m) { if (/^[1-3] ?$/.test(t)) L = all.filter(b => nm(b).startsWith(t.trim() + ' ')) }
  else {
    const p = m[1].replace(/\./g, '').trim(); L = all.filter(b => nm(b).startsWith(p)); if (!L.length && !/^\d/.test(p)) L = all.filter(b => nm(b).replace(/^[1-3] /, '').startsWith(p))
    const i = book(p.replace(/\s/g, '')); if (i >= 0 && (!L.length || m[2])) L = [i]; R.c = +m[2] || 0; R.v = +m[4] || 0
  }
  const has = L.filter(b => by.has(b)); if (!L.length) { R.no = 'No book matches that.'; return R } if (!has.length) { R.no = `This word isn’t in ${L.length === 1 ? names[L[0]] : 'those books'}.`; return R }
  const put = (b: number, a: string, n: number) => { if (n && R.sug.length < 7) R.sug.push({ b, a, n }) }, V = (b: number) => by.get(b)!, tally = (b: number, ok: (c: number) => boolean) => { const n = new Map<number, number>(); for (const x of V(b)) if (ok(x[1])) n.set(x[1], (n.get(x[1]) ?? 0) + 1); return [...n].sort((x, y) => x[0] - y[0]) }
  if (!R.c) {
    R.bs = has
    if (has.length > 1) has.forEach(b => put(b, names[b], V(b).length)); else { const b = has[0]; put(b, names[b], V(b).length); if (V(b).length > 1) for (const [c, n] of tally(b, () => true)) put(b, `${names[b]} ${c}`, n) }
    return R
  }
  R.bs = has.filter(b => V(b).some(x => fits(R, x)))
  if (!R.v) has.forEach(b => {
    const n = V(b).filter(x => x[1] === R.c).length; put(b, `${names[b]} ${R.c}`, n)
    if (has.length === 1) { if (n) for (const x of V(b)) if (x[1] === R.c) put(b, `${names[b]} ${x[1]}:${x[2]}`, 1); if (!m![3]) for (const [c, k] of tally(b, c => c !== R.c && String(c).startsWith(String(R.c)))) put(b, `${names[b]} ${c}`, k) }
  })
  else has.forEach(b => { for (const x of V(b)) if (x[1] === R.c && String(x[2]).startsWith(String(R.v))) put(b, `${names[b]} ${x[1]}:${x[2]}`, 1) })
  const where = `${names[has[0]]} ${R.c}${R.v ? ':' + R.v : ''}`
  if (!R.bs.length) R.no = R.sug.length ? `Not in ${where}. Pick one above.` : `This word isn’t in ${where}.`
  return R
}
export const fits = (R: Found, x: number[]) => !R.c || (x[1] === R.c && (!R.v || x[2] === R.v))
