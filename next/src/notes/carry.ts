import { BOOKS } from '../lib/bible'
import { get, put, saveFailed, small, type Place, type Plan, type Prefs, type Recent, type Theme } from '../lib/store'
import { PLANS } from '../lib/today'
import type { Verse } from '../mem/core'
import { adopt, inward, outward as marksOut } from '../read/marks'
import { marksIn, marksSaid, videosOut, type MarksIn } from '../marks/data'
import { check, KEY } from '../margin/core'
import type { Opened } from './backup'
import { homeIn, homeOut, type HomeIn } from '../home/carry'
import { lockSaid, type LockCarried } from '../lock/carry'

// Everything besides the notes, in both directions: the live app's settings (its own names, as a backup holds them) into the trial,
// and the trial's into a backup that the live app restores. A setting changes here only while it is still the trial's own first value,
// or the value that the last carry put there: a choice made in the trial stays. Highlights, Memorize and searches are joined, and what is here wins.
const LAST = 'carried' // vnext-carried: what the last carry set, to know whether it was changed since
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const parse = (t: string | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }
const THEMES: Theme[] = ['eink', 'paper', 'white', 'dark']
const FIRST: Prefs = { theme: 'eink', fs: 18, font: 'Literata', nums: true, letters: true, red: true, ver: 'BSB', ts: 1, sp: 'comfortable', pics: true, pen: true, names: true, par: true, orig: 'both' }
const FONTS = /^[A-Za-z][A-Za-z0-9 ]{1,40}$/
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

