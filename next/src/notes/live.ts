import { sort, type Opened } from './backup'
import { settle, type Settled } from './carry'
import { adopt, bring, snap, unsnap, type Brought, type Stored } from './db'
import { small } from '../lib/store'
import { check, FID, files, KEY, type Rec } from '../margin/core'
import { binIn, bringIn, snapMb, tidy, unsnapMb } from '../margin/db'
import { ownIn, ownOf, ownUndo, type OwnIn } from '../marks/books'
import { videosOf } from '../marks/data'
import { drafts, fold } from '../switch/fold'
import { extraIn } from '../switch/settings'

// Moving a person's things from the live app, on the same web address, into the trial. The live app's database (verbo-lib) and settings
// (verbo-) are only ever read here: nothing of the live app is written, moved or deleted, so it keeps working as it did and a second carry finds it all again.
// Before anything changes, a copy of the trial as it was, and of what was read from the live app, goes into a database of the trial's own (vnext-keep).
const LIVE = 'verbo-lib', KEEP = 'vnext-keep', AUDIO = 'verbo-audio-opq', TO = 'vnext-audio', KEEPS = 3
const WANT = ['notes', 'ntrash', 'ntpls', 'ntplPrefs', 'hls', 'bms', 'wnotes', 'libUser']
type Raw = { buf: ArrayBuffer; type?: string; name?: string }

// the live app's database, opened to read: when it isn't there, it isn't made
async function live(): Promise<IDBDatabase | null> {
  if (indexedDB.databases) try { if (!(await indexedDB.databases()).some(d => d.name === LIVE)) return null } catch { /* asked below */ }
  return new Promise((ok, no) => {
    let fresh = false
    const r = indexedDB.open(LIVE)
    r.onupgradeneeded = () => { fresh = true; r.transaction?.abort() }
    r.onsuccess = () => { const d = r.result; if (fresh || !d.objectStoreNames.contains('meta')) { d.close(); ok(null); return } d.onversionchange = () => d.close(); ok(d) }
    r.onerror = e => { if (fresh) { e.preventDefault(); ok(null) } else no(r.error) }
    r.onblocked = () => ok(null)
  })
}
const ask = <T>(d: IDBDatabase, s: string, f: (o: IDBObjectStore) => IDBRequest<T>) => new Promise<T>((ok, no) => { const t = d.transaction(s, 'readonly'), q = f(t.objectStore(s)); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error) })
const liveLocal = () => { const o: Record<string, string> = {}; for (const k of Object.keys(localStorage)) if (k.startsWith('verbo-')) { const v = localStorage.getItem(k); if (v !== null) o[k] = v } return o }

export type Found = { notes: number; bin: number }
// a quick look, to say whether there is anything to bring
export async function look(): Promise<Found | null> {
  let d: IDBDatabase | null = null
  try { d = await live(); if (!d) return null; const n = await ask<unknown>(d, 'meta', o => o.get('notes')), b = await ask<unknown>(d, 'meta', o => o.get('ntrash')), real = (l: unknown) => Array.isArray(l) ? l.filter(x => x && typeof x === 'object' && /^(string|number)$/.test(typeof (x as { id?: unknown }).id)).length : 0; return { notes: real(n), bin: real(b) } }
  catch { return null } finally { d?.close() }
}

