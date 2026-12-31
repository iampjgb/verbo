import { SWITCHED } from '../switch/where'
import { lazy, Suspense, useEffect, useState, type CSSProperties } from 'react'
import type { Go } from '../App'
import { BOOKS, quote, readRef, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { useStore } from '../lib/store'
import { dateLine, greeting, planNow } from '../lib/today'
import { MenuButton } from '../menu/Button'
import { Safe } from '../read/safe'
import { Icon } from '../ui/Icon'
import { peek } from '../lib/nav'
import { copy } from '../ui/toast'
import { Title } from './bits'
import { Continue } from './Continue'
import { New } from './New'
import { useSome } from './some'
import { Start, TodayRows } from './Today'
import { Explore, WidgetSheets } from './widgets/Tiles'
import { at, on, useHome } from './layout'
import { openShare } from '../share/open'
import { votdAt, whenLabel } from './widgets/defs'
import { WIcon } from './widgets/icons'
import { useTile } from './votd/tile'
import { VotdSheets } from './votd/More'
import { TabsSq } from '../tabs/Square'
import { WIcon as GridIcon } from './widgets/icons'

// Recent and In this chapter need files that nobody waits for: they come once the first page is up
const EditHome = lazy(() => import('./EditHome')), Recent = lazy(() => import('./Recent')), InChapter = lazy(() => import('./InChapter'))

export function Home({ go, read, write, about }: { go: Go; read: () => void; write: () => void; about: () => void }) {
  const H = useHome(), [edit, setEdit] = useState(false), o = (k: Parameters<typeof at>[1]): CSSProperties => ({ order: at(H, k) })
  const [late, setLate] = useState(false), some = useSome(); useEffect(() => { const t = setTimeout(() => setLate(true), 400); return () => clearTimeout(t) }, [])
  return (
    <>
    <div className="absolute inset-0 overflow-y-auto">
      <div className="mx-auto flex max-w-135 flex-col gap-[16px] px-[20px] pt-[calc(6px+env(safe-area-inset-top))] pb-[84px] lg:max-w-260">
        <header>
          <div className="-mx-2.5 flex items-center justify-between"><MenuButton /><span className="flex items-center">{!SWITCHED && <button type="button" onClick={about} className="min-h-11 rounded-full px-1"><span className="rounded-full border border-control px-3 py-1.5 text-[.8125rem] font-semibold">Trial</span></button>}<TabsSq /></span></div>
          <p className="mb-[4px] text-[.84375rem] leading-[normal] font-semibold text-muted">{dateLine()}</p>
          <h1 className="font-serif text-[calc(23px*var(--tb))] leading-[1.2] font-semibold [overflow-wrap:anywhere]">{greeting()}<Name /></h1>
          <Life go={go} />
        </header>
        {/* the parts in the order chosen in Edit Home; on a wide screen Explore stands at the side */}
        <div className="flex flex-col gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-2 lg:items-start lg:gap-6">
          {on(H, 'cont') && <div className="lg:col-start-1" style={o('cont')}><Continue read={read} go={go} /></div>}
          <div className="empty:hidden lg:col-start-1" style={{ order: on(H, 'cont') ? at(H, 'cont') : 0 }}><Start /></div>
          {on(H, 'today') && <div className="lg:col-start-1" style={o('today')}><Today go={go} write={write} picks={H.today} /></div>}
          {on(H, 'widgets') && <div className="empty:hidden lg:col-start-2 lg:row-span-6 lg:row-start-1" style={o('widgets')}><Explore go={go} /></div>}
          {late && on(H, 'recent') && some && <div className="lg:col-start-1" style={o('recent')}><Safe quiet><Suspense><Recent dev={on(H, 'today') && H.today.includes('dev')} /></Suspense></Safe></div>}
          {late && on(H, 'chap') && <div className="empty:hidden lg:col-start-1" style={o('chap')}><Safe quiet><Suspense><InChapter /></Suspense></Safe></div>}
          <button type="button" className="inline-flex min-h-11 items-center gap-2 self-center justify-self-center rounded-full bg-chip px-[18px] text-[.8125rem] font-semibold text-ink lg:col-span-2" style={{ order: 99 }} onClick={() => setEdit(true)}><GridIcon n="grid" size={18} />Edit Home</button>
        </div>
      </div>
      <WidgetSheets />
      {edit && <Suspense><EditHome close={() => setEdit(false)} /></Suspense>}
    </div>
    <New />
    </>
  )
}

// from Your details in the menu: the name after the greeting, and the life verse under it
function Name() { const { name: n } = useStore('me'); return n ? <>,<span className="block [overflow-wrap:anywhere] text-primary">{n}</span></> : null }
function Life({ go }: { go: Go }) {
  const { verse } = useStore('me'), { ver } = useStore('prefs'), r = verse ? readRef(verse) : null, t = useData<Text>(r?.v ? textFile(ver, r.b) : null)
  if (!r?.v) return null
  const x = t?.[r.c]?.[r.v - 1]
  return <button type="button" className="mt-2 min-h-11 rounded-xl bg-chip px-3 py-2 font-serif text-[.875rem] leading-[1.45] text-ink2" onClick={() => go({ b: r.b, c: r.c, v: r.v || 1 }, true)}>{x ? quote(x) + ' ' : ''}{BOOKS[r.b][0]} {r.c}:{r.v}</button>
}
// the cards chosen in Edit Home, in its order; the plan only while one is going, as in the live app
function Today({ go, write, picks }: { go: Go; write: () => void; picks: string[] }) {
  const P = planNow(useStore('plans').list)
  const some = picks.some(k => k !== 'votd'), rows = some && <TodayRows write={write} picks={picks} />
  if (!picks.includes('votd') && !some) return null
  return (
    <section className="flex flex-col gap-2">
      <Title more={P && <span className="text-[max(11px,.75rem)] text-muted">{P.def.name} · day {P.i + 1}</span>}>Today</Title>
      {picks.includes('votd') && <VotdCard go={go} />}
      {rows}
    </section>
  )
}

// the verse of the day on the background the person chose (scene, colour or their own picture), with Copy, Share and More
function VotdCard({ go }: { go: Go }) {
  const [off, setOff] = useState(0), [sheet, setSheet] = useState(false), V = votdAt(off), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1]
  const { bg } = useStore('votd'), T = useTile(bg), full = t ? `${quote(t)}\n${V.ref} (BSB)` : '', open = () => go({ b: V.b, c: V.c, v: V.v }, true) // from its menu; a tap on the verse opens the drawer
  const shareIt = (shape?: '9:16') => openShare({ ref: V.ref, text: t ?? '', b: V.b, c: V.c, v1: V.v, ver: 'BSB', bg, shape })
  return (
    <>
      <div data-votd className={`pic relative isolate flex flex-col gap-1 overflow-hidden rounded-2xl bg-sea bg-cover pt-3 pr-3 pb-2 pl-4 shadow-1 ${T.light ? 'bg-paper text-paper-ink' : 'text-white'}`} style={{ backgroundImage: T.url ? T.overlay + `url(${T.url})` : undefined, backgroundPosition: T.pos }}>
        <p className="text-[max(11px,.75rem)] leading-[normal] font-semibold">Verse of the day{off > 0 ? ` · ${whenLabel(off, V.day)}` : ''}</p>
        <button type="button" className="mt-[2px] min-h-11 font-serif text-[.875rem] leading-[1.45]" onClick={() => peek({ kind: 'verse', b: V.b, c: V.c, v: V.v })}>{t ? quote(t) : '…'}</button>
        <div className="flex min-h-11 items-center justify-between text-[.8125rem] font-semibold"><span>{V.ref}</span><span className="flex">
          <button type="button" className="icb" aria-label="Copy the verse" disabled={!t} onClick={() => copy(full, 'Copied ' + V.ref)}><Icon n="copy" size={18} /></button>
          <button type="button" className="icb" aria-label="Share the verse" disabled={!t} onClick={() => shareIt()}><Icon n="share" size={18} /></button>
          <button type="button" className="icb" aria-label="More for the verse of the day" onClick={() => setSheet(true)}><WIcon n="more" size={18} /></button>
        </span></div>
      </div>
      {sheet && <VotdSheets start="more" v={{ ref: V.ref, text: t ?? '', quote: t ? quote(t) : '…', open, lock: () => shareIt('9:16') }} off={off} setOff={setOff} close={() => setSheet(false)} />}
    </>
  )
}
