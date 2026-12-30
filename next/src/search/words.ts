import lists from './lists.json'
import { X, failed } from './files'
import { edit, greekKey, hebKey, num, trKey, trLoose } from './text'

// Greek and Hebrew words, as the live app finds them (lexLoad, xTrIx, xOrigFind and the word forms in xRunQ there)
type Entry = [lemma: string, tr: string, kind: string, gloss: string, def?: string, uses?: number]
type Lex = Record<string, Entry>
type Uses = Record<string, [number[], unknown, number]>
export type Word = { id: string; name: string; num: string; sub: string; how: string; n: number; e?: Entry; lab?: string; at1?: number }
const lex: { G?: Lex | null; H?: Lex | null } = {}
let ready = false
export function dict(): boolean { // true when loading has ended, also when a part of it failed
  if (ready) return true
  for (const L of ['G', 'H'] as const) if (lex[L] === undefined) { const j = X<Lex>(`lex/${L}.json`); if (j) lex[L] = j; else if (failed(`lex/${L}.json`)) lex[L] = null }
  if (lex.G === undefined || lex.H === undefined) return false
  const a = lists.lexN.split(' ')
  for (let i = 0; i < a.length; i += 2) { const L = lex[a[i][0] as 'G' | 'H'], p = a[i][0] + a[i].slice(1).padStart(4, '0'); if (L) for (const x of ['', 'G', 'H', 'I']) if (L[p + x]) L[p + x][5] = +a[i + 1] }
  if (lex.G && lex.H) ready = true
  return true
}
export const dictBad = () => lex.G === null || lex.H === null
export function dictAgain() { if (dictBad()) { if (lex.G === null) delete lex.G; if (lex.H === null) delete lex.H; ix = null } }
const entry = (k: string): Entry | undefined => lex[k[0] as 'G' | 'H']?.[k]
const keyOf = (id: string) => { const m = id.match(/^([GH])0*(\d+)/), L = m && lex[m[1] as 'G' | 'H']; if (!L) return null; const p = m[1] + m[2].padStart(4, '0'); return L[p] ? p : Object.keys(L).find(x => x.startsWith(p)) ?? null }
export const short = (id: string) => { const m = id.match(/^([GH])0*(\d+)/); return m ? m[1] + m[2] : id }
const say = (t: string) => t.replace(/\./g, ''), first = (e: Entry) => String(e[0]).split(',')[0]
export const usesText = (n: number) => n ? `${num(n)}${n === 1 ? ' use' : ' uses'}` : ''
const usesFile = (L: string, n: number) => X<Uses>(`conc/s/${L}${Math.floor(n / 500)}.json`)?.[String(n)]
function uses(k: string): number { const e = entry(k); if (e?.[5]) return e[5]; const m = k.match(/^([GH])0*(\d+)/); return m ? usesFile(m[1], +m[2])?.[2] ?? 0 : 0 }

