import { gone } from '../lib/gone'
import { useSyncExternalStore } from 'react'

// A person's own books, in a database of their own. A book, its text, its pictures and the file it came from are saved in one step: all of it, or nothing.
export const DB = 'vnext-books'
export type Kind = 'Books' | 'Documents'
export type Pdf = { n: number; rat: number[]; scan: boolean; sec: number[] } // pages, the shape of each, whether they are only pictures, the section each is in
export type Book = { id: string; title: string; author: string; kind: Kind; sub: string; desc: string; tag: string; fname: string; fsize: number; fsha: string | null; cover: string | null; at: number; use: number; pdf?: Pdf; pp?: number; view?: 'page' | 'text' }
export type Sec = { t: string; html: string | null; p0?: number } // html: null when there is nothing in this part of the file
export type Toc = { t: string; sec: number; id: string; lvl: number }[]
export type Text = { id: string; secs: Sec[]; toc: Toc }
type Raw = { buf: ArrayBuffer; type: string } // for phones that can't store a file as it is
export type Pic = Blob | string // a drawing (SVG) is kept as a data: address, which never opens as a page of the app
export type Whole = { book: Book; text: Text; pics: Pic[]; file: Blob }

let opening: Promise<IDBDatabase> | null = null
function db() {
  if (gone()) return Promise.reject(new Error('Verbo was erased in another window')) // lib/gone.ts
  return opening ??= new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('books', { keyPath: 'id' }); d.createObjectStore('text', { keyPath: 'id' }); d.createObjectStore('pics'); d.createObjectStore('files') }
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); opening = null }; r.result.onclose = () => { opening = null }; ok(r.result) }
    r.onerror = () => { opening = null; no(r.error) }
  })
}
async function step<T>(mode: IDBTransactionMode, stores: string[], f: (t: IDBTransaction, give: (v: T) => void) => void): Promise<T> {
  const t = (await db()).transaction(stores, mode, { durability: 'strict' })
  return new Promise((ok, no) => { let v: T; t.oncomplete = () => ok(v); t.onabort = t.onerror = () => no(t.error ?? new Error('not saved')); try { f(t, x => { v = x }) } catch (e) { try { t.abort() } catch { /* already stopped */ } no(e) } })
}
const ALL = ['books', 'text', 'pics', 'files'], of = (id: string) => IDBKeyRange.bound(id + '/', id + '0')

let list: Book[] | null = null, failed = false, asked = false
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f()), sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
const wire = 'BroadcastChannel' in window ? new BroadcastChannel('vnext-books') : null
wire?.addEventListener('message', () => void load())
const said = () => wire?.postMessage(1)
export async function load() {
  try { list = (await step<Book[]>('readonly', ['books'], (t, give) => { const q = t.objectStore('books').getAll(); q.onsuccess = () => give(q.result) })).sort((a, b) => b.at - a.at); failed = false } catch { failed = true }
  tell()
}
// null while it loads
export function useBooks(): { books: Book[] | null; failed: boolean } {
  const l = useSyncExternalStore(sub, () => failed ? 'x' : list)
  if (!asked) { asked = true; queueMicrotask(() => void load()) }
  return { books: l === 'x' ? null : l as Book[] | null, failed }
}
export const all = async () => { if (!list) await load(); return list ?? [] }

export const full = (e: unknown) => (e as Error)?.name === 'QuotaExceededError' || /quota|space/i.test(String((e as Error)?.message ?? ''))
export async function save(w: Whole) {
  const go = (pics: (Pic | Raw)[], file: Blob | Raw) => step<void>('readwrite', ALL, t => {
    t.objectStore('pics').delete(of(w.book.id)); t.objectStore('text').put(w.text); t.objectStore('files').put(file, w.book.id)
    pics.forEach((p, i) => t.objectStore('pics').put(p, `${w.book.id}/${i}`)); t.objectStore('books').put(w.book)
  })
  try { await go(w.pics, w.file) } catch (e) {
    if (full(e)) throw e
    const raw = async (b: Blob): Promise<Raw> => ({ buf: await b.arrayBuffer(), type: b.type })
    await go(await Promise.all(w.pics.map(p => typeof p === 'string' ? p : raw(p))), await raw(w.file))
  }
  list = [w.book, ...(list ?? []).filter(x => x.id !== w.book.id)].sort((a, b) => b.at - a.at); tell(); said()
}
const blob = (x: Blob | Raw | undefined) => x && 'buf' in x ? new Blob([x.buf], { type: x.type }) : x
export async function read(id: string): Promise<{ text: Text; pics: Pic[] } | null> {
  let text: Text | undefined; const pics: Pic[] = []
  await step<void>('readonly', ['text', 'pics'], t => {
    t.objectStore('text').get(id).onsuccess = e => { text = (e.target as IDBRequest<Text | undefined>).result }
    t.objectStore('pics').openCursor(of(id)).onsuccess = e => { const c = (e.target as IDBRequest<IDBCursorWithValue | null>).result; if (!c) return; pics[+String(c.key).split('/')[1]] = typeof c.value === 'string' ? c.value : blob(c.value)!; c.continue() }
  })
  return text ? { text, pics } : null
}
export const file = async (id: string) => blob(await step<Blob | Raw | undefined>('readonly', ['files'], (t, give) => { const q = t.objectStore('files').get(id); q.onsuccess = () => give(q.result) }))
// the phone can clear what a page saved: the book is on the shelf, but its text is gone
export const lost = (id: string) => step<boolean>('readonly', ['text', 'files'], (t, give) => { const a = t.objectStore('text').getKey(id), b = t.objectStore('files').getKey(id); b.onsuccess = () => give(a.result === undefined || b.result === undefined) })
export async function change(id: string, x: Partial<Book>) {
  await step<void>('readwrite', ['books'], t => { const s = t.objectStore('books'), q = s.get(id); q.onsuccess = () => { if (q.result) s.put({ ...q.result, ...x }) } })
  list = (list ?? []).map(b => b.id === id ? { ...b, ...x } : b); tell(); said()
}
export async function remove(id: string) {
  await step<void>('readwrite', ALL, t => { for (const s of ['books', 'text', 'files']) t.objectStore(s).delete(id); t.objectStore('pics').delete(of(id)) })
  list = (list ?? []).filter(b => b.id !== id); tell(); said()
}
export const wipe = () => new Promise<void>(ok => { void opening?.then(d => d.close(), () => {}); opening = null; list = null; asked = false; const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = () => ok() })
