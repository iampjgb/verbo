import { useEffect, useState, useSyncExternalStore } from 'react'
import { read as readOwn, useBooks, all, type Book } from '../books/db'
import { once } from '../library/epub'
import { PRE as ALL, type Pre } from '../library/Classic'
import { get } from '../lib/store'
import { liveId } from '../marks/work'
import { doc } from './plain'

const PRE = ALL as (Pre & { dl?: boolean })[] // dl: only on the phone once the person asked for it

// The books a note can link to: the person's own, and the classics that come with the app. A link keeps the book, its section and the words of the paragraph
export type Tome = { id: string; title: string; author: string; own?: Book; secs: { t: string; html: () => string | null; txt?: string }[]; to: (sec: number) => string }
const got = new Map<string, Tome | null>(), busy = new Map<string, Promise<void>>(), subs = new Set<() => void>()
let n = 0
const tell = () => { n++; subs.forEach(f => f()) }
export function openBook(id: string): Promise<void> {
  if (got.has(id)) return Promise.resolve()
  let p = busy.get(id); if (p) return p
  const P = PRE.find(x => x.id === id)
  p = (async () => {
    if (P) { const m = await once(P.file); got.set(id, { id, title: P.title, author: P.author, secs: m.secs.map(s => ({ t: s.t, html: () => s.html?.() ?? null, txt: s.txt })), to: k => `library/bk/${id}/${k}` }); return }
    const b = (await all()).find(x => x.id === id || liveId(x) === id), x = b && await readOwn(b.id)
    got.set(id, b && x ? { id: b.id, title: b.title, author: b.author, own: b, secs: x.text.secs.map(s => ({ t: s.t, html: () => s.html })), to: k => `library/own/${b.id}/${k}` } : null)
  })().catch(() => { if (!P) got.set(id, null) }).finally(() => { busy.delete(id); tell() })
  busy.set(id, p); return p
}
// undefined: not read yet, null: it isn't on this phone
export function useTome(id: string | undefined): Tome | null | undefined {
  useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => n)
  useEffect(() => { if (id) void openBook(id) }, [id]); return id ? got.get(id) : undefined
}
export type Shelf = { id: string; title: string; author: string; own?: Book }
// the books at hand, the one read last first
export function useShelf(): Shelf[] {
  const { books } = useBooks(), at = get('shelf').places, t = (id: string) => at[id]?.at ?? 0
  return [...(books ?? []).map(b => ({ id: b.id, title: b.title, author: b.author, own: b })), ...PRE.filter(p => !p.dl || t(p.id)).map(p => ({ id: p.id, title: p.title, author: p.author }))].sort((a, b) => t(b.id) - t(a.id))
}
export function useAllTomes(l: Shelf[], on: boolean): Tome[] {
  useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => n); const [, go] = useState(0), k = l.map(x => x.id).join()
  useEffect(() => { if (!on) return; let live = true; void (async () => { for (const x of l) { await openBook(x.id); if (!live) return } go(1) })(); return () => { live = false } }, [k, on]) // eslint-disable-line
  return l.flatMap(x => got.get(x.id) ?? [])
}

// ---------- the paragraphs of a section, as plain lines, and where a page would be
export const flat = (t: string) => t.replace(/\s+/g, ' ').trim()
const lines = new WeakMap<Tome, Map<number, string[]>>(), sizes = new WeakMap<Tome, number[]>(), texts = new WeakMap<Tome, Map<number, string>>()
export function parts(w: Tome, sec: number): string[] {
  let m = lines.get(w); if (!m) lines.set(w, m = new Map())
  let l = m.get(sec); if (l) return l
  const h = w.secs[sec]?.html() ?? ''
  l = h.split(/<\/(?:p|h[1-6]|li|blockquote|dd|dt|pre|figcaption|td)>/i).map(p => flat(doc(p.replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, '').replace(/<a[^>]*(?:noteref|footnote|fnref|\bufn\b)[^>]*>[\s\S]*?<\/a>/gi, '').replace(/<[^>]*>/g, ' ')).textContent ?? ''))
  m.set(sec, l); return l
}
// a title all in capitals reads as a name (the live app's tcCaps)
const caps = (s: string) => s !== s.toUpperCase() ? s : s.toLowerCase().replace(/(^|[\s\-\u2019'(])([a-z\u00e0-\u024f])/g, (_m, a: string, b: string) => a + b.toUpperCase()).replace(/\b(Of|The|And|On|In)\b/g, (_m, w: string, i: number) => i ? w.toLowerCase() : w)
export const secName = (w: Tome, sec: number) => w.secs[sec]?.t ? caps(w.secs[sec].t) : `Section ${sec + 1}`
export function pageOf(w: Tome, sec: number, q: string): string {
  let c = sizes.get(w); if (!c) { let at = 0; c = w.secs.map(s => { const was = at, h = s.html() ?? ''; at += h.replace(/<[^>]*>/g, '').length + /* letters as the live app counts them (urLens) */ 450 * (h.match(/<img (?!class="uico)/g) ?? []).length + 40 * (h.match(/<(?:tr|li|h\d)[ >]/g) ?? []).length /* pictures and rows take room too */; return was }); c.push(at); sizes.set(w, c) }
  if (!(sec in w.secs)) return ''
  let m = texts.get(w); if (!m) texts.set(w, m = new Map()); let t = m.get(sec); if (t === undefined) m.set(sec, t = w.secs[sec].txt !== undefined ? w.secs[sec].txt!.toLowerCase() /* the chapter's own words, as the live app keeps them */ : flat(doc((w.secs[sec].html() ?? '').replace(/<\/(?:p|h\d|td|th|li|tr|pre|figcaption|div)>|<br[^>]*>/gi, ' ')).textContent ?? '').toLowerCase())
  const at = Math.max(0, t.indexOf(q.slice(0, 40).toLowerCase())); return String(Math.round((c[sec] + at) * .0006) + 1)
}
export const pages = (w: Tome) => { pageOf(w, 0, ''); const c = sizes.get(w)!; return Math.round(c[c.length - 1] * .0006) + 1 }
export type BookHit = { w: Tome; sec: number; pi: number; t: string; at: number; len: number }
export function search(L: Tome[], q: string): BookHit[] {
  const ql = flat(q).toLowerCase(), words = ql.split(' ').filter(x => x.length > 1), out: BookHit[] = []; if (ql.length < 2) return out
  for (const w of L) w.secs.forEach((_, sec) => parts(w, sec).forEach((t, pi) => {
    const tl = t.toLowerCase(); let at = tl.indexOf(ql), len = ql.length
    if (at < 0 && words.length > 1 && words.every(x => tl.includes(x))) { at = tl.indexOf(words[0]); len = words[0].length }
    if (at >= 0) out.push({ w, sec, pi, t, at, len })
  }))
  return out
}
// the paragraph a link was made to, found again by its first words, with a little of what stands around it
export function around(w: Tome, sec: number, q: string): { pre: string; cur: string; post: string } | null {
  const P = parts(w, sec), k = flat(q).slice(0, 60).toLowerCase(); let i = P.findIndex(t => t.toLowerCase().includes(k)); if (i < 0) i = P.findIndex(t => t.toLowerCase().startsWith(k.slice(0, 25))); if (i < 0) return null
  let a = i - 1, z = i + 1; while (a >= 0 && !P[a]) a--; while (z < P.length && !P[z]) z++
  return { pre: a >= 0 ? '…' + P[a].slice(-140) : '', cur: P[i], post: z < P.length ? P[z].slice(0, 140) + '…' : '' }
}
