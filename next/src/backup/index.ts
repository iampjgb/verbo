import { REAL, SWITCHED } from '../switch/where'
import { add } from '../books/add'
import { all as books, file as bookFile } from '../books/db'
import { BOOKS } from '../lib/bible'
import { get, put, saveFailed, small, type Disp, type Me, type Plan, type Prefs, type Remind, type ShareSet, type Stx, type Theme } from '../lib/store'
import type { Verse } from '../mem/core'
import { allRows, bring, fids, file, load, readLib, step, type Note, type Row, type Stored } from '../notes/db'
import { crc, gather, look, type Back, type Found } from '../notes/backup'
import { adopt, INWARD, inward, outward } from '../read/marks'
import { outward as carryOut } from '../notes/carry'
import { cleanVideos, marksIn, marksSaid, metaOut } from '../marks/data'
import { liveId, workOut, worksIn } from '../marks/work'
import { setView, view } from '../read/view'
import { newId, readSeal, sealPart, sealText, type Seal } from './seal'
import { check, FID, files as mbFiles, join, KEY, type Rec } from '../margin/core'
import { bin as mbBin, binIn, bringIn, out as mbOut } from '../margin/db'

// A whole backup: notes, highlights, settings, plans, memory verses, books and their files, in the live app's own shape. One saved here opens in the live app, and the other way round.
// The Margin Bible comes into the trial's own store, with its pictures and files. What the trial has no place for yet (bookmarks in books, videos and so on)
// is kept aside when it comes in, and goes out again with every backup. Margin Bible chapters kept aside by an older trial go out joined with the ones here.
type Json = Record<string, unknown>
type Aside = { local: Record<string, string>; meta: Json; mb: Json; works: Json; files: string[] }
const NONE: Aside = { local: {}, meta: {}, mb: {}, works: {}, files: [] }
const obj = (v: unknown): v is Json => !!v && typeof v === 'object' && !Array.isArray(v)
const parse = (t: string | null | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }
const aside = () => step<Aside>('readonly', (t, give) => { t.objectStore('meta').get('aside').onsuccess = e => give({ ...NONE, ...(e.target as IDBRequest<Aside | undefined>).result }) })
const L = (n: string) => `verbo-${n}` // a name inside a backup file, never one on this phone
// the live app's names for the reading choices, and the trial's
export const SAME = { fs: 'fs', font: 'font', spacing: 'sp', vnums: 'nums', red: 'red', xrMarks: 'letters', pics: 'pics', mbPen: 'pen', nmLk: 'names', parLk: 'par', orig: 'orig' } as const
export const SMALL = ['hap', 'urprog', 'jndot', 'nbk', 'nbkc', 'nbkpp', 'nbkd', 'nbkp', 'nblast', 'jnview', 'jntab', 'nbsh', 'npg', 'emo', 'tidy', 'words', 'link-recent', 'triv', 'money', 'units', 'harmlink', 'gnview', 'evview', 'tlworld', 'names'] // npg: spacing and paper of new notes. emo: the emoji used last. words: words that Check spelling leaves alone. link-recent: the links added last. triv to names: the study pages of the Library. nbk…: the notebook look, its cover, paper, tools, pages and the note open last in each notebook
export const DEF: Partial<Prefs> = { fs: 18, font: 'Literata', sp: 'comfortable', nums: true, red: true, letters: true, pics: true, pen: true, names: true, par: true, orig: 'both' }
export const many = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
export const isFull = (e: unknown) => (e as Error)?.name === 'QuotaExceededError' || /quota|space/i.test(String((e as Error)?.message ?? ''))
export class TooBig extends Error {}

