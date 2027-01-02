import { useMemo } from 'react'
import { all as templates } from '../notes/tpl'
import { useLib, useNotes, when, type Note } from '../notes/db'
import { doc } from '../notes/plain'
import { shortDate } from '../notes/parts'

// The photos, videos, recordings, drawings and files in a person's notes (mdMine in app.js)
export type Kind = 'img' | 'aud' | 'vid' | 'draw' | 'file'
export type Own = { id: string; name: string; n: Note; t: string }
export type Mine = Record<Kind, Own[]>
export function mine(notes: Note[], names: string[]): Mine {
  const o: Mine = { img: [], aud: [], vid: [], draw: [], file: [] }
  for (const n of notes) {
    if (!n.html?.includes('data-file=')) continue
    const ref = n.ref && n.ref !== 'No passage' ? n.ref : '', own = (n.title || '').trim(), t = own && own !== 'Untitled note' && !names.includes(own) ? own : ref || own || 'Untitled note'
    for (const f of doc(n.html).querySelectorAll('figure[data-file]')) { const k = (f.classList.contains('ndraw') ? 'draw' : f.getAttribute('data-kind')) as Kind; if (Object.hasOwn(o, k)) o[k].push({ id: f.getAttribute('data-file')!, name: f.getAttribute('data-name') ?? '', n, t }) }
  }
  return o
}
export function useMine(): { M: Mine | null; failed: boolean } {
  const { rows, failed } = useNotes(), { tpls } = useLib()
  return { M: useMemo(() => rows && mine(rows.filter(r => !r.gone).map(r => r.n).sort((a, b) => (b.updatedAt ?? b.createdAt ?? 0) - (a.updatedAt ?? a.createdAt ?? 0)), templates(tpls).map(t => t.name)), [rows, tpls]), failed }
}
// a name that a phone gave to a file says nothing to a person
export const nameOf = (x: Own, d: string) => x.name && !/^(image|blob|video|audio|recording)\b.*\.\w+$/i.test(x.name) ? x.name : d
export const film = (x: Own) => x.name && !/^(image|blob|video|recording|trim)\b.*\.\w+$/i.test(x.name) && !/^IMG_\d+/i.test(x.name) ? x.name.replace(/\.\w{2,4}$/, '') : `Video in “${x.t}”`
export const day = (n: Note) => { const v = when(n); return v ? shortDate(v, new Date(v).getFullYear() !== new Date().getFullYear()) : '' }
