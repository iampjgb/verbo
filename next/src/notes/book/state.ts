import { small } from '../../lib/store'
import type { Folder, Note, Row } from '../db'
import { path } from '../folders'
import type { Cover, Paper } from './paper'

// What the notebook keeps, under the live app's names with the trial's vnext- in front (app.js: verbo-nbk, verbo-nbkc, verbo-nbkpp,
// verbo-nbkp, verbo-nblast, verbo-nbkd). A notebook is a main folder with everything in it; notes in no folder are in My notebook.
// Its cover is kept on that folder (cv), a note's paper on the note (bp), and the usual paper of a notebook on its folder (bp) too.
// kept as the live app keeps them (lsSet: JSON), so a backup carries them over both ways
const read = (k: string): unknown => { try { return JSON.parse(small(k) ?? 'null') } catch { return null } }
const json = <T,>(k: string, d: T): T => { const o = read(k); return o && typeof o === 'object' ? o as T : d }
const put = (k: string, v: unknown) => { small(k, JSON.stringify(v ?? 0)) }
// visit: a notebook opened from the shelf shows its notes as a book, also when that look is off; it ends back in the Journal (the live app's nbsOpen)
let visit = false
export const visiting = (v: boolean) => { visit = v }
export const isOn = () => visit || !!read('nbk')
export const setOn = (v: boolean) => { visit = false; put('nbk', v ? 1 : 0) }
export const bookOf = (l: Folder[], n: Note | null | undefined): Folder | null => (n?.fold ? path(l, n.fold)[0] : null) ?? null
export const nameOf = (b: Folder | null) => b ? b.n : 'My notebook'
export const coverOf = (b: Folder | null): Cover => { const c = (b?.cv as string | undefined) || read('nbkc'); return c === 'k' || c === 'g' ? c : 'b' }
export const paperOf = (n: Note): Paper => { const p = n.bp as string | undefined; return p === 'd' || p === 'b' ? p : 'l' }
// a new, empty note starts with the usual paper of its notebook, or the one used last
export const firstPaper = (b: Folder | null): Paper | null => { const q = (b?.bp as string | undefined) || read('nbkpp'); return q === 'd' || q === 'b' ? q : null }
export const lastPaper = (k: Paper) => put('nbkpp', k)
export const lastCover = (k: Cover) => put('nbkc', k)
// the page that was open in each note, the 80 newest
export const pageOf = (id: string) => { const p = json<Record<string, number>>('nbkp', {})[id]; return typeof p === 'number' && p >= 0 ? p : 0 }
export function setPage(id: string, p: number) { const S = json<Record<string, number>>('nbkp', {}); delete S[id]; S[id] = p; const K = Object.keys(S); if (K.length > 80) delete S[K[0]]; put('nbkp', S) }
// the note that was open last in each notebook, so its cover opens there
export const lastIn = (b: Folder | null) => json<Record<string, string>>('nblast', {})[b ? b.id : 'my']
export function setLastIn(b: Folder | null, id: string) { const m = json<Record<string, string>>('nblast', {}); m[b ? b.id : 'my'] = id; put('nblast', m) }
// where the writing tools stand in the notebook: kept when moved (t: the usual place)
export const dockOf = (two: boolean, lefty: boolean): 'b' | 't' | 'l' | 'r' => { const d = read('nbkd'); return d === 'b' || d === 'l' || d === 'r' ? d : two ? (lefty ? 'l' : 'r') : 'b' }
export const setDock = (d: string) => put('nbkd', d)
// the notes of a notebook, the newest first, as in the list. The pages of the book run the other way, so after a note comes the next one written
export function notesOf(rows: Row[], l: Folder[], b: Folder | null): Note[] {
  const me = b?.id ?? '', t = (n: Note) => +(n.date ?? 0) || +(n.createdAt ?? 0) || 0
  return rows.filter(r => !r.gone && !r.n.work && (bookOf(l, r.n)?.id ?? '') === me).map(r => r.n).sort((a, b) => t(b) - t(a) || (+(b.createdAt ?? 0) - +(a.createdAt ?? 0)) || String(b.id).localeCompare(String(a.id)))
}
