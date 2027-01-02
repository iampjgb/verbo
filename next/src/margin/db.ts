import { useSyncExternalStore } from 'react'
import { small } from '../lib/store'
import { step } from '../notes/db'
import { check, files, join, KEY, marks, okColor, pensOf, WIDTHS, type Pen5, type Rec } from './core'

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

// ---- a margin taken out of a chapter (the live app's mbRemove, mbBack). It goes to Recently deleted for 30 days, as an entry of the live app's own shape
// (its ntrash: id 'mg…', a title, words to find it by, and mg: the chapters' records by name), kept here in meta under 'mgbin'. Only the trial's own records change
export type Gone = { id: string; title: string; ref: ''; body: string; html: ''; tags: never[]; mg: Record<string, Rec>; deletedAt: number }
export const BIN_DAYS = 30
const binSubs = new Set<() => void>(); let binN = 0
const binTell = () => { binN++; binSubs.forEach(f => f()) }
wire?.addEventListener('message', () => binTell())
export const useBinTick = () => useSyncExternalStore(f => { binSubs.add(f); return () => { binSubs.delete(f) } }, () => binN)
const cleanBin = (v: unknown): Gone[] => (Array.isArray(v) ? v : []).flatMap(e => {
  if (!e || typeof e !== 'object' || typeof e.id !== 'string' || !e.mg || typeof e.mg !== 'object') return []
  const mg: Record<string, Rec> = {}; for (const [k, r] of Object.entries(e.mg as Record<string, unknown>)) { if (!KEY.test(k)) continue; let c: Rec | null = null; try { c = check(r) } catch { /* left out */ } if (c) mg[k] = c }
  if (!Object.keys(mg).length) return []
  return [{ id: e.id.slice(0, 40), title: typeof e.title === 'string' ? e.title : 'Margin', ref: '', body: typeof e.body === 'string' ? e.body : '', html: '', tags: [], mg, deletedAt: +e.deletedAt || Date.now() } as Gone]
})
export const bin = () => step<Gone[]>('readonly', (t, give) => { t.objectStore('meta').get('mgbin').onsuccess = e => give(cleanBin((e.target as IDBRequest<unknown>).result)) })
// the chapters a card stands for: one older copy by its name, or every copy of a chapter in a version ('BSB/42/3')
const isFor = (id: string, k: string) => { if (id.startsWith('mb/')) return k === id; const x = k.split('/'); return x[1] + '/' + x[3] + '/' + x[4] === id }
// take the margin out: its records go into Recently deleted and leave the chapters, in one step, so nothing is lost on the way. Returns the entry, or null when there was nothing to take
export async function remove(id: string, title: string, words: (r: Rec, k: string) => string): Promise<Gone | null> {
  const got = await step<Gone | null>('readwrite', (t, give) => {
    const s = t.objectStore('meta'), q = s.getAllKeys(LO), v = s.getAll(LO), b = s.get('mgbin')
    give(null)
    b.onsuccess = () => { { // asked last, so the keys and records are in by now
      const mg: Record<string, Rec> = {}
      q.result.forEach((k0, i) => { const k = String(k0); if (!isFor(id, k)) return; const r = check(v.result[i]); if (r && marks(r)) mg[k] = r })
      const K = Object.keys(mg); if (!K.length) return
      const top = K.sort((a, z) => (mg[z].at ?? 0) - (mg[a].at ?? 0))[0]
      const e: Gone = { id: 'mg' + Date.now().toString(36), title: title + ' margin', ref: '', body: words(mg[top], top), html: '', tags: [], mg, deletedAt: Date.now() }
      s.put([e, ...cleanBin(b.result)], 'mgbin'); for (const k of K) s.delete(k); give(e)
    } }
  })
  if (got) { wire?.postMessage(1); tell(); binTell() }
  return got
}
// put it back: each record joins what was written in that chapter since, and the entry leaves Recently deleted
export async function unremove(id: string): Promise<boolean> {
  const ok = await step<boolean>('readwrite', (t, give) => {
    const s = t.objectStore('meta'), b = s.get('mgbin'); give(false)
    b.onsuccess = () => {
      const L = cleanBin(b.result), e = L.find(x => x.id === id); if (!e) return
      for (const [k, r] of Object.entries(e.mg)) { const q = s.get(k); q.onsuccess = () => { const here = check(q.result); if (q.result !== undefined && !here) return; s.put(here ? join(here, r) : r, k) } }
      s.put(L.filter(x => x.id !== id), 'mgbin'); give(true)
    }
  })
  if (ok) { wire?.postMessage(1); tell(); binTell() }
  return ok
}
// delete for good, and what is over 30 days old
export async function forget(ids: string[] | 'old') {
  await step<void>('readwrite', t => { const s = t.objectStore('meta'), b = s.get('mgbin'); b.onsuccess = () => { const L = cleanBin(b.result), keep = L.filter(x => ids === 'old' ? Date.now() - x.deletedAt < BIN_DAYS * 864e5 : !ids.includes(x.id)); if (keep.length !== L.length) s.put(keep, 'mgbin') } })
  wire?.postMessage(1); binTell()
}
// from a backup or the live app: entries not here yet come in (their pictures and files are brought in with the backup's other files)
export async function binIn(list: unknown): Promise<number> {
  const L = cleanBin(list).filter(x => Date.now() - x.deletedAt < BIN_DAYS * 864e5); if (!L.length) return 0
  const n = await step<number>('readwrite', (t, give) => { const s = t.objectStore('meta'), b = s.get('mgbin'); give(0); b.onsuccess = () => { const H = cleanBin(b.result), has = new Set(H.map(x => x.id)), add = L.filter(x => !has.has(x.id)); if (add.length) { s.put([...H, ...add].sort((a, z) => z.deletedAt - a.deletedAt), 'mgbin'); give(add.length) } } })
  if (n) { wire?.postMessage(1); binTell() }
  return n
}