type Ix = { ex: Map<string, string[]>; lo: Map<string, string[]>; sk: Map<string, string[]>; mg: Map<string, string[]> }
let ix: Ix | null = null
function index(): Ix {
  if (ix) return ix
  const o: Ix = { ex: new Map(), lo: new Map(), sk: new Map(), mg: new Map() }, add = (m: Map<string, string[]>, k: string, v: string) => { if (!k) return; const l = m.get(k); if (l) l.push(v); else m.set(k, [v]) }
  for (const L of ['G', 'H'] as const) for (const [k, e] of Object.entries(lex[L] ?? {})) {
    if (/^N:/.test(e[2] || '')) continue
    add(o.ex, trKey(e[1]), k); add(o.lo, trLoose(e[1]), k); add(o.mg, String(e[3] || '').toLowerCase(), k)
    if (L === 'H') { const x = hebKey(e[1]); if (x.length >= 3) add(o.sk, x, k) }
  }
  return ix = o
}
const PFX = 'uve veha ube vehe vbe ve va vi u be ba bi b ha he le la li l ke ka ki k me mi m she sh'.split(' ')
// exact spelling, loose spelling, after a joined prefix, by sound, words that start with it, a near spelling, then by meaning
function find(t: string, cut: Set<string>): Word[] {
  if (/[\u0370-\u03FF\u1F00-\u1FFF\u0590-\u05FF]/.test(t) || /\s/.test(t)) return []
  const tk = trKey(t), lq = trLoose(t); if (tk.length < 2 || !dict()) return []
  const I = index(), out: Word[] = [], seen = new Set<string>()
  const put = (ks: string[], how: string, lim: number) => {
    let i = 0
    for (const k of ks.filter(k => !seen.has(short(k))).sort((a, b) => uses(b) - uses(a) || (a < b ? -1 : 1))) {
      const n = short(k); if (seen.has(n)) continue
      seen.add(n); if (i++ >= lim) { cut.add(how); continue }
      const e = entry(k)!, u = uses(k), lab = (/^A:/.test(e[2]) ? 'Aramaic' : k[0] === 'H' ? 'Hebrew' : 'Greek') + ' word'
      out.push({ id: k, name: say(e[1]), num: n, sub: [first(e), e[3], lab, usesText(u)].filter(Boolean).join(' · '), how, n: u, e, lab })
    }
  }
  put(I.ex.get(tk) ?? [], 'exact', 60); put(I.lo.get(lq) ?? [], 'loose', 60)
  const rests = PFX.filter(p => tk.startsWith(p) && tk.length - p.length >= 3).map(p => tk.slice(p.length))
  if (out.length < 3) for (const r of rests) { put(I.ex.get(r) ?? [], 'prefix', 3); put(I.lo.get(trLoose(r)) ?? [], 'prefix', 3) }
  if (out.length < 3 && tk.length >= 5) put([tk, ...rests].flatMap(r => { const x = hebKey(r); return x.length < 3 ? [] : (I.sk.get(x) ?? []).filter(k => edit(r, trKey(entry(k)![1])) <= 2) }), 'sound', 3)
  if (tk.length >= 3 && out.length < 6) { const ks: string[] = []; for (const [x, l] of I.ex) if (x !== tk && x.startsWith(tk)) ks.push(...l); put(ks, 'start', 6 - out.length) }
  if (!out.length && lq.length >= 4) { const ks: string[] = []; for (const [x, l] of I.lo) if (x[0] === lq[0] && Math.abs(x.length - lq.length) <= 1 && edit(lq, x) <= 1) ks.push(...l); put(ks, 'close', 4) }
  const q = t.toLowerCase(); if (/^[a-z][a-z' -]+$/.test(q)) put(I.mg.get(q) ?? [], 'meaning', 60)
  return out
}

// the place of a verse, counted from Genesis 1:1 (data/conc/vmap.json has the verses of each chapter)
let starts: [number, number, number][] | null = null
function places(): boolean { if (starts) return true; const V = X<number[][]>('conc/vmap.json'); if (!V) return false; let g = 0; starts = V.flatMap((cs, b) => cs.map((n, i) => { const o: [number, number, number] = [g, b, i + 1]; g += n; return o })); return true }
export function place(g: number): { b: number; c: number; v: number } { const s = starts!; let lo = 0, hi = s.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (s[m][0] <= g) lo = m; else hi = m - 1 } return { b: s[lo][1], c: s[lo][2], v: g - s[lo][0] + 1 } }
const sums = (a: number[]) => { let p = 0; return a.map(x => p += x) }

export type Found = { words: Word[]; cut: Set<string>; verses: [number, string][]; exact: boolean }
// verses: those that use the word itself, when it was asked for by number or by one of its forms
export function original(q: string, whole: boolean, exact: boolean, refText: (g: number) => string): Found {
  const cut = new Set<string>(); let words: Word[] = []; const orig: [number, string][] = []
  const sm = q.match(/^([gh])?\s*0*(\d{1,4})[a-z]?$/i)
  if (sm) {
    if (dict()) for (const L of sm[1] ? [sm[1].toUpperCase()] : ['G', 'H']) {
      const k = keyOf(L + sm[2]); if (!k) continue
      const e = entry(k)!, n = +sm[2], id = L + n, u = uses(k)
      words.push({ id: k, how: 'num', name: `${id} ${say(e[1])}`, num: L === 'G' ? 'Greek' : 'Hebrew', sub: [first(e), e[3], usesText(u)].filter(Boolean).join(' · '), n: u })
      if (sm[1]) { const s = usesFile(L, n); if (s) for (const g of sums(s[0])) orig.push([g, id]) }
    }
  }
  const letters = /[\u0370-\u03FF\u1F00-\u1FFF\u0590-\u05FF]/.test(q), fq = q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, ''), byLen = (a: string, b: string) => a.length - b.length || (a < b ? -1 : 1)
  type Forms = Record<string, [string, number[]][]>
  const F = (c: string) => X<Forms>(`conc/f/${c}.json`)
  if (!exact && !/\s/.test(q.trim())) {
    let fl: [string, boolean][] = []
    const six = (l: string[]) => { if (l.length > 6) cut.add('form'); return l.slice(0, 6) }
    if (letters) {
      const g = greekKey(q), G = g ? X<Record<string, string[]>>(`conc/g/${g.charCodeAt(0).toString(16).padStart(4, '0').slice(-4)}.json`) : null
      if (G) { for (const t of G[g] ?? []) fl.push([t, true]); if (!whole) for (const k of six(Object.keys(G).filter(k => k !== g && k.startsWith(g)).sort(byLen))) fl.push([G[k][0], false]) }
    } else if (fq.length >= 3) {
      const vars = [fq, fq.replace(/kh/g, 'ch'), fq.replace(/ch/g, 'kh'), fq.replace(/ph/g, 'f'), fq.replace(/f/g, 'ph'), fq.replace(/y/g, 'u'), fq.replace(/x/g, 'ch'), fq.replace(/^h/, 'ch'), fq.replace(/^ch/, 'h')].filter((v, i, a) => v.length >= 3 && a.indexOf(v) === i)
      for (const v of vars) {
        const f = F(v[0]); if (!f) break
        const got: [string, boolean][] = Object.hasOwn(f, v) ? [[v, true]] : []
        if (!whole) for (const k of six(Object.keys(f).filter(k => k !== v && k.startsWith(v)).sort(byLen))) got.push([k, false])
        if (got.length) { fl = got; break }
      }
      if (!fl.length && fq.length >= 5) { // other vowels, like berishit for bereshit
        const f = F(fq[0]), sk = hebKey(fq)
        if (f && sk.length >= 3) Object.keys(f).filter(k => Math.abs(k.length - fq.length) <= 2 && hebKey(k) === sk && edit(fq, k) <= 2).sort((a, b) => edit(fq, a) - edit(fq, b) || byLen(a, b)).slice(0, 4).forEach((k, i) => fl.push([k, i === 0]))
      }
    }
    if (places() && fl.length) {
      dict()
      const seen = new Set<string>()
      for (const [fk, ex] of fl) {
        if (seen.has(fk)) continue
        seen.add(fk)
        F(fk[0])?.[fk]?.forEach((x, i) => {
          const k = keyOf(x[0]), e = k ? entry(k) : null, gs = sums(x[1])
          if (ex) for (const g of gs) orig.push([g, fk])
          if (i >= (ex ? 4 : 1)) { cut.add('form'); return }
          const r = gs.slice(0, 3).map(refText).join(', ') + (gs.length > 3 ? ` and ${gs.length - 3} more` : '')
          words.push({ id: k ?? x[0], name: fk, num: short(x[0]), sub: (e ? `${say(e[1])} · ${e[3]} · ` : '') + (gs.length === 1 ? r : r + ' · this form'), how: '', n: gs.length, at1: gs.length === 1 ? gs[0] : undefined })
        })
      }
    }
  }
  if (!exact) {
    const seen = new Set(words.map(w => w.num))
    for (const w of find(q, cut)) { const a = w.num + w.e![3]; if (seen.has(a)) continue; seen.add(a); words.push(w) }
    const O: Record<string, number> = { num: 0, exact: 1, loose: 2, prefix: 2.5, '': 3, start: 4, sound: 4.5, close: 5, meaning: 6 }
    words = words.map((w, i) => [w, i] as const).sort((a, b) => O[a[0].how] - O[b[0].how] || a[1] - b[1]).map(x => x[0])
  }
  const at = new Map<number, string>(); for (const [g, w] of orig) if (!at.has(g)) at.set(g, w)
  return { words, cut, verses: places() ? [...at].sort((a, b) => a[0] - b[0]) : [], exact: words.some(w => w.how === 'exact' || w.how === 'loose') }
}
