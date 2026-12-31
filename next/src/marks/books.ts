// The person's own books in the live app (its libUser list, the original file in its files store under the same id), made into books of the trial
// from that file, as adding a file does (books/add.ts). A book that the live app keeps only as converted text, with no file, is made from that text (work.ts).
// The live app's copy stays where it is. One that can't be read stays behind, and is counted.
import { add } from '../books/add'
import { all, remove, type Book, type Kind } from '../books/db'
import { worksIn } from './work'

type Json = Record<string, unknown>
const obj = (v: unknown): v is Json => !!v && typeof v === 'object' && !Array.isArray(v)
export type OwnIn = { added: string[]; map: Record<string, string>; left: number }
// the live app's own books, without the classics it downloads (pre-…)
export const ownOf = (meta: Json): Json[] => (Array.isArray(meta.libUser) ? meta.libUser : []).filter(obj).filter(u => !!u.user && typeof u.id === 'string' && !u.id.startsWith('pre-'))
const same = (b: Book, u: Json, f: Blob) => (typeof u.fsha === 'string' && b.fsha ? b.fsha === u.fsha : false) || (b.fname === ((u.fname as string) || (f as File).name) && b.fsize === f.size)

// again: the live app's file of that id, read again each time (live.ts)
// work: the live app's converted text of a book, for one with no file
export async function ownIn(meta: Json, again: (id: string) => Promise<Blob | null>, work: (id: string) => Promise<unknown> = async () => null): Promise<OwnIn> {
  const list = ownOf(meta), out: OwnIn = { added: [], map: {}, left: 0 }
  if (!list.length) return out
  const before = new Set((await all()).map(b => b.id)), got: [Json, File][] = [], texts: { u: Json; w: unknown }[] = []
  for (const u of list) {
    let f: Blob | null = null; if (u.file) try { f = await again(u.id as string) } catch { /* its text is tried, or it is counted below */ }
    if (!f || !f.size) { let w: unknown = null; if (u.work) try { w = await work(u.id as string) } catch { /* counted below */ } if (w) texts.push({ u, w }); else out.left++; continue }
    const name = (typeof u.fname === 'string' && u.fname) || (f as File).name || `${u.title || 'book'}`
    got.push([u, new File([await f.arrayBuffer()], name, { type: f.type })]) // fresh bytes: a file handed over from another database can stop being readable
  }
  for (const kind of ['Books', 'Documents'] as Kind[]) { const l = got.filter(([u]) => (u.type === 'Documents') === (kind === 'Documents')).map(e => e[1]); if (l.length) await add(l, kind) }
  const W = await worksIn(texts); Object.assign(out.map, W.map); out.left += W.bad
  const now = await all()
  for (const [u, f] of got) { const b = now.find(x => same(x, u, f)); if (b) out.map[u.id as string] = b.id; else out.left++ } // one already here counts as here
  out.added = now.filter(b => !before.has(b.id)).map(b => b.id)
  return out
}
// "Put the trial back as it was": the books that a carry added go again
export async function ownUndo(ids: string[]) { for (const id of ids) { try { await remove(id) } catch { /* already gone */ } } }
