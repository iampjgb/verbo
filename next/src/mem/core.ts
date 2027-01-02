import { BOOKS, bookName, gap, textFile, verName, verses } from '../lib/bible'
import { isBad, retry, want } from '../lib/data'
import { get, put, saveFailed, useStore } from '../lib/store'
import { iso } from '../lib/today'
import { toast } from '../ui/toast'

// Memory verses. Home and the reader use this file at the start, so it holds only the list and its rules (mm… in the live app).
// The same shape as the live app's list. b: the English book name; s: steps done (0 to 6); due and last: days, 2026-12-30; tx: the words, so practice never waits for a Bible
export type Verse = { id: string; b: string; c: number; v: number; v2: number; ver: string; tx: string; at: number; s: number; due: string; last: string; up: number }
export type Span = { b: string; c: number; v: number; v2: number }
// n: times (0 is on and on), r: speed, q: quiet time to repeat, vo: the voice chosen for each Bible
export type Opts = { au: { n: number; r: number }; lr: { q: number; n: number; r: number }; vo: Record<string, string> }

export const at = (b: string) => BOOKS.findIndex(x => x[0] === b)
const good = (x: Verse) => !!x && !!x.id && at(x.b) >= 0 && !!x.c && !!x.v && typeof x.tx === 'string' && !!x.tx
let from: unknown, clean: Verse[] = []
export function list(raw = get('mem').list): Verse[] { if (raw !== from) { from = raw; clean = Array.isArray(raw) ? raw.filter(good) : [] } return clean }
export const useVerses = () => list(useStore('mem').list)
// false when it couldn't be kept: the list is then as it was
export function save(l: Verse[]): boolean {
  const was = get('mem'); put('mem', { list: l }); if (!saveFailed()) return true
  put('mem', was); toast('Could not save. Your phone may be full.'); return false
}

export const day = (n: number) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return iso(d) }
export const inDays = (k: string) => { const [y, m, d] = k.split('-').map(Number), t = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5) }
export const when = (n: number) => n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`
export const minutes = (n: number) => { const m = Math.max(1, Math.round(n * .7)); return `About ${m} ${m === 1 ? 'minute' : 'minutes'}` }
export const steps = (x: Verse) => Math.min(6, x.s || 0)
export const stepText = (x: Verse) => steps(x) >= 6 ? 'Known by heart' : `${steps(x)} of 6 steps to known by heart`
export const spanName = (x: Span, ver: string) => `${bookName(at(x.b), ver)} ${x.c}:${x.v}${x.v2 > x.v ? '–' + x.v2 : ''}`
export const name = (x: Verse) => spanName(x, x.ver)
export const find = (l: Verse[], x: Span, ver: string) => l.find(y => y.b === x.b && y.c === x.c && y.v === x.v && y.v2 === x.v2 && y.ver === ver)

export const soonest = (a: Verse, b: Verse) => a.due < b.due ? -1 : a.due > b.due ? 1 : (a.at || 0) - (b.at || 0)
// at most 10 a day, the longest waiting first; one marked Forgot stays until it is remembered
export function dueToday(l: Verse[]): Verse[] { const t = iso(), done = l.filter(x => x.last === t && x.due > t).length; return l.filter(x => x.due <= t).sort(soonest).slice(0, Math.max(0, 10 - done)) }
export const NEXT = [1, 3, 7, 14, 30, 60] // days until the next review, by steps done
export type Mark = 0 | 1 | 2 // Forgot, Almost, Got it
export function rated(x: Verse, k: Mark): Verse {
  const t = iso(), early = x.due > t, n = { ...x, last: t, up: Date.now() }
  if (k === 0) { n.s = 0; n.due = t } else if (k === 1) n.due = day(1); else if (!early) { n.due = day(NEXT[Math.min(x.s || 0, 5)]); n.s = Math.min(6, (x.s || 0) + 1) }
  return n
}
// how a verse begins its practice: read, blanks, first letters, by heart
export const stage = (x?: Verse) => !x || !x.s ? 0 : x.s < 3 ? 1 : x.s < 4 ? 2 : 3

export const words = (ver: string, x: Span) => (verses(ver, at(x.b), x.c) ?? []).slice(x.v - 1, x.v2).filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
export async function fetchBook(ver: string, b: string): Promise<boolean> { const f = textFile(ver, at(b)); if (isBad(f)) retry(f); await want(f); return !isBad(f) }

// true when the verse is in the list afterwards
export async function add(x: Span, ver: string): Promise<boolean> {
  if (x.v2 - x.v > 9) { toast('Pick up to 10 verses at a time'); return false }
  const was = find(list(), x, ver); if (was) { toast(`${name(was)} is already in your memory verses`); return true }
  if (!await fetchBook(ver, x.b)) { toast('Could not get this verse. Check your internet, then try again.'); return false }
  const tx = words(ver, x); if (!tx) { toast(gap(ver, verses(ver, at(x.b), x.c) ?? [], x.v - 1)); return false }
  if (find(list(), x, ver)) return true // added in another window, or by a second tap
  const n: Verse = { id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), b: x.b, c: x.c, v: x.v, v2: x.v2, ver, tx, at: Date.now(), s: 0, due: iso(), last: '', up: Date.now() }
  if (!save([...list(), n])) return false
  toast(`Added ${name(n)} to your memory verses`, { label: 'Undo', go: () => { save(list().filter(y => y.id !== n.id)) } }); return true
}
export function remove(x: Verse) {
  if (!save(list().filter(y => y.id !== x.id))) return
  toast(`Removed ${name(x)} from your memory verses`, { label: 'Undo', go: () => { if (!list().some(y => y.id === x.id)) save([...list(), x]) } })
}
// the same verse in another Bible: it keeps its place in the review days, and the change can be undone. true when the verse changed
export async function inBible(x: Verse, ver: string): Promise<boolean> {
  if (x.ver === ver) return false
  const N = verName(ver), r = name(x)
  if (find(list(), x, ver)) { toast(`${r} is already in your memory verses in the ${N}`); return false }
  if (!await fetchBook(ver, x.b)) { toast(`Could not open the ${N} here. Connect to the internet once.`); return false }
  const tx = words(ver, x); if (!tx) { toast(gap(ver, verses(ver, at(x.b), x.c) ?? [], x.v - 1)); return false }
  if (find(list(), x, ver)) return false
  const swap = (v: string, t: string) => save(list().map(y => y.id === x.id ? { ...y, ver: v, tx: t, up: Date.now() } : y))
  if (!swap(ver, tx)) return false
  toast(`Changed to ${N.replace(/^(King|World|Berean)/, 'the $1')}`, { label: 'Undo', go: () => { if (!find(list(), x, x.ver)) swap(x.ver, x.tx) } }); return true
}
