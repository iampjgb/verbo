import { gone } from '../lib/gone'
import { useSyncExternalStore } from 'react'
import { clean, doc, text } from './plain'

// The trial's own database. The live app's is called verbo-lib and is never opened here.
export const DB = 'vnext-lib'
export type Note = { id: string; title: string; body: string; html?: string; ref?: string; book?: string; kind?: string; method?: string; tags?: string[]; fold?: string | null; date?: number | null; createdAt?: number; updatedAt?: number; completedAt?: number; autoTitle?: boolean; quote?: string; [k: string]: unknown }
// base: the time in the backup this note came from (0: made here), so it's known whether it was changed here since. gone: deleted here. mv: put in another folder here
export type Row = { id: string; n: Note; base: number; gone?: number; mv?: number }
export type Stored = File | Blob | { strokes: unknown[] }
type Raw = { buf: ArrayBuffer; type: string; name: string } // for phones that can't store a file as it is
export type Folder = { id: string; n: string; p: string | null; [k: string]: unknown }
export type Tpl = { id: string; name: string; parts: { t: string; title?: string; hint?: string; n?: number; sub?: boolean }[]; show?: string; updated?: number }
export type Prefs = { pins?: string[]; hidden?: string[]; [k: string]: unknown }
export type Lib = { folders: Folder[]; tpls: Tpl[]; prefs: Prefs | null }
export const NID = /data-file="([^"]+)"/g
export const fids = (h?: string) => [...(h ?? '').matchAll(NID)].map(m => m[1])

let opening: Promise<IDBDatabase> | null = null
function db() {
  if (gone()) return Promise.reject(new Error('Verbo was erased in another window')) // lib/gone.ts
  return opening ??= new Promise((ok, no) => {
    const r = indexedDB.open(DB, 2)
    r.onupgradeneeded = () => { const d = r.result, has = (s: string) => d.objectStoreNames.contains(s); if (!has('notes')) d.createObjectStore('notes', { keyPath: 'id' }); if (!has('files')) d.createObjectStore('files'); if (!has('meta')) d.createObjectStore('meta') }
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); opening = null }; ok(r.result) }
    r.onerror = () => { opening = null; no(r.error) }
  })
}
// everything inside one step: all of it is saved, or nothing
export async function step<T>(mode: IDBTransactionMode, f: (t: IDBTransaction, give: (v: T) => void) => void): Promise<T> {
  const t = (await db()).transaction(['notes', 'files', 'meta'], mode)
  return new Promise((ok, no) => { let v: T; t.oncomplete = () => ok(v); t.onabort = t.onerror = () => no(t.error); try { f(t, x => { v = x }) } catch (e) { t.abort(); no(e) } })
}

let rows: Row[] | null = null, lib: Lib = { folders: [], tpls: [], prefs: null }, asked = false, failed = false
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f())
const wire = 'BroadcastChannel' in window ? new BroadcastChannel('vnext-notes') : null
wire?.addEventListener('message', () => void load())
const said = () => wire?.postMessage(1)

let swept = false
export async function load() {
  try {
    let l: Row[] = [], x: Lib = { folders: [], tpls: [], prefs: null }
    await step<void>('readonly', t => { t.objectStore('notes').getAll().onsuccess = e => { l = (e.target as IDBRequest<Row[]>).result }; t.objectStore('meta').get('lib').onsuccess = e => { x = { ...x, ...(e.target as IDBRequest<Lib | undefined>).result } } })
    rows = l; lib = x; failed = false; tell()
    for (const d of drafts()) { // words typed just before the app was closed
      const had = l.find(r => r.id === d.n.id)
      if (!had || (d.n.updatedAt ?? 0) > (had.n.updatedAt ?? 0)) await save(d.n, had?.n.updatedAt); else drop(d.n.id)
    }
    if (!swept) { swept = true; void sweep() }
  } catch { failed = true }
  tell()
}
export function useNotes(): { rows: Row[] | null; failed: boolean } {
  const r = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => failed ? 'x' : rows)
  if (!asked) { asked = true; queueMicrotask(() => void load()) }
  return { rows: r === 'x' ? null : r as Row[] | null, failed }
}

