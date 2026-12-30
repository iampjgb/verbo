import app from '../gen/app.json'
import { BOOKS } from '../lib/bible'
import { peek } from '../lib/data'
import lists from './lists.json'

// Finds Bible references in a line, with the live app's own rules (scanRefs): the text as it stands, and the full reference that is kept with the link
export type Hit = { i: number; t: string; q: string; b: number; c: number; v?: number; z?: number }
const names = BOOKS.map(x => x[0]), low = names.map(n => n.toLowerCase().replace(/\s+/g, '')), abbr = app.abbr as Record<string, string>, abbr2 = lists.abbr2 as Record<string, string>, old = lists.old as Record<string, string>
const RX = /\b([1-3]\s?)?([A-Z][a-z]{1,13}(?:\sof\s[A-Z][a-z]{3,9})?)\.?\s(\d{1,3})(?::(\d{1,3})(?:[\u200B\uFEFF\u2060]*[\u2010-\u2015\u2212-][\u200B\uFEFF\u2060]*(\d{1,3}))?)?(?!(?!(?:ff?|[a-d])\b)\w)/g
const TAIL = /^(?:,\s?(\d{1,3})(?![\d:\w]|\s?[A-Z][a-z])(?:[\u200B\uFEFF\u2060]*[\u2010-\u2015\u2212-][\u200B\uFEFF\u2060]*(\d{1,3}))?|[;,]\s?(\d{1,3}):(\d{1,3})(?!\d|\s?[AaPp]\.?\s?[Mm]\b)(?:[\u200B\uFEFF\u2060]*[\u2010-\u2015\u2212-][\u200B\uFEFF\u2060]*(\d{1,3}))?)/
const ROMAN = /\b([1-3]\s?)?([A-Z][a-z]{1,13})\.?\s([ivxlc]{1,8})\.\s?(\d{1,3})(?:[\u2010-\u2015-](\d{1,3}))?(?![\w])/g
const roman = (t: string) => { const M: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100 }; let n = 0; for (let k = 0; k < t.length; k++) { const a = M[t[k]], b = M[t[k + 1]] ?? 0; n += a < b ? -a : a } return n }
// how many verses each chapter has; until that list is here a verse isn't checked
export const VMAP = 'conc/vmap.json'
function place(k: string, c: number, v?: number): { b: number; c: number; v?: number } | null {
  let b = names.indexOf(old[k] ?? abbr[k] ?? abbr2[k] ?? ''); if (b < 0) b = low.indexOf(k); if (b < 0) b = low.findIndex(n => n.startsWith(k)); if (b < 0) return null
  const n = BOOKS[b][1]; if (n === 1 && v === undefined && c > 1) { v = c; c = 1 }
  if (c < 1 || c > n) return null
  const nv = peek<number[][]>(VMAP)?.[b]?.[c - 1] ?? 0
  return v !== undefined && (v < 1 || (nv && v > nv)) ? null : { b, c, v }
}
export function scan(text: string): Hit[] {
  const out: Hit[] = []; let m: RegExpExecArray | null
  RX.lastIndex = 0
  while ((m = RX.exec(text))) {
    const k = (m[1] ?? '').replace(/\s/g, '') + m[2].toLowerCase().replace(/\s/g, ''), next = m.index + 1
    if (k.length < 3 && !m[4] && (k !== 'ps' || /^\s?\(/.test(text.slice(m.index + m[0].length)))) { RX.lastIndex = next; continue }
    if (!abbr[k] && !((m[1] || m[4]) && (abbr2[k] || old[k])) && !low.some(n => n.startsWith(k))) { RX.lastIndex = next; continue }
    const p = place(k, +m[3], m[4] ? +m[4] : undefined); if (!p) { RX.lastIndex = next; continue }
    let T = m[0], z = m[5] ? +m[5] : undefined, ec = p.c; const nc = BOOKS[p.b][1], rest = text.slice(m.index + T.length)
    const e = m[5] ? /^:\d{1,3}(?![\d:\w])/.exec(rest) : m[4] ? null : /^[\u2010-\u2015-](\d{1,3})(?::\d{1,3})?(?![\d:\w])/.exec(rest)
    if (e && m[5]) { if (z! > p.c && z! <= nc) { T += e[0]; ec = z!; z = undefined } }
    else if (e && p.v !== undefined) { if (/^.\d+$/.test(e[0]) && +e[1] > p.v) { T += e[0]; z = +e[1] } }
    else if (e && +e[1] > p.c && +e[1] <= nc) T += e[0]
    out.push({ i: m.index, t: T, q: T, ...p, z }); RX.lastIndex = m.index + T.length
    if (!m[4]) continue
    for (let at = m.index + T.length, ch = ec; ;) {
      const x = TAIL.exec(text.slice(at)); if (!x) break
      const lead = /^[,;]\s?/.exec(x[0])![0].length, more = x[2] || x[5] ? /^:\d{1,3}(?![\d:\w])/.exec(text.slice(at + x[0].length)) : null
      let v1: number, v2: number | undefined, c2 = ch, t = x[0].slice(lead)
      if (x[1]) { v1 = +x[1]; if (x[2]) v2 = +x[2] } else { c2 = +x[3]; v1 = +x[4]; if (x[5]) v2 = +x[5]; ch = c2 }
      if (c2 < 1 || c2 > nc || !place(low[p.b], c2, v1)) break
      let end = v2 && v2 > v1 ? '–' + v2 : ''
      if (more && v2 && v2 > c2 && v2 <= nc) { t += more[0]; end = '–' + v2 + more[0]; ch = v2; v2 = undefined }
      out.push({ i: at + lead, t, q: `${names[p.b]} ${c2}:${v1}${end}`, b: p.b, c: c2, v: v1, z: v2 }); at += lead + t.length; RX.lastIndex = at
    }
  }
  ROMAN.lastIndex = 0
  while ((m = ROMAN.exec(text))) {
    const a = m.index, z = a + m[0].length; if (out.some(o => a < o.i + o.t.length && o.i < z)) continue
    const p = place((m[1] ?? '').replace(/\s/g, '') + m[2].toLowerCase(), roman(m[3]), +m[4]); if (p) out.push({ i: a, t: m[0], q: `${names[p.b]} ${p.c}:${p.v}`, ...p, z: m[5] ? +m[5] : undefined })
  }
  return out.sort((a, b) => a.i - b.i)
}
// the passage a link opens
export function target(q: string): Hit | null { return scan(q)[0] ?? null }
