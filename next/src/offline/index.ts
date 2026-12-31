import { useSyncExternalStore } from 'react'
import raw from '../gen/offline.json'
import { V3 } from '../lib/data'
import { small } from '../lib/store'
import gen from '../library/gen.json'
import { toast } from '../ui/toast'

// What is saved on this phone. The offline worker (sw.js) keeps the basics by itself; the rest is saved and removed here, one set at a time.
export type Set1 = { id: string; g: string; name: string; mb: number; keep?: boolean; dir?: string; files: string[]; plus?: string[]; n: number }
const open = (f: string) => { const m = /^(.*)\{(.+)\}(.*)$/.exec(f); return m ? m[2].split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => m[1] + (a + i) + m[3]) }) : [f] }
export const SETS: Set1[] = (raw as Set1[]).map(x => ({ ...x, files: x.files.flatMap(open) }))
// books of the Library that are saved with the rest and not listed on their own (OFFX in the live app): the two research editions read one shared file
export const MORE_SETS: Set1[] = [{ id: 'eph', g: '', name: 'Ephesians exegesis', mb: 0, files: ['embed.json'], n: 1 }, { id: 'deut', g: '', name: 'Deuteronomy research draft', mb: 0, files: ['embed.json'], n: 1 }]
const ANY = [...SETS, ...MORE_SETS]
export type Classic = { id: string; file: string; title: string; dl?: boolean; mb?: number }
export const CLASSICS = gen.pre as Classic[]
type Miss = Record<string, number>
// have: files of each set, null while they are counted. get: what is being saved. cls: the classic being saved. kept: whether the browser promised to keep everything
type St = { pct: number | null; ready: boolean; stuck: boolean; miss: Miss | null; have: Record<string, number> | null; cls: string[]; use: number; get: { ids: string[]; done: number; total: number } | null; clsG: string | null; kept: boolean | null }
let s: St = { pct: null, ready: small('offready') === '1', stuck: false, miss: null, have: null, cls: [], use: 0, get: null, clsG: null, kept: null }
const subs = new Set<() => void>()
const put = (x: Partial<St>) => { s = { ...s, ...x }; subs.forEach(f => f()) }
export const useOffline = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => s)

