import app from '../gen/app.json'
import { BOOKS } from '../lib/bible'
import type { At } from '../lib/nav'
import { bare, esc, type Ent, type Ents } from './data'
import G from './gen.json'

// ---------- references in running text (scanRefs in app.js)
export type Ref = { i: number; t: string; b: number; c: number; v: number | null; z: number | null }
const AB = { ...G.ABBR2, ...app.abbr, ...G.REF_OLD } as Record<string, string>
const LOW = BOOKS.map(x => x[0].toLowerCase().replace(/\s+/g, ''))
const REF = '\\b([1-3]\\s?)?([A-Z][a-z]{1,13}(?:\\sof\\s[A-Z][a-z]{3,9})?)\\.?\\s(\\d{1,3})(?::(\\d{1,3})(?:[\\u200B\\uFEFF\\u2060]*[\\u2010-\\u2015\\u2212-][\\u200B\\uFEFF\\u2060]*(\\d{1,3}))?)?(?!(?!(?:ff?|[a-d])\\b)\\w)'
const TAIL = /^(?:,\s?(\d{1,3})(?![\d:\w]|\s?[A-Z][a-z])(?:[\u200B\uFEFF\u2060]*[\u2010-\u2015\u2212-][\u200B\uFEFF\u2060]*(\d{1,3}))?|[;,]\s?(\d{1,3}):(\d{1,3})(?!\d|\s?[AaPp]\.?\s?[Mm]\b)(?:[\u200B\uFEFF\u2060]*[\u2010-\u2015\u2212-][\u200B\uFEFF\u2060]*(\d{1,3}))?)/
let VM: number[][] | undefined
export const setCounts = (v: number[][] | undefined) => { VM ??= v } // how many verses a chapter has, once data/conc/vmap.json is here
function place(b: number, c: number, v: number | null) {
  if (BOOKS[b][1] === 1 && v == null && c > 1) { v = c; c = 1 }
  if (c < 1 || c > BOOKS[b][1] || (v != null && (v < 1 || (VM && v > VM[b][c - 1])))) return null
  return { b, c, v }
}
export function scan(text: string): Ref[] {
  const out: Ref[] = [], rx = new RegExp(REF, 'g'); let m: RegExpExecArray | null
  while ((m = rx.exec(text))) {
    const low = (m[1] ?? '').replace(/\s/g, '') + m[2].toLowerCase().replace(/\s/g, ''), skip = () => { rx.lastIndex = m!.index + 1 }
    if (low.length < 3 && !m[4] && (low !== 'ps' || /^\s?\(/.test(text.slice(m.index + m[0].length)))) { skip(); continue }
    const known = low in app.abbr || (!!(m[1] || m[4]) && !!AB[low]) || LOW.some(x => x.startsWith(low))
    const b = !known ? -1 : AB[low] ? BOOKS.findIndex(x => x[0] === AB[low]) : LOW.includes(low) ? LOW.indexOf(low) : LOW.findIndex(x => x.startsWith(low))
    const p = b < 0 ? null : place(b, +m[3], m[4] ? +m[4] : null)
    if (!p) { skip(); continue }
    let T = m[0], z = m[5] ? +m[5] : null, ec = p.c
    const nc = BOOKS[b][1], rest = text.slice(m.index + T.length)
    const k = m[5] ? /^:\d{1,3}(?![\d:\w])/.exec(rest) : m[4] ? null : /^[\u2010-\u2015-](\d{1,3})(?::\d{1,3})?(?![\d:\w])/.exec(rest)
    if (k && m[5]) { if (z! > p.c && z! <= nc) { T += k[0]; ec = z!; z = null } }
    else if (k && p.v != null) { if (/^.\d+$/.test(k[0]) && +k[1] > p.v) { T += k[0]; z = +k[1] } }
    else if (k && +k[1] > p.c && +k[1] <= nc) T += k[0]
    out.push({ i: m.index, t: T, b, c: p.c, v: p.v, z }); rx.lastIndex = m.index + T.length
    if (!m[4]) continue
    let at = m.index + T.length, ch = ec
    for (;;) {
      const tm = TAIL.exec(text.slice(at)); if (!tm) break
      const lead = tm[0].match(/^[,;]\s?/)![0].length; let v1: number, v2: number | null = null, c2 = ch
      const kx = tm[2] || tm[5] ? /^:\d{1,3}(?![\d:\w])/.exec(text.slice(at + tm[0].length)) : null; let tx = tm[0].slice(lead)
      if (tm[1]) { v1 = +tm[1]; if (tm[2]) v2 = +tm[2] } else { c2 = +tm[3]; v1 = +tm[4]; if (tm[5]) v2 = +tm[5]; ch = c2 }
      if (!place(b, c2, v1)) break
      if (kx && v2! > c2 && v2! <= nc) { tx += kx[0]; ch = v2!; v2 = null }
      out.push({ i: at + lead, t: tx, b, c: c2, v: v1, z: v2 }); at += lead + tx.length; rx.lastIndex = at
    }
  }
  const RM: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100 }, rn = (t: string) => { let n = 0; for (let k = 0; k < t.length; k++) { const a = RM[t[k]], b = RM[t[k + 1]] ?? 0; n += a < b ? -a : a } return n }
  const rx2 = /\b([1-3]\s?)?([A-Z][a-z]{1,13})\.?\s([ivxlc]{1,8})\.\s?(\d{1,3})(?:[\u2010-\u2015-](\d{1,3}))?(?![\w])/g
  while ((m = rx2.exec(text))) {
    const q = m; if (out.some(o => q.index < o.i + o.t.length && o.i < q.index + q[0].length)) continue
    const low = (m[1] ?? '').replace(/\s/g, '') + m[2].toLowerCase(), b = AB[low] ? BOOKS.findIndex(x => x[0] === AB[low]) : LOW.findIndex(x => x.startsWith(low)), p = b < 0 ? null : place(b, rn(m[3]), +m[4])
    if (p) out.push({ i: m.index, t: m[0], b, c: p.c, v: p.v, z: m[5] ? +m[5] : null })
  }
  return out.sort((a, b) => a.i - b.i)
}
export const refAt = (r: { b: number; c: number; v: number | null; z: number | null }): At => ({ kind: 'verse', b: r.b, c: r.c, v: r.v ?? 1, ...(r.v == null ? { chap: true } : r.z && r.z > r.v ? { z: r.z } : {}) }) // a whole chapter: its first verses
export const parse = (q: string): At | null => { const r = scan(q.replace(/\u2013/g, '-'))[0]; return r ? refAt(r) : null }