export const readLib = () => step<Lib>('readonly', (t, give) => { t.objectStore('meta').get('lib').onsuccess = e => give({ folders: [], tpls: [], prefs: null, ...(e.target as IDBRequest<Lib | undefined>).result }) })
export const useLib = () => { useNotes(); return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => lib) }
export const watch = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const allRows = () => rows ?? []

const DR = 'vnext-draft-'
const drop = (id: string) => { try { localStorage.removeItem(DR + id) } catch { /* nothing to remove */ } }
export function draft(n: Note) { if (gone()) return; try { localStorage.setItem(DR + n.id, JSON.stringify({ n })) } catch { /* the database is the real copy */ } }
function drafts(): { n: Note }[] { const o: { n: Note }[] = []; for (const k of Object.keys(localStorage)) if (k.startsWith(DR)) try { const d = JSON.parse(localStorage.getItem(k)!); if (d?.n?.id) o.push(d) } catch { /* unreadable */ } return o }

const put = (r: Row) => { rows = [r, ...(rows ?? []).filter(x => x.id !== r.id)]; tell() }
// Files a person just added wait here until the note that shows them is saved: both go in one step, so there is never one without the other
const held = new Map<string, Stored | Raw>()
export const hold = (id: string, b: Stored) => { held.set(id, b) }
const whole = (b: Stored | Raw | undefined): Stored | undefined => b && 'buf' in b ? new File([b.buf], b.name, { type: b.type }) : b
// was: the time of the version this one was made from. When another window saved a different one meanwhile, that one stays and this becomes a copy
export async function save(n: Note, was?: number): Promise<string> {
  const mine = fids(n.html).filter(id => held.has(id))
  const go = () => step<Row>('readwrite', (t, give) => {
    const s = t.objectStore('notes'), q = s.get(n.id)
    for (const id of mine) t.objectStore('files').put(held.get(id), id)
    q.onsuccess = () => {
      const had = q.result as Row | undefined, clash = had && !had.gone && had.n.updatedAt !== was, id = n.id + '-c' + (n.updatedAt ?? 0).toString(36)
      const row: Row = clash ? { id, n: { ...n, id, title: n.title + ' (copy)', autoTitle: false }, base: 0 } : { id: n.id, n, base: had?.base ?? 0, ...(had?.mv ? { mv: had.mv } : {}) }
      if (had) { if (had.n.fold) row.n = { ...row.n, fold: had.n.fold }; else { const { fold: _, ...x } = row.n; row.n = x as Note } } // folders change through move() only
      s.put(row); give(row)
    }
  })
  let r: Row
  try { r = await go() } catch (e) {
    if (!mine.length || (e as Error)?.name === 'QuotaExceededError') throw e
    for (const id of mine) { const b = held.get(id)!; if (b instanceof Blob) held.set(id, { buf: await b.arrayBuffer(), type: b.type, name: (b as File).name || '' }) }
    r = await go()
  }
  mine.forEach(id => held.delete(id)); drop(n.id); put(r); said()
  return r.id
}
export async function bin(id: string, gone: number | undefined) {
  const r = await step<Row | undefined>('readwrite', (t, give) => { const s = t.objectStore('notes'), q = s.get(id); q.onsuccess = () => { if (!q.result) return; const x = { ...q.result } as Row; if (gone) x.gone = gone; else delete x.gone; s.put(x); give(x) } })
  drop(id); if (r) put(r); said()
}
// for good: the notes, and their files when no other note shows them
export async function kill(ids: string[]) {
  await step<void>('readwrite', t => {
    const s = t.objectStore('notes'), q = s.getAll()
    q.onsuccess = () => { const all = q.result as Row[], live = new Set(all.filter(r => !ids.includes(r.id)).flatMap(r => fids(r.n.html))); for (const r of all) if (ids.includes(r.id)) { s.delete(r.id); for (const f of fids(r.n.html)) if (!live.has(f)) t.objectStore('files').delete(f) } }
  })
  ids.forEach(drop); rows = (rows ?? []).filter(r => !ids.includes(r.id)); tell(); said()
}
export const DAYS = 30
// once at every start: what was deleted over 30 days ago goes, and so do files that were taken out of their note over two days ago
async function sweep() {
  try {
    const old = (rows ?? []).filter(r => r.gone && Date.now() - r.gone >= DAYS * 864e5).map(r => r.id); if (old.length) await kill(old)
    await step<void>('readwrite', t => { const q = t.objectStore('notes').getAll(), k = t.objectStore('files').getAllKeys(); k.onsuccess = () => {
      const live = new Set([...(q.result as Row[]).map(r => r.n), ...drafts().map(d => d.n)].flatMap(n => fids(n.html)))
      for (const id of k.result as string[]) if (!live.has(id) && Date.now() - parseInt(/^nf([0-9a-z]{8})/.exec(id)?.[1] ?? 'zzzzzzzz', 36) > 2 * 864e5) t.objectStore('files').delete(id)
    } })
  } catch { /* next time */ }
}
const setLib = (f: (x: Lib) => Lib, more?: (t: IDBTransaction) => void) => step<Lib>('readwrite', (t, give) => { const m = t.objectStore('meta'), q = m.get('lib'); q.onsuccess = () => { const x = f({ folders: [], tpls: [], prefs: null, ...q.result }); m.put(x, 'lib'); give(x) }; more?.(t) }).then(x => { lib = x })
const inFold = (n: Note, to: string | null): Note => { const { fold: _, ...x } = n; return to ? { ...x, fold: to } as Note : x as Note }
export async function move(ids: string[], to: string | null) {
  const out = await step<Row[]>('readwrite', (t, give) => { const s = t.objectStore('notes'), l: Row[] = []; give(l); for (const id of ids) s.get(id).onsuccess = e => { const r = (e.target as IDBRequest<Row | undefined>).result; if (!r) return; const x = { ...r, n: inFold(r.n, to), mv: Math.max(Date.now(), (r.n.updatedAt ?? 0) + 1) }; s.put(x); l.push(x) } })
  const m = new Map(out.map(r => [r.id, r])); rows = (rows ?? []).map(r => m.get(r.id) ?? r); tell(); said()
}
export async function folders(f: (l: Folder[]) => Folder[]) { await setLib(x => ({ ...x, folders: f(x.folders) })); tell(); said() }
// your own templates, and which ones are pinned, hidden or used for new notes
export async function templates(f: (l: Tpl[]) => Tpl[]) { await setLib(x => ({ ...x, tpls: f(x.tpls) })); tell(); said() }
export async function tplPrefs(o: Prefs) { await setLib(x => ({ ...x, prefs: { ...x.prefs, ...o } })); tell(); said() }
export const file = async (id: string): Promise<Stored | undefined> => whole(held.get(id) ?? await step<Stored | Raw | undefined>('readonly', (t, give) => { const q = t.objectStore('files').get(id); q.onsuccess = () => give(q.result) }))
export const wipe = () => new Promise<void>(ok => { void opening?.then(d => d.close()); opening = null; for (const k of Object.keys(localStorage)) if (k.startsWith(DR)) localStorage.removeItem(k); const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = () => { const k = indexedDB.deleteDatabase('vnext-keep'); k.onsuccess = k.onerror = k.onblocked = () => ok() } }) // and the copies kept before a carry (live.ts)