export const CACHE = 'vnext-data-1' // the name sw.js uses
const at = new URL('./', location.href).href, key = (f: string) => `${at}~data/data/${f}`
export const total = (m: Miss | null) => Object.values(m ?? {}).reduce((a, b) => a + (+b || 0), 0)
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
export const list = (a: string[]) => { const t = a.slice(0, 5), more = a.length - t.length; return cap(t.length < 2 ? t[0] ?? '' : `${t.slice(0, -1).join(', ')} and ${t[t.length - 1]}`) + (more > 0 ? ` and ${more} more` : '') }
const NAMES: Record<string, string> = { bsb: 'the Berean Standard Bible', mh: 'Matthew Henry', scofield: 'Scofield', xref: 'the cross-references', core: 'some study files', fonts: 'some fonts', app: 'some of Verbo’s own files' }
export const missing = (m: Miss | null) => { const a = Object.keys(m ?? {}).filter(k => +m![k] > 0).map(k => NAMES[k] ?? k); return a.length < 2 ? a[0] ?? '' : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` }

let asked = 0, told = false
function ask() { const w = navigator.serviceWorker; if (!w) return; if (w.controller) w.controller.postMessage({ type: 'warm' }); else void w.ready.then(r => r.active?.postMessage({ type: 'warm' })).catch(() => {}) }
export function check(gap: number) { if (Date.now() - asked < gap) return; asked = Date.now(); ask() }
export function retry() { told = false; asked = Date.now(); put({ stuck: false, miss: null }); ask() }
// listens to the worker from the start of the app: when everything is there, and what couldn't be saved
export function startOffline() {
  asked = Date.now(); if (!('serviceWorker' in navigator)) return
  navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data as { type?: string; done: number; total: number; end?: boolean; miss?: Miss }; if (d?.type !== 'warm' || !d.total) return
    if (d.end && s.have) void scan()
    const pct = Math.min(99, Math.floor(d.done * 100 / d.total)) // how far the first saving is, for Home's line (offShow in the live app)
    if (d.done >= d.total) { const seen = small('offready') === '1'; small('offready', '1'); put({ ready: true, stuck: false, miss: null, pct: 100 }); if (!seen) toast('Ready to use offline. The Bible and commentaries are saved on this phone.') }
    else if (d.end) { // never say ready with files missing, and say what is missing
      small('offready', ''); const miss = total(d.miss ?? null) ? d.miss! : null; put({ ready: false, stuck: true, miss, pct })
      if (miss && navigator.onLine && !told) { told = true; toast(`${miss.bsb || miss.app ? '' : 'Saved for offline: the Bible. '}${cap(missing(miss))} couldn’t be saved. Try again in Offline and backup.`) }
    } else if (!s.ready) put(s.stuck ? { pct } : { pct, stuck: false })
  })
  addEventListener('online', () => check(s.ready ? 60000 : 0)); document.addEventListener('visibilitychange', () => { if (!document.hidden) check(s.ready ? 600000 : 30000) })
}

export async function scan() {
  const slow = setTimeout(() => { if (!s.have) put({ have: {} }) }, 10000)
  try {
    const c = await caches.open(CACHE), got = new Set((await c.keys()).map(r => r.url.split('?')[0]))
    put({ have: Object.fromEntries(ANY.map(o => [o.id, o.files.filter(f => got.has(key(f))).length])), cls: CLASSICS.filter(b => got.has(key('books/' + b.file))).map(b => b.id) })
  } catch { if (!s.have) put({ have: {} }) } finally { clearTimeout(slow) }
  try { put({ use: (await navigator.storage.estimate()).usage ?? 0 }) } catch { /* not known here */ }
}
export async function askKeep(ask: boolean) { let kept: boolean | null = null; try { if (ask) await navigator.storage.persist(); kept = await navigator.storage.persisted() } catch { /* not known here */ } put({ kept }); return kept }
const full = (e: unknown) => (e as Error)?.name === 'QuotaExceededError' || /quota|space/i.test((e as Error)?.message ?? '')

export async function saveClassic(id: string, quiet = false): Promise<boolean> {
  const b = CLASSICS.find(x => x.id === id)!; if (s.cls.includes(id)) return true
  if (s.clsG) { toast('Still saving a book. Try again when it’s done.'); return false }
  if (!navigator.onLine) { toast('You’re offline. Connect to the internet to get this book.'); return false }
  put({ clsG: id }); let ok = false, no = false
  try { const f = 'books/' + b.file, r = await fetch(V3 + 'data/' + f, { cache: 'no-cache' }); if (r.ok) { await (await caches.open(CACHE)).put(key(f), r); ok = true } } catch (e) { no = full(e) }
  put({ clsG: null, cls: ok ? [...s.cls, id] : s.cls })
  if (!quiet) toast(ok ? `${b.title} is saved on this phone` : no ? 'This phone is out of space. Free some space, then try again.' : 'Verbo couldn’t get this book just now. Try again in a minute.')
  return ok
}
export async function saveSets(ids: string[], no: string[] = []) {
  if (s.get) return toast(`Still saving ${ANY.find(o => o.id === s.get!.ids[0])?.name ?? 'something else'}. Try again when it’s done.`)
  if (!('caches' in window)) return toast('This browser can’t keep files for offline')
  let c: Cache; try { c = await caches.open(CACHE) } catch { return toast('Could not open the offline copy') }
  const sets = ANY.filter(o => ids.includes(o.id)), todo: string[] = []; for (const o of sets) for (const f of [...o.files, ...(o.plus ?? [])]) if (!(await c.match(key(f)))) todo.push(f)
  const n = todo.length; let done = 0, bad = 0, i = 0, room = true; put({ get: { ids, done: 0, total: n } }); void askKeep(true)
  const lane = async () => { while (i < n) { const f = todo[i++]; if (!room || !navigator.onLine) { bad++; done++; continue }
    try { const r = await fetch(V3 + 'data/' + f, { cache: 'no-cache' }); if (r.ok && !r.redirected) await c.put(key(f), r); else bad++ } catch (e) { bad++; if (full(e)) room = false }
    done++; if (done % 4 === 0 || done === n) put({ get: { ids, done, total: n } }) } }
  await Promise.all([lane(), lane(), lane(), lane()]); put({ get: null }); await scan()
  if (bad) toast(!room ? 'This phone is out of space. Free some space, then tap Save again.' : !navigator.onLine ? 'You’re offline. Connect to finish saving.' : bad === n ? 'Verbo couldn’t reach its files just now. Try again in a minute.' : 'Some files didn’t save. Tap Save to try again.')
  else if (no.length) toast(`${list(no)} couldn’t be saved. Tap Save to try again.`)
  else toast(sets.length === 1 ? `${sets[0].name} is saved on this phone` : 'Everything is saved on this phone')
}
export async function saveAll(ids: string[], cls: string[]) {
  if (cls.length && !navigator.onLine) return toast('You’re offline. Connect to the internet, then try again.')
  const no: string[] = []; for (const id of cls) if (!(await saveClassic(id, true))) no.push(CLASSICS.find(b => b.id === id)!.title)
  await saveSets(ids, no)
}
export async function removeSet(id: string) {
  const o = SETS.find(x => x.id === id); if (!o || o.keep) return
  try { const c = await caches.open(CACHE); for (const f of [...o.files, ...(o.plus ?? [])]) await c.delete(key(f)) } catch { /* the count says what is left */ }
  await scan(); toast(`Removed ${o.name} from this phone`)
}
