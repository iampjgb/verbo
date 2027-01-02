import { SWITCHED } from '../switch/where'
import { lazy, Suspense, useEffect, useState, type CSSProperties } from 'react'
import type { Go } from '../App'
import { BOOKS, quote, readRef, textFile, type Text } from '../lib/bible'
import { clean } from './widgets/defs'
import { missing, total, useOffline } from '../offline'
import { useData } from '../lib/data'
import { useStore } from '../lib/store'
import { dateLine, greeting, iso, planKey, planNow, planToday } from '../lib/today'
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
import { useAsk } from '../lib/ask'
import { TabsSq } from '../tabs/Square'
import { WIcon as GridIcon } from './widgets/icons'

// Recent and In this chapter need files that nobody waits for: they come once the first page is up
const EditHome = lazy(() => import('./EditHome')), Recent = lazy(() => import('./Recent')), InChapter = lazy(() => import('./InChapter'))

export function Home({ go, read, write, about }: { go: Go; read: () => void; write: () => void; about: () => void }) {
  const H = useHome(), [edit, setEdit] = useState(false), o = (k: Parameters<typeof at>[1]): CSSProperties => ({ order: at(H, k) })
  useAsk('homeEdit', () => setEdit(true)) // from Search's Menus and tools
  const [late, setLate] = useState(false), some = useSome(); useEffect(() => { const t = setTimeout(() => setLate(true), 400); return () => clearTimeout(t) }, [])
  return (
    <>
    <div className="absolute inset-0 overflow-y-auto">
      <div className="mx-auto flex flex-col gap-[16px] px-[20px] pt-[calc(6px+env(safe-area-inset-top))] pb-[84px] wm:max-w-[760px] wl:max-w-[1060px]">
        <header>
          <div className="-mx-2.5 flex items-center justify-between"><MenuButton /><span className="flex items-center">{!SWITCHED && <button type="button" onClick={about} className="min-h-11 rounded-full px-1"><span className="rounded-full border border-control px-3 py-1.5 text-[.8125rem] font-semibold">Trial</span></button>}<TabsSq /></span></div>
          <p className="mb-[4px] text-[.84375rem] leading-[normal] font-semibold text-muted">{dateLine()}</p>
          <h1 className="font-serif text-[calc(23px*var(--tb))] leading-[1.2] font-semibold [overflow-wrap:anywhere]">{greeting()}<Name /></h1>
          <Life go={go} />
        </header>
        <Saving />
        <PlanBanner go={go} cont={on(H, 'cont')} />
        {/* the parts in the order chosen in Edit Home; on a wide screen Explore stands at the side */}
        <div className="flex flex-col gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-2 lg:items-start lg:gap-x-[28px] lg:gap-y-6">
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
  const [off, setOff] = useState(0), [sheet, setSheet] = useState<false | 'more' | 'bg'>(false), V = votdAt(off), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1]
  useAsk('homeBg', () => setSheet('bg'))
  const { bg } = useStore('votd'), T = useTile(bg), full = t ? `${quote(t)}\n${V.ref} (BSB)` : '', open = () => go({ b: V.b, c: V.c, v: V.v }, true) // from its menu; a tap on the verse opens the drawer
  const shareIt = (shape?: '9:16') => openShare({ ref: V.ref, text: t ?? '', b: V.b, c: V.c, v1: V.v, ver: 'BSB', bg, shape })
  return (
    <>
      <div data-votd className={`pic relative isolate flex flex-col gap-1 overflow-clip rounded-2xl bg-sea bg-cover pt-3 pr-3 pb-2 pl-4 shadow-1 ${T.light ? 'bg-paper text-paper-ink' : 'text-white'}`} style={{ backgroundImage: T.url ? T.overlay + `url(${T.url})` : undefined, backgroundPosition: T.pos }}>
        <p className="text-[max(11px,.75rem)] leading-[normal] font-semibold">Verse of the day{off > 0 ? ` · ${whenLabel(off, V.day)}` : ''}</p>
        <button type="button" className="mt-[2px] min-h-11 font-serif text-[.875rem] leading-[1.45]" onClick={() => peek({ kind: 'verse', b: V.b, c: V.c, v: V.v })}>{t ? quote(t) : '…'}<span className="sr-only">, {V.ref}, open the verse</span></button>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[.8125rem] font-semibold"><span className="min-w-0 [overflow-wrap:anywhere]">{V.ref}</span><span className="ml-auto flex flex-none">
          <button type="button" className="icb" aria-label="Copy the verse" disabled={!t} onClick={() => copy(full, 'Copied ' + V.ref)}><Icon n="copy" size={18} /></button>
          <button type="button" className="icb" aria-label="Share the verse" disabled={!t} onClick={() => shareIt()}><WIcon n="share" size={18} /></button>
          <button type="button" className="icb" aria-label="More for the verse of the day" onClick={() => setSheet('more')}><WIcon n="more" size={18} /></button>
        </span></div>
      </div>
      {sheet && <VotdSheets start={sheet} v={{ ref: V.ref, text: t ?? '', quote: t ? quote(t) : '…', open, lock: () => shareIt('9:16') }} off={off} setOff={setOff} close={() => setSheet(false)} />}
    </>
  )
}

