// EPUB and Word files are zip files. Each part is checked against the checksum kept with it, so a damaged part never opens as wrong or missing text (zipOpen in app.js).

// the biggest file a phone can open safely: 300 MB as it is, 600 MB once unpacked
export const BIG_IN = 3e8, BIG_OUT = 6e8
export type Why = 'cut' | 'text' | 'not' | 'old' | 'empty' | 'big' | 'locked' | 'password'
// a file that can't be used. cut: damaged or not all there, text: n of its parts can't be read, not: another kind of file, old: Word with a password, or an old .doc
export class Bad extends Error { constructor(public why: Why, public n = 0, public of = 0) { super('This file can’t be used: ' + why) } }

let table: Uint32Array | null = null
export function crc32(u: Uint8Array): number {
  if (!table) { table = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[i] = c >>> 0 } }
  let c = 0xFFFFFFFF
  for (let i = 0; i < u.length; i++) c = table[(c ^ u[i]) & 255] ^ (c >>> 8)
  return (c ^ 0xFFFFFFFF) >>> 0
}
// Long work gives the page a moment about 60 times a second, so taps and scrolling go on
let last = 0
export async function breathe() { if (performance.now() - last > 14) { await new Promise(r => setTimeout(r, 0)); last = performance.now() } }

const dec = new TextDecoder()
export async function openZip(buf: ArrayBuffer) {
  const u = new Uint8Array(buf), v = new DataView(buf); let e = -1
  for (let i = u.length - 22; i >= Math.max(0, u.length - 66000); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break }
  if (e < 0) throw new Bad(u[0] === 0xD0 && u[1] === 0xCF && u[2] === 0x11 && u[3] === 0xE0 ? 'old' : !u.length || (u[0] === 80 && u[1] === 75) ? 'cut' : 'not')
  const at = new Map<string, { m: number; crc: number; cs: number; us: number; off: number; two: boolean }>()
  let p = v.getUint32(e + 16, true), used = 0
  for (let n = v.getUint16(e + 10, true); n--;) {
    if (p + 46 > u.length || v.getUint32(p, true) !== 0x02014b50) throw new Bad('cut')
    const crc = v.getUint32(p + 16, true), us = v.getUint32(p + 24, true), nl = v.getUint16(p + 28, true), name = dec.decode(u.subarray(p + 46, p + 46 + nl)), had = at.get(name)
    // a name used twice: fine when both are the same, else that part can't be trusted
    at.set(name, { m: v.getUint16(p + 10, true), crc, cs: v.getUint32(p + 20, true), us, off: v.getUint32(p + 42, true), two: !!had && (had.two || had.crc !== crc || had.us !== us) })
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true)
  }
  const get = async (name: string): Promise<Uint8Array<ArrayBuffer> | null> => {
    const x = at.get(name)
    if (!x) return null
    if (x.two) throw new Bad('cut')
    if (x.us > BIG_OUT) throw new Bad('big')
    if (x.off + 30 > u.length || v.getUint32(x.off, true) !== 0x04034b50) throw new Bad('cut')
    const from = x.off + 30 + v.getUint16(x.off + 26, true) + v.getUint16(x.off + 28, true), raw = u.subarray(from, from + x.cs)
    const count = (n: number) => { used += n; if (used > BIG_OUT) throw new Bad('big') }
    let out: Uint8Array<ArrayBuffer>
    if (x.m === 0) { count(raw.length); out = raw } else if (x.m !== 8) throw new Bad('cut')
    else {
      const rd = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), bits: Uint8Array[] = []; let len = 0
      for (;;) {
        let q: ReadableStreamReadResult<Uint8Array>
        try { q = await rd.read() } catch { throw new Bad('cut') }
        if (q.done) break
        bits.push(q.value); len += q.value.length
        try { count(q.value.length); if (len > x.us) throw new Bad('cut') } catch (b) { void rd.cancel().catch(() => {}); throw b }
      }
      out = new Uint8Array(len); let k = 0; for (const b of bits) { out.set(b, k); k += b.length }
    }
    if (out.length !== x.us || crc32(out) !== x.crc) throw new Bad('cut')
    return out
  }
  return { get, text: async (name: string) => { const b = await get(name); return b ? dec.decode(b) : '' } }
}
export type Zip = Awaited<ReturnType<typeof openZip>>
const open = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
export { open as unescape }
export function path(base: string, href: string) { const out: string[] = []; for (const x of base.split('/').slice(0, -1).concat(open(href.split('#')[0]).split('/'))) if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); return out.join('/') }
