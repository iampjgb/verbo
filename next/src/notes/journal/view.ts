import { BOOKS, readRef } from '../../lib/bible'
import { keepText, small } from '../../lib/store'
import type { Group } from '../../margin/sum'
import { isDev, says, when, type Folder, type Note, type Row } from '../db'
import { foldOf } from '../folders'
import { doc } from '../plain'
import { all as allTpls } from '../tpl'

// What the Journal shows and in which order, by the live app's rules (app.js: jnView, jnKeys, jnHit, jnArr, jnMeta, ntCard).
// The view is kept (the live app's verbo-jnview); the filters last until the app closes

// a note or devotion (r), or a chapter of the Margin Bible (g), with its time
export type Entry = { t: number; r?: Row; g?: Group }
export type Tab = 'all' | 'dv' | 'nt' | 'mg'
export const TABS: [Tab, string][] = [['all', 'All'], ['dv', 'Devotions'], ['nt', 'Notes'], ['mg', 'Margins']]
export const tabWas = (): Tab => { const t = small('jntab'); return t === 'dv' || t === 'nt' || t === 'mg' ? t : 'all' }

export type By = 'date' | 'book' | 'tag' | 'fold' | 'tpl' | 'none'
export const BY: [By, string][] = [['date', 'Date'], ['book', 'Bible book'], ['tag', 'Tag'], ['fold', 'Folder'], ['tpl', 'Template'], ['none', 'Nothing']]
export type View = { v: 'list' | 'cards'; g: By; o: 'new' | 'old' }
export function viewWas(): View { let o: Partial<View> = {}; try { const x = JSON.parse(small('jnview') ?? 'null'); if (x && typeof x === 'object') o = x } catch { /* unreadable: the usual view */ } return { v: o.v === 'cards' ? 'cards' : 'list', g: BY.some(b => b[0] === o.g) ? o.g! : 'date', o: o.o === 'old' ? 'old' : 'new' } }
export const keepView = (v: View) => { small('jnview', JSON.stringify(v)) }
// covers or a list in Notebooks: only the list is kept, covers are the usual
export const coversOn = () => !small('nbsh')
export const keepCovers = (on: boolean) => { keepText('nbsh', on ? null : JSON.stringify('list')) }

export type When = 'any' | 'week' | 'month' | 'year' | 'range'
export type Filter = { w: When; a: string; z: string; b: string; t: string; d: boolean; f: boolean } // a to z: chosen days. b: a book. t: a tag. d: drafts. f: with photos or files
export const NONE: Filter = { w: 'any', a: '', z: '', b: '', t: '', d: false, f: false }
export const count = (F: Filter) => +(F.w !== 'any') + +!!F.b + +!!F.t + +F.d + +F.f

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const month = (m: number) => MONTHS[m]
export const keyOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
// how many days ago
export const ago = (d: Date) => { const n = new Date(); return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5) }
const at = (x: Entry) => x.t ? new Date(x.t) : null
export function bookOf(x: Entry): string {
  if (x.g) return BOOKS[x.g.bi]?.[0] ?? ''
  const n = x.r!.n, p = n.ref && n.ref !== 'No passage' ? readRef(n.ref.replace(/\s*[-\u2013,;].*$/, '')) : null
  return p ? BOOKS[p.b][0] : n.book && BOOKS.some(b => b[0] === n.book) ? n.book : ''
}
const tags = (x: Entry) => (x.r?.n.tags ?? []).filter(Boolean)

type Key = [string | number, string]
function keys(x: Entry, g: By, L: Folder[]): Key[] {
  if (g === 'book') { const b = bookOf(x); return [[b ? BOOKS.findIndex(y => y[0] === b) : 99, b || 'No verse']] }
  if (g === 'tag') { const T = tags(x); return T.length ? T.map(t => ['a' + t.toLowerCase(), t]) : [['b', 'No tags']] }
  if (g === 'fold') { const id = x.r ? foldOf(L, x.r.n) : null, f = L.find(q => q.id === id); return [[f ? 'a' + f.n.toLowerCase() + f.id : 'b', f ? f.n : 'No folder']] }
  if (g === 'tpl') { const m = x.r?.n.method; return [x.g ? ['c', 'Margins'] : !isDev(x.r!.n) && (!m || m === 'Blank') ? ['b', 'Notes'] : ['a' + (m || 'Blank').toLowerCase(), !m || m === 'Blank' ? 'Blank devotion' : m]] }
  if (g !== 'date') return [['', '']]
  const d = at(x); if (!d) return [[0, 'No date']]
  const n = ago(d), M = MONTHS[d.getMonth()], now = new Date(), Y = d.getFullYear()
  return [n < 0 ? [9e9, 'Later'] : n === 0 ? [8e9, 'Today'] : n === 1 ? [7e9, 'Yesterday'] : n < 7 ? [6e9, 'Last 7 days'] : Y === now.getFullYear() && d.getMonth() === now.getMonth() ? [5e9, 'Earlier in ' + M] : [Y * 12 + d.getMonth(), Y === now.getFullYear() ? M : `${M} ${Y}`]]
}
function hit(x: Entry, F: Filter): boolean {
  const d = at(x), n = x.r?.n
  if (F.w !== 'any') {
    if (!d) return false
    const k = keyOf(d), a = ago(d), now = new Date()
    if (F.w === 'week' && !(a >= 0 && a < 7) || F.w === 'month' && !(d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) || F.w === 'year' && d.getFullYear() !== now.getFullYear() || F.w === 'range' && F.a && (k < F.a || k > (F.z || F.a))) return false
  }
  if (F.b && bookOf(x) !== F.b) return false
  if (F.t && !tags(x).some(t => t.toLowerCase() === F.t.toLowerCase())) return false
  if (F.d && !(n && isDev(n) && !n.completedAt)) return false
  return !F.f || (x.g ? !!(x.g.mb.k.img || x.g.mb.k.aud || x.g.mb.k.doc) : /data-file=|<figure/.test(n?.html ?? ''))
}
// x: what is shown in the row. head: the group that starts here, with how many are in it. first, last: of their group
export type Line = { x: Entry; head?: string; n?: number; first: boolean; last: boolean; id: string }
export function arrange(L0: Entry[], F: Filter, V: View, folders: Folder[]): Line[] {
  const L = count(F) ? L0.filter(x => hit(x, F)) : L0.slice(); if (V.o === 'old') L.reverse()
  const id = (x: Entry) => x.r?.id ?? x.g!.id
  if (V.g === 'none') return L.map((x, i) => ({ x, first: !i, last: i === L.length - 1, id: id(x) }))
  const M = new Map<string | number, { k: string | number; t: string; l: Entry[] }>()
  for (const x of L) for (const [k, t] of keys(x, V.g, folders)) { const q = M.get(k); if (q) q.l.push(x); else M.set(k, { k, t, l: [x] }) }
  const G = [...M.values()]
  if (V.g === 'date') G.sort((a, b) => V.o === 'old' ? +a.k - +b.k : +b.k - +a.k); else G.sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : 0)
  return G.flatMap(g => g.l.map((x, i) => ({ x, first: !i, last: i === g.l.length - 1, id: g.k + ':' + id(x), ...(i ? {} : { head: g.t, n: g.l.length }) })))
}
// the books and tags there are, for the filters: books in the order of the Bible, tags by how often they are used
export function has(L: Entry[]): { books: string[]; tags: string[] } {
  const b = new Set<string>(), t: Record<string, number> = {}
  for (const x of L) { const k = bookOf(x); if (k) b.add(k); for (const g of tags(x)) t[g] = (t[g] ?? 0) + 1 }
  return { books: BOOKS.map(x => x[0]).filter(x => b.has(x)), tags: Object.keys(t).sort((x, y) => t[y] - t[x]).slice(0, 24) }
}