// the reader's choices for the Margin Bible (vnext-mb), in the live app's names where it has them
export type Pens = { tool: 'pen' | 'hl' | 'ul' | 'er' | 'hand' | 'sel'; col: { pen: string; hl: string; ul: string }; wi: { pen: number; hl: number; ul: number } }
// f, fs, ls: the font, size and line spacing of a new page (the live app's names). shape: the pen draws this shape. wavy: underlines are wavy. bp: the paper of a new blank page
// the writing bar (the live app's names): pens, the five pens; pn, the one in hand; dk, where the bar is docked (dks on a phone held sideways); fold, folded away;
// even, no pressure from a pen; six, the six colors of each tool
export type Bar5 = { pens: Pen5[]; pn: number; dk?: 'b' | 't' | 'l' | 'r'; dks?: 'b' | 't' | 'l' | 'r'; fold: 0 | 1; even: 0 | 1; six: { pen?: string[]; hl?: string[]; ul?: string[] } }
export type MbPrefs = Pens & Bar5 & { side: 'left' | 'right' | 'both' | 'mid'; mw: number; ml?: number; mr?: number; paper: 'plain' | 'lines' | 'dots'; size: 's' | 'm' | 'l'; ver?: string; f: number; fs: number; ls: number; shape: string; wavy: 0 | 1; bp: 'plain' | 'lines' | 'dots'; lefty?: 0 | 1; bw?: number; bp4?: { w?: number; h?: number; x?: number; y?: number }; bf?: 0 | 1; fw1?: 0 | 1; pen?: 0 | 1 } // bf: Write big opens full height; fw1: its first word was said. lefty: I write with my left hand. bw: the width of Write big's box; bp4: where its strip stands
export const FIRST: MbPrefs = { side: 'right', mw: 128, paper: 'plain', size: 'm', f: 0, fs: 17, ls: 162, shape: '', wavy: 0, bp: 'lines', tool: 'pen', col: { pen: 'blue', hl: 'yellow', ul: 'red' }, wi: { pen: 1, hl: 1, ul: 1 }, pens: pensOf(null, { pen: 'blue', hl: 'yellow' }, { pen: 1, hl: 1 }), pn: 0, fold: 0, even: 0, six: {} }
export function prefs(): MbPrefs {
  try { const o = JSON.parse(small('mb') ?? 'null'); if (o && typeof o === 'object') return tidy(o) } catch { /* the first values */ }
  return FIRST
}
export const setPrefs = (o: Partial<MbPrefs>) => { const p = { ...prefs(), ...o }; small('mb', JSON.stringify(p)); return p }
// the pen or highlighter in hand is the tool for pen strokes (pen) or highlights (hl); its thickness is the pen's own, else the tool's from the three widths (the live app's pt, pw)
export const ptOf = (P: MbPrefs, i: number) => P.pens[i]?.k === 'hl' ? 'hl' : 'pen'
export function pw(P: MbPrefs, T: 'pen' | 'hl' | 'ul'): number { if (T !== 'ul' && ptOf(P, P.pn) === T) return P.pens[P.pn].w; return WIDTHS[T][P.wi[T] || 0] }
// the live app's choices, cleaned: only what this page knows
export function tidy(o: Record<string, unknown>): MbPrefs {
  const P: MbPrefs = { ...FIRST, col: { ...FIRST.col }, wi: { ...FIRST.wi }, six: {} }
  if (typeof o.side === 'string' && /^(left|right|both|mid)$/.test(o.side)) P.side = o.side as MbPrefs['side']
  for (const k of ['mw', 'ml', 'mr'] as const) if (typeof o[k] === 'number' && isFinite(o[k] as number)) P[k] = Math.round(Math.max(60, Math.min(330, o[k] as number)))
  if (typeof o.paper === 'string' && /^(plain|lines|dots)$/.test(o.paper)) P.paper = o.paper as MbPrefs['paper']
  if (typeof o.size === 'string' && /^[sml]$/.test(o.size)) { P.size = o.size as MbPrefs['size']; P.fs = ({ s: 15, m: 17, l: 20 })[P.size] }
  if (typeof o.f === 'number' && o.f >= 0 && o.f <= 9) P.f = Math.round(o.f)
  if (typeof o.fs === 'number' && o.fs >= 12 && o.fs <= 30) P.fs = Math.round(o.fs)
  if (typeof o.ls === 'number' && o.ls >= 120 && o.ls <= 260) P.ls = Math.round(o.ls)
  if (typeof o.shape === 'string' && /^(line|arrow|box|circle|brack|dbl|tri)$/.test(o.shape)) P.shape = o.shape
  if (o.wavy) P.wavy = 1
  if (o.bf) P.bf = 1; if (o.fw1) P.fw1 = 1; if (o.pen) P.pen = 1
  if (typeof o.bw === 'number' && o.bw >= 30 && o.bw <= 240) P.bw = Math.round(o.bw)
  const b4 = o.bp4 as Record<string, unknown> | undefined
  if (b4 && typeof b4 === 'object') { const q: NonNullable<MbPrefs['bp4']> = {}; for (const k of ['w', 'h'] as const) if (typeof b4[k] === 'number' && (b4[k] as number) > 0 && (b4[k] as number) < 4000) q[k] = Math.round(b4[k] as number); for (const k of ['x', 'y'] as const) if (typeof b4[k] === 'number' && (b4[k] as number) >= 0 && (b4[k] as number) <= 1) q[k] = b4[k] as number; if (Object.keys(q).length) P.bp4 = q }
  if (o.lefty) P.lefty = 1
  if (typeof o.bp === 'string' && /^(plain|lines|dots)$/.test(o.bp)) P.bp = o.bp as MbPrefs['bp']
  if (typeof o.tool === 'string' && /^(pen|hl|ul|er|hand|sel)$/.test(o.tool)) P.tool = o.tool as Pens['tool']
  const c = o.col as Record<string, unknown> | undefined, w = o.wi as Record<string, unknown> | undefined
  for (const t of ['pen', 'hl', 'ul'] as const) { if (c && typeof c[t] === 'string' && (c[t] as string).length < 12) P.col[t] = c[t] as string; if (w && (w[t] === 0 || w[t] === 1 || w[t] === 2)) P.wi[t] = w[t] as number }
  if (typeof o.ver === 'string' && /^[A-Z]{3}$/.test(o.ver)) P.ver = o.ver
  // the writing bar
  P.pens = pensOf(o.pens, P.col, P.wi)
  if (typeof o.pn === 'number' && o.pn >= 0 && o.pn < 5) P.pn = Math.floor(o.pn)
  for (const k of ['dk', 'dks'] as const) if (typeof o[k] === 'string' && /^[btlr]$/.test(o[k] as string)) P[k] = o[k] as Bar5['dk']
  if (o.fold) P.fold = 1; if (o.even) P.even = 1
  const six = o.six as Record<string, unknown> | undefined
  if (six && typeof six === 'object') for (const t of ['pen', 'hl', 'ul'] as const) if (Array.isArray(six[t])) P.six[t] = (six[t] as unknown[]).filter((c): c is string => okColor(c, t === 'hl')).slice(0, 6)
  return P
}
// a picture, voice note or file shown on a page: its bytes in the trial's own file store
export const putFile = (id: string, b: Blob) => step<void>('readwrite', t => { t.objectStore('files').put(b, id) })
