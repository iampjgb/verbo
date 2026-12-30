import type { Note, Row, Stored } from './db'
import { file } from './db'

export class Said extends Error {} // a reason to show
type Back = { app?: string; kind?: string; v?: number; meta?: { notes?: unknown }; files?: Record<string, { type?: string; name?: string; size?: number; data?: string; path?: string }>; draws?: Record<string, unknown[]>; local?: Record<string, string> }
const DAMAGED = 'This backup is damaged, or it didn’t finish downloading. Nothing was changed.'

let table: Uint32Array | null = null
function crc(b: Uint8Array) {
  if (!table) { table = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[i] = c >>> 0 } }
  let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = table[(c ^ b[i]) & 255] ^ (c >>> 8)
  return (c ^ 0xFFFFFFFF) >>> 0
}
// Big backups are a zip whose parts aren't compressed. Each part is read by itself, and checked
async function unzip(f: Blob) {
  const end = new DataView(await f.slice(Math.max(0, f.size - 65557)).arrayBuffer()); let p = end.byteLength - 22
  while (p >= 0 && end.getUint32(p, true) !== 0x06054b50) p--
  if (p < 0) throw new Said(DAMAGED)
  const n = end.getUint16(p + 10, true), at = end.getUint32(p + 16, true), d = new DataView(await f.slice(at, at + end.getUint32(p + 12, true)).arrayBuffer())
  const L = new Map<string, { at: number; size: number; crc: number; how: number }>()
  for (let i = 0, o = 0; i < n; i++) {
    if (o + 46 > d.byteLength || d.getUint32(o, true) !== 0x02014b50) throw new Said(DAMAGED)
    const nl = d.getUint16(o + 28, true); L.set(new TextDecoder().decode(new Uint8Array(d.buffer, o + 46, nl)), { at: d.getUint32(o + 42, true), size: d.getUint32(o + 24, true), crc: d.getUint32(o + 16, true), how: d.getUint16(o + 10, true) })
    o += 46 + nl + d.getUint16(o + 30, true) + d.getUint16(o + 32, true)
  }
  return { has: (k: string) => L.has(k), get: async (k: string) => {
    const e = L.get(k); if (!e || e.how) throw new Said(DAMAGED)
    const h = new DataView(await f.slice(e.at, e.at + 30).arrayBuffer()), s = e.at + 30 + h.getUint16(26, true) + h.getUint16(28, true)
    const b = new Uint8Array(await f.slice(s, s + e.size).arrayBuffer()) // a copy of the bytes: Safari keeps the whole file for a piece of one
    if (b.length !== e.size || crc(b) !== e.crc) throw new Said(DAMAGED)
    return b
  } }
}
const bytes = (d: string) => { const s = atob(d.slice(d.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b }

export async function open(f: File): Promise<{ notes: Note[]; files: Map<string, Stored>; lost: number }> {
  const h = new Uint8Array(await f.slice(0, 2).arrayBuffer()), Z = h[0] === 80 && h[1] === 75 ? await unzip(f) : null
  const LOCK = 'This backup is locked. The trial can’t open locked backups yet.'
  if (Z?.has('lock.json')) throw new Said(LOCK)
  let j: Back
  try { j = JSON.parse(Z ? new TextDecoder().decode(await Z.get('backup.json')) : await f.text()) } catch (e) { throw e instanceof Said ? e : new Said('This file isn’t a Verbo backup. Nothing was changed.') }
  if (j?.app === 'verbo' && j.kind === 'backup-locked') throw new Said(LOCK)
  if (j?.app !== 'verbo' || j.kind !== 'backup' || !j.meta) throw new Said('This file isn’t a Verbo backup. Nothing was changed.')
  if ((j.v ?? 1) > (Z ? 2 : 1)) throw new Said('This backup is from a newer Verbo. Nothing was changed.')
  const str = (v: unknown) => typeof v === 'string' ? v : ''
  const notes = (Array.isArray(j.meta.notes) ? j.meta.notes : []).filter((n): n is Note => !!n && typeof n === 'object' && /^(string|number)$/.test(typeof (n as Note).id)).map(n => ({ ...n, title: str(n.title), body: str(n.body), ...('html' in n ? { html: str(n.html) } : {}) }))
  // only the files that a note needs
  const need = new Set(notes.flatMap(n => [...(n.html ?? '').matchAll(/data-file="([^"]+)"/g)].map(m => m[1]))), files = new Map<string, Stored>(); let lost = 0
  for (const id of need) {
    const x = j.files?.[id], s = j.draws?.[id]
    if (Array.isArray(s)) { files.set(id, { strokes: s }); continue }
    try { const b = x && (x.path && Z ? await Z.get(x.path) : x.data ? bytes(x.data) : null); if (!b || (x!.size != null && b.length !== x!.size)) throw 0; files.set(id, new File([b as BlobPart], x!.name || 'file', { type: x!.type || '' })) } catch { lost++ }
  }
  return { notes, files, lost }
}

// The way back: a backup that the live app restores. Its restore keeps the newer version of a note and never throws one away
export async function make(rows: Row[]): Promise<Blob> {
  const notes = rows.filter(r => !r.gone).map(r => r.n), files: Back['files'] = {}, draws: Back['draws'] = {}
  for (const id of new Set(notes.flatMap(n => [...(n.html ?? '').matchAll(/data-file="([^"]+)"/g)].map(m => m[1])))) {
    const b = await file(id); if (!b) continue
    if (!(b instanceof Blob)) { draws[id] = b.strokes; continue }
    const data = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(b) })
    files[id] = { type: b.type, name: (b as File).name || '', size: b.size, data }
  }
  return new Blob([JSON.stringify({ app: 'verbo', kind: 'backup', v: 1, at: new Date().toISOString(), meta: { notes }, local: {}, files, works: {}, draws, mb: {}, manifest: { v: 1, notes: notes.length, highlights: 0, library: 0, books: 0, files: Object.keys(files).length, drawings: Object.keys(draws).length, margins: 0, missing: [] } })], { type: 'application/json' })
}
