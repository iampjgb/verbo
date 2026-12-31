import app from '../gen/app.json'
import { get, put, saveFailed, small, type Marks } from '../lib/store'
import { step, type Row } from '../notes/db'
import { toast } from '../ui/toast'

// Highlights, bookmarks and tags on verses. The colors, their names and all rules are the live app's (HL_PAL, tgAll, tgToggle, tgAdd in app.js).
// Highlights stay where they always were (vnext-hl); the rest is in vnext-marks.
export const PAL: [string, string[]][] = [['Soft', ['gold', 'green', 'blue', 'pink', 'purple']], ['Bold', ['amber', 'teal', 'coral', 'violet']], ['Earth', ['sand', 'sage', 'clay', 'slate']]]
export const COLORS = PAL.flatMap(p => p[1])
const FAV = PAL[0][1]
export const colorName = (c: string) => COLORS.includes(c) ? c[0].toUpperCase() + c.slice(1) : ''
export const called = (m: Marks, c: string) => m.names[c] || colorName(c)
export const favs = (m: Marks) => { const l = m.fav?.filter(c => COLORS.includes(c)).slice(0, 5); return l?.length ? l : FAV }
type Pal = Record<string, string>
export const paper = (dark: boolean): Pal => app.hl[dark ? 'dark' : 'light'] // behind the words
export const dots = (dark: boolean): Pal => dark ? app.dots : app.hl.light // on the menu and in lists

const kept = () => { if (saveFailed()) toast('Not saved: this device has no room left.') }
export const setMarks = (x: Partial<Marks>) => { put('marks', { ...get('marks'), ...x }); kept() }
export const setHl = (x: Record<string, string>) => { put('hl', x); kept() }
// the same color on all of them takes it away, as in the live app
export function paint(refs: string[], c: string | null) {
  const h = { ...get('hl') }, off = c === null || refs.every(r => h[r] === c)
  for (const r of refs) if (off) delete h[r]; else h[r] = c!
  setHl(h)
}

// ---------- tags. A color with a name is a tag too
export type Tag = { id: string; name: string; color: string | null }
const low = (t: unknown) => String(t ?? '').trim().toLowerCase()
export function allTags(m: Marks, rows: Row[] | null): Tag[] {
  const out: Tag[] = [], seen = new Set<string>(), plain: Tag[] = []
  for (const c of COLORS) { const n = (m.names[c] ?? '').trim(); if (n && !seen.has(low(n))) { seen.add(low(n)); out.push({ id: 'c:' + c, name: n, color: c }) } }
  for (const t of [...m.list, ...(rows ?? []).filter(r => !r.gone).flatMap(r => r.n.tags ?? [])]) { const n = String(t ?? '').trim(); if (n && !seen.has(low(n))) { seen.add(low(n)); plain.push({ id: 't:' + low(n), name: n, color: null }) } }
  return [...out, ...plain.sort((a, b) => a.name.localeCompare(b.name))]
}
export const hasTag = (ref: string, t: Tag, hl: Record<string, string>, m: Marks) => (!!t.color && hl[ref] === t.color) || !!m.tags[ref]?.includes(t.id)
export const countTag = (t: Tag, hl: Record<string, string>, m: Marks, rows: Row[] | null) =>
  new Set([...Object.keys(hl), ...Object.keys(m.tags)].filter(r => hasTag(r, t, hl, m))).size + (rows ?? []).filter(r => !r.gone && r.n.tags?.some(x => low(x) === low(t.name))).length
