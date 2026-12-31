import { lazy, Suspense, useMemo, useState, type CSSProperties } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName, headFile, quote, readRef, textFile, verName, type Heads, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { put, useStore } from '../lib/store'
import { dateLine, greeting, iso, planKey, planNow } from '../lib/today'
import { MenuButton } from '../menu/Button'
import { Icon, type IconName } from '../ui/Icon'
import { menu, push } from '../lib/nav'
import { dueToday, minutes, name, useVerses } from '../mem/core'
import { isDev, useNotes, when } from '../notes/db'
import { copy, soon } from '../ui/toast'
import { Explore, WidgetSheets } from './widgets/Tiles'
import { at, on, useHome } from './layout'
import { openShare } from '../share/open'
import { votdAt, whenLabel } from './widgets/defs'
import { WIcon } from './widgets/icons'
import { useTile } from './votd/tile'
import { VotdSheets } from './votd/More'
import { TabsSq } from '../tabs/Square'
import { WIcon as GridIcon } from './widgets/icons'

const EditHome = lazy(() => import('./EditHome'))

export function Home({ go, read, write, about }: { go: Go; read: () => void; write: () => void; about: () => void }) {
  const H = useHome(), [edit, setEdit] = useState(false), o = (k: Parameters<typeof at>[1]): CSSProperties => ({ order: at(H, k) })
  return (
    <div className="absolute inset-0 overflow-y-auto">
      <div className="mx-auto flex max-w-135 flex-col gap-4 px-5 pt-[calc(6px+env(safe-area-inset-top))] pb-6 lg:max-w-260">
        <header>
          <div className="-mx-2.5 flex items-center justify-between"><MenuButton /><p className="text-[.8125rem] font-medium text-muted">{dateLine()}</p><span className="flex items-center"><button type="button" onClick={about} className="min-h-11 rounded-full px-1"><span className="rounded-full border border-control px-3 py-1.5 text-[.8125rem] font-semibold">Trial</span></button><TabsSq /></span></div>
          <h1 className="mt-1 font-serif text-[1.625rem] leading-tight font-semibold">{greeting()}<Name /></h1>
          <Life go={go} />
        </header>
        {/* the parts in the order chosen in Edit Home; on a wide screen Explore stands at the side */}
        <div className="flex flex-col gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-2 lg:items-start lg:gap-6">
          {on(H, 'cont') && <div className="lg:col-start-1" style={o('cont')}><Continue read={read} go={go} /></div>}
          {on(H, 'today') && <div className="lg:col-start-1" style={o('today')}><Today go={go} write={write} picks={H.today} /></div>}
          {on(H, 'widgets') && <div className="empty:hidden lg:col-start-2 lg:row-span-6 lg:row-start-1" style={o('widgets')}><Explore go={go} /></div>}
          <button type="button" className="inline-flex min-h-11 items-center gap-2 self-center justify-self-center rounded-full bg-chip px-[18px] text-[.9375rem] font-semibold text-ink lg:col-span-2" style={{ order: 99 }} onClick={() => setEdit(true)}><GridIcon n="grid" size={18} />Edit Home</button>
        </div>
      </div>
      <WidgetSheets />
      {edit && <Suspense><EditHome close={() => setEdit(false)} /></Suspense>}
    </div>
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
// ' · reminder at 6:00 AM' on what is still to be done today (Daily reminder in the menu)
const clock = (t = '') => { const [h, m] = t.split(':'); return `${+h % 12 || 12}:${m} ${+h < 12 ? 'AM' : 'PM'}` }
const useAt = (k: 'read' | 'dev' | 'mem', due: boolean) => { const r = useStore('remind'); return due && r.time && r[k] ? ` · reminder at ${clock(r.time)}` : '' }

function Continue({ read, go }: { read: () => void; go: Go }) {
  const { b, c, v } = useStore('place'), { ver } = useStore('prefs'), { list } = useStore('plans'), P = planNow(list), plan = P?.plan
  const n = useData<Text>(textFile(ver, b))?.[c]?.length ?? 0, H = useData<Heads>(headFile(ver) ?? 'heads.json')
  const head = useMemo(() => H?.[BOOKS[b][0]]?.[c]?.filter(h => !h[2] && h[0] <= v).pop()?.[1], [H, b, c, v])
  const inPlan = !!P?.today.some(([x, y]) => x === b && y === c), done = !!plan?.read[planKey(b, c)]
  const pct = n ? Math.round(v / n * 100) : 0
  return (
    <section aria-label="Continue reading" className="card flex flex-col p-4">
      <div className="flex min-h-6 items-center justify-between gap-2"><p className="text-[.875rem] font-medium text-muted">Continue reading</p>{inPlan && <span className="rounded-full bg-ok-tint px-2 py-1 text-[.75rem] font-semibold text-ok">Today’s plan reading</span>}</div>
      <p className="mt-1.5 font-serif text-[1.625rem] leading-tight font-semibold">{bookName(b, ver)} {c}</p>
      {head && <p className="mt-0.5 text-[.9375rem] text-ink2">{head}</p>}
      <p className="mt-0.5 min-h-5 text-[.8125rem] text-muted">{n ? `Verse ${v} of ${n} · ` : ''}{verName(ver)}</p>
      <div role="progressbar" aria-label="How far you are in the chapter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-2 mb-2.5 h-1.5 overflow-hidden rounded-full bg-chip"><i className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
      <div className="flex gap-2.5">
        <button type="button" className="btn flex-1 bg-primary text-on-primary shadow-p" onClick={read}>{v > 1 ? 'Continue' : 'Start reading'}</button>
        {inPlan && plan && <button type="button" aria-pressed={done} className="btn flex-1 border border-line bg-surface" onClick={() => { const r = { ...plan.read }; if (done) delete r[planKey(b, c)]; else r[planKey(b, c)] = iso(); put('plans', { list: list.map(p => p === plan ? { ...p, read: r } : p) }) }}><Icon n="check" size={18} w={2} />{done ? 'Read' : 'Mark read'}</button>}
      </div>
      {P && !inPlan && !P.done && <button type="button" className="mt-3 flex min-h-11 items-center gap-2 rounded-[14px] bg-chip px-3 text-[.875rem] font-semibold" onClick={() => go({ b: P.today[0][0], c: P.today[0][1], v: 1 })}><span className="flex-1">Today’s plan: {P.today.map(([x, y]) => `${bookName(x, ver)} ${y}`).join(', ')}</span><Icon n="next" size={18} /></button>}
    </section>
  )
}

// the cards chosen in Edit Home, in its order; the plan only while one is going, as in the live app
function Today({ go, write, picks }: { go: Go; write: () => void; picks: string[] }) {
  const P = planNow(useStore('plans').list)
  const { rows } = useNotes(), wrote = !!rows?.some(r => !r.gone && isDev(r.n) && !!r.n.completedAt && new Date(when(r.n)).toDateString() === new Date().toDateString())
  const atDev = useAt('dev', !!rows && !wrote), atRead = useAt('read', !!P && !P.done), V0 = votdAt(0)
  const row = (k: string) => k === 'dev' ? <Row key={k} icon="devotion" title={`Devotion · ${V0.ref}`} text={(atDev ? 'Waiting for you' : 'Write about today’s verse') + atDev} onClick={write} />
    : k === 'mem' ? <Memorize key={k} />
    : k === 'plan' && P ? <Row key={k} icon="plan" title={P.def.name} text={`${P.had} of ${P.def.days.flat().length} chapters read${atRead}`} onClick={() => menu('plans')} />
    : k === 'triv' ? <Row key={k} icon="bulb" title="Question of the day" text="Not part of this trial yet" onClick={() => soon('The question of the day')} />
    : k === 'spg' ? <Row key={k} icon="read" title="Morning and Evening" text="Not part of this trial yet" onClick={() => soon('Morning and Evening')} />
    : null
  const rowsOn = picks.filter(k => k !== 'votd').map(row).filter(Boolean)
  if (!picks.includes('votd') && !rowsOn.length) return null
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2"><h2 className="font-serif text-[1.1875rem] font-semibold">Today</h2>{P && <span className="text-[.8125rem] text-muted">{P.def.name} · day {P.i + 1}</span>}</div>
      {picks.includes('votd') && <VotdCard go={go} />}
      {rowsOn.length > 0 && <div className="card flex flex-col py-1.5">{rowsOn}</div>}
    </section>
  )
}

// the verse of the day on the background the person chose (scene, colour or their own picture), with Copy, Share and More
function VotdCard({ go }: { go: Go }) {
  const [off, setOff] = useState(0), [sheet, setSheet] = useState(false), V = votdAt(off), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1]
  const { bg } = useStore('votd'), T = useTile(bg), full = t ? `${quote(t)}\n${V.ref} (BSB)` : '', open = () => go({ b: V.b, c: V.c, v: V.v }, true)
  const shareIt = (shape?: '9:16') => openShare({ ref: V.ref, text: t ?? '', b: V.b, c: V.c, v1: V.v, ver: 'BSB', bg, shape })
  return (
    <>
      <div data-votd className={`pic relative isolate flex flex-col gap-1 overflow-hidden rounded-2xl bg-sea bg-cover pt-3 pr-3 pb-2 pl-4 shadow-1 ${T.light ? 'bg-paper text-paper-ink' : 'text-white'}`} style={{ backgroundImage: T.url ? T.overlay + `url(${T.url})` : undefined, backgroundPosition: T.pos }}>
        <p className="text-[.8125rem] font-semibold">Verse of the day{off > 0 ? ` · ${whenLabel(off, V.day)}` : ''}</p>
        <button type="button" className="min-h-11 font-serif text-[.9375rem] leading-[1.45]" onClick={open}>{t ? quote(t) : '…'}</button>
        <div className="flex min-h-11 items-center justify-between text-[.875rem] font-semibold"><span>{V.ref}</span><span className="flex">
          <button type="button" className="icb" aria-label="Copy the verse" disabled={!t} onClick={() => copy(full, 'Copied ' + V.ref)}><Icon n="copy" size={20} /></button>
          <button type="button" className="icb" aria-label="Share the verse" disabled={!t} onClick={() => shareIt()}><Icon n="share" size={20} /></button>
          <button type="button" className="icb" aria-label="More for the verse of the day" onClick={() => setSheet(true)}><WIcon n="more" size={20} /></button>
        </span></div>
      </div>
      {sheet && <VotdSheets start="more" v={{ ref: V.ref, text: t ?? '', quote: t ? quote(t) : '…', open, lock: () => shareIt('9:16') }} off={off} setOff={setOff} close={() => setSheet(false)} />}
    </>
  )
}

// with something to review it goes straight to the practice, as in the live app
function Memorize() {
  const l = useVerses(), d = dueToday(l), n = d.length, at = useAt('mem', n > 0)
  return <Row icon="bulb" title={`Memorize · ${n === 1 ? name(d[0]) : n ? `${n} verses to review` : l.length ? 'All done today' : 'Learn a verse by heart'}`} text={n ? minutes(n) + at : l.length ? `${l.length} ${l.length === 1 ? 'verse' : 'verses'}` : 'Choose your first verse'} onClick={() => push(n ? 'memorize/review' : 'memorize')} />
}
function Row({ icon, title, text, onClick }: { icon: IconName; title: string; text: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-14 w-full items-center gap-3 px-4 py-2">
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><Icon n={icon} size={20} /></span>
      <span className="min-w-0 flex-1"><span className="block text-[.9375rem] leading-snug font-semibold">{title}</span><span className="block text-[.8125rem] text-muted">{text}</span></span>
      <Icon n="next" size={18} w={2} />
    </button>
  )
}
