import { useLayoutEffect, useRef } from 'react'
import { dress, openCode, safe } from './html'
import './library.css'

// A book as the reader (reader/Reader.tsx) takes it: its sections, its contents and what is said of it
export type Section = { t: string; html: (() => string) | null; b?: number; c?: number; txt?: string } // b, c: the Bible chapter a commentary's section is about; txt: the chapter's own words, as the live app keeps them for page numbers
export type Work = {
  id: string; title: string; author?: string; secs: Section[]; toc: { t: string; sec: number; id: string; lvl: number }[]
  safe?: (html: string) => HTMLElement // how a person's own book is made safe (books/safe.ts)
  long?: (sec: number) => number // how many letters a section counts for, where that is known without making its text
  places?: boolean // of the names only places are links: in Josephus most Simons and Johns are not the ones of the Bible
  pdf?: { n: number; before: (sec: number) => number; now: () => number } // the pages of the PDF it was made from
}
export type Aim = { sec: number; id?: string }

// HTML that was made safe and has its references linked, in a drawer
export function Html({ html, s, className = 'book', own }: { html: string; s?: Section; className?: string; own?: Work['safe'] }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => { ref.current!.replaceChildren(...dress((own ?? safe)(html), { b: s?.b ?? -1, c: s?.c ?? 0, at: -1e9, sure: s?.b !== undefined }).childNodes) }, [html, s, own])
  const act = (e: React.MouseEvent | React.KeyboardEvent) => { const t = (e.target as HTMLElement).closest<HTMLElement>('[data-r]'); if (t) { e.preventDefault(); openCode(t.dataset.r!) } }
  return <div ref={ref} className={className} onClick={act} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') act(e) }} />
}
