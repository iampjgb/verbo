// Highlights and bookmarks in library books, and videos: what the live app keeps of them, checked, joined with what is here, and given back.
// The shapes are the live app's own (its database's hls and bms; verbo-videos), so a backup goes both ways. Bookmarks and tags on verses are read/marks.ts.
// Joining never takes anything away: a mark made here stays, and the live app's are added beside it.
import { BOOKS } from '../lib/bible'
import { get, put, saveFailed, type BookBm, type BookHl, type Video } from '../lib/store'

type Json = Record<string, unknown>
const obj = (v: unknown): v is Json => !!v && typeof v === 'object' && !Array.isArray(v)
const parse = (t: string | null | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }
const str = (v: unknown, n: number) => typeof v === 'string' ? v.slice(0, n) : ''
const VID = `verbo-videos` // the live app's list of videos, as a backup names it

export const colorName = (c: string) => c.charAt(0).toUpperCase() + c.slice(1)
// a verse as the live app names it: "John 3:16", "Psalms 23:1"
const REF = /^([1-3]?[A-Za-z ]+) (\d{1,3}):(\d{1,3})$/
export function spot(ref: string): { b: number; c: number; v: number } | null {
  const m = REF.exec(ref); if (!m) return null
  const b = BOOKS.findIndex(x => x[0] === m[1]), c = +m[2], v = +m[3]
  return b >= 0 && c >= 1 && c <= BOOKS[b][1] && v >= 1 && v <= 200 ? { b, c, v } : null
}
const ID = /^[\w:.-]{1,80}$/

// ---------- checks: what is wrong is left out, never guessed
const sec = (v: unknown) => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 1e5
export function cleanBookHl(v: unknown): BookHl[] {
  return (Array.isArray(v) ? v : []).filter(obj).filter(x => typeof x.id === 'string' && ID.test(x.id) && typeof x.work === 'string' && ID.test(x.work) && sec(x.sec) && typeof x.q === 'string' && !!x.q && typeof x.c === 'string' && /^[a-z]{2,12}$/.test(x.c))
    .map(x => ({ id: x.id as string, work: x.work as string, sec: x.sec as number, q: str(x.q, 4000), c: x.c as string, ...(typeof x.s === 'number' ? { s: x.s } : {}), ...(typeof x.e === 'number' ? { e: x.e } : {}), ...(typeof x.nid === 'string' ? { nid: x.nid } : {}) }))
}
export function cleanBookBm(v: unknown): BookBm[] {
  return (Array.isArray(v) ? v : []).filter(obj).filter(x => typeof x.id === 'string' && ID.test(x.id) && typeof x.work === 'string' && ID.test(x.work) && sec(x.sec) && typeof x.q === 'string')
    .map(x => ({ id: x.id as string, work: x.work as string, sec: x.sec as number, q: str(x.q, 200), ...(typeof x.label === 'string' ? { label: str(x.label, 200) } : {}), ...(typeof x.when === 'string' ? { when: str(x.when, 40) } : {}) }))
}
// as the live app's vdGet: a file of the phone, a YouTube video or a web address
export function cleanVideos(v: unknown): Video[] {
  return (Array.isArray(v) ? v : []).filter(obj).filter(x => typeof x.id === 'string' && /^[\w-]{1,64}$/.test(x.id) && (x.k === 'file' || (x.k === 'yt' && typeof x.yt === 'string' && /^[\w-]{11}$/.test(x.yt)) || (x.k === 'url' && typeof x.url === 'string' && /^https:\/\//i.test(x.url))))
    .map(x => ({ ...x, t: str(x.t, 120), ref: str(x.ref, 60), ...(typeof x.th === 'string' && !/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(x.th) ? { th: '' } : {}) }) as Video)
}

// ---------- joining what the live app has into what is here
const byId = <T extends { id: string }>(here: T[], come: T[]) => { const have = new Set(here.map(x => x.id)), add = come.filter(x => !have.has(x.id)); return { list: add.length ? [...here, ...add] : here, n: add.length } }
export type MarksIn = { bookhl: number; bookbm: number; videos: number; failed: boolean; vleft: number }
// videos: the live app's verbo-videos; meta: its database's hls and bms; files: whether a video's file is here now
// map: the ids of the person's own books here, by the live app's id, so marks in them open the book here
export function marksIn(videos: unknown, meta: Json, files: (id: string) => boolean, map: Record<string, string> = {}): MarksIn {
  const out: MarksIn = { bookhl: 0, bookbm: 0, videos: 0, failed: false, vleft: 0 }
  const re = <T extends { work: string }>(l: T[]) => l.map(x => map[x.work] ? { ...x, work: map[x.work] } : x)
  const h1 = byId(get('bookhl').list, re(cleanBookHl(meta.hls))); if (h1.n) { put('bookhl', { list: h1.list }); out.bookhl = h1.n }
  const b1 = byId(get('bookbm').list, re(cleanBookBm(meta.bms))); if (b1.n) { put('bookbm', { list: b1.list }); out.bookbm = b1.n }
  const all = cleanVideos(videos), ok = all.filter(v => v.k !== 'file' || files(v.id)); out.vleft = all.length - ok.length
  const v1 = byId(get('videos').list, ok); if (v1.n) { put('videos', { list: v1.list }); out.videos = v1.n }
  out.failed = saveFailed()
  return out
}
export const marksSaid = (r: MarksIn | undefined) => !r ? [] : r.failed ? ['Some marks in books or videos couldn’t be saved. This device has no room left.'] : [
  r.bookhl + r.bookbm ? `${r.bookhl + r.bookbm} ${r.bookhl + r.bookbm === 1 ? 'mark' : 'marks'} in library books added.` : '', r.videos ? `${r.videos} ${r.videos === 1 ? 'video' : 'videos'} added.` : '',
].filter(Boolean)

// ---------- out, in the live app's names, for a backup
export const videosOut = (): Record<string, string> => { const l = get('videos').list; return l.length ? { [VID]: JSON.stringify(l) } : {} }
// hls and bms of a backup: the ones here, with any kept aside by an older trial that aren't here
export function metaOut(aside: Json = {}): Json {
  const h = byId(get('bookhl').list, cleanBookHl(aside.hls)).list, b = byId(get('bookbm').list, cleanBookBm(aside.bms)).list
  return { ...(h.length ? { hls: h } : {}), ...(b.length ? { bms: b } : {}) }
}
export const videoFileIds = (): string[] => get('videos').list.filter(v => v.k === 'file').map(v => v.id)
// a backup's verbo-videos, read from its local settings
export const videosOf = (local: Record<string, string>) => cleanVideos(parse(local[VID]))
