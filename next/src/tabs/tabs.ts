import { useSyncExternalStore } from 'react'
import { bookName } from '../lib/bible'
import { menuShut, under } from '../lib/nav'
import { get, put, small, type Place } from '../lib/store'
import { goTo } from '../menu/go'
import { setView, view, type Layout } from '../read/view'
import { toast } from '../ui/toast'

// Tabs for any page, as in the live app: each tab keeps where it was (its address after the #), its scroll, and for the reader
// the passage, version and layout. Kept as vnext-tabs, up to 8. Pictures of the pages for the cards are kept in memory only.
export const MAX = 8
export type Ic = 'home' | 'read' | 'library' | 'search' | 'journal' | 'note' | 'map' | 'book' | 'player'
export type Tab = {
  id: string; at: number; pin: boolean
  path?: string; place?: Place; ver?: string; layout?: Layout; col2?: boolean; sc?: [string, number][]
  kind?: string; title?: string; prev?: string; chip?: string; ic?: Ic
}
type Saved = { cur: string; list: Tab[] }
export type Shot = { html: string; w: number; h: number }

const mk = () => 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
const home = (pin = false): Tab => ({ id: mk(), at: Date.now(), pin, path: '', kind: 'Home', title: 'Home', prev: '', ic: 'home' })
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const fine = (t: unknown): t is Tab => obj(t) && typeof t.id === 'string' && !!t.id

let S: Saved | null = null, n = 0, open = false, sq = false, hold: { lbl: string; el: HTMLElement } | null = null
const subs = new Set<() => void>(), tell = () => { n++; subs.forEach(f => f()) }
const shots = new Map<string, Shot>()
function load(): Saved {
  if (!S) {
    try { const d = JSON.parse(small('tabs') || 'null'); if (obj(d) && Array.isArray(d.list)) { const list = d.list.filter(fine).slice(0, MAX); if (list.length) S = { cur: list.some(t => t.id === d.cur) ? d.cur as string : list[0].id, list } } } catch { /* unreadable: one tab, where the app is */ }
    if (!S) { const t = home(); S = { cur: t.id, list: [{ ...t, path: undefined, kind: undefined, title: undefined }] } }
  }
  return S
}
function store(list: Tab[], cur: string) { S = { cur, list }; small('tabs', JSON.stringify(S)); tell() }
// another window of the trial saved its tabs, or a carry brought the live app's
addEventListener('storage', e => { if (e.key === 'vnext-tabs' || e.key === null) { S = null; tell() } })

export const useTabs = () => { useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => n); return { ...load(), open, sq, hold } }
export const shotOf = (id: string) => shots.get(id)
export function showAll() { save(); open = true; tell() }
export function hideAll() { open = false; tell() }
export function sqMenu(on: boolean) { sq = on; tell() }
export function holdMenu(h: typeof hold) { hold = h; tell() }

// ---------- what the open tab shows now
const scroller = (e: Element) => e instanceof HTMLElement && e.scrollHeight > e.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)
const mainEl = () => document.querySelector('[data-under] main')
// a scrolled part is found again by where it sits under <main>: 0.1.0
const where = (e: Element, root: Element) => { const p: number[] = []; for (let x: Element | null = e; x && x !== root; x = x.parentElement) p.unshift([...x.parentElement!.children].indexOf(x)); return p.join('.') }
const at = (k: string, root: Element) => { let x: Element | undefined = root; for (const i of k.split('.')) x = x?.children[+i]; return x }
const words = (e: Element | null | undefined) => (e as HTMLElement | null)?.innerText?.replace(/\s+/g, ' ').trim() ?? ''
const LAY: Record<string, string> = { compare: 'Compare', split: 'Split' }