// use: what is done with the live app's things. Its database stays open until that is over: Chrome can lose the files of a database that was closed
// seal: the live app's backup lock, read only when the app lock comes over (lock/carry.ts)
// work: a book's converted text in the live app's works store, for a book of the person's own that has no file (marks/work.ts)
export async function read<T>(use: (x: Opened, again: (id: string) => Promise<Blob | null>, seal: () => Promise<unknown>, work: (id: string) => Promise<unknown>) => Promise<T>): Promise<T | null> {
  const d = await live(); if (!d) { const L = liveLocal(); return Object.keys(L).length ? use(await sort({}, L, async () => null), async () => null, async () => null, async () => null) : null }
  try {
    const keys = (await ask<IDBValidKey[]>(d, 'meta', o => o.getAllKeys())).map(String), meta: Record<string, unknown> = {}
    for (const k of WANT) if (keys.includes(k)) { try { meta[k] = await ask<unknown>(d, 'meta', o => o.get(k)) } catch { /* a damaged record: left out, and said */ } }
    // writing in a note that the live app hadn't saved yet goes into the copy of its note, as the live app does when it starts (switch/fold.ts)
    { const f = fold(meta.notes, meta.ntrash, drafts()); if (f.n) meta.notes = f.notes }
    // the Margin Bible: every chapter in one read, or one at a time when a damaged one stops that. One that can't be read stays in, as null, to be counted
    const mk = keys.filter(k => k.startsWith('mb/'))
    if (mk.length) {
      const R = IDBKeyRange.bound('mb/', 'mb0')
      try { const [ks, vs] = await Promise.all([ask<IDBValidKey[]>(d, 'meta', o => o.getAllKeys(R)), ask<unknown[]>(d, 'meta', o => o.getAll(R))]); if (ks.length !== vs.length) throw new Error('changed meanwhile'); ks.forEach((k, i) => { meta[String(k)] = vs[i] }) }
      catch { for (const k of mk) { try { meta[k] = await ask<unknown>(d, 'meta', o => o.get(k)) } catch { meta[k] = null } } }
    }
    const has = d.objectStoreNames.contains('files')
    const one = async (id: string): Promise<Stored | null> => {
      if (!has) return null
      const b = await ask<unknown>(d, 'files', o => o.get(id))
      if (b instanceof Blob) return b instanceof File ? b : new File([b], 'file', { type: b.type })
      if (b && typeof b === 'object' && Array.isArray((b as { strokes?: unknown }).strokes)) return { strokes: (b as { strokes: unknown[] }).strokes }
      if (b && typeof b === 'object' && (b as Raw).buf instanceof ArrayBuffer) { const x = b as Raw; return new File([x.buf], x.name || 'file', { type: x.type || '' }) }
      return null
    }
    return await use(await sort(meta, liveLocal(), one), async id => { const b = await one(id); return b instanceof Blob ? b : null }, async () => keys.includes('bkLock') ? ask<unknown>(d, 'meta', o => o.get('bkLock')) : null, async id => d.objectStoreNames.contains('works') ? ask<unknown>(d, 'works', o => o.get(id)) : null)
  } finally { d.close() }
}

// --- the copy kept before a carry
// mb: the trial's Margin Bible as it was. Copies kept before the Margin Bible came over have none: undo leaves the Margin Bible alone then
// seal: whether the trial had a backup lock of its own before (a carried one is taken away again on undo)
// books: the person's own books that the carry added here (marks/books.ts), which undo takes away again
type Kept = { at: number; trial: Awaited<ReturnType<typeof snap>> & { local: Record<string, string> }; mb?: Record<string, Rec>; live: { meta: Record<string, unknown>; local: Record<string, string> }; seal?: boolean; books?: string[] }
const keepDb = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open(KEEP, 1); r.onupgradeneeded = () => { r.result.createObjectStore('runs', { keyPath: 'at' }) }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
const trialLocal = () => { const o: Record<string, string> = {}; for (const k of Object.keys(localStorage)) if (k.startsWith('vnext-')) { const v = localStorage.getItem(k); if (v !== null) o[k] = v } return o }
async function keep(x: Opened): Promise<number> {
  const S = await import('../backup/seal'), seal = !!await S.readSeal().catch(() => true) // unreadable: counted as there, so undo never takes it away
  const at = Date.now(), k: Kept = { at, trial: { ...await snap(), local: trialLocal() }, mb: await snapMb(), live: { meta: Object.fromEntries(Object.entries(x.meta).filter(([q]) => !q.startsWith('mb/'))), local: x.local }, seal }, kd = await keepDb()
  try {
    await new Promise<void>((ok, no) => { const t = kd.transaction('runs', 'readwrite'), s = t.objectStore('runs'); s.put(k); const q = s.getAllKeys(); q.onsuccess = () => { const l = (q.result as number[]).sort((a, b) => a - b); for (const old of l.slice(0, Math.max(0, l.length - KEEPS))) s.delete(old) }; t.oncomplete = () => ok(); t.onabort = t.onerror = () => no(t.error) })
  } finally { kd.close() }
  return at
}
// the books a carry added, written into its copy once they are here
async function keptBooks(at: number, ids: string[]) {
  const kd = await keepDb()
  try { await new Promise<void>((ok, no) => { const t = kd.transaction('runs', 'readwrite'), s = t.objectStore('runs'), q = s.get(at); q.onsuccess = () => { if (q.result) s.put({ ...q.result, books: ids }) }; t.oncomplete = () => ok(); t.onabort = t.onerror = () => no(t.error) }) } finally { kd.close() }
}
export async function lastKept(): Promise<number | null> {
  try { const kd = await keepDb(); try { const l = await new Promise<IDBValidKey[]>((ok, no) => { const q = kd.transaction('runs').objectStore('runs').getAllKeys(); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error) }); return l.length ? Math.max(...l.map(Number)) : null } finally { kd.close() } } catch { return null }
}
// the trial back as it was before the last carry. The live app was never changed, so nothing there needs putting back
export async function undo(): Promise<boolean> {
  const kd = await keepDb()
  try {
    const l = await new Promise<Kept[]>((ok, no) => { const q = kd.transaction('runs').objectStore('runs').getAll(); q.onsuccess = () => ok(q.result as Kept[]); q.onerror = () => no(q.error) }), k = l.sort((a, b) => b.at - a.at)[0]
    if (!k) return false
    await unsnap(k.trial)
    if (k.mb) await unsnapMb(k.mb)
    if (k.books?.length) await ownUndo(k.books)
    if (k.seal === false) await (await import('../backup/seal')).keepSeal(null) // a backup lock that came over with that carry
    const was = Object.keys(localStorage).filter(q => q.startsWith('vnext-'))
    for (const q of was) if (q.startsWith('vnext-') && !(q in k.trial.local)) localStorage.removeItem(q)
    for (const [q, v] of Object.entries(k.trial.local)) localStorage.setItem(q, v)
    for (const q of new Set([...was, ...Object.keys(k.trial.local)])) dispatchEvent(new StorageEvent('storage', { key: q })) // this window reads them again
    await new Promise<void>((ok, no) => { const t = kd.transaction('runs', 'readwrite'); t.objectStore('runs').delete(k.at); t.oncomplete = () => ok(); t.onerror = () => no(t.error) })
    return true
  } finally { kd.close() }
}