// ---------- out
function settings(from: Aside): Record<string, string> {
  // what notes/carry.ts writes for the live app (Home and its widgets, Memorize's voice and repeats, recent searches, the notebook) and the
  // Margin Bible's choices: the ones here, over any kept aside. The reading choices and the rest are written below
  const mine = carryOut(), mbx = small('mb'); delete mine[L('read')]
  const o: Record<string, string> = { ...from.local, ...mine, ...(mbx !== null ? { [L('mb')]: mbx } : {}) }, p = get('prefs'), { b, c, v } = get('place'), more = parse(o[L('read')])
  o[L('read')] = JSON.stringify({ ...(obj(more) ? more : {}), ...Object.fromEntries(Object.entries(SAME).map(([a, k]) => [a, p[k]])), ver: p.ver, hl: get('hl'), ...outward(), book: BOOKS[b][0], ch: c, v })
  // videos (marks/data.ts): the ones here, joined with any kept aside by an older trial
  const vids = [...get('videos').list, ...cleanVideos(parse(o[L('videos')])).filter(v => !get('videos').list.some(x => x.id === v.id))]; if (vids.length) o[L('videos')] = JSON.stringify(vids); else delete o[L('videos')]
  o[L('theme')] = p.theme; const set = (n: string, x: unknown, has: boolean) => { if (has) o[L(n)] = JSON.stringify(x) }
  set('me', get('me'), !!Object.keys(get('me')).length); set('remind', get('remind'), !!get('remind').time); set('reading-plans', get('plans').list, !!get('plans').list.length); set('mem', get('mem').list, !!get('mem').list.length); set('days', get('days').list, !!get('days').list.length)
  set('disp', { ...get('disp'), ts: p.ts }, true); set('share', get('share'), true); set('stx', get('stx'), true); for (const k of SMALL) { const t = small(k); if (t !== null) o[L(k)] = t }
  if (small('view') !== null) { const { col2: on, c2fs: fs, c2font: font, il, w } = view(); set('col2', { on, fs, font }, true); set('ilx', { t: il.tr, m: il.me, g: il.gr, side: il.side }, true); set('spx', Math.round(w * 1000) / 10, true) }
  return o
}
type Part = { n: string; b: Blob; crc: number }
const BIT = 4 * 1048576, HEAVY = 25 * 1048576
const sum = async (b: Blob) => { let c = 0; for (let p = 0; p < b.size; p += BIT) c = crc(new Uint8Array(await b.slice(p, p + BIT).arrayBuffer()), c); return c }
function zip(parts: Part[]): Blob {
  const out: BlobPart[] = [], end: BlobPart[] = [], d = new Date(), tm = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, dt = Math.max(0, d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate(); let at = 0, len = 0; if (parts.length > 65000) throw new TooBig()
  for (const x of parts) {
    const n = new TextEncoder().encode(x.n), h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46)); h.setUint32(0, 0x04034b50, true); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true)
    for (const [v, o] of [[h, 4], [c, 6]] as const) { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, tm, true); v.setUint16(o + 8, dt, true); v.setUint32(o + 10, x.crc, true); v.setUint32(o + 14, x.b.size, true); v.setUint32(o + 18, x.b.size, true); v.setUint16(o + 22, n.length, true) }
    c.setUint32(42, at, true); out.push(h.buffer as ArrayBuffer, n, x.b); end.push(c.buffer as ArrayBuffer, n); at += 30 + n.length + x.b.size; len += 46 + n.length; if (at + len > 4290000000) throw new TooBig()
  }
  const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, parts.length, true); e.setUint16(10, parts.length, true); e.setUint32(12, len, true); e.setUint32(16, at, true)
  return new Blob([...out, ...end, e.buffer as ArrayBuffer], { type: 'application/zip' })
}
const dataUrl = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = () => no(r.error); r.readAsDataURL(b) })
const sha = async (b: Blob) => { try { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join('') } catch { return undefined } }
const newer = (r: Row): Note => r.mv && r.mv > (r.n.updatedAt ?? 0) ? { ...r.n, updatedAt: r.mv } : r.n

