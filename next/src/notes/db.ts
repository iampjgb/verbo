import { useSyncExternalStore } from 'react'
import { clean, text } from './plain'

// The trial's own database. The live app's is called verbo-lib and is never opened here.
export const DB = 'vnext-lib'
export type Note = { id: string; title: string; body: string; html?: string; ref?: string; book?: string; kind?: string; method?: string; tags?: string[]; date?: number; createdAt?: number; updatedAt?: number; autoTitle?: boolean; quote?: string; [k: string]: unknown }
// base: the time in the backup this note came from (0: made here), so it's known whether it was changed here since. gone: deleted here
export type Row = { id: string; n: Note; base: number; gone?: number }
export type Stored = Blob | { strokes: unknown[] }

let opening: Promise<IDBDatabase> | null = null
function db() {
  return opening ??= new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => { r.result.createObjectStore('notes', { keyPath: 'id' }); r.result.createObjectStore('files') }
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); opening = null }; ok(r.result) }
    r.onerror = () => { opening = null; no(r.error) }
  })
}
// everything inside one step: all of it is saved, or nothing
async function step<T>(mode: IDBTransactionMode, f: (t: IDBTransaction, give: (v: T) => void) => void): Promise<T> {
  const t = (await db()).transaction(['notes', 'files'], mode)
  return new Promise((ok, no) => { let v: T; t.oncomplete = () => ok(v); t.onabort = t.onerror = () => no(t.error); try { f(t, x => { v = x }) } catch (e) { t.abort(); no(e) } })
}

let rows: Row[] | null = null, asked = false, failed = false
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f())
const wire = 'BroadcastChannel' in window ? new BroadcastChannel('vnext-notes') : null
wire?.addEventListener('message', () => void load())
const said = () => wire?.postMessage(1)

export async function load() {
  try {
    const l = await step<Row[]>('readonly', (t, give) => { const q = t.objectStore('notes').getAll(); q.onsuccess = () => give(q.result) })
    rows = l; failed = false
    for (const d of drafts()) { // words typed just before the app was closed
      const had = l.find(r => r.id === d.n.id)
      if (!had || (d.n.updatedAt ?? 0) > (had.n.updatedAt ?? 0)) await save(d.n, had?.n.updatedAt); else drop(d.n.id)
    }
  } catch { failed = true }
  tell()
}
export function useNotes(): { rows: Row[] | null; failed: boolean } {
  const r = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => failed ? 'x' : rows)
  if (!asked) { asked = true; queueMicrotask(() => void load()) }
  return { rows: r === 'x' ? null : r as Row[] | null, failed }
}

const DR = 'vnext-draft-'
const drop = (id: string) => { try { localStorage.removeItem(DR + id) } catch { /* nothing to remove */ } }
export function draft(n: Note) { try { localStorage.setItem(DR + n.id, JSON.stringify({ n })) } catch { /* the database is the real copy */ } }
function drafts(): { n: Note }[] { const o: { n: Note }[] = []; for (const k of Object.keys(localStorage)) if (k.startsWith(DR)) try { const d = JSON.parse(localStorage.getItem(k)!); if (d?.n?.id) o.push(d) } catch { /* unreadable */ } return o }

const put = (r: Row) => { rows = [r, ...(rows ?? []).filter(x => x.id !== r.id)]; tell() }
// was: the time of the version this one was made from. When another window saved a different one meanwhile, that one stays and this becomes a copy
export async function save(n: Note, was?: number): Promise<string> {
  const r = await step<Row>('readwrite', (t, give) => {
    const s = t.objectStore('notes'), q = s.get(n.id)
    q.onsuccess = () => {
      const had = q.result as Row | undefined, clash = had && !had.gone && had.n.updatedAt !== was
      const row: Row = clash ? { id: n.id + '-c' + (n.updatedAt ?? 0).toString(36), n: { ...n, id: n.id + '-c' + (n.updatedAt ?? 0).toString(36), title: n.title + ' (copy)' }, base: 0 } : { id: n.id, n, base: had?.base ?? 0 }
      s.put(row); give(row)
    }
  })
  drop(n.id); put(r); said()
  return r.id
}
export async function bin(id: string, gone: number | undefined) {
  const r = await step<Row | undefined>('readwrite', (t, give) => { const s = t.objectStore('notes'), q = s.get(id); q.onsuccess = () => { if (!q.result) return; const x = { ...q.result } as Row; if (gone) x.gone = gone; else delete x.gone; s.put(x); give(x) } })
  drop(id); if (r) put(r); said()
}
export const file = (id: string) => step<Stored | undefined>('readonly', (t, give) => { const q = t.objectStore('files').get(id); q.onsuccess = () => give(q.result) })
export const wipe = () => new Promise<void>(ok => { void opening?.then(d => d.close()); opening = null; for (const k of Object.keys(localStorage)) if (k.startsWith(DR)) localStorage.removeItem(k); const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = () => ok() })

export type Brought = { added: number; newer: number; same: number; kept: number; files: number }
export async function bring(notes: Note[], files: Map<string, Stored>): Promise<Brought> {
  const out = { added: 0, newer: 0, same: 0, kept: 0, files: files.size }
  await step<void>('readwrite', t => {
    const s = t.objectStore('notes'), f = t.objectStore('files')
    for (const [id, b] of files) f.put(b, id)
    for (const m of notes) {
      const n = { ...m, id: String(m.id), html: m.html === undefined ? undefined : clean(m.html) }, at = n.updatedAt ?? n.createdAt ?? 0, q = s.get(n.id)
      if (n.html === undefined) delete n.html
      q.onsuccess = () => {
        const had = q.result as Row | undefined, mine = had?.n.updatedAt ?? 0
        if (!had) { s.put({ id: n.id, n, base: at }); out.added++ }
        else if (mine === at) out.same++
        else if (mine === had.base) { if (at > mine) { s.put({ id: n.id, n, base: at }); out.newer++ } else out.same++ }
        else { // changed here since it was brought in: that work stays, and a newer one from the backup comes beside it
          out.kept++
          if (at > had.base) { const id = n.id + '-b' + at.toString(36); s.put({ id, n: { ...n, id, title: n.title + ' (from the backup)' }, base: 0 }) }
        }
      }
    }
  })
  await load(); said()
  return out
}

export const isDev = (n: Note) => n.kind === 'dev' || (!n.kind && !n.work && !n.ref)
export const when = (n: Note) => n.date ?? n.createdAt ?? n.updatedAt ?? 0
export const newId = () => 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)
export const fresh = (x: Partial<Note> = {}): Note => ({ id: newId(), title: '', body: '', html: '', ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], when: 'Just now', ...x })
// a note as the live app saves it: its words, and a title from the first line when it has none of its own
export function finish(n: Note, title: string, html: string, now = Date.now()): Note {
  const body = text(html), t = title.trim()
  return { ...n, title: t || body.split('\n')[0].slice(0, 60) || (/\bnink\b/.test(html) ? 'Handwritten note' : 'Untitled note'), autoTitle: !t, html, body, when: 'Just now', updatedAt: Math.max(now, (n.updatedAt ?? 0) + 1), createdAt: n.createdAt || now }
}
export const blank = (title: string, html: string) => !title.trim() && !text(html) && !/<(hr|figure|img|svg)/i.test(html)
