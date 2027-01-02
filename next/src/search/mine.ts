import { useEffect } from 'react'
import { bookName } from '../lib/bible'
import { useStore } from '../lib/store'
import { useAll, where } from '../margin/pins'
import { useBooks } from '../books/db'
import { isDev, useNotes } from '../notes/db'
import { mine as filesOf } from '../things/mine'
import type { MyMedia } from './types'
import { mine } from './client'

// What the person made here goes to the search worker: notes, highlights, bookmarks, tags, and the words typed in the Margin Bible. true: the notes couldn't be read
export function useMine(): boolean {
  const { ver } = useStore('prefs'), hl = useStore('hl'), marks = useStore('marks'), { rows, failed } = useNotes()
  const MB = useAll(true) // words typed in the Margin Bible are found too, under the notes
  const { books } = useBooks()
  useEffect(() => { mine([...(rows ?? []).filter(r => !r.gone).map(({ n }) => ({ id: n.id, title: n.title, ref: n.ref && n.ref !== 'No passage' ? n.ref : '', text: `${n.title || ''} ${n.body || ''} ${n.quote || ''}`, html: n.html?.includes('data-say="') ? n.html : '', dev: isDev(n) })), ...(MB ? MB.sum.items(MB.L, b => bookName(b, ver)).filter(x => x.mb.tx).map(x => ({ id: x.id, title: x.title, ref: '', text: x.mb.tx, html: '', dev: false, mb: where(x.id, x.mb.top) })) : [])], hl, marks, media(rows?.filter(r => !r.gone).map(r => r.n) ?? []), (books ?? []).map(b => ({ id: b.id, title: b.title, at: b.at }))) }, [rows, hl, marks, MB, ver, books])
  return failed
}

// the photos, recordings, drawings and files in notes, found by their name or by the words of their note (stMediaFor in the live app)
const KIND = { img: 'Photo', aud: 'Voice note', vid: 'Video', draw: 'Drawing', file: 'File' } as const
function media(notes: Parameters<typeof filesOf>[0]): MyMedia[] {
  const M = filesOf(notes, []), out: MyMedia[] = []
  for (const k of Object.keys(KIND) as (keyof typeof KIND)[]) for (const x of M[k]) { const n = x.n, pdf = k === 'file' && /\.pdf$/i.test(x.name); out.push({ id: x.id, name: x.name, sub: `${pdf ? 'PDF' : KIND[k]} · in “${n.title || 'Untitled note'}”`, note: n.id, low: `${n.title || ''} ${n.body || ''} ${String(n.html || '').replace(/<[^>]+>/g, ' ')}`.toLowerCase() }) }
  return out
}
