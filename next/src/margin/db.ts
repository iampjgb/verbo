import { useSyncExternalStore } from 'react'
import { small } from '../lib/store'
import { step } from '../notes/db'
import { check, files, join, marks, type Rec } from './core'

// The Margin Bible's chapters live in the trial's own database (vnext-lib), store meta, under the live app's own names: 'mb/<version>/<look>/<book>/<chapter>'.
// Their pictures and files are in the store files under 'mbf…'. The live app's database is never opened here.
const LO = IDBKeyRange.bound('mb/', 'mb0')
const subs = new Set<() => void>(); let n = 0
const tell = () => { n++; subs.forEach(f => f()) }
const wire = 'BroadcastChannel' in window ? new BroadcastChannel('vnext-mb') : null
wire?.addEventListener('message', () => tell())
// a number that changes whenever any chapter is saved, here or in another window
export const useMb = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => n)

export const keys = () => step<string[]>('readonly', (t, give) => { t.objectStore('meta').getAllKeys(LO).onsuccess = e => give((e.target as IDBRequest<IDBValidKey[]>).result.map(String)) })
export const read = (k: string) => step<Rec | null>('readonly', (t, give) => { t.objectStore('meta').get(k).onsuccess = e => give(check((e.target as IDBRequest<unknown>).result)) })
export async function all(): Promise<Record<string, Rec>> {
  const o: Record<string, Rec> = {}
  await step<void>('readonly', t => { const s = t.objectStore('meta'), q = s.getAllKeys(LO), v = s.getAll(LO); q.onsuccess = () => { v.onsuccess = () => { q.result.forEach((k, i) => { const r = check(v.result[i]); if (r) o[String(k)] = r }) } } })
  return o
}
// a chapter with nothing on it is removed
export async function save(k: string, r: Rec) {
  const keep = marks(r) || Object.keys(r.gone).length
  await step<void>('readwrite', t => { const s = t.objectStore('meta'); if (keep) s.put(JSON.parse(JSON.stringify({ ...r, at: Date.now() })), k); else s.delete(k) })
  wire?.postMessage(1); tell()
}
// records from the live app or a backup join the ones here, with their files, in one step. Returns how many chapters gained marks
export async function bringIn(recs: Record<string, Rec>, got: Map<string, Blob> = new Map()): Promise<number> {
  const ks = Object.keys(recs); if (!ks.length) return 0
  let added = 0
  await step<void>('readwrite', t => {
    const s = t.objectStore('meta'), f = t.objectStore('files')
    for (const k of ks) {
      const q = s.get(k)
      q.onsuccess = () => {
        const here = check(q.result), J = join(here, recs[k])
        // a file the chapter shows comes in when it isn't here yet, even when the chapter itself is unchanged
        for (const id of files(J)) { const b = got.get(id); if (b) { const h = f.getKey(id); h.onsuccess = () => { if (h.result === undefined) f.put(b, id) } } }
        if (q.result !== undefined && !here) return // a damaged chapter here is left as it is, never written over
        if (JSON.stringify(here) === JSON.stringify(J)) return
        s.put(J, k); added++
      }
    }
  })
  wire?.postMessage(1); tell()
  return added
}
// for a backup: every chapter and the files it shows
export async function out(): Promise<{ mb: Record<string, Rec>; files: Map<string, Blob> }> {
  const mb = await all(), want = [...new Set(Object.values(mb).flatMap(files))], got = new Map<string, Blob>()
  if (want.length) await step<void>('readonly', t => { const f = t.objectStore('files'); for (const id of want) f.get(id).onsuccess = e => { const b = (e.target as IDBRequest<unknown>).result; if (b instanceof Blob) got.set(id, b) } })
  return { mb, files: got }
}
// a copy of every chapter before a move from the live app, and putting it back
export const snapMb = () => all()
export async function unsnapMb(was: Record<string, Rec>) {
  const now = await keys()
  await step<void>('readwrite', t => { const s = t.objectStore('meta'); for (const k of now) if (!(k in was)) s.delete(k); for (const [k, r] of Object.entries(was)) s.put(r, k) })
  wire?.postMessage(1); tell()
}

