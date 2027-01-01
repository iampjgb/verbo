import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { Go } from '../App'
import { Listen } from '../audio/Listen'
import { CHAPTERS, bookName, chapterAt, verName } from '../lib/bible'
import { peek, peekClose, peekHere, shutByBack, useFrom, useHold, usePeek } from '../lib/nav'
import { get, useStore } from '../lib/store'
import { last, useDock, useLit, useWide } from '../lib/wide'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import type { Anchor, Jump } from './endless'
import type { PaneProps, Sel } from './pane'
import { DisplaySheet, LayoutSheet, PassageSheet, VersionSheet } from './sheets'
import { VerseBar } from './VerseBar'
import { PinHost } from '../margin/Pin'
import { Safe } from './safe'
import Single from './Single'
import { useView } from './view'
import { TabsSq } from '../tabs/Square'
import { useAsk } from '../lib/ask'

const Compare = lazy(() => import('./Compare')), Split = lazy(() => import('./Split')), Columns = lazy(() => import('./Columns'))

// The top bar, the bar of a picked verse and the sheets. The text itself is drawn by the layout
export function Reader({ jump, go, note }: { note: (x: Partial<Note>) => void; jump: Jump; go: Go }) {
  const prefs = useStore('prefs'), { layout, col2 } = useView()
  const [cur, setCur] = useState(() => { const p = jump?.p ?? get('place'); return chapterAt(p.b, p.c) }), [sel, setSel] = useState<Sel>(null), [bars, setBars] = useState(true), [covered, setCovered] = useState(false)
  const [sheet, setSheet] = useState<null | 'passage' | 'version' | 'options' | 'display'>(null)
  useAsk('display', () => setSheet('display')); useAsk('version', () => setSheet('version')) // from Search's Menus and tools
  const top = useRef<(() => Anchor) | null>(null), mark = useCallback(() => top.current?.() ?? null, []), links = useCallback((at: number, v: number) => peek({ kind: 'study', ...CHAPTERS[at], v, tab: 'refs' }), [])
  // on a wide screen a tap on a verse opens its Study beside the text, and another tap moves it there. The same verse again shows the menu instead (wdStudy in app.js)
  const open = usePeek(), study = !!open, wide = useWide(), dock = useDock(), at = useLit(), lit = dock && open?.at.kind === 'study' ? at : null
  const beside = (i: number, v: number) => {
    if (!wide || sel && !study) return false
    if (lit?.one && lit.i === i && lit.v === v) { over.current = false; peekClose(); setSel([i, v]) } else { setSel(null); peekHere({ kind: 'study', ...CHAPTERS[i], v, ...(last.tab ? { tab: last.tab } : {}) }) }
    return true
  }
  useEffect(() => { if (sheet && dock) peekClose() }, [sheet, dock])
  const pane: PaneProps = { jump, go, sel: covered || study ? null : sel, lit: lit && [lit.i, lit.v], beside, setSel, bars, setBars, cur: setCur, top, links }, Pane = layout === 'compare' ? Compare : layout === 'split' ? Split : col2 ? Columns : Single
  const { b, c } = CHAPTERS[cur], from = useFrom()
  // Back lets go of the picked verse. It stays picked under its Study, and Back from Study returns to it; Close ends both
  useHold(() => setSel(null), !!sel)
  const over = useRef(false); useEffect(() => { if (study) over.current = !!sel; else if (over.current) { over.current = false; if (!shutByBack()) setSel(null) } }, [study]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={`absolute inset-0 overflow-hidden ${dock ? 'right-(--dock)' : ''}`}>
      <h1 className="sr-only">Read the Bible</h1>
      {/* the letters of the bar grow with the app's text, but only to 112%. the square of the tabs is the last item, as in the live app */}
      <div data-bars={bars ? 'on' : 'off'} className={`@container absolute inset-x-0 top-0 z-6 flex items-center gap-[2px] bg-bg px-[6px] pt-[calc(6px+env(safe-area-inset-top))] pb-[6px] leading-[normal] shadow-[0_1px_0_color-mix(in_srgb,var(--ink)_11%,transparent)] transition-transform duration-240 ease-[ease] [@media(min-width:640px)_and_(min-height:760px)]:px-[12px] [@media(min-width:1000px)_and_(min-height:560px)]:px-[12px] ${bars ? '' : '-translate-y-full'}`}>
        {from && !sheet && <button type="button" className="-mr-[2px] flex h-[44px] w-[40px] flex-none items-center justify-center active:opacity-70" aria-label={`Back to ${from}`} onClick={() => history.back()}><Icon n="back" w={2} /></button>}
        <button type="button" aria-label={`${bookName(b, prefs.ver)} ${c}, go to a chapter`} onClick={() => setSheet('passage')} className="flex min-h-[44px] min-w-0 flex-1 items-center justify-center rounded-[22px] bg-chip px-[12px] active:opacity-70 [@media(min-width:640px)_and_(min-height:760px)]:mx-auto [@media(min-width:640px)_and_(min-height:760px)]:flex-[0_1_300px] [@media(min-width:1000px)_and_(min-height:560px)]:mx-auto [@media(min-width:1000px)_and_(min-height:560px)]:flex-[0_1_300px]"><span className="flex min-w-0 items-baseline gap-[5px] font-serif text-[min(1rem,17.92px)] font-semibold whitespace-nowrap"><span className="min-w-0 truncate">{bookName(b, prefs.ver)}</span>{' '}<span className="flex-none">{c}</span></span></button>
        {layout !== 'compare' && <button type="button" aria-label={`${prefs.ver}, ${verName(prefs.ver)}, change Bible version`} onClick={() => setSheet('version')} className="relative mx-[2px] flex h-[40px] flex-none items-center rounded-[20px] border border-line bg-surface px-[11px] text-[min(.8125rem,14.56px)] font-bold whitespace-nowrap after:absolute after:-inset-y-[3px] after:inset-x-0 after:content-[''] active:opacity-70 @max-[345px]:mx-0 @max-[345px]:px-[9px]">{prefs.ver}</button>}
        <Listen at={cur} top={mark} />
        <button type="button" className="icb active:opacity-70" aria-label="Reading options" aria-expanded={sheet === 'options'} onClick={() => { setSel(null); setSheet('options') }}><Icon n="options" /></button>
        <TabsSq />
      </div>
      <Safe key={`${layout}${col2}`}><Suspense fallback={<p role="status" className="p-6 pt-20 text-muted">Opening…</p>}><Pane {...pane} /></Suspense></Safe>
      {sel && !study && <VerseBar key={sel[0]} sel={sel} setSel={setSel} note={note} covered={setCovered} />}
      {sheet === 'passage' && <PassageSheet at={{ b, c }} go={go} onClose={() => setSheet(null)} />}
      {sheet === 'version' && <VersionSheet onClose={() => setSheet(null)} />}
      {sheet === 'options' && <LayoutSheet display={() => setSheet('display')} onClose={() => setSheet(null)} />}
      {sheet === 'display' && <DisplaySheet onClose={() => setSheet(null)} />}
      <PinHost />
    </div>
  )
}