export type Settled = { prefs: number; place: boolean; hl: number; bm: number; tags: number; mem: number; search: number; plan: boolean; tabs?: number; left: string[]; lock?: LockCarried; home?: HomeIn; marks?: MarksIn }
const some = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`

// place: whether the place in the Bible comes too (on bringing things over, not from a backup)
// files: whether a file is here now (a video's); map: the person's own books here, by the live app's id; own: how many of them stayed behind (marks/books.ts)
export function settle(x: Opened, o: { place?: boolean; files?: (id: string) => boolean; map?: Record<string, string>; own?: number } = {}): Settled {
  const L = x.local, rd = parse(L['verbo-read']), where = parse(L['verbo-where']), disp = parse(L['verbo-disp'])
  const R = obj(rd) ? rd : {}, W = obj(where) && obj(where.rd) ? where.rd : {}, out: Settled = { prefs: 0, place: false, hl: 0, bm: 0, tags: 0, mem: 0, search: 0, plan: false, left: [] }
  let last: Record<string, unknown> = {}; { const t = parse(small(LAST) ?? undefined); if (obj(t)) last = t }
  const was = (k: string) => last[k], set: Record<string, unknown> = { ...last }
  const free = (k: string, now: unknown, first: unknown) => same(now, first) || (k in last && same(now, was(k)))

  // the reader's settings
  const want: Partial<Prefs> = {}, P = get('prefs')
  const th = L['verbo-theme']; if (th && (THEMES as string[]).includes(th)) want.theme = th as Theme
  if (typeof R.fs === 'number' && R.fs >= 12 && R.fs <= 40) want.fs = R.fs
  if (typeof R.font === 'string' && FONTS.test(R.font)) want.font = R.font
  if (typeof R.red === 'boolean') want.red = R.red
  if (typeof R.vnums === 'boolean') want.nums = R.vnums
  if (typeof W.ver === 'string' && /^[A-Z]{3}$/.test(W.ver)) want.ver = W.ver
  if (obj(disp) && typeof disp.ts === 'number' && disp.ts >= .85 && disp.ts <= 2) want.ts = disp.ts
  const np = { ...P }; for (const [k, v] of Object.entries(want) as [keyof Prefs, never][]) if (!same(P[k], v) && free('prefs.' + k, P[k], FIRST[k])) { np[k] = v; set['prefs.' + k] = v; out.prefs++ }
  if (out.prefs) put('prefs', np)

  // the place in the Bible
  const b = typeof R.book === 'string' ? BOOKS.findIndex(q => q[0] === R.book) : -1, c = +(R.ch as number), v = +(R.v as number) || 1
  if (o.place && b >= 0 && c >= 1 && c <= BOOKS[b][1] && v >= 1 && v <= 200) {
    const pl: Place = { b, c, v }, now = get('place')
    if (!same(now, pl) && free('place', now, { b: 42, c: 1, v: 1 })) { put('place', pl); set.place = pl; out.place = true }
  }

  // verse highlights: joined, and a highlight made here stays as it is
  const mine = get('hl'), hl = Object.keys(x.hl).filter(k => !(k in mine)).length; if (hl) { put('hl', { ...x.hl, ...mine }); out.hl = saveFailed() ? -1 : hl }
  // bookmarks, tags, the names of colors and which ones the verse menu shows: the same way
  void adopt(); const mk = inward(R); if (mk.ok) { out.bm = mk.bm; out.tags = mk.tags } else if (mk.bm || mk.tags) out.hl = -1

  // Memorize: the same list as the live app's, joined by verse; the newer change of a verse wins
  const ml = parse(L['verbo-mem']), ok = (m: unknown): m is Verse => obj(m) && typeof m.id === 'string' && typeof m.b === 'string' && typeof m.c === 'number' && typeof m.v === 'number' && typeof m.tx === 'string'
  if (Array.isArray(ml)) {
    const have = get('mem').list, by = new Map(have.map(m => [m.id, m])); let n = 0
    for (const m of ml.filter(ok)) { const h = by.get(m.id); if (!h || (m.up ?? 0) > (h.up ?? 0)) { by.set(m.id, { ...{ v2: m.v, ver: 'BSB', at: 0, s: 0, due: '', last: '', up: 0 }, ...m }); n++ } }
    if (n) { put('mem', { list: [...by.values()] }); out.mem = n }
  }
  const ms = get('memset'), au = parse(L['verbo-memau']), lr = parse(L['verbo-memlr']), vo = parse(L['verbo-memvo']), nm = { ...ms }; let mchg = false
  const num = (o: unknown, k: string, lo: number, hi: number) => obj(o) && typeof o[k] === 'number' && o[k] >= lo && o[k] <= hi ? o[k] as number : undefined
  const sa = { n: num(au, 'n', 1, 10) ?? ms.au.n, r: num(au, 'r', .5, 2) ?? ms.au.r }; if (!same(sa, ms.au) && free('memset.au', ms.au, { n: 1, r: 1 })) { nm.au = sa; set['memset.au'] = sa; mchg = true }
  const sl = { q: num(lr, 'q', 0, 10) ?? ms.lr.q, n: num(lr, 'n', 1, 10) ?? ms.lr.n, r: num(lr, 'r', .5, 2) ?? ms.lr.r }; if (!same(sl, ms.lr) && free('memset.lr', ms.lr, { q: 1, n: 1, r: 1 })) { nm.lr = sl; set['memset.lr'] = sl; mchg = true }
  if (obj(vo)) { const add = Object.fromEntries(Object.entries(vo).filter((e): e is [string, string] => /^[A-Z]{3}$/.test(e[0]) && typeof e[1] === 'string' && !(e[0] in ms.vo))); if (Object.keys(add).length) { nm.vo = { ...ms.vo, ...add }; mchg = true } }
  if (mchg) put('memset', nm)

  // searches: the live app's recent ones and pins, after those made here
  const sh = parse(L['verbo-search'])
  if (obj(sh)) {
    const have = get('search').list, seen = new Set(have.map(r => r.q.toLowerCase())), pins = new Set((Array.isArray(sh.pins) ? sh.pins : []).filter((q): q is string => typeof q === 'string'))
    const add: Recent[] = [...pins, ...(Array.isArray(sh.recent) ? sh.recent : [])].filter((q): q is string => typeof q === 'string' && !!q.trim() && q.length <= 200).filter(q => { const k = q.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true }).map(q => pins.has(q) ? { q, pin: true } : { q })
    if (add.length) { put('search', { list: [...have, ...add].slice(0, 60) }); out.search = add.length }
  }

  // the reading plans, the ready ones and the person's own, while none is going here
  const pls = parse(L['verbo-reading-plans']), known = (Array.isArray(pls) ? pls : []).filter((q): q is Plan => obj(q) && typeof q.id === 'string' && typeof q.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(q.start) && obj(q.read) && (PLANS.some(d => d.id === q.id) || (obj(q.own) && typeof q.own.n === 'string' && Array.isArray(q.own.days))))
  if (known.length && !get('plans').list.length && !('plan' in last)) {
    put('plans', { list: known.map(p => ({ ...p, read: Object.fromEntries(Object.entries(p.read).filter((e): e is [string, string] => typeof e[1] === 'string' && /^[1-3]?[A-Za-z ]+\.\d+$/.test(e[0]))) })) }); set.plan = known[0].id; out.plan = true
  }
  out.home = homeIn(x, free, set) // Home's widgets, the verse of the day's background and pictures (home/carry.ts)
  // open tabs: the live app's, while the trial has none of its own yet. A page the trial doesn't have opens its area instead
  const pt = parse(L['verbo-ptabs']), mineT = parse(small('tabs') ?? undefined)
  if (obj(pt) && Array.isArray(pt.list) && pt.list.length && !('tabs' in last) && !(obj(mineT) && Array.isArray(mineT.list) && mineT.list.length > 1)) {
    const AREA: Record<string, string> = { home: '', read: 'read', library: 'library', search: 'search', notes: 'journal' }, LAYS = ['single', 'compare', 'split']
    const tabs = pt.list.filter(obj).slice(0, 7).flatMap((t, i) => {
      const sn = obj(t.snap) ? t.snap : {}, st = Array.isArray(sn.stack) ? sn.stack : [], top = st.length ? st[st.length - 1] : null, pg = obj(top) ? top.page : top
      const area = typeof sn.tab === 'string' && sn.tab in AREA ? AREA[sn.tab] : '', path = pg === 'player' ? 'player' : area
      const exact = !pg || pg === 'player', o: Record<string, unknown> = { id: 'c' + i + Date.now().toString(36), at: typeof t.at === 'number' ? t.at : 0, pin: !!t.pin, path }
      const bi = typeof sn.book === 'string' ? BOOKS.findIndex(q => q[0] === sn.book) : -1, ch = +(sn.ch as number), vv = Math.max(1, +(sn.studyV as number) || 1)
      if ((path === 'read' || path === 'player') && bi >= 0 && ch >= 1 && ch <= BOOKS[bi][1]) { o.place = { b: bi, c: ch, v: vv <= 200 ? vv : 1 }; if (typeof sn.ver === 'string' && /^[A-Z]{3}$/.test(sn.ver)) o.ver = sn.ver; if (typeof sn.layout === 'string' && LAYS.includes(sn.layout)) o.layout = sn.layout }
      else if (path === 'read') o.path = 'read'
      const str = (k: string, n: number) => typeof t[k] === 'string' ? (t[k] as string).slice(0, n) : ''
      const ic = { '': 'home', read: 'read', library: 'library', search: 'search', journal: 'journal', player: 'player' }[path] ?? 'home'
      if (exact) Object.assign(o, { kind: str('kind', 40), title: str('title', 120), prev: str('prev', 180), chip: str('chip', 60), ic })
      else Object.assign(o, { kind: { '': 'Home', read: 'Bible', library: 'Library', search: 'Search', journal: 'Journal' }[path] ?? 'Home', title: { '': 'Home', read: 'Bible', library: 'Library', search: 'Search', journal: 'Journal' }[path] ?? 'Home', prev: '', chip: '', ic })
      return [o]
    })
    // the page open now stays the open tab, after the ones that came over
    if (tabs.length) { const here = { id: 'h' + Date.now().toString(36), at: Date.now(), pin: false }; small('tabs', JSON.stringify({ cur: here.id, list: [...tabs, here] })); set.tabs = true; out.tabs = tabs.length; dispatchEvent(new StorageEvent('storage', { key: 'vnext-tabs' })) }
  }
  small(LAST, JSON.stringify(set))

  // highlights and bookmarks in library books, and videos (marks/data.ts)
  out.marks = marksIn(parse(L['verbo-videos']), x.meta, o.files ?? (id => x.files.get(id) instanceof Blob), o.map)

  // what the trial has no place for yet: it stays in the live app, as it is. The Margin Bible comes over (live.ts), but a damaged chapter stays
  const broken = (v: unknown) => { try { return !check(v) } catch { return true } }
  const M = x.meta
  const own = o.own ?? (Array.isArray(M.libUser) ? M.libUser.filter(u => obj(u) && u.user && !String(u.id).startsWith('pre-')).length : 0), mb = Object.keys(M).filter(k => KEY.test(k) && broken(M[k])).length
  const vl = out.marks.vleft, pics = out.home?.left ?? 0, here = new Set(get('plans').list.map(q => q.id)), others = Array.isArray(pls) ? pls.filter(q => !(obj(q) && here.has(q.id as string))).length : 0
  if (own) out.left.push(some(own, 'book of your own', 'books of your own'))
  if (mb) out.left.push(some(mb, 'Margin Bible page that couldn’t be read', 'Margin Bible pages that couldn’t be read'))
  if (vl) out.left.push(some(vl, 'video whose file couldn’t be read', 'videos whose files couldn’t be read'))
  if (pics) out.left.push(some(pics, 'verse of the day picture'))
  if (others > 0) out.left.push(some(others, 'other reading plan'))
  // the notebook look, its cover, paper, tools, pages and the note open last in each notebook, while none were chosen here; the study pages' choices too
  for (const k of NBK) { const v = L['verbo-' + k]; if (typeof v === 'string' && small(k) === null) small(k, v) }
  return out
}

// the notebook look, its cover, paper, tools, pages and the note open last in each notebook (book/state.ts)
// and what the study pages keep: the trivia score, money and measures, the harmony's linked columns, the views of Genealogy and Events, the meaning of names
const NBK = ['nbk', 'nbkc', 'nbkpp', 'nbkd', 'nbkp', 'nblast', 'jnview', 'jntab', 'nbsh', 'triv', 'money', 'units', 'harmlink', 'gnview', 'evview', 'tlworld', 'names']
// the trial's settings in the live app's own names, for a backup
export function outward(): Record<string, string> {
  const P = get('prefs'), pl = get('place'), m = get('mem'), ms = get('memset'), s = get('search').list, plans = get('plans').list, o: Record<string, string> = {}
  o['verbo-read'] = JSON.stringify({ fs: P.fs, font: P.font, red: P.red, vnums: P.nums, hl: get('hl'), ...marksOut(), book: BOOKS[pl.b]?.[0], ch: pl.c, v: pl.v })
  o['verbo-theme'] = P.theme
  if (m.list.length) o['verbo-mem'] = JSON.stringify(m.list)
  o['verbo-memau'] = JSON.stringify(ms.au); o['verbo-memlr'] = JSON.stringify(ms.lr); if (Object.keys(ms.vo).length) o['verbo-memvo'] = JSON.stringify(ms.vo)
  if (s.length) o['verbo-search'] = JSON.stringify({ recent: s.filter(r => !r.pin).map(r => r.q), pins: s.filter(r => r.pin).map(r => r.q) })
  if (plans.length) o['verbo-reading-plans'] = JSON.stringify(plans)
  for (const k of NBK) { const v = small(k); if (v !== null) o['verbo-' + k] = v } // the notebook's choices
  return { ...o, ...homeOut(), ...videosOut() }
}

export const said = (r: Settled) => [
  r.prefs ? `${some(r.prefs, 'reading setting')} taken over.` : '', r.place ? 'Your place in the Bible came over.' : '',
  r.hl > 0 ? `${some(r.hl, 'highlight')} added.` : r.hl < 0 ? 'The highlights couldn’t be saved. This device has no room left.' : '', r.bm ? `${some(r.bm, 'bookmark')} added.` : '', r.tags ? `Tags added on ${some(r.tags, 'verse')}.` : '',
  r.mem ? `${some(r.mem, 'memory verse')} added or updated.` : '', r.search ? `${some(r.search, 'search', 'searches')} added.` : '', r.plan ? 'Your reading plan came over.' : '', r.tabs ? `${some(r.tabs, 'open tab')} came over.` : '', ...lockSaid(r.lock),
  ...marksSaid(r.marks), r.home?.widgets ? 'Your widgets on Home came over.' : '', r.home?.pics ? `${some(r.home.pics, 'picture')} for the verse of the day added.` : r.home?.bg ? 'The verse of the day’s background came over.' : '',
  r.home?.layout ? 'Your Home layout came over.' : '', r.home?.share ? 'Your choices for sharing a verse as a picture came over.' : '',
].filter(Boolean)
