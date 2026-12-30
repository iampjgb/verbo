import { BOOKS } from '../lib/bible'
import { get, put, saveFailed, type Me, type Plan, type Prefs, type Remind, type Theme } from '../lib/store'
import type { Verse as MemVerse } from '../mem/core'
import { DAYS, allRows, load as loadNotes, readLib, step, type Folder, type Lib, type Note, type Row, type Stored, type Tpl } from '../notes/db'

// The menu's code is the live app's own (live/code.js). Here its names for what is saved are answered with what the trial saves:
// 'verbo-read' is the trial's highlights, place and reading choices, the notes come from the trial's notes, and so on.
// A name the trial has nothing for is kept under vnext-live., so a backup of the live app can come in and go out again whole. The live app's own data is never read or written.
const PRE = 'vnext-live.'
type Own = { get: () => string | null; set: (v: string) => void; del: () => void }
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const raw = (k: string) => localStorage.getItem(PRE + k)
const kept = () => { if (saveFailed()) throw new DOMException('Not enough space', 'QuotaExceededError') }
const set = (x: Partial<Prefs>) => { put('prefs', { ...get('prefs'), ...x }); kept() }

// what the reader keeps, by the live app's name for it and the trial's
export const SAME = { fs: 'fs', font: 'font', spacing: 'sp', vnums: 'nums', red: 'red', xrMarks: 'letters', pics: 'pics', mbPen: 'pen', nmLk: 'names', parLk: 'par', orig: 'orig' } as const
export const readState = () => { const p = get('prefs'), o: Record<string, unknown> = {}; for (const [a, b] of Object.entries(SAME)) o[a] = p[b]; return o }
let folders: string | null = null, inside: IDBTransaction | null = null // folders are in the database: a copy of them waits here, because these names are asked for without waiting
const READ = 'verbo-read'
const MAP: Record<string, Own> = {
  [READ]: {
    get() { const { b, c, v } = get('place'); let more = {}; try { more = JSON.parse(raw(READ) || '{}') } catch { /* unreadable */ } return JSON.stringify({ ...more, ...readState(), hl: get('hl'), book: BOOKS[b][0], ch: c, v }) },
    set(t) {
      const j = JSON.parse(t) as Record<string, unknown>, p: Record<string, unknown> = {}, { hl, book, ch, v, ...more } = j
      for (const [a, b] of Object.entries(SAME)) { if (typeof j[a] === typeof get('prefs')[b]) p[b] = j[a]; delete more[a] }
      set(p as Partial<Prefs>); if (obj(hl)) { put('hl', hl as Record<string, string>); kept() }
      const i = BOOKS.findIndex(x => x[0] === book); if (i >= 0 && +(ch as number) >= 1 && +(ch as number) <= BOOKS[i][1]) put('place', { b: i, c: +(ch as number), v: +(v as number) || 1 })
      localStorage.setItem(PRE + READ, JSON.stringify(more))
    },
    del() { put('hl', {}); localStorage.removeItem(PRE + READ) },
  },
  'verbo-me': { get: () => Object.keys(get('me')).length ? JSON.stringify(get('me')) : null, set: t => { put('me', JSON.parse(t) as Me); kept() }, del: () => put('me', {}) },
  'verbo-remind': { get: () => Object.keys(get('remind')).length ? JSON.stringify(get('remind')) : null, set: t => { put('remind', JSON.parse(t) as Remind); kept() }, del: () => put('remind', {}) },
  'verbo-theme': { get: () => get('prefs').theme, set: t => { if (['eink', 'paper', 'white', 'dark'].includes(t)) set({ theme: t as Theme }) }, del() {} },
  'verbo-reading-plans': { get: () => { const l = get('plans').list; return l.length ? JSON.stringify(l) : null }, set: t => { put('plans', { list: JSON.parse(t) as Plan[] }); kept() }, del: () => put('plans', { list: [] }) },
  'verbo-mem': { get: () => { const l = get('mem').list; return l.length ? JSON.stringify(l) : null }, set: t => { put('mem', { list: JSON.parse(t) as MemVerse[] }); kept() }, del: () => put('mem', { list: [] }) },
  'verbo-folders': { get: () => folders, set: t => { folders = t; const go = (tx: IDBTransaction) => { const m = tx.objectStore('meta'), q = m.get('lib'); q.onsuccess = () => m.put({ tpls: [], prefs: null, ...q.result, folders: (JSON.parse(t) as Folder[]).map(f => ({ ...f, p: f.p || null })) }, 'lib') }; if (inside) go(inside); else void step<void>('readwrite', go) }, del() { folders = null } },
}
export const readFolders = async () => { const l = (await readLib()).folders; folders = l.length ? JSON.stringify(l) : null }
const names = () => [...new Set([...Object.keys(MAP).filter(k => MAP[k].get() !== null), ...Object.keys(localStorage).filter(k => k.startsWith(PRE)).map(k => k.slice(PRE.length))])]
// what was put in is what comes out while nothing changed it: a restore that fails looks for exactly that before it puts the old one back
const last = new Map<string, [string, string | null]>()
const giveOf = (m: Own, k: string) => { const now = m.get(), l = last.get(k); return l && l[1] === now ? l[0] : now }
const store = (s: Storage, map: Record<string, Own>, list: () => string[]) => {
  const api = {
    getItem: (k: string) => map[k] ? giveOf(map[k], k) : s.getItem(PRE + k), setItem: (k: string, v: string) => { if (map[k]) { map[k].set(String(v)); last.set(k, [String(v), map[k].get()]) } else s.setItem(PRE + k, String(v)) },
    removeItem: (k: string) => { if (map[k]) map[k].del(); else s.removeItem(PRE + k) }, key: (i: number) => list()[i] ?? null, get length() { return list().length },
  }
  return new Proxy(api, { ownKeys: () => list(), getOwnPropertyDescriptor: (_, k) => typeof k === 'string' && list().includes(k) ? { enumerable: true, configurable: true, value: '' } : undefined }) as unknown as Storage
}
export const LS = store(localStorage, MAP, names)
export const SS = store(sessionStorage, {}, () => Object.keys(sessionStorage).filter(k => k.startsWith(PRE)).map(k => k.slice(PRE.length)))