// ---------- text with links. In the Tyndale texts \ue000 shown \ue001 reference \ue002 is a verse and \ue003 another article
export type Seg = { t: string; to?: At; k?: 'ref' | 'ent' | 'note'; a?: number }
type Hit = { i: number; len: number; seg: Seg }
// a link like "3:4" follows the link before it when the stored address disagrees (carryRef)
function carry(p: Ref | null, sep: string, t: string, q: string): { r: Ref | null; p: Ref | null } {
  const m = /^(\d{1,3})(?::(\d{1,3}))?(?:[\u2010-\u2015-](\d{1,3}))?(?=[,;\s]|$)/.exec(t), h = scan(q)[0] ?? null
  if (!h) return { r: null, p: null }
  if (p && m && /^[,;]\s?$/.test(sep) && (m[2] || (p.v && sep[0] === ','))) {
    const k = scan(`${BOOKS[p.b][0]} ${m[2] ? +m[1] : p.c}:${+(m[2] ?? m[1])}${m[3] ? '-' + m[3] : ''}`)[0]
    if (k?.v) return { r: h.b === k.b && h.c === k.c && h.v === k.v ? h : k, p: k }
  }
  return { r: h, p: { ...h, v: /\d:\d/.test(t) ? h.v : null } }
}
export type Near = { near?: Set<string>; self?: Set<string>; here?: Map<string, Ent> } // here: the names a chapter uses for its own people and places
export function link(E: Ents | null, paras: string[], { near, self, here }: Near = {}, notes = true): Seg[][] {
  const seen = new Set<string>(), hx = here?.size ? new RegExp(`(^|[^A-Za-zÀ-ɏ'’-])(${[...here.keys()].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![A-Za-zÀ-ɏ-])`, 'g') : null
  return paras.map(t0 => {
    const hits: Hit[] = [], free = (i: number, n: number) => !hits.some(x => i < x.i + x.len && i + n > x.i); let t = t0
    if (/[\ue000\ue003]/.test(t0)) {
      const rx = /([\ue000\ue003])([^\ue001]*)\ue001([^\ue002]*)\ue002/g; let o = '', at = 0, m: RegExpExecArray | null, p: Ref | null = null
      while ((m = rx.exec(t0))) {
        const sep = t0.slice(at, m.index); o += sep
        if (m[1] === '\ue000') { const r = carry(p, sep, m[2], m[3]); p = r.p; hits.push({ i: o.length, len: m[2].length, seg: { t: m[2], k: 'ref', to: r.r ? refAt(r.r) : undefined } }) }
        else { p = null; hits.push({ i: o.length, len: m[2].length, seg: { t: m[2], a: parseInt(m[3], 10) } }) }
        o += m[2]; at = m.index + m[0].length
      }
      t = o + t0.slice(at)
    }
    if (notes) for (const m of t.matchAll(/\[((?:Heb|Gr|Chald|Aram|Lat)\.[^\]]{1,40})\]/g)) hits.push({ i: m.index, len: m[0].length, seg: { t: m[1], k: 'note' } })
    if (/\d/.test(t)) for (const r of scan(t)) if (free(r.i, r.t.length)) hits.push({ i: r.i, len: r.t.length, seg: { t: r.t, k: 'ref', to: refAt(r) } })
    if (hx) { // the chapter's own names first
      hx.lastIndex = 0; let m: RegExpExecArray | null
      while ((m = hx.exec(t))) { const name = m[2], i = m.index + m[1].length, f = here!.get(name)!; if (seen.has(name) || (BOOKS.some(b => b[0] === name) && /^\s?\d/.test(t.slice(i + name.length))) || !free(i, name.length)) continue; seen.add(name); hits.push({ i, len: name.length, seg: { t: name, k: 'ent', to: { kind: f.kind, id: f.id } } }) }
    }
    if (E) {
      E.rx.lastIndex = 0; let m: RegExpExecArray | null
      while ((m = E.rx.exec(t))) {
        const name = m[2], i = m.index + m[1].length
        if (self?.has(name) || seen.has(name) || (BOOKS.some(b => b[0] === name) && /^\s?\d/.test(t.slice(i + name.length))) || !free(i, name.length)) continue
        const f = whichOne(E, name, near); if (f) { seen.add(name); hits.push({ i, len: name.length, seg: { t: name, k: 'ent', to: { kind: f.kind, id: f.id } } }) }
      }
    }
    hits.sort((a, b) => a.i - b.i)
    const out: Seg[] = []; let at = 0
    for (const h of hits) { if (h.i < at) continue; if (h.i > at) out.push({ t: t.slice(at, h.i) }); out.push(h.seg); at = h.i + h.len }
    if (at < t.length) out.push({ t: t.slice(at) })
    return out
  })
}
// the one person or place meant by a name: one of the family or events here, the only one, or one that is far better known
function whichOne(E: Ents, name: string, near?: Set<string>): Ent | null {
  const L = E.by[name] ?? [], n = L.filter(f => near?.has(f.id))
  if (n.length === 1) return n[0]
  if (L.length === 1) return L[0]
  const s = [...L].sort((a, b) => b.count - a.count)
  return s[0]?.count >= 50 && s[0].count >= 10 * (s[1]?.count ?? 0) ? s[0] : null
}

