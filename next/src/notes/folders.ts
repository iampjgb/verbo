import type { Folder, Note } from './db'

// Folders, three levels deep, with the live app's rules (nfKids, nfDelete, nfMoveGo). A folder whose parent is gone stands at the top
const get = (l: Folder[], id?: string | null) => l.find(f => f.id === id)
export const kids = (l: Folder[], p: string | null) => l.filter(f => (get(l, f.p) ? f.p : null) === p).sort((a, b) => a.n.localeCompare(b.n, undefined, { numeric: true, sensitivity: 'base' }))
export const path = (l: Folder[], id: string | null) => { const o: Folder[] = []; for (let f = get(l, id); f && !o.includes(f); f = get(l, f.p)) o.unshift(f); return o }
export const down = (l: Folder[], id: string) => { const o = [id]; for (let i = 0; i < o.length; i++) for (const k of kids(l, o[i])) if (!o.includes(k.id)) o.push(k.id); return o }
export const tall = (l: Folder[], id: string): number => { const k = kids(l, id); return k.length ? 1 + Math.max(...k.map(x => tall(l, x.id))) : 1 }
export const foldOf = (l: Folder[], n: Note) => n.fold && get(l, n.fold) ? n.fold : null
export const taken = (l: Folder[], p: string | null, n: string, but?: string) => kids(l, p).some(f => f.id !== but && f.n.toLowerCase() === n.toLowerCase())
export const made = (n: string, p: string | null): Folder => ({ id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), n, p })
// what was inside goes up one level; two folders with one name are told apart by a number
export function without(l: Folder[], id: string): { list: Folder[]; up: string | null } {
  const f = get(l, id)!, up = get(l, f.p) ? f.p : null, names = new Set(kids(l, up).filter(x => x.id !== id).map(x => x.n.toLowerCase()))
  return { up, list: l.filter(x => x.id !== id).map(x => { if (x.p !== id) return x; let n = x.n; for (let i = 2; names.has(n.toLowerCase()); i++) n = `${x.n} ${i}`; names.add(n.toLowerCase()); return { ...x, p: up, n } }) }
}
