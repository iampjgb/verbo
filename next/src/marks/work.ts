import { REAL } from '../switch/where'
// A book of the person's own that the live app keeps only as converted text (its works store), with no file it came from.
// It becomes a book here from that text: its sections and contents as they are, its pictures moved out of the text, and all of it through the same
// allow list as any book of one's own (books/safe.ts) when it is shown. The live app's record is kept as the book's file, so a backup gives it back
// to the live app as the same converted book, under its own id, and never as a file to convert again.
import { all, save, type Book, type Kind, type Pic, type Sec, type Toc } from '../books/db'

type Json = Record<string, unknown>
const obj = (v: unknown): v is Json => !!v && typeof v === 'object' && !Array.isArray(v)
export const KEEP = /\.verbo\.json$/ // the name of the file such a book keeps: the live app's record
export const liveId = (b: Book) => b.fsha?.startsWith('work:') ? b.fsha.slice(5) : null
const str = (v: unknown, n: number) => typeof v === 'string' ? v.slice(0, n) : ''

function bytes(d: string): Uint8Array { const s = atob(d), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b }
// a picture written into the text, as the trial keeps pictures: a PNG or JPEG as a file, a drawing (SVG) as its address. Any other kind is left out
function pic(src: string): Pic | null {
  const m = /^data:(image\/(?:png|jpeg|jpg));base64,([\w+/=\s]+)$/i.exec(src)
  if (m) { try { return new Blob([bytes(m[2].replace(/\s+/g, '')) as BlobPart], { type: m[1].toLowerCase().replace('jpg', 'jpeg') }) } catch { return null } }
  return /^data:image\/svg\+xml,/i.test(src) ? src : null
}
// the record's sections in order: the live app keeps them as a list, or as an object by number
const list = (v: unknown): unknown[] => Array.isArray(v) ? v : obj(v) ? Object.keys(v).filter(k => /^\d+$/.test(k)).sort((a, b) => +a - +b).map(k => v[k]) : []

// u: the live app's row for the book in its library list; w: its record in the works store. null when it holds nothing to read
export function made(u: Json, w: unknown, id: string): { book: Book; text: { id: string; secs: Sec[]; toc: Toc }; pics: Pic[]; file: Blob } | null {
  if (!obj(w)) return null
  const pics: Pic[] = [], secs: Sec[] = list(w.secs).map((s, i) => {
    const S = obj(s) ? s : {}, parts = Array.isArray(S.parts) ? S.parts.filter((p): p is string => typeof p === 'string') : Array.isArray(S.html) ? S.html.filter((p): p is string => typeof p === 'string') : []
    const t = str(S.title, 200) || str(S.t, 200) || `Part ${i + 1}`
    if (S.e === true || !parts.length) return { t, html: null }
    // pictures: out of the text, into the book's own list, each named by its place there (data-pic). Parsed as an inert document: nothing in it runs
    const d = new DOMParser().parseFromString('<body>' + parts.join('') + '</body>', 'text/html')
    d.body.querySelectorAll('img').forEach(x => { const p = pic(x.getAttribute('src') ?? ''); x.removeAttribute('src'); if (!p) { x.remove(); return } x.setAttribute('data-pic', String(pics.length)); pics.push(p) })
    return { t, html: d.body.innerHTML }
  })
  if (!secs.some(s => s.html !== null)) return null
  const toc: Toc = (Array.isArray(w.toc) ? w.toc : []).filter(obj).filter(x => typeof x.sec === 'number' && x.sec >= 0 && x.sec < secs.length).map(x => ({ t: str(x.t, 200) || secs[x.sec as number].t, sec: x.sec as number, id: str(x.id, 80), lvl: typeof x.lvl === 'number' ? Math.max(0, Math.min(4, x.lvl)) : 0 }))
  const title = (str(u.title, 200) || str(w.title, 200) || 'Untitled').trim(), author = str(w.author, 200) || '', kind: Kind = u.type === 'Documents' ? 'Documents' : 'Books'
  const file = new Blob([JSON.stringify(w)], { type: 'application/json' }), n = secs.filter(s => s.html !== null).length
  const cover = typeof w.cover === 'string' && /^data:image\/(?:png|jpeg);base64,[\w+/=]+$/.test(w.cover) ? w.cover : null
  const book: Book = { id, title, author, kind, sub: `${author || 'Your file'} · From the ${REAL}`, desc: `Brought over from the ${REAL}, as it was converted there. It stays on this phone. ${n} ${n === 1 ? 'section' : 'sections'}, ${pics.length} ${pics.length === 1 ? 'image' : 'images'}.`, tag: 'Verbo', fname: title.replace(/[^\w .-]+/g, '').slice(0, 60).trim() + '.verbo.json', fsize: file.size, fsha: 'work:' + String(u.id), cover, at: Date.now(), use: file.size + secs.reduce((a, s) => a + (s.html?.length ?? 0), 0) + pics.reduce((a: number, p) => a + (typeof p === 'string' ? p.length : p.size), 0) }
  return { book, text: { id, secs, toc }, pics, file }
}

// each converted book that isn't here yet. map: the live app's id to the id here (one already here counts too); bad: those that couldn't be read or saved
export async function worksIn(items: { u: Json; w: unknown }[]): Promise<{ added: string[]; map: Record<string, string>; bad: number }> {
  const out = { added: [] as string[], map: {} as Record<string, string>, bad: 0 }, have = await all()
  for (const [k, { u, w }] of items.entries()) {
    const was = have.find(b => b.fsha === 'work:' + String(u.id)); if (was) { out.map[String(u.id)] = was.id; continue }
    const id = 'u' + Date.now().toString(36) + 'w' + k, x = made(u, w, id); if (!x) { out.bad++; continue }
    try { await save(x); out.added.push(id); out.map[String(u.id)] = id } catch { out.bad++ }
  }
  return out
}
// for a backup: the live app's row and record of such a book, under the live app's own id
export async function workOut(b: Book, f: Blob | undefined): Promise<{ id: string; row: Json; work: unknown } | null> {
  const id = liveId(b); if (!id || !f) return null
  let w: unknown; try { w = JSON.parse(await f.text()) } catch { return null }
  if (!obj(w)) return null
  return { id, row: { id, user: true, work: true, file: false, init: b.title.slice(0, 2), title: b.title, sub: b.sub, type: b.kind, tag: b.tag, cover: null, desc: b.desc }, work: w }
}