// the reader's choices for the Margin Bible (vnext-mb), in the live app's names where it has them
export type Pens = { tool: 'pen' | 'hl' | 'ul' | 'er' | 'hand' | 'sel'; col: { pen: string; hl: string; ul: string }; wi: { pen: number; hl: number; ul: number } }
// f, fs, ls: the font, size and line spacing of a new page (the live app's names). shape: the pen draws this shape. wavy: underlines are wavy. bp: the paper of a new blank page
export type MbPrefs = Pens & { side: 'left' | 'right' | 'both' | 'mid'; mw: number; ml?: number; mr?: number; paper: 'plain' | 'lines' | 'dots'; size: 's' | 'm' | 'l'; ver?: string; f: number; fs: number; ls: number; shape: string; wavy: 0 | 1; bp: 'plain' | 'lines' | 'dots'; lefty?: 0 | 1 } // lefty: I write with my left hand
export const FIRST: MbPrefs = { side: 'right', mw: 128, paper: 'plain', size: 'm', f: 0, fs: 17, ls: 162, shape: '', wavy: 0, bp: 'lines', tool: 'pen', col: { pen: 'blue', hl: 'yellow', ul: 'red' }, wi: { pen: 1, hl: 1, ul: 1 } }
export function prefs(): MbPrefs {
  try { const o = JSON.parse(small('mb') ?? 'null'); if (o && typeof o === 'object') return tidy(o) } catch { /* the first values */ }
  return FIRST
}
export const setPrefs = (o: Partial<MbPrefs>) => { const p = { ...prefs(), ...o }; small('mb', JSON.stringify(p)); return p }
// the live app's choices, cleaned: only what this page knows
export function tidy(o: Record<string, unknown>): MbPrefs {
  const P = { ...FIRST, col: { ...FIRST.col }, wi: { ...FIRST.wi } }
  if (typeof o.side === 'string' && /^(left|right|both|mid)$/.test(o.side)) P.side = o.side as MbPrefs['side']
  for (const k of ['mw', 'ml', 'mr'] as const) if (typeof o[k] === 'number' && isFinite(o[k] as number)) P[k] = Math.round(Math.max(60, Math.min(330, o[k] as number)))
  if (typeof o.paper === 'string' && /^(plain|lines|dots)$/.test(o.paper)) P.paper = o.paper as MbPrefs['paper']
  if (typeof o.size === 'string' && /^[sml]$/.test(o.size)) { P.size = o.size as MbPrefs['size']; P.fs = ({ s: 15, m: 17, l: 20 })[P.size] }
  if (typeof o.f === 'number' && o.f >= 0 && o.f <= 9) P.f = Math.round(o.f)
  if (typeof o.fs === 'number' && o.fs >= 12 && o.fs <= 30) P.fs = Math.round(o.fs)
  if (typeof o.ls === 'number' && o.ls >= 120 && o.ls <= 260) P.ls = Math.round(o.ls)
  if (typeof o.shape === 'string' && /^(line|arrow|box|circle|brack|dbl|tri)$/.test(o.shape)) P.shape = o.shape
  if (o.wavy) P.wavy = 1
  if (o.lefty) P.lefty = 1
  if (typeof o.bp === 'string' && /^(plain|lines|dots)$/.test(o.bp)) P.bp = o.bp as MbPrefs['bp']
  if (typeof o.tool === 'string' && /^(pen|hl|ul|er|hand|sel)$/.test(o.tool)) P.tool = o.tool as Pens['tool']
  const c = o.col as Record<string, unknown> | undefined, w = o.wi as Record<string, unknown> | undefined
  for (const t of ['pen', 'hl', 'ul'] as const) { if (c && typeof c[t] === 'string' && (c[t] as string).length < 12) P.col[t] = c[t] as string; if (w && (w[t] === 0 || w[t] === 1 || w[t] === 2)) P.wi[t] = w[t] as number }
  if (typeof o.ver === 'string' && /^[A-Z]{3}$/.test(o.ver)) P.ver = o.ver
  return P
}
// a picture, voice note or file shown on a page: its bytes in the trial's own file store
export const putFile = (id: string, b: Blob) => step<void>('readwrite', t => { t.objectStore('files').put(b, id) })