// Bible audio saved for listening without internet: a copy under the trial's own addresses, the live app's own stays
async function audio(): Promise<number> {
  if (!('caches' in window) || !await caches.has(AUDIO)) return 0
  const from = await caches.open(AUDIO), to = await caches.open(TO), base = new URL('./', location.href).href; let n = 0
  for (const q of await from.keys()) {
    const u = new URL(q.url); if (u.hostname !== 'openbible.com' || !u.pathname.startsWith('/audio/')) continue
    const at = base + '~audio' + u.pathname; if (await to.match(at)) continue
    const r = await from.match(q); if (!r) continue
    try { await to.put(at, r); n++ } catch (e) { if ((e as Error)?.name === 'QuotaExceededError') break }
  }
  return n
}

// margins: chapters of the Margin Bible that gained marks here (-1: it couldn't be saved). mbLost: its pictures and files that couldn't be read
export type Carried = { brought: Brought; settled: Settled; audio: number; lost: number; damaged: number; kept: number; margins: number; mbLost: number }
// the Margin Bible: every chapter that has the right name and shape, with its files as fresh bytes, joined with what is here. Damaged ones stay behind (settle counts them)
async function margins(x: Opened, again: (id: string) => Promise<Blob | null>): Promise<{ n: number; lost: number }> {
  const mb: Record<string, Rec> = {}
  for (const k of Object.keys(x.meta)) if (KEY.test(k)) { let r: Rec | null = null; try { r = check(x.meta[k]) } catch { /* damaged */ } if (r) mb[k] = r }
  let lost = 0
  for (const id of new Set(Object.values(mb).flatMap(files))) if (!await adopt(id, () => again(id))) lost++ // a mark whose file couldn't be read still comes; the file stays in the live app
  const n = await bringIn(mb)
  // margins taken out in the live app, still in its Recently deleted: they wait in the trial's too, with their files
  const out = (Array.isArray(x.meta.ntrash) ? x.meta.ntrash : []).filter(e => e && typeof e === 'object' && 'mg' in e)
  if (out.length) { for (const id of new Set(JSON.stringify(out).match(/mbf[\w-]+/g) ?? [])) if (FID.test(id) && !await adopt(id, () => again(id))) lost++; await binIn(out) }
  // the reader's choices for it, while none were made here
  if (small('mb') === null) { try { const o = JSON.parse(x.local['verbo-mb'] ?? 'null'); if (o && typeof o === 'object' && !Array.isArray(o)) small('mb', JSON.stringify(tidy(o))) } catch { /* left as it is */ } }
  return { n, lost }
}
export async function carry(): Promise<Carried | null> {
  return read(async (x, again, seal, work) => {
    const kept = await keep(x) // when this fails, nothing has changed yet
    for (const [id, b] of [...x.files]) if (b instanceof Blob) { const c = await adopt(id, () => again(id)); if (c) x.files.set(id, c); else { x.files.delete(id); x.lost++ } } // files first, one at a time, as fresh bytes: bring() then works with the copy here
    const brought = await bring(x)
    let mg = { n: 0, lost: 0 }; try { mg = await margins(x, again) } catch (e) { console.error('margins', e); mg = { n: -1, lost: 0 } } // the notes are in: say so, and that this part didn't come
    // the person's own books, made here from their files, and the files of their videos (marks/)
    let own: OwnIn = { added: [], map: {}, left: 0 }; try { own = await ownIn(x.meta, again, work) } catch (e) { console.error('books', e); own.left = ownOf(x.meta).length }
    if (own.added.length) { try { await keptBooks(kept, own.added) } catch { /* undo leaves these books on the shelf */ } }
    const vids = new Set<string>(); for (const v of videosOf(x.local)) if (v.k === 'file') { try { if (await adopt(v.id, () => again(v.id))) vids.add(v.id) } catch { /* it stays in the live app, and is counted */ } }
    const settled = settle(x, { place: true, files: id => vids.has(id), map: own.map, own: own.left })
    let app: string | null = null; try { app = localStorage.getItem('vblock-app') } catch { /* no app lock to read */ } // the live app's app lock: the id of its passkey
    try { settled.lock = await (await import('../lock/carry')).carryLock(seal, app) } catch { /* the locks can be set up again in Offline and backup */ }
    try { settled.prefs += extraIn(x.local) } catch (e) { console.error('settings', e) } // the rest of the live app's settings (switch/settings.ts)
    let au = 0; try { au = await audio() } catch { /* the chapters can be saved again in the trial */ }
    return { brought, settled, audio: au, lost: x.lost, damaged: x.damaged, kept, margins: mg.n, mbLost: mg.lost }
  })
}

