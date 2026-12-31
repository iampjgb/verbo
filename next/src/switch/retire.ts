import { SWITCHED } from './where'

// The only place that takes away the live app's things on this device, and only in the build for /v3/ (the switch), where this app took the live
// app's place: in Erase, and in Remove the earlier copy once its things came over. Everywhere else, and always in the trial, the live app's things
// are only read (notes/live.ts). The live app's names are the ones its own erase.js knows: verbo-, vb-, vb2- and vblock-, but not the older v2's
const LIVE = 'verbo-lib', AUDIO = 'verbo-audio-opq'
// its shelves are emptied first, as the live app's erase does: taking the database away waits for any window that still has it open.
// drop: then it is taken away too (Erase). Remove the earlier copy only empties it: Safari can leave a delete waiting, and every later open behind it
const empty = (drop: boolean) => new Promise<void>((ok, no) => { const r = indexedDB.open(LIVE); r.onupgradeneeded = () => r.transaction?.abort(); r.onerror = () => ok(); r.onblocked = () => ok()
  r.onsuccess = () => { const d = r.result, n = [...d.objectStoreNames]; if (!n.length) { d.close(); return ok() } const t = d.transaction(n, 'readwrite'); for (const x of n) t.objectStore(x).clear(); t.onerror = t.onabort = () => { d.close(); no(t.error ?? new Error('not emptied')) }; t.oncomplete = () => { d.close(); if (!drop) return ok(); const q = indexedDB.deleteDatabase(LIVE); q.onsuccess = q.onerror = q.onblocked = () => ok(); setTimeout(ok, 3000) } } })
const only = () => { if (!SWITCHED) throw new Error('only at /v3/, after the switch') }
export const liveKey = (k: string) => /^(verbo-|vb-|vb2-|vblock-)/.test(k) && !/-pilot-v\d+$/.test(k)
const liveCache = (k: string) => k.startsWith('verbo-v3-') || k === AUDIO
// the live app's old windows stop saving, as they do when it erases itself
export function stopLive() { only(); localStorage.setItem('vb-gone', String(Date.now())) }
// Erase: the live app's database, its names, its saved files and audio, and every database of this app (vnext-), as the live app's erase.js does
export async function eraseLive() {
  only()
  if (indexedDB.databases) for (const d of await indexedDB.databases().catch(() => [])) if (d.name?.startsWith('vnext-')) await new Promise<void>(ok => { const r = indexedDB.deleteDatabase(d.name!); r.onsuccess = r.onerror = r.onblocked = () => ok() })
  await empty(true)
  for (const st of [localStorage, sessionStorage]) for (const k of Object.keys(st)) if (liveKey(k) && k !== 'vb-gone') st.removeItem(k)
  if ('caches' in window) for (const k of await caches.keys()) if (liveCache(k)) await caches.delete(k)
}
// what of both apps is still on the device after an erase
export async function leftLive(): Promise<number> {
  only()
  let n = Object.keys(localStorage).filter(k => liveKey(k) && k !== 'vb-gone').length
  if (indexedDB.databases) n += (await indexedDB.databases().catch(() => [])).filter(d => d.name === LIVE || d.name?.startsWith('vnext-')).length
  if ('caches' in window) n += (await caches.keys()).filter(liveCache).length
  return n
}
// Remove the earlier copy (Offline and backup): first whatever it holds that hasn't come over yet comes over (notes/live.ts), so nothing is lost
export async function removeEarlier(): Promise<'done' | 'moved'> {
  only()
  const L = await import('../notes/live'), { small } = await import('../lib/store')
  const was = (() => { try { return JSON.parse(small('switched') ?? 'null')?.fp as string | undefined } catch { return undefined } })(), now = await L.mark()
  if (now && now !== was) { await L.carry(); small('switched', JSON.stringify({ at: Date.now(), fp: await L.mark() ?? '' })); return 'moved' } // something new came first: the person is told, and asked again
  await empty(false)
  for (const k of Object.keys(localStorage)) if (liveKey(k)) localStorage.removeItem(k)
  if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('verbo-v3-data-') || k === AUDIO) await caches.delete(k)
  return 'done'
}
// whether the earlier copy is still on this device
export async function hasEarlier(): Promise<boolean> { only(); return !!(await (await import('../notes/live')).mark().catch(() => 'x')) }
