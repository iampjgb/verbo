import { sort, type Opened } from './backup'
import { settle, type Settled } from './carry'
import { adopt, bring, snap, unsnap, type Brought, type Stored } from './db'
import { small } from '../lib/store'
import { check, files, KEY, type Rec } from '../margin/core'
import { bringIn, snapMb, tidy, unsnapMb } from '../margin/db'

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
export async function read<T>(use: (x: Opened, again: (id: string) => Promise<Blob | null>) => Promise<T>): Promise<T | null> {
  const d = await live(); if (!d) { const L = liveLocal(); return Object.keys(L).length ? use(await sort({}, L, async () => null), async () => null) : null }
  try {
    const keys = (await ask<IDBValidKey[]>(d, 'meta', o => o.getAllKeys())).map(String), meta: Record<string, unknown> = {}
    for (const k of WANT) if (keys.includes(k)) { try { meta[k] = await ask<unknown>(d, 'meta', o => o.get(k)) } catch { /* a damaged record: left out, and said */ } }
    // the Margin Bible: every chapter in one read, or one at a time when a damaged one stops that. One that can't be read stays in, as null, to be counted
    const mk = keys.filter(k => k.startsWith('mb/'))
    if (mk.length) {
      const R = IDBKeyRange.bound('mb/', 'mb0')
      try { const [ks, vs] = await new Promise<[IDBValidKey[], unknown[]]>((ok, no) => { const t = d.transaction('meta', 'readonly'), s = t.objectStore('meta'), a = s.getAllKeys(R), v = s.getAll(R); t.oncomplete = () => ok([a.result, v.result]); t.onerror = t.onabort = () => no(t.error) }); ks.forEach((k, i) => { meta[String(k)] = vs[i] }) }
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
    return await use(await sort(meta, liveLocal(), one), async id => { const b = await one(id); return b instanceof Blob ? b : null })
  } finally { d.close() }
}

// --- the copy kept before a carry
// mb: the trial's Margin Bible as it was. Copies kept before the Margin Bible came over have none: undo leaves the Margin Bible alone then
type Kept = { at: number; trial: Awaited<ReturnType<typeof snap>> & { local: Record<string, string> }; mb?: Record<string, Rec>; live: { meta: Record<string, unknown>; local: Record<string, string> } }
const keepDb = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open(KEEP, 1); r.onupgradeneeded = () => { r.result.createObjectStore('runs', { keyPath: 'at' }) }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
const trialLocal = () => { const o: Record<string, string> = {}; for (const k of Object.keys(localStorage)) if (k.startsWith('vnext-')) { const v = localStorage.getItem(k); if (v !== null) o[k] = v } return o }
async function keep(x: Opened): Promise<number> {
  const at = Date.now(), k: Kept = { at, trial: { ...await snap(), local: trialLocal() }, mb: await snapMb(), live: { meta: Object.fromEntries(Object.entries(x.meta).filter(([q]) => !q.startsWith('mb/'))), local: x.local } }, kd = await keepDb()
  try {
    await new Promise<void>((ok, no) => { const t = kd.transaction('runs', 'readwrite'), s = t.objectStore('runs'); s.put(k); const q = s.getAllKeys(); q.onsuccess = () => { const l = (q.result as number[]).sort((a, b) => a - b); for (const old of l.slice(0, Math.max(0, l.length - KEEPS))) s.delete(old) }; t.oncomplete = () => ok(); t.onabort = t.onerror = () => no(t.error) })
  } finally { kd.close() }
  return at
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
  // the reader's choices for it, while none were made here
  if (small('mb') === null) { try { const o = JSON.parse(x.local['verbo-mb'] ?? 'null'); if (o && typeof o === 'object' && !Array.isArray(o)) small('mb', JSON.stringify(tidy(o))) } catch { /* left as it is */ } }
  return { n, lost }
}
export async function carry(): Promise<Carried | null> {
  return read(async (x, again) => {
    const kept = await keep(x) // when this fails, nothing has changed yet
    for (const [id, b] of [...x.files]) if (b instanceof Blob) { const c = await adopt(id, () => again(id)); if (c) x.files.set(id, c); else { x.files.delete(id); x.lost++ } } // files first, one at a time, as fresh bytes: bring() then works with the copy here
    const brought = await bring(x)
    let mg = { n: 0, lost: 0 }; try { mg = await margins(x, again) } catch (e) { console.error('margins', e); mg = { n: -1, lost: 0 } } // the notes are in: say so, and that this part didn't come
    const settled = settle(x, { place: true })
    let au = 0; try { au = await audio() } catch { /* the chapters can be saved again in the trial */ }
    return { brought, settled, audio: au, lost: x.lost, damaged: x.damaged, kept, margins: mg.n, mbLost: mg.lost }
  })
}
