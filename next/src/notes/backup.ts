import type { Folder, Note, Prefs, Row, Stored, Tpl } from './db'
import { fids, file } from './db'

export class Said extends Error {} // a reason to show
export class Locked extends Error {} // needs the passphrase or the recovery key
export type Secret = { v: string; rec: boolean }
type Meta = { notes?: unknown; ntrash?: unknown; ntpls?: unknown; ntplPrefs?: unknown }
export type Back = { app?: string; kind?: string; v?: number; at?: string; meta?: Meta; files?: Record<string, { type?: string; name?: string; size?: number; data?: string; path?: string }>; draws?: Record<string, unknown[]>; local?: Record<string, string> }
export type Wrap = { s: string; i: string; n: number; c: string }
export type Lock = { app?: string; kind?: string; v?: number; id?: string; lock?: { pass?: Wrap; rec?: Wrap }; iv?: string; data?: string }
const DAMAGED = 'This backup is damaged, or it didn’t finish downloading. Nothing was changed.', NEWER = 'This backup is from a newer Verbo. Nothing was changed.', NOT = 'This file isn’t a Verbo backup. Nothing was changed.'
const BIT = 4 * 1048576
// names inside a backup file, only ever read from or written into that file
const IN = { folders: `verbo-folders`, read: `verbo-read` }

let table: Uint32Array | null = null
export function crc(b: Uint8Array, was = 0) {
  if (!table) { table = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[i] = c >>> 0 } }
  let c = was ^ 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = table[(c ^ b[i]) & 255] ^ (c >>> 8)
  return (c ^ 0xFFFFFFFF) >>> 0
}
// Big backups are a zip. Each part is read by itself, and checked
async function unzip(f: Blob) {
  const end = new DataView(await f.slice(Math.max(0, f.size - 65557)).arrayBuffer()); let p = end.byteLength - 22
  while (p >= 0 && end.getUint32(p, true) !== 0x06054b50) p--
  if (p < 0) throw new Said(DAMAGED)
  const n = end.getUint16(p + 10, true), len = end.getUint32(p + 12, true), at = end.getUint32(p + 16, true); if (at + len > f.size) throw new Said(DAMAGED)
  const d = new DataView(await f.slice(at, at + len).arrayBuffer()), L = new Map<string, { at: number; size: number; packed: number; crc: number; how: number }>()
  for (let i = 0, o = 0; i < n; i++) {
    if (o + 46 > d.byteLength || d.getUint32(o, true) !== 0x02014b50) throw new Said(DAMAGED)
    const nl = d.getUint16(o + 28, true); if (o + 46 + nl > d.byteLength || d.getUint16(o + 8, true) & 1) throw new Said(DAMAGED)
    const k = new TextDecoder().decode(new Uint8Array(d.buffer, o + 46, nl)); if (L.has(k)) throw new Said(DAMAGED) // one name used twice: nobody could say which part is right
    L.set(k, { at: d.getUint32(o + 42, true), size: d.getUint32(o + 24, true), packed: d.getUint32(o + 20, true), crc: d.getUint32(o + 16, true), how: d.getUint16(o + 10, true) })
    o += 46 + nl + d.getUint16(o + 30, true) + d.getUint16(o + 32, true)
  }
  // a backup that was unpacked and packed again can have a folder around it, and squeezed parts
  const top = [...L.keys()].filter(k => !k.includes('__MACOSX') && /(^|\/)(backup|lock)\.json$/.test(k)).sort((a, b) => a.length - b.length)[0]; if (!top) throw new Said(NOT)
  const dir = top.replace(/[^/]*$/, '')
  return { has: (k: string) => L.has(dir + k), get: async (k: string): Promise<Blob> => {
    const e = L.get(dir + k); if (!e || (e.how !== 0 && e.how !== 8)) throw new Said(DAMAGED)
    const h = new DataView(await f.slice(e.at, e.at + 30).arrayBuffer()); if (h.byteLength < 30 || h.getUint32(0, true) !== 0x04034b50) throw new Said(DAMAGED)
    const s = e.at + 30 + h.getUint16(26, true) + h.getUint16(28, true), out: Blob[] = []; let c = 0, size = 0
    const add = (b: Uint8Array) => { size += b.length; if (size > e.size) throw new Said(DAMAGED); c = crc(b, c); out.push(new Blob([b as BlobPart])) } // copies of the bytes: Safari keeps the whole file for a piece of one
    if (e.how) { const r = f.slice(s, s + e.packed).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(); try { for (;;) { const q = await r.read(); if (q.done) break; add(q.value) } } catch { throw new Said(DAMAGED) } }
    else for (let q = 0; q < e.size; q += BIT) add(new Uint8Array(await f.slice(s + q, s + Math.min(e.size, q + BIT)).arrayBuffer()))
    if (size !== e.size || c !== e.crc) throw new Said(DAMAGED)
    return new Blob(out)
  } }
}
export const unwrap64 = (d: string) => bytes(d)
export const tie = (id: string, name: string, i: number, last: boolean) => new TextEncoder().encode(['verbo2', id, name, i, last ? 1 : 0].join('|'))
const bytes = (d: string) => { const s = atob(d.slice(d.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b }

// Locked backups: AES-GCM under a key that is itself locked twice, with the passphrase and with the recovery key. What is typed is used once here and never kept
export async function key(j: Lock, s: Secret): Promise<CryptoKey> {
  const w = j.lock?.[s.rec ? 'rec' : 'pass'], n = +(w?.n ?? 0), text = s.rec ? s.v.toUpperCase().replace(/[^A-Z0-9]/g, '') : s.v.normalize('NFC').trim()
  if (!w || !(n >= 100000 && n <= 2000000)) throw new Said(DAMAGED)
  let raw: ArrayBuffer
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveKey'])
  const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(w.s), iterations: n }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  try { raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(w.i) }, k, bytes(w.c)) } catch { throw new Said(s.rec ? 'That recovery key doesn’t open this backup. Nothing was changed.' : 'That passphrase doesn’t open this backup. Nothing was changed.') }
  return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['decrypt'])
}
// a part of a big locked backup: pieces of 4 MB, each tied to its backup, its part and its place
async function unseal(k: CryptoKey, id: string, name: string, b: Blob): Promise<Blob> {
  const pre = new Uint8Array(await b.slice(0, 8).arrayBuffer()), W = BIT + 16, n = Math.ceil((b.size - 8) / W), out: Blob[] = []; if (n < 1) throw new Said(DAMAGED)
  for (let i = 0; i < n; i++) {
    const iv = new Uint8Array(12); iv.set(pre); new DataView(iv.buffer).setUint32(8, i)
    try { out.push(new Blob([await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: tie(id, name, i, i === n - 1) }, k, await b.slice(8 + i * W, 8 + (i + 1) * W).arrayBuffer())])) } catch { throw new Said(DAMAGED) }
  }
  return new Blob(out)
}