async function same(a: Stored | undefined, b: Stored): Promise<boolean> {
  if (!a) return false; if (!(a instanceof Blob) || !(b instanceof Blob)) return !(a instanceof Blob) && !(b instanceof Blob) && JSON.stringify(a) === JSON.stringify(b)
  if (a.size !== b.size) return false
  for (let p = 0; p < a.size; p += 4194304) { const [x, y] = (await Promise.all([a.slice(p, p + 4194304).arrayBuffer(), b.slice(p, p + 4194304).arrayBuffer()])).map(v => new Uint8Array(v)); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false }
  return true
}
const hash = (t: string) => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36) }
const plain = (n: Note) => n.title + '\n' + (n.html ?? n.body).replace(NID, '')

export type Brought = { added: number; newer: number; same: number; kept: number; binned: number }
export async function bring(o: { notes: Note[]; bin?: Note[]; files: Map<string, Stored>; at?: string } & Partial<Lib>): Promise<Brought> {
  const out = { added: 0, newer: 0, same: 0, kept: 0, binned: 0 }
  // a file with the same name but other contents never takes the place of the one that is here: it gets a name of its own, the same one every time
  const names = new Map<string, string>(), files = new Map<string, Stored>()
  for (const [id, b] of o.files) {
    let to = id
    for (let i = 0; ; i++) { const had = await file(to); if (!had) { files.set(to, b); break } if (await same(had, b)) break; to = `${id}-b${hash(JSON.stringify(b instanceof Blob ? [b.size, b.type, (b as File).name] : b))}${i || ''}` }
    if (to !== id) names.set(id, to)
  }
  const fit = (m: Note): Note => { const n = { ...m, id: String(m.id) }; if (m.html === undefined) delete n.html; else n.html = clean(m.html).replace(NID, (_, id: string) => `data-file="${names.get(id) ?? id}"`); return n }
  await setLib(x => ({ // what is here wins, and what is missing is added
    folders: [...x.folders.map(f => { const y = o.folders?.find(q => q.id === f.id); return y ? { ...(y.cv ? { cv: y.cv } : {}), ...(y.bp ? { bp: y.bp } : {}), ...f } : f }), ...(o.folders ?? []).filter(f => !x.folders.some(q => q.id === f.id)).map(f => ({ ...f, p: f.p || null }))],
    tpls: [...x.tpls.map(t => { const y = o.tpls?.find(q => q.id === t.id); return y && (y.updated ?? 0) > (t.updated ?? 0) ? y : t }), ...(o.tpls ?? []).filter(t => !x.tpls.some(q => q.id === t.id))], prefs: o.prefs ?? x.prefs }), t => {
    const s = t.objectStore('notes'), f = t.objectStore('files')
    const put = (r: Row) => { s.put(r) }, bring = (n: Note) => { for (const id of fids(n.html)) { const b = files.get(id); if (b) f.put(b, id) } }
    const beside = (n: Note, id: string, title: string) => { s.get(id).onsuccess = e => { if (!(e.target as IDBRequest).result) { put({ id, n: { ...n, id, title, autoTitle: false }, base: 0 }); bring(n) } } } // once: a copy that is here already may have been worked on
    for (const m of o.notes) {
      const n = fit(m), at = n.updatedAt ?? n.createdAt ?? 0, q = s.get(n.id)
      q.onsuccess = () => {
        const had = q.result as Row | undefined, mine = had?.n.updatedAt ?? had?.n.createdAt ?? 0
        if (!had) { put({ id: n.id, n, base: at }); bring(n); out.added++ }
        else if (mine === had.base && at > mine) { const r: Row = { id: n.id, n, base: at }; if (had.mv && had.mv > at) { r.n = inFold(n, had.n.fold ?? null); r.mv = had.mv } put(r); bring(n); out.newer++ }
        else if (mine === had.base) { // the same version, or an older one. Its folder and any missing files still come in
          out.same++; bring(had.n)
          if (at === mine && !had.n.fold && n.fold && !had.mv) put({ ...had, n: { ...had.n, fold: n.fold } })
          if (at === mine && plain(n) !== plain(had.n)) beside(n, `${n.id}-b${hash(plain(n))}`, n.title + ' (from the backup)')
        } else { // changed here since it was brought in: that work stays, and a newer one from the backup comes beside it
          if (at === mine) { out.same++; return }
          out.kept++
          if (at > had.base) beside(n, n.id + '-b' + at.toString(36), n.title + ' (from the backup)')
        }
      }
    }
    const own = new Set(o.notes.map(m => String(m.id)))
    for (const m of o.bin ?? []) if (!own.has(String(m.id))) { const { deletedAt, ...x } = m, n = fit(x as Note), gone = +(deletedAt as number) || 0; if (Date.now() - gone >= DAYS * 864e5) continue; s.get(n.id).onsuccess = e => { if ((e.target as IDBRequest).result) return; put({ id: n.id, n, base: n.updatedAt ?? n.createdAt ?? 0, gone }); bring(n); out.binned++ } }
  })
  await load(); said()
  return out
}