// --- the switch (switch/boot.ts)
// A mark of what the live app holds now: its notes, Recently deleted, marks in books, the Margin Bible's chapters and unsaved writing. When it changes
// after a carry (an old window of the live app saved something), the next start brings it over again. null: the live app has nothing here
export async function mark(): Promise<string | null> {
  let h = 0x811c9dc5 >>> 0, any = false
  const add = (t: string) => { any = true; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 } h ^= 10 }
  const d = await live()
  if (d) try {
    const keys = (await ask<IDBValidKey[]>(d, 'meta', o => o.getAllKeys())).map(String)
    for (const k of ['notes', 'ntrash', 'wnotes', 'hls', 'bms', 'libUser']) if (keys.includes(k)) { try { add(k + JSON.stringify(await ask<unknown>(d, 'meta', o => o.get(k)) ?? null)) } catch { add(k + '?') } }
    const mk = keys.filter(k => k.startsWith('mb/')); if (mk.length) { const R = IDBKeyRange.bound('mb/', 'mb0'); try { add(JSON.stringify(await ask<unknown[]>(d, 'meta', o => o.getAll(R)))) } catch { add(mk.join()) } }
  } finally { d.close() }
  for (const x of drafts()) add(JSON.stringify(x))
  if (!any && !Object.keys(liveLocal()).length) return null
  return (h >>> 0).toString(36) + ':' + (any ? 1 : 0)
}
// The live app's app lock, before anything else: brought over on its own (lock/carry.ts), so the lock shows before any of the person's things do
export async function lockOnly(): Promise<boolean> {
  let app: string | null = null; try { app = localStorage.getItem('vblock-app') } catch { return false }
  if (app === null) return false
  const d = await live()
  try { await (await import('../lock/carry')).carryLock(async () => d && (await ask<IDBValidKey[]>(d, 'meta', o => o.getAllKeys())).map(String).includes('bkLock') ? ask<unknown>(d, 'meta', o => o.get('bkLock')) : null, app) } finally { d?.close() }
  return true
}

// The earlier copy, taken away from this device once the person says so (Offline and backup, at /v3/): the live app's database, its names and its
// saved files and Bible audio. First, whatever it holds that hasn't come over yet is brought over, so nothing is lost by removing it.
export async function earlier(): Promise<boolean> { return !!(await mark().catch(() => 'x')) }
export async function retire(): Promise<'done' | 'moved'> {
  const was = (() => { try { return JSON.parse(small('switched') ?? 'null')?.fp as string | undefined } catch { return undefined } })(), now = await mark()
  if (now && now !== was) { await carry(); small('switched', JSON.stringify({ at: Date.now(), fp: await mark() ?? '' })); return 'moved' } // something new came first: the person is told, and asked again
  await new Promise<void>((ok, no) => { const r = indexedDB.deleteDatabase(LIVE); r.onsuccess = () => ok(); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('An earlier Verbo window is still open')) })
  const { liveKey } = await import('../lib/store')
  for (const k of Object.keys(localStorage)) if (liveKey(k)) localStorage.removeItem(k)
  if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('verbo-v3-data-') || k === AUDIO) await caches.delete(k)
  return 'done'
}
