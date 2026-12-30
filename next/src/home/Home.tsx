import { useMemo } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName, headFile, quote, readRef, textFile, verName, type Heads, type Text } from '../lib/bible'
import { V3, useData } from '../lib/data'
import { put, useStore } from '../lib/store'
import { dateLine, greeting, iso, personOfDay, planKey, planNow, verseOfDay, wordOfDay } from '../lib/today'
import { MenuButton } from '../menu/Button'
import { Icon, type IconName } from '../ui/Icon'
import { menu, peek, push } from '../lib/nav'
import { dueToday, minutes, name, useVerses } from '../mem/core'
import { isDev, useNotes, when } from '../notes/db'
import { copy, share } from '../ui/toast'
import { TabsSq } from '../tabs/Square'

export function Home({ go, read, write, about }: { go: Go; read: () => void; write: () => void; about: () => void }) {
  return (
    <div className="absolute inset-0 overflow-y-auto">
      <div className="mx-auto flex max-w-135 flex-col gap-4 px-5 pt-[calc(6px+env(safe-area-inset-top))] pb-6 lg:max-w-260">
        <header>
          <div className="-mx-2.5 flex items-center justify-between"><MenuButton /><p className="text-[.8125rem] font-medium text-muted">{dateLine()}</p><span className="flex items-center"><button type="button" onClick={about} className="min-h-11 rounded-full px-1"><span className="rounded-full border border-control px-3 py-1.5 text-[.8125rem] font-semibold">Trial</span></button><TabsSq /></span></div>
          <h1 className="mt-1 font-serif text-[1.625rem] leading-tight font-semibold">{greeting()}<Name /></h1>
          <Life go={go} />
        </header>
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
          <div className="flex flex-col gap-4"><Continue read={read} go={go} /><Today go={go} write={write} /></div>
          <Explore />
        </div>
      </div>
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

function Today({ go, write }: { go: Go; write: () => void }) {
  const V = verseOfDay(), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1], P = planNow(useStore('plans').list)
  const { rows } = useNotes(), wrote = !!rows?.some(r => !r.gone && isDev(r.n) && !!r.n.completedAt && new Date(when(r.n)).toDateString() === new Date().toDateString())
  const atDev = useAt('dev', !!rows && !wrote), atRead = useAt('read', !!P && !P.done)
  const full = t ? `${quote(t)}\n${V.ref} (BSB)` : ''
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2"><h2 className="font-serif text-[1.1875rem] font-semibold">Today</h2>{P && <span className="text-[.8125rem] text-muted">{P.def.name} · day {P.i + 1}</span>}</div>
      <div className="pic relative isolate flex flex-col gap-1 overflow-hidden rounded-2xl bg-sea pt-3 pr-3 pb-2 pl-4 text-white shadow-1">
        <svg viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7CC4D4" /><stop offset="1" stopColor="#12344A" /></linearGradient></defs><path d="M0 0h120v120H0z" fill="url(#sea)" /><path d="M0 70Q15 64 30 70T60 70 90 70 120 70V120H0Z" fill="#1d5a74" opacity=".8" /><path d="M0 90Q15 84 30 90T60 90 90 90 120 90V120H0Z" fill="#0f3a52" /><path d="M0 0h120v120H0z" opacity=".6" /></svg>
        <p className="text-[.8125rem] font-semibold">Verse of the day</p>
        <button type="button" className="min-h-11 font-serif text-[.9375rem] leading-[1.45]" onClick={() => go({ b: V.b, c: V.c, v: V.v }, true)}>{t ? quote(t) : '…'}</button>
        <div className="flex min-h-11 items-center justify-between text-[.875rem] font-semibold"><span>{V.ref}</span><span className="flex"><button type="button" className="icb" aria-label="Copy the verse" disabled={!t} onClick={() => copy(full)}><Icon n="copy" size={20} /></button><button type="button" className="icb" aria-label="Share the verse" disabled={!t} onClick={() => share(full)}><Icon n="share" size={20} /></button></span></div>
      </div>
      <div className="card flex flex-col py-1.5">
        <Row icon="devotion" title={`Devotion · ${V.ref}`} text={(atDev ? 'Waiting for you' : 'Write about today’s verse') + atDev} onClick={write} />
        <Memorize />
        <Row icon="plan" title={P ? P.def.name : 'Reading plan'} text={P ? `${P.had} of ${P.def.days.flat().length} chapters read${atRead}` : 'Choose a plan'} onClick={() => menu('plans')} />
      </div>
    </section>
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

const HILLS = <><circle cx="20" cy="42" r="10" fill="#fff" opacity=".55" /></>
function Explore() {
  const p = personOfDay(), w = wordOfDay()
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-serif text-[1.1875rem] font-semibold">Explore</h2>
      <Feature kind="Person of the day" title={p.name} text={p.who} foot={`${p.count} verses`} onClick={() => peek({ kind: 'person', id: p.id })} sky="linear-gradient(160deg,#4f7fae,#b9d0dd)" hills={['#6f9677', '#33573f']}
        mark={p.face ? <img src={V3 + p.face} alt="" className="h-19 w-19 rounded-full object-cover shadow-[0_0_0_3px_var(--surface)]" /> : <b className="flex h-19 w-19 items-center justify-center rounded-full bg-surface font-serif text-[1.75rem]">{p.name[0]}</b>} />
      <Feature kind="Word of the day" title={`${w.say} · ${w.means}`} text={w.text} foot={w.lang} onClick={() => peek({ kind: 'word', id: w.id })} sky="linear-gradient(160deg,#6d4f8f,#e3c9d6)" hills={['#a9788f', '#5d3550']}
        mark={<b lang={w.lang === 'Hebrew' ? 'he' : 'el'} className="flex h-14.5 min-w-14.5 items-center justify-center rounded-full bg-paper px-1.5 font-serif text-[1.0625rem] text-paper-ink shadow-2">{w.word}</b>} />
    </section>
  )
}
function Feature({ kind, title, text, foot, mark, sky, hills, onClick }: { kind: string; title: string; text: string; foot: string; mark: React.ReactNode; sky: string; hills: [string, string] | string[]; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="card flex w-full overflow-hidden">
      <span aria-hidden="true" className="pic relative flex min-h-41 w-24 flex-none items-center justify-center self-stretch" style={{ background: sky }}>
        <svg viewBox="0 0 104 180" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">{HILLS}<path fill={hills[0]} d="M0 130Q30 100 62 128T104 112V180H0Z" /><path fill={hills[1]} d="M0 152Q40 128 70 152T104 148V180H0Z" /></svg>
        <span className="relative">{mark}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px] px-3.5 pt-3 pb-2">
        <span className="text-[.8125rem] font-semibold text-primary">{kind}</span>
        <span className="flex items-center gap-2 font-serif text-[1.125rem] leading-tight font-bold"><span className="min-w-0 flex-1">{title}</span><Icon n="next" size={18} w={2} /></span>
        <span className="line-clamp-3 text-[.8125rem] leading-[1.45] text-ink2">{text}</span>
        <span className="mt-auto flex min-h-9 items-center text-[.8125rem] font-semibold text-primary">{foot}</span>
      </span>
    </button>
  )
}