export function flipTag(refs: string[], t: Tag) {
  const m = get('marks'), hl = { ...get('hl') }, tags = { ...m.tags }, on = refs.every(r => hasTag(r, t, hl, m))
  for (const r of refs) {
    let a = [...tags[r] ?? []]
    if (on) { a = a.filter(x => x !== t.id); if (t.color && hl[r] === t.color) { delete hl[r]; const next = a.find(x => x.startsWith('c:')); if (next) { hl[r] = next.slice(2); a = a.filter(x => x !== next) } } }
    else if (t.color && !hl[r]) hl[r] = t.color
    else if (!(t.color && hl[r] === t.color) && !a.includes(t.id)) a.push(t.id)
    if (a.length) tags[r] = a; else delete tags[r]
  }
  setHl(hl); setMarks({ tags })
}
export function addTag(refs: string[], name: string, rows: Row[] | null): boolean {
  const v = name.trim().slice(0, 30); if (!v) return false
  const m = get('marks'), had = allTags(m, rows).find(t => low(t.name) === low(v)), t = had ?? { id: 't:' + low(v), name: v, color: null }, hl = { ...get('hl') }, tags = { ...m.tags }
  for (const r of refs) {
    if (t.color && !hl[r]) { hl[r] = t.color; continue }
    if (t.color && hl[r] === t.color) continue
    if (!tags[r]?.includes(t.id)) tags[r] = [...tags[r] ?? [], t.id]
  }
  setHl(hl); setMarks({ tags, ...(had ? {} : { list: [...m.list, v] }) }); return !saveFailed()
}

// ---------- in and out, in the shape of the live app's own record (verbo-read)
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const REF = /^[1-3]?[A-Za-z ]+ \d+:\d+$/
export const outward = () => { const m = get('marks'); return { marks: m.bm, vtags: m.tags, tagList: m.list, hlNames: m.names, hlFav: m.fav } }
export const INWARD = ['marks', 'vtags', 'tagList', 'hlNames', 'hlFav'] as const
// joined with what is here, and what is here wins. bm and tags: how many came in
export function inward(R: Record<string, unknown>): { bm: number; tags: number; ok: boolean } {
  const m = get('marks'), pick = <T>(v: unknown, ok: (k: string, x: unknown) => T | null) => Object.fromEntries(Object.entries(obj(v) ? v : {}).map(([k, x]) => [k, ok(k, x)] as const).filter((e): e is [string, T & {}] => e[1] !== null))
  const bm = pick(R.marks, (k, x) => x && REF.test(k) ? true as const : null)
  const tags = pick(R.vtags, (k, x) => { const l = Array.isArray(x) ? x.filter((t): t is string => typeof t === 'string' && /^(c:[a-z]+|t:.+)$/.test(t)) : []; return l.length && REF.test(k) ? l : null })
  const names = pick(R.hlNames, (k, x) => typeof x === 'string' && x.trim() && COLORS.includes(k) ? x.slice(0, 30) : null)
  const list = (Array.isArray(R.tagList) ? R.tagList : []).filter((t): t is string => typeof t === 'string' && !!t.trim()), fav = Array.isArray(R.hlFav) ? R.hlFav.filter((c): c is string => COLORS.includes(c as string)).slice(0, 5) : []
  const n = { bm: Object.keys(bm).filter(k => !(k in m.bm)).length, tags: Object.keys(tags).filter(k => !(k in m.tags)).length }
  const next: Marks = { bm: { ...bm, ...m.bm }, tags: { ...tags, ...m.tags }, names: { ...names, ...m.names }, list: [...m.list, ...list.filter((t, i) => !m.list.some(x => low(x) === low(t)) && list.findIndex(x => low(x) === low(t)) === i)], fav: m.fav ?? (fav.length ? fav : null) }
  if (JSON.stringify(next) === JSON.stringify(m)) return { ...n, ok: true }
  put('marks', next); return { ...n, ok: !saveFailed() }
}

// Before this menu there was no place for bookmarks and tags: a backup's were kept aside for the everyday app (backup/index.ts). Once, they come in from there
const ASIDE = `verbo-${'read'}` // a name inside a backup, never one on this phone
let asked: Promise<void> | null = null
export const adopt = () => asked ??= (async () => {
  if (small('marks-in') !== null) return
  try {
    let R: Record<string, unknown> | null = null
    await step<void>('readonly', t => { t.objectStore('meta').get('aside').onsuccess = e => { const x = (e.target as IDBRequest<{ local?: Record<string, string> } | undefined>).result; try { const r = JSON.parse(x?.local?.[ASIDE] ?? 'null'); if (obj(r)) R = r } catch { /* nothing to read */ } } })
    if (R && INWARD.some(k => k in R!) && inward(R).ok) small('marks-in', '1')
  } catch { asked = null /* next time */ }
})()
