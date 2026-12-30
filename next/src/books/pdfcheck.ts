// PDF has no checksum for the whole file, and pdf.js reads on past damage without a word. But most packed parts (zlib) end with their own checksum, so look at those (pdfZ, pdfHurt and pdfCount in app.js).
import { breathe } from './zip'

const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
type Tree = { c: Uint16Array; s: Uint16Array }
const tree = (L: number[]): Tree => { const c = new Uint16Array(16), o = new Uint16Array(16), s = new Uint16Array(L.length); L.forEach(x => c[x]++); c[0] = 0; for (let i = 1; i < 16; i++) o[i] = o[i - 1] + c[i - 1]; L.forEach((x, i) => { if (x) s[o[x]++] = i }); return { c, s } }
// 0: whole. 1: readable, but the checksum is wrong or the end is missing (some programs always write it so). 2: broken inside
export function inflated(u: Uint8Array, a: number, e: number): 0 | 1 | 2 {
  if (e - a < 2 || (u[a] & 15) !== 8 || ((u[a] << 8) + u[a + 1]) % 31) return 2
  if (u[a + 1] & 32) return 1
  let p = a + 2, hold = 0, have = 0, A = 1, B = 0, w = 0, tot = 0
  const win = new Uint8Array(32768), END = {}, BAD = {}
  const bits = (n: number) => { while (have < n) { if (p >= e) throw END; hold |= u[p++] << have; have += 8 } const v = hold & ((1 << n) - 1); hold >>>= n; have -= n; return v }
  const put = (c: number) => { win[w] = c; w = (w + 1) & 32767; tot++; A += c; if (A > 65520) A -= 65521; B += A; if (B > 65520) B -= 65521 }
  const sym = (t: Tree) => { let code = 0, first = 0, ix = 0; for (let i = 1; i < 16; i++) { code |= bits(1); const c = t.c[i]; if (code - c < first) return t.s[ix + code - first]; ix += c; first = (first + c) << 1; code <<= 1 } throw BAD }
  try {
    for (let last = 0; !last;) {
      last = bits(1); const t = bits(2)
      if (t === 3) throw BAD
      if (!t) {
        hold = have = 0; if (p + 4 > e) throw END
        const n = u[p] | u[p + 1] << 8; if ((n ^ 65535) !== (u[p + 2] | u[p + 3] << 8)) throw BAD
        p += 4; for (let i = 0; i < n; i++) { if (p >= e) throw END; put(u[p++]) }
        continue
      }
      let lt: Tree, dt: Tree
      if (t === 1) { lt = tree(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); dt = tree(new Array(30).fill(5)) } else {
        const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = new Array(19).fill(0), L: number[] = []; for (let i = 0; i < nc; i++) cl[ORDER[i]] = bits(3)
        const ct = tree(cl)
        while (L.length < nl + nd) { const s = sym(ct); if (s < 16) L.push(s); else { if (s === 16 && !L.length) throw BAD; const v = s === 16 ? L[L.length - 1] : 0; for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k--;) L.push(v) } }
        if (L.length > nl + nd) throw BAD
        lt = tree(L.slice(0, nl)); dt = tree(L.slice(nl))
      }
      for (;;) {
        const s = sym(lt)
        if (s < 256) { put(s); continue }
        if (s === 256) break
        const i = s - 257; if (i > 28) throw BAD
        const n = LB[i] + bits(i < 8 || i === 28 ? 0 : (i >> 2) - 1), j = sym(dt); if (j > 29) throw BAD
        const d = DB[j] + bits(j < 4 ? 0 : (j >> 1) - 1); if (d > tot) throw BAD
        for (let k = 0; k < n; k++) put(win[(w - d) & 32767])
      }
    }
  } catch (x) { return x === END ? 1 : 2 }
  return p + 4 <= e && ((u[p] << 24 | u[p + 1] << 16 | u[p + 2] << 8 | u[p + 3]) >>> 0) === ((B * 65536 + A) >>> 0) ? 0 : 1
}
// how many packed parts of the file are damaged: { words, pics }, and stray: ends whose start is gone. Any doubt counts as fine
export async function hurt(blob: Blob) {
  const none = { words: 0, stray: 0, pics: 0 }
  if (blob.size > 100 * 1048576) return none
  const u = new Uint8Array(await blob.arrayBuffer()), N = u.length, at = (i: number, w: string) => { for (let k = 0; k < w.length; k++) if (u[i + k] !== w.charCodeAt(k)) return false; return true }, eol = (i: number) => u[i] === 13 && u[i + 1] === 10 ? 2 : u[i] === 10 || u[i] === 13 ? 1 : 0
  const find = (w: string, i: number) => { for (const c = w.charCodeAt(0); (i = u.indexOf(c, i)) >= 0; i++) if (at(i, w)) return i; return -1 }
  let ok = 0, stray = 0, unz = 0; const soft = { words: 0, pics: 0 }, hard = { words: 0, pics: 0 }
  for (let i = 0; i < N; i++) {
    const c = u[i]
    if (!(i & 1048575)) await breathe()
    if (c === 47 && at(i, '/Encrypt')) return none // its parts are scrambled, so they can't be checked
    if (c === 101 && at(i, 'endstream')) { stray++; i += 8; continue }
    if (c !== 115 || !at(i, 'stream') || !eol(i + 6)) continue
    let q = i - 1; while (q > 0 && u[q] <= 32) q--
    if (u[q] !== 62 || u[q - 1] !== 62) continue
    let d = ''; for (let k = Math.max(0, i - 1500); k < i; k++) d += String.fromCharCode(u[k])
    const o = d.lastIndexOf(' obj'); d = o >= 0 ? d.slice(o) : ''
    const st = i + 6 + eol(i + 6), lm = /\/Length\s+(\d+)(?!\d|\s+\d+\s+R)/.exec(d); let en = lm ? st + +lm[1] : -1, z = en
    if (en >= 0) { while (z < N && z < en + 4 && u[z] <= 32) z++; if (en > N || !at(z, 'endstream')) en = -1 }
    if (en < 0) { z = find('endstream', st); if (z < 0) { stray++; break } en = z }
    i = z + 8
    if (!/\/Filter\s*\[?\s*\/(FlateDecode|Fl)\b/.test(d) || en === st) continue
    const kind = /\/Subtype\s*\/Image\b/.test(d) ? 'pics' : 'words', len = en - st; let r = -1
    if (kind === 'pics') { unz += len; if (unz > 40 * 1048576) continue }
    if (len > 32768) try { const rd = new Blob([u.subarray(st, en)]).stream().pipeThrough(new DecompressionStream('deflate')).getReader(); while (!(await rd.read()).done); r = 0 } catch { /* look closer */ }
    if (r < 0) r = inflated(u, st, en)
    if (!r) ok++; else (r === 1 ? soft : hard)[kind]++
    await breathe()
  }
  // wrong checksums all over a file are the habit of the program that made it. A few among many good ones are damage
  const few = (soft.words + soft.pics) * 4 <= ok
  return { words: hard.words + (few ? soft.words : 0), stray, pics: hard.pics + (few ? soft.pics : 0) }
}
// the page count the file itself gives; pdf.js drops the pages that come after a broken one
export async function counted(blob: Blob) {
  let n = 0
  try { const S = 4194304; for (let a = 0; a < blob.size; a += S) { const t = new TextDecoder('latin1').decode(await blob.slice(a, a + S + 65536).arrayBuffer()); for (const x of t.matchAll(/\/Type\s*\/Pages\b/g)) { const o = t.lastIndexOf(' obj', x.index), e = t.indexOf('endobj', x.index), c = o < 0 || e < 0 ? null : /\/Count\s+(\d+)/.exec(t.slice(o, e)); if (c) n = Math.max(n, +c[1]) } } } catch { /* unknown */ }
  return n
}
export async function isPdf(f: Blob) { return new TextDecoder('latin1').decode(await f.slice(0, 1024).arrayBuffer()).includes('%PDF') }