// ---------- the words of a row
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const short = (t: number, year = false) => { const d = new Date(t); return `${WD[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}${year ? ' ' + d.getFullYear() : ''}` }
const day = (t: number) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() }
// at the right of a row: the time for what was written today, else the day
export function stamp(x: Entry): string {
  const d = at(x); if (!d) return ''
  const n = x.r?.n, t = n && (n.createdAt || n.updatedAt)
  return ago(d) === 0 && t ? new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ [AP]M$/, m => m.toLowerCase()) : `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}${d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear()}`
}
const flat = (s: string) => s.replace(/\s+/g, ' ').trim(), inner = (s: Element) => { const c = s.cloneNode(true) as Element; c.querySelectorAll('.ntpl-h').forEach(x => x.remove()); return flat(c.textContent ?? '') }
type Words = { title: string; body: string }
const kept = new WeakMap<Note, Words>()
// a note: its own title, or its verse when the title is only the name of a template; of a template only what was written in it
export function noteWords(n: Note): Words {
  const was = kept.get(n); if (was) return was
  const names = allTpls([]).map(t => t.name), ref = n.ref && n.ref !== 'No passage' ? n.ref : '', own = (n.title ?? '').trim()
  const title = own && own !== 'Untitled note' && !names.includes(own) ? own : ref || own || 'Untitled note'
  let body = n.body ?? ''
  if (n.html?.includes('ntpl')) {
    const d = doc(n.html)
    d.querySelectorAll('section.ntpl').forEach(s => { const b = s.getAttribute('data-base'), t = s.querySelector('li[data-done="1"],figure,img,mark') || (b === null ? inner(s) : inner(s) !== b); if (!t) s.remove() })
    d.querySelectorAll('.ntpl-h,nc-card').forEach(x => x.remove()); d.querySelectorAll('p,li,div,h2,h3,blockquote,br').forEach(x => x.after(' ')); body = flat(d.textContent ?? '')
  }
  const o = { title, body: body || says(n.html) || 'Nothing written yet' }; kept.set(n, o); return o
}
// a devotion: its title, or its verse while it has none of its own
export function devWords(n: Note): Words {
  const s = flat(n.body ?? ''), t = (n.title ?? '').trim(), title = !t || t === n.method || n.autoTitle && s.startsWith(t) && t.split(' ').length < 3 ? n.ref || n.method || 'Devotion' : t
  const raw = n.html ? flat(n.html.replace(/<p><b>(?:Date|Started):<\/b>[\s\S]*?<\/p>/g, ' ').replace(/<div class="ntpl-h"[\s\S]*?<\/div>/g, ' ').replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g, ' ').replace(/<b>[^<]*:<\/b>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')) : s
  let b = raw.startsWith(title) ? raw.slice(title.length).trim() : raw; if (n.ref && b.startsWith(n.ref)) b = b.slice(n.ref.length).trim()
  return { title, body: b }
}
export const rowWords = (n: Note) => isDev(n) ? devWords(n) : noteWords(n)
// its folder, template and verse, when they say more than the title
export const metaOf = (n: Note, title: string, L: Folder[]) => [L.find(f => f.id === foldOf(L, n))?.n ?? '', n.method && n.method !== 'Blank' ? n.method : '', n.ref && n.ref !== 'No passage' && n.ref !== title ? n.ref : ''].filter(Boolean).join(' · ')
// a devotion put on another day says when it was written
export const moved = (n: Note) => !!n.date && !!n.createdAt && day(n.date) !== day(n.createdAt)
export const dayStart = day
export const timeOf = when
