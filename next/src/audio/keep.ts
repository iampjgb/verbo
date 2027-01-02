import { peek, want } from '../lib/data'
import { code, url, type Nar } from './start'

// Chapters saved for listening without internet, in a store of the trial (vnext-audio). sw.js plays them.
// openbible.com plays anywhere, but doesn't let an app read its files, and a copy that can't be read only plays from its start on iPhones. The Internet Archive holds the same files of Hays and Souer and lets them be read.
// Each is compared with the live app's checksums of the originals. When that doesn't work out, the plain copy from openbible.com is kept
export const STORE = 'vnext-audio'
const own = (u: string) => new URL('./', location.href).href + '~audio' + new URL(u).pathname // under an address of the trial, as for the data
export type Kept = 0 | 1 | 2
const archive = (b: number, c: number, n: Nar) => {
  const k = code(b) === 'Tts' ? 'TIT' : code(b).toUpperCase()
  return n === 'H' ? `https://archive.org/download/cover-to-cover-audio-bsb-hays/${k}_${String(c).padStart(3, '0')}.mp3` : n === 'S' ? `https://archive.org/download/hopefortheleftbehind-audio-bible-bsb-souer/bsb_souer_${b < 39 ? 'OT' : 'NT'}.zip/${k}%2F${c}.mp3` : ''
}
let T: Uint32Array | undefined
function crc(u: Uint8Array) {
  if (!T) { T = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[i] = c >>> 0 } }
  let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = T[(c ^ u[i]) & 255] ^ (c >>> 8); return ((c ^ 0xFFFFFFFF) >>> 0).toString(16).padStart(8, '0')
}
const open = () => caches.open(STORE)
async function find(b: number, c: number, n: Nar) { if (!('caches' in window) || !await caches.has(STORE)) return undefined; return (await open()).match(own(url(b, c, n))) }
export const check = async (b: number, c: number, n: Nar): Promise<Kept> => { try { const q = await find(b, c, n); return !q ? 0 : q.type === 'opaque' ? 1 : 2 } catch { return 0 } }
export const held = async (b: number, c: number, n: Nar) => { try { const q = await find(b, c, n); return q && q.type !== 'opaque' ? await q.blob() : null } catch { return null } }
export const drop = async (b: number, c: number, n: Nar) => { try { await (await open()).delete(own(url(b, c, n))) } catch { /* nothing saved */ } }
// only: a copy that can jump, or nothing
export async function keep(b: number, c: number, n: Nar, only = false): Promise<Kept> {
  const u = url(b, c, n), m = archive(b, c, n)
  if (m) {
    const ab = new AbortController(), t = setTimeout(() => ab.abort(), 90000)
    try {
      await want('audio/crc1.json'); const sum = peek<Record<string, string[]>>('audio/crc1.json')?.[n]?.[b]?.slice((c - 1) * 8, c * 8)
      const q = sum ? await fetch(m, { signal: ab.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }) : null
      if (q?.ok) { const x = await q.arrayBuffer(); if (crc(new Uint8Array(x)) === sum) { await (await open()).put(own(u), new Response(x, { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(x.byteLength), 'Accept-Ranges': 'bytes' } })); return 2 } }
    } catch { /* the plain copy, below */ } finally { clearTimeout(t) }
  }
  if (only) return 0
  await (await open()).put(own(u), await fetch(u, { mode: 'no-cors', cache: 'no-store' })); return 1
}
// a plain copy is saved again, once, when it is played with internet
const tried = new Set<string>()
export async function fresh(b: number, c: number, n: Nar) {
  const k = [b, c, n].join(); if (tried.has(k) || navigator.onLine === false || !archive(b, c, n) || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return false
  tried.add(k); try { return await keep(b, c, n, true) === 2 } catch { return false }
}
