import { useEffect } from 'react'
import { bookName } from '../lib/bible'
import { useStore } from '../lib/store'
import { useAll, where } from '../margin/pins'
import { isDev, useNotes } from '../notes/db'
import { mine } from './client'

// What the person made here goes to the search worker: notes, highlights, bookmarks, tags, and the words typed in the Margin Bible. true: the notes couldn't be read
export function useMine(): boolean {
  const { ver } = useStore('prefs'), hl = useStore('hl'), marks = useStore('marks'), { rows, failed } = useNotes()
  const MB = useAll(true) // words typed in the Margin Bible are found too, under the notes
  useEffect(() => { mine([...(rows ?? []).filter(r => !r.gone).map(({ n }) => ({ id: n.id, title: n.title, ref: n.ref && n.ref !== 'No passage' ? n.ref : '', text: `${n.title || ''} ${n.body || ''} ${n.quote || ''}`, html: n.html?.includes('data-say="') ? n.html : '', dev: isDev(n) })), ...(MB ? MB.sum.items(MB.L, b => bookName(b, ver)).filter(x => x.mb.tx).map(x => ({ id: x.id, title: x.title, ref: '', text: x.mb.tx, html: '', dev: false, mb: where(x.id, x.mb.top) })) : [])], hl, marks) }, [rows, hl, marks, MB, ver])
  return failed
}