export type Saved = { file: File; at: string; what: string; locked: boolean; miss: string[]; note: string | null; ids: string[] }
export async function save(busy: () => void): Promise<Saved> {
  const seal: Seal | null = await readSeal(), at = new Date().toISOString(), X = await aside(), lib = await readLib(); await load(); await adopt()
  const notes = allRows().filter(r => !r.gone).map(newer), trash = allRows().filter(r => r.gone).map(r => ({ ...r.n, deletedAt: r.gone })), own = await books(), miss: string[] = []
  // every file, with the words for it when it can't be read
  const want = new Map<string, [say: string, get: () => Promise<Stored | undefined>, note?: string]>()
  for (const b of own) if (!liveId(b)) want.set(b.id, [`“${b.fname || b.title}”`, async () => { const f = await bookFile(b.id); return f && new File([f], b.fname, { type: f.type }) }])
  for (const [list, bin] of [[notes, false], [trash, true]] as const) for (const n of list) for (const id of fids(n.html)) if (!want.has(id)) { const d = new Date(n.createdAt ?? n.updatedAt ?? NaN); want.set(id, [`a file in ${bin ? 'a recently deleted note ' : 'your note '}“${n.title || 'Untitled'}”${isNaN(+d) ? '' : ` (${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`}`, () => file(id), bin ? undefined : n.id]) }
  // the Margin Bible: the chapters here, joined with any kept aside before; what is here wins. Its files go in like the others
  const M = await mbOut(), mb: Json = {}
  for (const [k, r] of Object.entries(M.mb)) mb[k] = r
  for (const [k, v] of Object.entries(obj(X.mb) ? X.mb : {})) { let b: Rec | null = null; try { b = KEY.test(k) ? check(v) : null } catch { /* kept as it was */ } mb[k] = b ? join(M.mb[k], b) : M.mb[k] ?? v }
  for (const [k, r] of Object.entries(mb)) {
    const q = k.split('/'), bn = BOOKS[+q[3]]?.[0], at = bn ? ` (${bn} ${q[4]})` : ''
    const ink = obj(r) && Array.isArray(r.ink) ? r.ink as unknown[] : [] // a chapter kept aside may not have the right shape: its files are still looked for, as the live app does
    for (const P of ink) for (const s of Array.isArray(P) ? P as Json[] : []) if (obj(s) && s.t === 'md' && typeof s.f === 'string' && FID.test(s.f) && !want.has(s.f)) { const id = s.f; want.set(id, [`${s.d === 'img' ? 'a picture' : s.d === 'aud' ? 'a voice note' : 'a file'} in your Margin Bible${at}`, async () => M.files.get(id) ?? await file(id)]) }
  }
  // margins taken out of chapters, waiting in Recently deleted: in the live app's own place (ntrash), with their files
  const mgBin = await mbBin().catch(() => [])
  for (const e of mgBin) for (const id of JSON.stringify(e.mg).match(/mbf[\w-]+/g) ?? []) if (FID.test(id) && !want.has(id)) want.set(id, ['a file in a removed margin', () => file(id)])
  for (const v of get('videos').list) if (v.k === 'file' && !want.has(v.id)) want.set(v.id, [`the video “${v.t || 'Untitled'}”`, () => file(v.id)])
  for (const id of X.files) if (!want.has(id)) want.set(id, ['a file kept for the everyday app', () => file(id)])
  const files: NonNullable<Back['files']> = {}, draws: Record<string, unknown[]> = {}, blobs = new Map<string, Blob>(), gone: (string | undefined)[] = []; let size = 0
  for (const [id, [say, read, note]] of want) { let x: Stored | undefined; try { x = await read() } catch { /* named below */ } if (!x) { miss.push(say); gone.push(note); continue } if (x instanceof Blob) { blobs.set(id, x); size += x.size } else draws[id] = x.strokes }
  const heavy = size > HEAVY, parts: Part[] = [], bid = heavy ? await newId() : ''; if (heavy) busy()
  let k = 0; const real = new Map<string, string>(), part = async (path: string, b: Blob): Promise<Part> => { if (!seal) return { n: path, b, crc: await sum(b) }; const n = path === 'backup.json' ? 'index' : `part-${++k}`; real.set(path, n); return { n, ...await sealPart(seal, bid, n, b) } }
  for (const [id, b] of blobs) {
    const name = (b as File).name ?? ''; if (!heavy) { files[id] = { type: b.type, name, size: b.size, sha: await sha(b), data: await dataUrl(b) } as (typeof files)[string]; continue }
    const path = `files/${id}-${name.replace(/[^\w.-]+/g, '_').slice(-60) || 'file' + (/^[a-z]+\/([a-z0-9]{2,5})$/.test(b.type) ? '.' + b.type.split('/')[1].replace('jpeg', 'jpg') : '')}`; parts.push(await part(path, b)); files[id] = { type: b.type, name, size: b.size, path: real.get(path) ?? path }
  }
  const shelf = [...(Array.isArray(X.meta.libUser) ? X.meta.libUser as Json[] : []), ...own.filter(b => files[b.id]).map(b => ({ id: b.id, user: true, work: false, file: true, fname: b.fname, fsize: b.fsize, fsha: b.fsha ?? undefined, init: b.title.slice(0, 2), title: b.title, sub: b.sub, type: b.kind, tag: b.tag, cover: null, desc: b.desc }))]
  const meta: Json = { ...X.meta, ...metaOut(X.meta), notes, ntrash: [...trash, ...mgBin], libUser: shelf, ...(lib.tpls.length ? { ntpls: lib.tpls } : {}), ...(lib.prefs ? { ntplPrefs: lib.prefs } : {}) }, local = settings(X), works: Json = { ...X.works }; if (lib.folders.length) local[L('folders')] = JSON.stringify(lib.folders)
  // a book that came over as the live app's converted text goes back as that text, under the live app's own id (marks/work.ts)
  for (const b of own) { if (!liveId(b)) continue; const o = await workOut(b, await bookFile(b.id).catch(() => undefined)); if (!o) { miss.push(`“${b.title}”`); continue } works[o.id] = o.work; if (!shelf.some(q => obj(q) && q.id === o.id)) shelf.push(o.row) }
  if (heavy) for (const [id, w] of Object.entries(works)) { const path = `books/${id}.json`; parts.push(await part(path, new Blob([JSON.stringify(w)], { type: 'application/json' }))); works[id] = { title: (w as Json).title ?? '', path: real.get(path) ?? path } }
  const list = (v: unknown) => Array.isArray(v) ? v.length : 0, out = { app: 'verbo', kind: 'backup', v: heavy ? 2 : 1, at, meta, local, files, works, draws, mb, manifest: { v: 1, notes: notes.length, highlights: list(meta.hls), library: shelf.length, books: Object.keys(works).length, files: Object.keys(files).length, drawings: Object.keys(draws).length, margins: Object.keys(mb).length, missing: miss.slice(0, 50) } }
  let b: Blob
  if (heavy) {
    parts.unshift(await part('backup.json', new Blob([JSON.stringify(out)], { type: 'application/json' })))
    if (seal) { const j = new Blob([JSON.stringify({ app: 'verbo', kind: 'backup-locked', v: 2, at, id: bid, lock: { pass: seal.pass, rec: seal.rec } })]); parts.unshift({ n: 'lock.json', b: j, crc: await sum(j) }) }
    b = zip(parts)
  } else b = seal ? await sealText(seal, JSON.stringify(out)) : new Blob([JSON.stringify(out)], { type: 'application/json' })
  void navigator.storage?.persist?.().catch(() => false)
  const nb = own.filter(x => files[x.id]).length + Object.keys(works).length
  return { file: new File([b], `verbo-backup-${seal ? 'locked-' : ''}${new Date().toLocaleDateString('en-CA')}${heavy ? '.zip' : '.json'}`, { type: b.type }), at, what: many(notes.length, 'note') + (nb ? `, ${many(nb, 'book')}` : ''), locked: !!seal, miss, note: miss.length && gone.length === miss.length && gone.every(Boolean) ? gone[0]! : null, ids: [...Object.keys(files), ...Object.keys(draws)] }
}
// only once the file has left the app: the day of the backup, and what is in it
export function record(x: Saved) { small('bkfiles', JSON.stringify(x.ids)); if (x.miss.length) small('lastbackup-part', x.at); else { small('lastbackup', x.at); small('lastbackup-part', '') } }

// ---------- in
export { look }
const count = (j: Back) => {
  const n: Record<string, number> = { photo: 0, video: 0, 'voice note': 0, drawing: Object.keys(j.draws ?? {}).length, book: Object.keys((j as { works?: Json }).works ?? {}).length, file: 0 }, shelf = new Set(((j.meta?.['libUser' as never] ?? []) as Json[]).filter?.(x => x?.file).map(x => x.id))
  for (const [id, x] of Object.entries(j.files ?? {})) { const t = x?.type ?? ''; if (shelf.has(id)) { if (!(j as { works?: Json }).works?.[id]) n.book++ } else n[/^image/.test(t) ? 'photo' : /^video/.test(t) ? 'video' : /^audio/.test(t) ? 'voice note' : 'file']++ }
  return n
}
const words = (n: Record<string, number>) => { const a = Object.keys(n).filter(k => n[k]).map(k => many(n[k], k)), t = a.length < 2 ? a[0] ?? '' : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`; return t.charAt(0).toUpperCase() + t.slice(1) }
const when = (n: { updatedAt?: number; createdAt?: number }) => n.updatedAt ?? n.createdAt ?? 0
export type RowT = { k: 'ok' | 'in' | 'keep' | 'bad'; t: string; s: string }
export type Plan2 = { rows: RowT[]; low: boolean; left: string; ask: string }
// what this backup would bring, before anything changes. rows is empty when it holds no files that are new here
export async function plan({ j }: Found): Promise<Plan2> {
  await load(); const here = new Map(allRows().filter(r => !r.gone).map(r => [r.id, newer(r)])), nt = (Array.isArray(j.meta?.notes) ? j.meta.notes as Note[] : []).filter(x => x?.id != null), nNew = nt.filter(x => !here.has(String(x.id))).length, nUp = nt.filter(x => { const h = here.get(String(x.id)); return h && when(x) > when(h) }).length
  const n = count(j), left = words(n), parts = [nNew ? `${nNew} new ${nNew === 1 ? 'note' : 'notes'}` : '', nUp ? `${nUp} newer ${nUp === 1 ? 'copy of a note' : 'copies of notes'}` : ''].filter(Boolean)
  const ask = `${parts.length ? `Add ${parts.join(' and ')} from this backup, with any highlights, bookmarks and settings this phone doesn’t have?` : 'The notes in this backup are already on this phone. Add any highlights, bookmarks and settings this phone doesn’t have?'} Nothing on this phone is removed. Verbo will reload.`
  let size = 0, need = 0, more = 0; const own = new Set((await books()).map(b => b.fname + b.fsize)), X = await aside()
  for (const [id, x] of Object.entries(j.files ?? {})) { const s = x.size ?? Math.round((x.data ?? '').length * .75), has = own.has((x.name ?? '') + s) || !!(await file(id).catch(() => undefined)); size += s; if (!has) { need += s; more++ } }
  for (const id of Object.keys(j.draws ?? {})) if (!(await file(id).catch(() => undefined))) more++
  for (const [id, w] of Object.entries((j as { works?: Json }).works ?? {})) if (!X.works[id]) { more++; if (!obj(w) || !w.path) { const s = JSON.stringify(w).length; size += s; need += s } }
  if (!more) return { rows: [], low: false, left: '', ask }
  const mb = (b: number) => b < 1048576 ? 'Less than 1 MB' : `${Math.round(b / 1048576).toLocaleString('en-US')} MB`, low1 = (t: string) => t.replace(/^L/, 'l'); let free: number | null = null; try { const e = await navigator.storage.estimate(); if (e.quota) free = Math.max(0, e.quota - (e.usage ?? 0)) } catch { /* not known here */ }
  const low = free !== null && free < need * 1.1, d = new Date(j.at ?? NaN), lots = Object.values(n).reduce((a, b) => a + b, 0) > 1, all = nt.length === 1 ? 'It is' : 'All are'
  const rows: RowT[] = [{ k: 'in', t: nt.length ? `${nt.length.toLocaleString('en-US')} ${nt.length === 1 ? 'note' : 'notes'}` : 'Highlights, bookmarks and settings', s: (isNaN(+d) ? '' : `Backup from ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}. `) + (nt.length ? `${nNew ? `${nNew === nt.length ? all : `${nNew} ${nNew === 1 ? 'is' : 'are'}`} new here${nUp ? `, ${nUp} newer than yours` : ''}` : nUp ? `${nUp} ${nUp === 1 ? 'is' : 'are'} newer than yours` : `${all} already here`}. With highlights, bookmarks and settings.` : '') },
    { k: 'in', t: left, s: mb(size) + (need < size && need ? `, ${low1(mb(need))} not on this phone yet` : '') }]
  if (low) rows.push({ k: 'bad', t: 'This phone may not have room for everything', s: `About ${low1(mb(free!))} is free.` })
  rows.push({ k: 'keep', t: `Notes only leaves ${lots ? 'these' : 'this'} out`, s: `You can add ${lots ? 'them' : 'it'} later from the same backup, so keep the file. Nothing on this phone is removed.` })
  return { rows, low, left, ask }
}
const shareOf = (o: Json): ShareSet => ({ bg: typeof o.bg === 'string' ? o.bg : 's:sea', shape: o.shape === '4:5' || o.shape === '9:16' ? o.shape : '1:1', txt: o.txt === 'light' || o.txt === 'dark' ? o.txt : 'auto', mark: o.mark !== false })
const fresh = (k: string) => small(k) === null // nothing of this was saved here yet
export async function restore(f: Found, light: boolean): Promise<{ title: string; rows: RowT[] }> {
  const x = await gather(f, true, light), j = f.j, m = (j.meta ?? {}) as Json, local = Object.fromEntries(Object.entries(obj(j.local) ? j.local : {}).filter((e): e is [string, string] => typeof e[1] === 'string')), left = words(count(j)), bad = [...x.lostN]
  // notes first: they come in as one step, or not at all
  const r = await bring({ notes: x.notes, bin: x.bin, files: x.files, folders: x.folders, tpls: x.tpls, prefs: x.prefs ?? undefined })
  // books: the trial makes its own copy from the file. Everything that has no place here yet is kept aside
  const shelf = (Array.isArray(m.libUser) ? m.libUser as Json[] : []).filter(b => obj(b) && typeof b.id === 'string' && !String(b.id).startsWith('pre-')), mine = shelf.filter(b => b.file && x.files.get(b.id as string) instanceof Blob)
  for (const kind of ['Books', 'Documents'] as const) { const l = mine.filter(b => (b.type === 'Documents') === (kind === 'Documents')).map(b => { const q = x.files.get(b.id as string) as File; return new File([q], (b.fname as string) || q.name, { type: q.type }) }); if (l.length) await add(l, kind) }
  const X = await aside(), W: Json = {}
  if (!light) for (const [id, w] of Object.entries((j as { works?: Json }).works ?? {})) { if (mine.some(b => b.id === id)) continue; try { const v = obj(w) && typeof w.path === 'string' && f.zip ? JSON.parse(await (await f.take(w.path)).text()) : w; if (obj(v) && Array.isArray(v.secs)) W[id] = v } catch { bad.push((obj(w) && w.title as string) || 'a book') } }
  // the Margin Bible: chapters with the right name and shape join the ones here, with their files. A damaged one is named below, as the live app does
  const inMb: Record<string, Rec> = {}, jm = (j as { mb?: unknown }).mb
  for (const [k, v] of Object.entries(obj(jm) ? jm : {})) { if (!KEY.test(k)) continue; let r: Rec | null = null; try { r = check(v) } catch { /* damaged */ } if (r) inMb[k] = r; else bad.push('a Margin Bible page') }
  const mbIds = new Set(Object.values(inMb).flatMap(mbFiles)), mbHas = new Map([...x.files].filter((e): e is [string, Blob] => mbIds.has(e[0]) && e[1] instanceof Blob))
  const inNotes = new Set([...x.notes, ...x.bin].flatMap(n => fids(n.html))), more = [...x.files].filter(([id]) => !inNotes.has(id) && !mbIds.has(id) && !mine.some(b => b.id === id)), rest0 = shelf.filter(b => W[b.id as string])
  // books the live app keeps only as converted text become books here from that text (marks/work.ts); one that can't be read stays aside
  const conv = await worksIn(rest0.map(u => ({ u, w: W[u.id as string] }))), done = new Set(Object.keys(conv.map)), rest = rest0.filter(b => !done.has(b.id as string))
  const merge = (a: unknown, b: unknown) => Array.isArray(a) && Array.isArray(b) ? [...a, ...b.filter(q => !a.some(z => obj(z) && obj(q) && z.id === q.id))] : a ?? b, keep: Aside = { local: { ...X.local }, meta: { ...X.meta }, mb: { ...X.mb }, works: { ...Object.fromEntries(Object.entries(W).filter(([id]) => !done.has(id))), ...X.works }, files: [...new Set([...X.files, ...more.map(e => e[0])])] }
  if (m.wnotes !== undefined) keep.meta.wnotes = merge(X.meta.wnotes, m.wnotes); keep.meta.libUser = merge(X.meta.libUser ?? [], rest) // highlights and bookmarks in books come in below (marks/data.ts)
  const OURS = new Set(['read', 'videos', 'theme', 'me', 'remind', 'reading-plans', 'mem', 'days', 'disp', 'stx', 'share', 'folders', 'lastbackup', 'lastbackup-part', 'bkfiles', 'offready', ...SMALL].map(L)); for (const [k, v] of Object.entries(local)) if (!OURS.has(k)) keep.local[k] ??= v
  const rd = parse(local[L('read')]), R = obj(rd) ? rd : {}, was = parse(X.local[L('read')]); const { hl: _h, book, ch, v, ver, ...extra } = R; for (const k of [...Object.keys(SAME), ...INWARD]) delete extra[k]; keep.local[L('read')] = JSON.stringify({ ...extra, ...(obj(was) ? was : {}) })
  await step<void>('readwrite', t => { t.objectStore('meta').put(keep, 'aside'); for (const [id, b] of more) t.objectStore('files').put(b, id) })
  // its files first, where none is here under that name yet (a chapter that is already the same here still gets the file it was missing), then the chapters
  if (mbHas.size) await step<void>('readwrite', t => { const s = t.objectStore('files'); for (const [id, b] of mbHas) { const q = s.getKey(id); q.onsuccess = () => { if (q.result === undefined) s.put(b, id) } } })
  const nMb = await bringIn(inMb)
  await binIn((Array.isArray(m.ntrash) ? m.ntrash : []).filter(e => obj(e) && 'mg' in e)).catch(() => 0) // margins taken out, still in Recently deleted: their files came in with the others
  // highlights and bookmarks in library books, and videos: into the trial's own places. A video comes when its file came, or when it is on the web
  const ownNow = await books(), map: Record<string, string> = {}; for (const u of mine) { const f = x.files.get(u.id as string) as File, h = ownNow.find(b => b.fname === ((u.fname as string) || f.name) && b.fsize === f.size); if (h) map[u.id as string] = h.id }; Object.assign(map, conv.map)
  const mk = marksIn(parse(local[L('videos')]), m, id => x.files.get(id) instanceof Blob, map)
  // settings: what was chosen on this phone stays; what is still as it comes takes the backup's
  let room = true; const set: typeof put = (k, y) => { put(k, y); if (saveFailed()) room = false }, newPhone = fresh('prefs')
  const pr = { ...get('prefs') } as Json, d0 = get('disp'); for (const [a, k] of Object.entries(SAME)) if (typeof R[a] === typeof pr[k] && pr[k] === DEF[k]) pr[k] = R[a]
  const th = local[L('theme')] as Theme; if (['eink', 'paper', 'white', 'dark'].includes(th) && (newPhone || pr.theme === 'eink')) pr.theme = th; if (typeof ver === 'string' && pr.ver === 'BSB') pr.ver = ver
  const D = parse(local[L('disp')]), D1 = obj(D) ? D as Partial<Disp> & { ts?: number } : null; if (D1 && fresh('disp')) { const { ts, ...y } = D1; set('disp', { ...d0, ...y }); if (ts && pr.ts === 1) pr.ts = ts }
  set('prefs', pr as Prefs); set('hl', { ...x.hl, ...get('hl') }); if (!inward(R).ok) room = false
  const sh = parse(local[L('share')]); if (obj(sh) && fresh('share')) set('share', shareOf(sh))
  const P = get('place'), bi = BOOKS.findIndex(b => b[0] === book); if (P.b === 42 && (P.c === 1 || P.c === 3) && bi >= 0 && +(ch as number) >= 1 && +(ch as number) <= BOOKS[bi][1]) set('place', { b: bi, c: +(ch as number), v: +(v as number) || 1 })
  const M = parse(local[L('me')]); if (obj(M) && !get('me').name && !get('me').verse) set('me', M as Me); const Z = parse(local[L('remind')]); if (obj(Z) && !get('remind').time) set('remind', Z as Remind)
  const S = parse(local[L('stx')]); if (obj(S) && fresh('stx')) set('stx', { ...get('stx'), ...S } as Stx); const G = parse(local[L('reading-plans')]); if (Array.isArray(G) && !get('plans').list.length) set('plans', { list: (G as Plan[]).filter(q => obj(q) && typeof q.id === 'string' && /^\d{4}-\d\d-\d\d$/.test(q.start) && obj(q.read)) })
  const Q = parse(local[L('days')]); if (Array.isArray(Q) && !get('days').list.length) set('days', { list: Q.filter((q): q is string => typeof q === 'string') })
  const V = parse(local[L('mem')]); if (Array.isArray(V)) { const o = new Map(get('mem').list.map(q => [q.id, q])); for (const q of V as (Verse & { up?: number })[]) if (obj(q) && q.id && (!o.has(q.id) || (q.up ?? 0) > ((o.get(q.id) as { up?: number }).up ?? 0))) o.set(q.id, q); set('mem', { list: [...o.values()] }) }
  for (const k of SMALL) if (local[L(k)] !== undefined && fresh(k)) small(k, local[L(k)])
  if (typeof local[L('mb')] === 'string' && fresh('mb')) { try { const m = JSON.parse(local[L('mb')]); if (obj(m)) small('mb', JSON.stringify(m)) } catch { /* left as it is */ } } // the Margin Bible's choices
  // two columns, the lines of word by word, and the width of the split view
  if (fresh('view')) {
    const c = parse(local[L('col2')]), i = parse(local[L('ilx')]), w = +(local[L('spx')] ?? NaN)
    if (obj(c)) setView({ col2: c.on === true, ...(typeof c.fs === 'number' ? { c2fs: c.fs } : {}), ...(typeof c.font === 'string' ? { c2font: c.font } : {}) })
    if (obj(i)) setView({ il: { tr: i.t !== false, me: i.m !== false, gr: i.g === true, side: i.side === true } })
    if (w >= 28 && w <= 72) setView({ w: w / 100 })
  }
  // what came of it, in words
  const rows: RowT[] = [], got = [r.added ? `${r.added} new ${r.added === 1 ? 'note' : 'notes'}` : '', r.newer ? `${r.newer} newer ${r.newer === 1 ? 'copy of a note' : 'copies of notes'}` : ''].filter(Boolean).join(' and ')
  rows.push({ k: 'ok', t: got ? `Added ${got}` : 'Added what this phone didn’t have', s: 'Nothing on this phone was removed.' })
  if (r.kept) rows.push({ k: 'keep', t: `Kept both versions of ${r.kept === 1 ? 'a note' : `${r.kept} notes`}`, s: `${r.kept === 1 ? 'It was' : 'They were'} changed on both devices. Nothing was lost: one version is in the note, and the other is beside it, marked “(from the backup)”.` })
  // the live app's own words
  if (nMb) rows.push({ k: 'ok', t: 'Added marks to ' + nMb + (nMb === 1 ? ' chapter' : ' chapters') + ' in your Margin Bible', s: 'Marks already here were kept.' })
  for (const t of marksSaid(mk)) rows.push({ k: mk.failed ? 'bad' : 'ok', t: t.replace(/\.$/, ''), s: mk.failed ? 'Your notes are saved.' : 'Ones already here were kept.' })
  if (mk.vleft) rows.push({ k: 'bad', t: `${many(mk.vleft, 'video')} without ${mk.vleft === 1 ? 'its file' : 'their files'}`, s: 'The backup doesn’t hold the file, so the video stays out.' })
  if (conv.added.length) rows.push({ k: 'ok', t: `Added ${many(conv.added.length, 'book')} as the ${REAL} converted ${conv.added.length === 1 ? 'it' : 'them'}`, s: 'There was no file to convert again, so the text came over as it was.' })
  if (rest.length) rows.push({ k: 'keep', t: `Kept for the everyday app: ${many(rest.length, 'book')}`, s: `${SWITCHED ? 'Verbo' : 'The trial'} can’t show these yet. They go into every backup you save here.` })
  if (light && left) rows.push({ k: 'keep', t: `Left out: ${left}`, s: `Keep this backup file. When your phone has space, restore it again to add ${/^1 [a-z ]+$/i.test(left) ? 'it.' : 'them.'}` })
  for (const n of bad) rows.push({ k: 'bad', t: `“${n}” wasn’t restored`, s: 'This part of the backup file is damaged.' }); if (!room) rows.push({ k: 'bad', t: 'Some settings weren’t restored', s: 'There was no room for them. Your notes, highlights and books are saved.' })
  const nf = bad.length + +!room; return { title: nf ? `Restore finished with ${many(nf, 'problem')}` : 'Backup restored', rows }
}
