import app from '../gen/app.json'
import L from './lists.json'
import { edit, hebKey, trLoose } from './text'

// One reader of Bible references, the same as in the live app: Jn3.16, jn 3:16, JN 3 16, John 3v16, John iii. 16, I John 4:8, 1st John, ranges, lists with ";",
// old names (Jno., Psa., Cant.), Hebrew and Philippine names, close misspellings, and text pasted with a reference at its end
export type Ref = { b: number; c: number; v?: number; c2?: number; v2?: number; heb?: true }
export type Refs = { refs: Ref[]; err: string; b?: number; last?: number }

const BOOKS = app.books as [string, number, string][]
const own = <T,>(o: Record<string, T>, k: string): T | undefined => Object.hasOwn(o, k) ? o[k] : undefined
const NM = BOOKS.map(b => b[0].toLowerCase().replace(/\s+/g, '')), AT: Record<string, number> = Object.fromEntries(BOOKS.map((b, i) => [b[0], i]))
const HL: Record<string, string> = {}, HS: Record<string, string> = {}
for (const [b, l] of Object.entries(L.heb as Record<string, string[]>)) for (const n of l) { HL[trLoose(n)] = b; const k = hebKey(n); if (k.length >= 4) HS[k] = HS[k] && HS[k] !== b ? '?' : b }
export function hebBook(tok: string): number {
  if (!/^[a-z]{3,}$/.test(tok) || /^she?mitt?ah?$/.test(tok)) return -1
  const a = own(HL, trLoose(tok)); if (a) return AT[a]
  if (tok.length >= 6) { const b = own(HS, hebKey(tok)); if (b && b !== '?') return AT[b] }
  return -1
}
export function refBook(tok: string, typo = false): number {
  if (!tok) return -1
  const hit = own(L.old as Record<string, string>, tok) ?? own(L.abbr as Record<string, string>, tok) ?? own(L.abbr2 as Record<string, string>, tok); if (hit) return AT[hit]
  const hb = hebBook(tok); if (hb >= 0) return hb
  let b = NM.indexOf(tok); if (b >= 0) return b
  const t = own(L.tl as Record<string, string>, tok.replace(/[^a-z0-9]/g, '')); if (t) return AT[t]
  if (/^[1-4]?[a-z]{2,}$/.test(tok)) { b = NM.findIndex(x => x.startsWith(tok)); if (b >= 0) return b }
  if (typo && tok.length >= 4) {
    const lim = tok.length >= 5 ? 2 : 1; let best = -1, d0 = 9
    NM.forEach((x, i) => { const d = edit(tok, x); if (d <= lim && d < d0) { best = i; d0 = d } })
    return best
  }
  return -1
}