export type Opened = { notes: Note[]; bin: Note[]; files: Map<string, Stored>; lost: number; lostN: string[]; folders: Folder[]; tpls: Tpl[]; prefs: Prefs | null; hl: Record<string, string> }
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const parse = (t: string | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }

// what a backup holds, before any of its files is read
export type Found = { j: Back; zip: boolean; take: (n: string) => Promise<Blob> }
export async function look(f: Blob, secret?: Secret): Promise<Found> {
  const h = new Uint8Array(await f.slice(0, 2).arrayBuffer()), Z = h[0] === 80 && h[1] === 75 ? await unzip(f) : null
  let j: Back & Lock, take = (n: string) => Z!.get(n)
  const read = (t: string): Back & Lock => { const v = parse(t); if (!obj(v)) throw new Said(Z ? DAMAGED : NOT); return v }
  if (Z?.has('lock.json')) {
    const l = read(await (await Z.get('lock.json')).text()); if (l.app !== 'verbo' || l.kind !== 'backup-locked') throw new Said(NOT); if ((l.v ?? 1) > 2) throw new Said(NEWER); if (!secret) throw new Locked()
    const k = await key(l, secret); take = async n => unseal(k, l.id ?? '', n, await Z.get(n)); j = read(await (await take('index')).text())
  } else {
    j = read(await (Z ? await Z.get('backup.json') : f).text())
    if (j.app === 'verbo' && j.kind === 'backup-locked') {
      if ((j.v ?? 1) > 1) throw new Said(NEWER); if (!secret) throw new Locked()
      const k = await key(j, secret); let t: string
      try { t = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(j.iv ?? '') }, k, bytes(j.data ?? ''))) } catch { throw new Said(DAMAGED) }
      j = read(t)
    }
  }
  if (j.app !== 'verbo' || j.kind !== 'backup' || !obj(j.meta)) throw new Said(NOT)
  if ((j.v ?? 1) > (Z ? 2 : 1)) throw new Said(NEWER)
  return { j, zip: !!Z, take }
}
export const open = async (f: File, secret?: Secret) => gather(await look(f, secret))
// all: also the files that no note needs. light: no files at all
export async function gather({ j, zip: Z, take }: Found, all = false, light = false): Promise<Opened> {
  const m = j.meta as Meta
  const str = (v: unknown) => typeof v === 'string' ? v : ''
  const tidy = (l: unknown) => (Array.isArray(l) ? l : []).filter((n): n is Note => obj(n) && /^(string|number)$/.test(typeof n.id)).map(n => ({ ...n, id: String(n.id), title: str(n.title), body: str(n.body), ...('tags' in n ? { tags: Array.isArray(n.tags) ? n.tags.filter(t => typeof t === 'string') : [] } : {}), ...('html' in n ? { html: str(n.html) } : {}) }))
  const notes = tidy(m.notes), bin = tidy(m.ntrash).filter(n => !('mg' in n)) // a removed margin isn't a note
  // only the files that a note needs
  const need = new Set(light ? [] : [...(all ? [...Object.keys(j.files ?? {}), ...Object.keys(j.draws ?? {})] : []), ...[...notes, ...bin].flatMap(n => fids(n.html))]), files = new Map<string, Stored>(), lostN: string[] = []; let lost = 0
  for (const id of need) {
    const x = j.files?.[id], s = j.draws?.[id]
    if (Array.isArray(s)) { files.set(id, { strokes: s }); continue }
    try { const b = x && (x.path && Z ? await take(x.path) : x.data ? new Blob([bytes(x.data)]) : null); if (!b || (x!.size != null && b.size !== x!.size)) throw 0; files.set(id, new File([b], x!.name || 'file', { type: x!.type || '' })) } catch { lost++; lostN.push(x?.name || 'a file') }
  }
  const fo = parse(j.local?.[IN.folders]), rd = parse(j.local?.[IN.read]), P = m.ntplPrefs, ids = (v: unknown) => Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : undefined
  return { notes, bin, files, lost, lostN,
    folders: (Array.isArray(fo) ? fo : []).filter((x): x is Folder => obj(x) && typeof x.id === 'string' && typeof x.n === 'string' && !!x.n),
    tpls: (Array.isArray(m.ntpls) ? m.ntpls : []).filter((x): x is Tpl => obj(x) && typeof x.id === 'string' && Array.isArray(x.parts)),
    prefs: obj(P) ? { ...P, pins: ids(P.pins), hidden: ids(P.hidden) } : null,
    hl: Object.fromEntries(Object.entries(obj(rd) && obj(rd.hl) ? rd.hl : {}).filter((x): x is [string, string] => /^[1-3]?[A-Za-z ]+ \d+:\d+$/.test(x[0]) && typeof x[1] === 'string' && /^[a-z]{2,12}$/.test(x[1]))) }
}