export function snap(): Partial<Tab> {
  const path = under().slice(1), m = mainEl(), sc: [string, number][] = []
  if (m) for (const e of m.querySelectorAll('*')) if (e.scrollTop > 0 && scroller(e)) sc.push([where(e, m), e.scrollTop])
  const h1 = words([...(m?.querySelectorAll('h1') ?? [])].pop()), body = words(m), after = (t: string) => body.startsWith(t) ? body.slice(t.length).trim() : body
  const p = decodeURIComponent(path), o: Partial<Tab> = { path, sc, chip: '', prev: '' }
  if (p === 'read') {
    const pl = get('place'), ver = get('prefs').ver, v = view()
    o.sc = [] // the passage itself brings the reader back to its place
    Object.assign(o, { place: pl, ver, layout: v.layout, col2: v.col2, kind: 'Bible', ic: 'read', title: `${bookName(pl.b, ver)} ${pl.c}` })
    const vs = m?.querySelectorAll('.verse'), one = [...(vs ?? [])].find(e => new RegExp(`(^|\\D)${pl.v}(\\D|$)`).test(e.id)) ?? vs?.[0]
    o.prev = words(one); o.chip = ver + (LAY[v.layout] ? ' · ' + LAY[v.layout] : '')
  } else if (!p) { // the verse of the day, as the live app's card shows it
    const vd = [...(m?.querySelectorAll('p') ?? [])].find(e => e.textContent === 'Verse of the day')?.nextElementSibling
    Object.assign(o, { kind: 'Home', title: 'Home', ic: 'home', prev: vd ? words(vd) : '', chip: vd ? words(vd.nextElementSibling?.querySelector('span')) : '' })
  }
  else if (p === 'library') Object.assign(o, { kind: 'Library', title: 'Library', ic: 'library', prev: 'Books, commentaries and study tools' })
  else if (p.startsWith('search')) { const q = (m?.querySelector('input[type=search]') as HTMLInputElement | null)?.value.trim() ?? ''; Object.assign(o, { kind: 'Search', title: q || 'Search', ic: 'search', prev: q ? `Results for “${q}”` : 'The Bible, study tools and your notes' }) }
  else if (p === 'journal') Object.assign(o, { kind: 'Journal', title: 'Journal', ic: 'journal', prev: 'Your devotions and notes' })
  else if (p.startsWith('note-')) { const ti = (m?.querySelector('input:not([type=search])') as HTMLInputElement | null)?.value.trim(); Object.assign(o, { kind: h1 || 'Note', title: ti || (h1 === 'Devotion' ? 'New devotion' : 'New note'), ic: 'note', prev: words(m?.querySelector('[contenteditable]')) }) }
  else if (p === 'player') { const pl = get('place'), ver = get('prefs').ver; Object.assign(o, { kind: 'Bible audio', title: `${bookName(pl.b, ver)} ${pl.c}`, ic: 'player', chip: ver, prev: after(h1) }) }
  else if (/^library\/maps?(\/|$)/.test(p)) Object.assign(o, { kind: 'Map', title: h1 || 'Maps', ic: 'map', prev: after(h1) })
  else if (/^library\/own(\/|$)/.test(p)) Object.assign(o, { kind: 'Book', title: h1 || 'Your books', ic: 'book', prev: after(h1) })
  else if (p.startsWith('library/')) Object.assign(o, { kind: 'Library', title: h1 || 'Library', ic: 'library', prev: after(h1) })
  else if (p.startsWith('journal/')) Object.assign(o, { kind: 'Journal', title: h1 || 'Journal', ic: 'journal', prev: after(h1) })
  else if (p.startsWith('memorize')) Object.assign(o, { kind: 'Memorize', title: h1 || 'Memorize', ic: 'read', prev: after(h1) })
  else Object.assign(o, { kind: 'Page', title: h1 || 'Page', ic: 'home', prev: after(h1) })
  o.prev = (o.prev ?? '').slice(0, 180)
  return o
}

// a small picture of the page for its card: a copy of what is on the screen, its scrolled parts where they are
function shoot(): Shot | null {
  const root = document.querySelector('[data-under]'); if (!(root instanceof HTMLElement)) return null
  const src = [root, ...root.querySelectorAll('*')], cl = root.cloneNode(true) as HTMLElement, dst = [cl, ...cl.querySelectorAll('*')]
  if (src.length !== dst.length) return null
  src.forEach((e, i) => { const d = dst[i] as HTMLElement; if (e.scrollTop) d.setAttribute('data-pst', String(e.scrollTop)); if (i && e.matches('[role=status],video,audio,iframe,canvas,script')) d.remove() })
  cl.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); cl.querySelectorAll('input,textarea,select,button,a,[tabindex]').forEach(e => e.setAttribute('tabindex', '-1'))
  cl.querySelectorAll('[data-tabsq],[aria-current]').forEach(e => { e.removeAttribute('data-tabsq'); e.removeAttribute('aria-current') })
  cl.removeAttribute('data-under'); cl.removeAttribute('inert'); cl.setAttribute('aria-hidden', 'true')
  const html = cl.outerHTML; return html.length > 900000 ? null : { html, w: innerWidth, h: innerHeight }
}