const roman = (t: string) => { const M: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100 }; let n = 0; for (let k = 0; k < t.length; k++) { const a = M[t[k]], b = M[t[k + 1]] || 0; n += a < b ? -a : a } return n }
type Spec = { ch: number; v: number | null; ch2?: number; v2?: number }
// the chapter and verse part: "3:16", "3 16", "3.16", "3v16", "iii. 16", "3:16-18", "3:16-4:2", "3:16,18", "3-4"
function spec(r: string): Spec[] | null {
  r = r.replace(/^[\s.]+/, '')
  let m: RegExpMatchArray | null, ch: number
  const out: Spec[] = []
  if ((m = r.match(/^(\d{1,3})/))) { ch = +m[1]; r = r.slice(m[0].length) }
  else if ((m = r.match(/^([ivxlc]{1,8})(?=[.\s]|$)\.?/))) { ch = roman(m[1]); r = r.slice(m[0].length) }
  else return null
  let v: number | null = null
  if ((m = r.match(/^\s*(?::|\.|v|\s)\s*(\d{1,3})/))) { v = +m[1]; r = r.slice(m[0].length) }
  const one: Spec = { ch, v }
  if ((m = r.match(/^\s*-\s*(\d{1,3})(?:\s*[:.]\s*(\d{1,3}))?/))) { if (m[2]) { one.ch2 = +m[1]; one.v2 = +m[2] } else if (v != null) one.v2 = +m[1]; else one.ch2 = +m[1]; r = r.slice(m[0].length) }
  out.push(one)
  while (v != null && (m = r.match(/^\s*,\s*(\d{1,3})(?:\s*-\s*(\d{1,3}))?/))) { const x: Spec = { ch, v: +m[1] }; if (m[2]) x.v2 = +m[2]; out.push(x); r = r.slice(m[0].length) }
  return r.replace(/[\s.]+/g, '') ? null : out
}
// counts: how many verses each chapter has (data/conc/vmap.json); without it, only the chapters are checked
function one(p: string, last: number, counts?: number[][]): Refs {
  p = p.replace(/^(?:first|1st|i)\s+(?=[a-z])/, '1').replace(/^(?:second|2nd|ii)\s+(?=[a-z])/, '2').replace(/^(?:third|3rd|iii)\s+(?=[a-z])/, '3').replace(/^([1-4])\s+(?=[a-z])/, '$1')
  p = p.replace(/\bch(?:ap(?:ter)?)?\.?\s*(?=[\divxlc])/g, ' ').replace(/\b(?:verses?|vers?\.|vv?\.|vs\.)\s*(?=\d)/g, ':').replace(/\s+/g, ' ').trim()
  let b = -1, sp: Spec[] | null = null
  const m = p.match(/^([1-4]?[a-z]+(?:[.\s]+[a-z]+){0,3})/)
  if (m) {
    const lead = m[1].match(/^[1-4]?/)![0], src = m[1].slice(lead.length), ws = src.split(/[.\s]+/).filter(Boolean)
    for (const typo of [false, true]) {
      for (let n = ws.length; n >= 1 && b < 0; n--) {
        const x = refBook(lead + ws.slice(0, n).join(''), typo); if (x < 0) continue
        let at = 0, k = 0, mm: RegExpExecArray | null
        const rx = /[a-z]+/g; while (k < n && (mm = rx.exec(src))) { k++; at = mm.index + mm[0].length }
        const s = spec(p.slice(lead.length + at)); if (s) { b = x; sp = s }
      }
      if (b >= 0) break
    }
  } else if (last >= 0 && /^\d/.test(p)) { b = last; sp = spec(p) }
  if (b < 0 || !sp) return { refs: [], err: '' }
  const name = BOOKS[b][0], nCh = BOOKS[b][1], refs: Ref[] = []
  for (const s of sp) {
    let { ch, v } = s
    if (nCh === 1 && v == null && ch > 1 && s.ch2 == null) { v = ch; ch = 1 }
    if (ch < 1 || ch > nCh) return { refs: [], err: `${name} has ${nCh}${nCh === 1 ? ' chapter.' : ' chapters.'}`, b, last: nCh }
    const nv = counts?.[b]?.[ch - 1] ?? 0
    if (v != null && (v < 1 || (nv && v > nv))) return { refs: [], err: `${name} ${ch} has ${nv} verses.`, b, last: ch }
    const r: Ref = { b, c: ch }
    if (v != null) r.v = v
    if (s.ch2 != null && s.ch2 > ch && s.ch2 <= nCh) { r.c2 = s.ch2; if (s.v2 != null) r.v2 = s.v2 }
    else if (s.v2 != null && s.v2 > (v || 0)) r.v2 = s.v2
    refs.push(r)
  }
  return { refs, err: '' }
}
const VERS = '(?:bsb|kjv|adb|asd|niv|nkjv|esv|nlt|nasb|asv|web|csb|nrsv|rsv|nab|msg|amp|ylt)'
// text pasted from a verse card, a note or a website: version tags, dashes, quotes, line breaks, "text — John 3:16"
function tidy(q: string): string {
  let t = q.replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\r\n]+/g, ' ; ').toLowerCase()
  const edge = /^[\s"'()\[\]\u2014\u2013\u2012\-:;,.\u2022*]+|[\s"'()\[\]\u2014\u2013\u2012\-:;,.\u2022*]+$/g
  t = t.replace(edge, '').replace(new RegExp('[\\s(\\[,;\\-]*\\b' + VERS + '\\b[\\s)\\]]*$'), '').replace(edge, '')
  return t.replace(/,\s*(?=(?:[1-3]|i{1,3}|first|second|third)?\s?[a-z]{2})/g, ' ; ')
}
const tail = (t: string) => t.match(/(?:^|[\s\u2014\u2013\-"'])((?:[1-3]|i{1,3}|first|second|third)?\s?[a-z][a-z.]*(?:\s(?:of\s)?[a-z]+){0,2}\.?\s?\d{1,3}(?:\s?[:.]\s?\d{1,3}(?:\s?[\u2010-\u2015\u2212-]\s?\d{1,3})?)?)\s*$/)?.[1] ?? ''
function plain(q: string, counts?: number[][]): Refs {
  const t = q.toLowerCase().replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\s+/g, ' ').trim()
  if (!t || !/\d|\b[ivxlc]+\b/.test(t)) return { refs: [], err: '' }
  const refs: Ref[] = []; let last = -1
  for (const p of t.split(/\s*;\s*/).filter(Boolean)) { const r = one(p, last, counts); if (r.err) return r; if (!r.refs.length) return { refs: [], err: '' }; refs.push(...r.refs); last = r.refs[0].b }
  return { refs, err: '' }
}
export function readRefs(q: string, counts?: number[][]): Refs {
  const t = tidy(q), r = plain(t, counts)
  if (r.refs.length || r.err) return r
  if (t.length > 24) { const e = tail(t), x = e ? plain(e, counts) : null; if (x?.refs.length) return x }
  return r
}
export const refLabel = (r: Ref, name = BOOKS[r.b][0]) => `${name} ${r.c}${r.v != null ? ':' + r.v : ''}${r.c2 ? '–' + r.c2 + (r.v2 ? ':' + r.v2 : '') : r.v2 ? '–' + r.v2 : ''}`