// ---------- the live app's database, answered from the trial's notes. Its shelves: meta (lists under one name each), files, works
const at = (n: Note) => n.updatedAt ?? n.createdAt ?? 0
const outOf = (r: Row): Note => r.mv && r.mv > (r.n.updatedAt ?? 0) ? { ...r.n, updatedAt: r.mv } : r.n
type Shelf = 'meta' | 'files' | 'works'
const place = (st: Shelf, k: string): ['meta' | 'files', string] => st === 'files' ? ['files', k] : ['meta', (st === 'works' ? 'live:work/' : 'live:') + k]
const NOTES = ['notes', 'ntrash'], LIB = ['ntpls', 'ntplPrefs']
function look(t: IDBTransaction, st: Shelf, k: string, give: (v: unknown) => void) {
  if (st === 'meta' && NOTES.includes(k)) {
    t.objectStore('notes').getAll().onsuccess = e => {
      const l = (e.target as IDBRequest<Row[]>).result
      if (k === 'notes') return give(l.filter(r => !r.gone).map(outOf).sort((a, b) => at(b) - at(a)))
      t.objectStore('meta').get('live:margins').onsuccess = q => give([...l.filter(r => r.gone).map(r => ({ ...r.n, deletedAt: r.gone })), ...((q.target as IDBRequest<Note[] | undefined>).result ?? [])].sort((a, b) => +(b.deletedAt ?? 0) - +(a.deletedAt ?? 0)))
    }
  } else if (st === 'meta' && LIB.includes(k)) t.objectStore('meta').get('lib').onsuccess = e => { const x = (e.target as IDBRequest<Lib | undefined>).result; give(k === 'ntpls' ? x?.tpls?.length ? x.tpls : undefined : x?.prefs ?? undefined) }
  else { const [s, n] = place(st, k); t.objectStore(s).get(n).onsuccess = e => { const v = (e.target as IDBRequest).result; give(v && v.buf instanceof ArrayBuffer ? new File([v.buf], v.name || '', { type: v.type || '' }) : v) } }
}
function lay(t: IDBTransaction, st: Shelf, k: string, v: unknown, done: () => void) {
  const m = t.objectStore('meta')
  if (st === 'meta' && NOTES.includes(k)) {
    const s = t.objectStore('notes'), bin = k === 'ntrash', list = (Array.isArray(v) ? v : []) as Note[]
    s.getAll().onsuccess = e => {
      const had = new Map((e.target as IDBRequest<Row[]>).result.map(r => [r.id, r]))
      for (const x of list) {
        if (x.mg) continue
        const { deletedAt, ...y } = x, n = { ...y, id: String(x.id) } as Note, r = had.get(n.id)
        if (bin) { if (!r && Date.now() - +(deletedAt as number) < DAYS * 864e5) s.put({ id: n.id, n, base: at(n), gone: +(deletedAt as number) } satisfies Row); continue } // a note that is here is never put away by a backup
        if (r && !r.gone && JSON.stringify(outOf(r)) === JSON.stringify(n)) continue
        s.put({ id: n.id, n, base: at(n) } satisfies Row)
      }
      if (bin) { const g = list.filter(x => x.mg); if (g.length) m.put(g, 'live:margins') }
      m.count().onsuccess = done
    }
  } else if (st === 'meta' && LIB.includes(k)) m.get('lib').onsuccess = e => { m.put({ folders: [], tpls: [], prefs: null, ...(e.target as IDBRequest<Lib | undefined>).result, ...(k === 'ntpls' ? { tpls: v as Tpl[] } : { prefs: v as Lib['prefs'] }) }, 'lib').onsuccess = done }
  else { const [s, n] = place(st, k); t.objectStore(s).put(v, n).onsuccess = done }
}
type Write = { st: Shelf; k: string; v?: unknown; fn?: (was: unknown) => unknown }
const VDB = {
  get: (st: Shelf, k: string) => step<unknown>('readonly', (t, give) => look(t, st, k, give)),
  async put(st: Shelf, k: string, v: unknown) { try { await VDB.all([{ st, k, v }]) } catch (e) { if (!(v instanceof Blob) || (e as Error)?.name === 'QuotaExceededError') throw e; await VDB.all([{ st, k, v: { buf: await v.arrayBuffer(), type: v.type, name: (v as File).name || '' } }]) } return true },
  del: (st: Shelf, k: string) => step<void>('readwrite', t => { const [s, n] = place(st, k); t.objectStore(s).delete(n) }),
  // many writes as one step: all of them are saved, or none
  async all(list: Write[], last?: (t: unknown) => void) {
    let why: unknown = null
    try {
      await step<void>('readwrite', t => {
        const stop = (e: unknown) => { why ??= e; try { t.abort() } catch { /* already stopped */ } }, next = (i: number) => {
          if (why) return
          try {
            if (i === list.length) { if (!last) return; inside = t; try { last({ objectStore: () => ({ put: (v: unknown, k: string) => t.objectStore('meta').put(v, 'live:' + k) }) }) } finally { inside = null } return }
            const w = list[i], go = (v: unknown) => lay(t, w.st, w.k, v, () => next(i + 1))
            if (!w.fn) return go(w.v)
            look(t, w.st, w.k, was => { try { const v = w.fn!(was); if (v === undefined) next(i + 1); else go(v) } catch (e) { stop(e) } })
          } catch (e) { stop(e) }
        }
        if (list.length) next(0); else t.objectStore('meta').count().onsuccess = () => next(0)
      })
    } catch (e) { throw why ?? e }
    void loadNotes(); return true
  },
}
export { VDB }
const keys = async (s: 'files' | 'meta', pre = '') => (await step<IDBValidKey[]>('readonly', (t, give) => { const q = t.objectStore(s).getAllKeys(pre ? IDBKeyRange.bound(pre, pre + '\uffff') : null); q.onsuccess = () => give(q.result) })).map(String)
export const bkKeys = async (st: Shelf) => new Set(st === 'works' ? (await keys('meta', 'live:work/')).map(k => k.slice(10)) : await keys('files'))
export const bkTwins = async (id: string) => { try { return await keys('files', id + '-b') } catch { return [] } }
export const mbKeys = async () => (await keys('meta', 'live:mb/')).map(k => k.slice(5))
export type { Stored }
export const notesNow = () => allRows().filter(r => !r.gone).map(outOf)