export const isDev = (n: Note) => n.kind === 'dev' || (!n.kind && !n.work && !n.ref)
export const when = (n: Note) => n.date ?? n.createdAt ?? n.updatedAt ?? 0
export const newId = () => 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)
export const fresh = (x: Partial<Note> = {}): Note => ({ id: newId(), title: '', body: '', html: '', ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], when: 'Just now', ...x })
// the words a person added to handwriting
export const says = (h?: string) => h?.includes('data-say=') ? [...doc(h).querySelectorAll('figure[data-say]')].map(f => f.getAttribute('data-say')!.trim()).filter(Boolean).join(' ') : ''
// a note as the live app saves it: its words, and a title from the first line when it has none of its own
export function finish(n: Note, title: string, html: string, now = Date.now()): Note {
  const body = text(html), t = title.trim()
  return { ...n, title: t || (isDev(n) && n.ref && n.ref !== 'No passage' ? n.ref : '') || body.split('\n')[0].slice(0, 60) || says(html).slice(0, 60) || (/\bnink\b/.test(html) ? 'Handwritten note' : 'Untitled note'), autoTitle: !t, html, body, when: 'Just now', updatedAt: Math.max(now, (n.updatedAt ?? 0) + 1), createdAt: n.createdAt || now }
}
export const blank = (title: string, html: string, quote?: string) => !quote && !title.trim() && !text(html) && !/<(hr|figure|img|svg)/i.test(html)