// ---------- long text for reading: headings, list items, and long paragraphs cut into short ones between sentences
export function split(t: string): string[] {
  if (t.length <= 430 || (/^(#|\* )/.test(t) && t.length <= 600)) return [t]
  const lead = /^\* /.test(t) ? '+ ' : '', out: string[] = [], rx = /[.!?][)\]\u201d\u2019"]*\s+(?=[\u201c"]?[A-Z\ue003])/g; let at = 0, k = 0, d = 0, m: RegExpExecArray | null
  while ((m = rx.exec(t))) {
    for (; k < m.index; k++) { const c = t[k]; if (c === '(' || c === '[') d++; else if ((c === ')' || c === ']') && d) d-- }
    const e = m.index + m[0].length, w = t.slice(Math.max(0, m.index - 6), m.index).split(/[\s(]/).pop()!
    if (d > (/^[.!?]\)/.test(m[0]) ? 1 : 0) || /^(?:cf|v|vv|vs|ch|chs|B\.C|A\.D|St|Mt|Dr|Mr|Heb|Gr|i\.e|e\.g|marg|comp|c|ca|No|q\.v|Jos|Ant|[A-Z])$/i.test(w) || e - at < 210 || t.length - e < 110) continue
    out.push((out.length ? lead : '') + t.slice(at, e).trim()); at = e
  }
  out.push((out.length ? lead : '') + t.slice(at).trim())
  return out
}
export type Para = { k: 'p' | 'h' | 'h2' | 'li' | 'on'; n?: string; segs: Seg[] }
export function paras(E: Ents | null, ps: string[], near: Near): Para[] {
  const T: string[] = [], H: Omit<Para, 'segs'>[] = []; let m: RegExpExecArray | null
  for (const p of ps) {
    if ((m = /^(#{1,2}) ([\s\S]*)$/.exec(p))) { T.push(m[2]); H.push({ k: m[1].length === 1 ? 'h' : 'h2' }); continue }
    for (const t of split(p)) {
      if ((m = /^\* (\d+)\. ([\s\S]*)$/.exec(t))) { T.push(m[2]); H.push({ k: 'li', n: m[1] }) }
      else if ((m = /^([*+]) ([\s\S]*)$/.exec(t))) { T.push(m[2]); H.push({ k: m[1] === '*' ? 'li' : 'on' }) }
      else { T.push(t); H.push({ k: 'p' }) }
    }
  }
  return link(E, T, near).map((segs, i) => ({ ...H[i], segs }))
}
export function shorten(t: string, n: number) { if (t.length <= n) return t; return t.slice(0, n).replace(/\s+\S*$/, '') + '\u2026' }
// the people and places a chapter names, by every name they have there; a name of two of them is left out
export function namesIn(E: Ents, ids: Iterable<string>): Map<string, Ent> {
  const m = new Map<string, Ent | null>()
  for (const id of ids) { const f = E.get('f' + id); if (!f || f.kind === 'event') continue; for (const n of new Set([bare(f.name), f.alt, ...(f.kind === 'person' ? E.prof.p[f.n]?.a ?? [] : [])])) if (n && n.length > 2 && /^[A-Z]/.test(n)) m.set(n, m.has(n) && m.get(n) !== f ? null : f) }
  return new Map([...m].filter((x): x is [string, Ent] => !!x[1]))
}