// a plan's reminder time has come and today's reading isn't done: a line on Home until it is opened or hidden, as in the live app.
// Not when Home shows the plan anyway: in Continue reading, or as a widget
let seen = ''
function PlanBanner({ go, cont }: { go: Go; cont: boolean }) {
  const { list } = useStore('plans'), W = clean(useStore('widgets').list), [, redo] = useState(0), now = new Date(), hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`, day = iso()
  const due = list.map(p => planToday(p)).filter(x => x && !x.done && !x.whole && x.plan.remind?.on && hm >= (x.plan.remind.time || '07:00'))[0], P = planNow(list)
  if (!due || seen === day || W?.some(w => w.id === 'plan') || (cont && P && !P.done)) return null
  const t = due.today, a = t[0], z = t[t.length - 1], label = !a ? '' : a[0] === z[0] ? `${BOOKS[a[0]][0]} ${a[1]}${a[1] === z[1] ? '' : `–${z[1]}`}` : `${BOOKS[a[0]][0]} ${a[1]} to ${BOOKS[z[0]][0]} ${z[1]}`
  const open = () => { const [b, c] = t.find(([b, c]) => !due.plan.read[planKey(b, c)]) ?? t[0]; seen = day; redo(n => n + 1); go({ b, c, v: 1 }) }
  return (
    <div role="status" className="flex items-center gap-[10px] rounded-[14px] bg-tint py-[12px] pr-[8px] pl-[14px] leading-[normal]">
      <button type="button" onClick={open} className="flex min-h-[40px] flex-1 items-center gap-[10px] text-left text-[.875rem] font-semibold text-ink"><span className="flex text-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none tl:[zoom:1.15] txl:[zoom:1.3]"><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></svg></span>Time for today’s reading: {label}</button>
      <button type="button" className="icb" aria-label="Hide reminder" onClick={() => { seen = day; redo(n => n + 1) }}><Icon n="close" /></button>
    </div>
  )
}

// while the Bible and commentaries are first saved for offline: how far it is, and what couldn't be saved (offShow in the live app)
function Saving() {
  const o = useOffline(); if (o.ready || o.pct == null) return null
  const m = o.miss, say = o.stuck ? `Saved ${o.pct}% for offline. ${total(m) && navigator.onLine !== false ? `${missing(m).charAt(0).toUpperCase()}${missing(m).slice(1)} couldn’t be downloaded. Open Offline and backup to try again.` : 'Open Verbo with internet again to save the rest.'}` : `Saving the Bible and commentaries for offline: ${o.pct}%. You can keep reading.`
  return <p role="status" className="m-0 flex flex-col gap-[6px] text-[.84375rem] leading-[1.45] text-ink2"><span aria-hidden="true" className="block h-[4px] overflow-hidden rounded-[2px] bg-line"><i className="block h-[4px] bg-primary transition-[width] duration-400" style={{ width: `${o.pct}%` }} /></span>{say}</p>
}