// the whole of the trial's notes as they are, and putting them back exactly so (src/notes/live.ts keeps one before a carry)
export const snap = () => step<{ rows: Row[]; lib: Lib }>('readonly', (t, give) => { const q = t.objectStore('notes').getAll(), m = t.objectStore('meta').get('lib'); m.onsuccess = () => give({ rows: q.result as Row[], lib: { folders: [], tpls: [], prefs: null, ...m.result } }) })
export async function unsnap(s: { rows: Row[]; lib: Lib }) {
  await step<void>('readwrite', t => { const n = t.objectStore('notes'); n.clear(); for (const r of s.rows) n.put(r); t.objectStore('meta').put(s.lib, 'lib') })
  await load(); said()
}
// A file from another database, copied here as new bytes, one at a time, when nothing is here under its name yet.
// Chrome can't always read a big file again that was stored straight from one database into another, and a handle to a big file
// from another database can stop being readable: get() asks that database for it again before each try
export async function adopt(id: string, get: () => Promise<Blob | null>): Promise<Stored | undefined> {
  if (!await step<boolean>('readonly', (t, give) => { const q = t.objectStore('files').getKey(id); q.onsuccess = () => give(q.result !== undefined) })) {
    let x: File | null = null
    for (let i = 0; !x; i++) {
      const b = await get(); if (!b) return undefined
      try { x = new File([await b.arrayBuffer()], (b as File).name || 'file', { type: b.type }) } catch (e) { if (!/^Not(Readable|Found)Error$/.test((e as Error)?.name)) throw e; if (i >= 2) return undefined; await new Promise(r => setTimeout(r, 400 * (i + 1))) } // still unreadable: left where it is, and said
    }
    const f = x
    await step<void>('readwrite', t => { const s = t.objectStore('files'), q = s.getKey(id); q.onsuccess = () => { if (q.result === undefined) s.put(f, id) } })
  }
  return file(id)
}
