import { useMemo } from 'react'
import { useBooks } from '../books/db'
import { useStore } from '../lib/store'
import { PRE } from './Classic'
import { COMMS } from './Commentary'

// The commentaries, classics and own books that were read, the last one first, with the way back to the place in each
export type Read = { k: string; id: string; title: string; sub: string; to: string }
export function useRead(): Read[] {
  const { places } = useStore('shelf'), { books } = useBooks()
  return useMemo(() => Object.entries(places).sort((a, b) => b[1].at - a[1].at).flatMap(([k, p]) => {
    const m = /^cm-([a-z]+)-(\d+)$/.exec(k), id = m ? m[1] : k, mine = books?.find(b => b.id === id), title = m ? COMMS.find(x => x.id === id)?.name : PRE.find(x => x.id === id)?.title ?? mine?.title
    return title ? [{ k, id, title, sub: [p.n, p.p ? `${p.p}%` : ''].filter(Boolean).join(' · '), to: m ? `library/cm/${id}/${m[2]}/at` : mine ? `library/own/${k}` : `library/bk/${k}` }] : []
  }), [places, books])
}