// the open tab is saved before anything moves away from it
export function save(): Tab[] {
  const s = load(); try { const sh = shoot(); if (sh) shots.set(s.cur, sh) } catch { /* no picture: the card shows its words */ }
  const cap = snap(), list = s.list.map(t => t.id === s.cur ? { ...t, ...cap, at: Date.now() } : t); store(list, s.cur); return list
}

// a tab comes back where it was. The pages behind it in the phone's Back belong to the tab that was open, so it starts its own
function apply(t: Tab) {
  const path = t.path ?? ''
  menuShut(() => {
    if (path === 'read' && t.place) {
      if (t.ver && t.ver !== get('prefs').ver) put('prefs', { ...get('prefs'), ver: t.ver })
      if (t.layout && (t.layout !== view().layout || !!t.col2 !== view().col2)) setView({ layout: t.layout, col2: !!t.col2 })
    }
    history.replaceState(null, '', path ? '#' + path : location.pathname + location.search)
    dispatchEvent(new PopStateEvent('popstate'))
    if (path === 'read' && t.place) goTo(t.place)
    const sc = t.sc ?? [], id = t.id
    for (const ms of [80, 300, 700]) setTimeout(() => { if (load().cur !== id) return; const m = mainEl(); if (m) for (const [k, y] of sc) { const e = at(k, m); if (e && Math.abs(e.scrollTop - y) > 4) e.scrollTop = y } }, ms)
  })
}

export function goTab(id: string) {
  const list = save(), t = list.find(x => x.id === id); if (!t) return
  open = false
  if (id === load().cur) { tell(); return }
  store(list.map(x => x.id === id ? { ...x, at: Date.now() } : x), id); apply(t)
}

// a new tab: Home, or a copy of this one that the tap then moves on
export function newTab(copy = false, pin = false): boolean {
  let list = save(); const cur = load().cur, id = mk()
  const t: Tab = copy ? { ...(list.find(x => x.id === cur) ?? home()), id, pin, at: Date.now() } : { ...home(pin), id }
  let gone: Tab | null = null
  if (list.length >= MAX) {
    const old = list.filter(x => !x.pin && x.id !== cur).sort((a, b) => a.at - b.at)[0]
    if (!old) { toast(`You have ${MAX} pinned tabs. Unpin one to open more.`); return false }
    gone = old; list = list.filter(x => x !== old)
  }
  const i = list.findIndex(x => x.id === cur); store([...list.slice(0, i + 1), t, ...list.slice(i + 1)], id)
  if (!copy) apply(t)
  if (gone) { const was = gone; setTimeout(() => toast(`Closed ${was.title || 'a tab'} to make room`, { label: 'Undo', go: () => store([...load().list, was], load().cur) }), 50) }
  return true
}

export function closeTab(id: string, quiet = false) {
  let list = save(); const s = load(), i = list.findIndex(x => x.id === id); if (i < 0) return
  const gone = list[i]; list = list.filter(x => x.id !== id); let cur = s.cur
  if (!list.length) { const t = home(); list = [t]; cur = t.id; store(list, cur); apply(t) }
  else if (id === s.cur) { const nx = list[Math.min(i, list.length - 1)]; cur = nx.id; store(list, cur); apply(nx) }
  else store(list, cur)
  shots.delete(id)
  if (!quiet) toast(`Closed ${gone.title || 'tab'}`, { label: 'Undo', go: () => { const l = [...load().list]; l.splice(Math.min(i, l.length), 0, gone); store(l, load().cur) } })
}

export function closeAll() {
  const list = save(), keep = list.filter(x => x.pin), was = list, wasCur = load().cur
  if (keep.length) { const c = keep.find(x => x.id === wasCur) ?? keep[0]; store(keep, c.id); if (c.id !== wasCur) apply(c) }
  else { const t = home(); store([t], t.id); apply(t) }
  open = true; tell()
  toast(keep.length ? 'Closed all but pinned tabs' : 'Closed all tabs', { label: 'Undo', go: () => store(was, load().cur) })
}

export function pin(id: string) { const s = load(); store(s.list.map(x => x.id === id ? { ...x, pin: !x.pin } : x), s.cur) }