// The way back: a backup that the live app restores. Its restore keeps the newer version of a note and never throws one away.
// Notes deleted here stay out of it: restored there from Recently deleted, an old copy would take the place of a newer note
export async function make(rows: Row[], x: { folders: Folder[]; tpls: Tpl[]; hl: Record<string, string> }): Promise<{ file: Blob; lost: number }> {
  const notes = rows.filter(r => !r.gone).map(r => r.mv && r.mv > (r.n.updatedAt ?? 0) ? { ...r.n, updatedAt: r.mv } : r.n), files: Back['files'] = {}, draws: Back['draws'] = {}, miss: string[] = []
  for (const id of new Set(notes.flatMap(n => fids(n.html)))) {
    const b = await file(id); if (!b) { miss.push('a file in a note'); continue }
    if (!(b instanceof Blob)) { draws[id] = b.strokes; continue }
    const data = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(b) })
    files[id] = { type: b.type, name: (b as File).name || '', size: b.size, data }
  }
  const local: Record<string, string> = {}; if (x.folders.length) local[IN.folders] = JSON.stringify(x.folders); if (Object.keys(x.hl).length) local[IN.read] = JSON.stringify({ hl: x.hl })
  return { lost: miss.length, file: new Blob([JSON.stringify({ app: 'verbo', kind: 'backup', v: 1, at: new Date().toISOString(), meta: { notes, ...(x.tpls.length ? { ntpls: x.tpls } : {}) }, local, files, works: {}, draws, mb: {}, manifest: { v: 1, notes: notes.length, highlights: 0, library: 0, books: 0, files: Object.keys(files).length, drawings: Object.keys(draws).length, margins: 0, missing: miss.slice(0, 50) } })], { type: 'application/json' }) }
}
