import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import type { Go } from '../App'
import { Listen } from '../audio/Listen'
import { CHAPTERS, bookName, chapterAt } from '../lib/bible'
import { peek as openPeek } from '../lib/nav'
import { get, useStore } from '../lib/store'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import type { Anchor, Jump } from './endless'
import type { PaneProps, Sel } from './pane'
import { LinksSheet, OptionsSheet, PassageSheet, VersionSheet, VerseBar } from './sheets'
import Single from './Single'
import { useView } from './view'

const Compare = lazy(() => import('./Compare')), Split = lazy(() => import('./Split')), Columns = lazy(() => import('./Columns'))

// The top bar, the bar of a picked verse and the sheets. The text itself is drawn by the layout
export function Reader({ jump, go, note }: { note: (x: Partial<Note>) => void; jump: Jump; go: Go }) {
  const prefs = useStore('prefs'), { layout, col2 } = useView()
  const [cur, setCur] = useState(() => { const p = jump?.p ?? get('place'); return chapterAt(p.b, p.c) }), [sel, setSel] = useState<Sel>(null), [bars, setBars] = useState(true)
  const [sheet, setSheet] = useState<null | 'passage' | 'version' | 'options' | { at: number; v: number }>(null)
  const top = useRef<(() => Anchor) | null>(null), mark = useCallback(() => top.current?.() ?? null, []), links = useCallback((at: number, v: number) => setSheet({ at, v }), [])
  const pane: PaneProps = { jump, go, sel, setSel, bars, setBars, cur: setCur, top, links }, Pane = layout === 'compare' ? Compare : layout === 'split' ? Split : col2 ? Columns : Single
  const { b, c } = CHAPTERS[cur]
  return (
    <div className="absolute inset-0 overflow-hidden">
      <h1 className="sr-only">Read the Bible</h1>
      <div data-bars={bars ? 'on' : 'off'} className={`absolute inset-x-0 top-0 z-6 flex items-center gap-1 bg-bg px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5 transition-transform duration-240 ease-out ${bars ? '' : '-translate-y-full'}`}>
        <button type="button" aria-label={`${bookName(b, prefs.ver)} ${c}, go to a chapter`} onClick={() => setSheet('passage')} className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-chip px-3 font-serif text-[1rem] lg:mx-auto lg:max-w-140 font-semibold"><span className="truncate">{bookName(b, prefs.ver)}</span>{' '}<span>{c}</span></button>
        <button type="button" aria-label={`${prefs.ver}, change Bible version`} onClick={() => setSheet('version')} className="mx-0.5 h-11 flex-none rounded-full border border-line bg-surface px-3 text-[.8125rem] font-bold">{prefs.ver}</button>
        <button type="button" className="icb" aria-label="Study this chapter" onClick={() => openPeek({ kind: 'study', b, c })}><Icon n="study" /></button>
        <Listen at={cur} top={mark} />
        <button type="button" className="icb" aria-label="Reading options" onClick={() => setSheet('options')}><Icon n="options" /></button>
      </div>
      <Suspense fallback={<p role="status" className="p-6 pt-20 text-muted">Opening…</p>}><Pane {...pane} /></Suspense>
      {sel && <VerseBar sel={sel} note={note} onClose={() => setSel(null)} />}
      {sheet === 'passage' && <PassageSheet at={{ b, c }} go={go} onClose={() => setSheet(null)} />}
      {sheet === 'version' && <VersionSheet onClose={() => setSheet(null)} />}
      {sheet === 'options' && <OptionsSheet onClose={() => setSheet(null)} />}
      {sheet && typeof sheet === 'object' && <LinksSheet at={sheet.at} v={sheet.v} go={go} onClose={() => setSheet(null)} />}
    </div>
  )
}
