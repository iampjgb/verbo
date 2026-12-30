import { lazy, Suspense, useEffect, useState } from 'react'
import type { Go } from '../App'
import { BOOKS, quote, readRef, textFile, type Text } from '../lib/bible'
import { V3, useData } from '../lib/data'
import { useStore } from '../lib/store'
import { dateLine, greeting, personOfDay, planNow, verseOfDay, wordOfDay } from '../lib/today'
import { MenuButton } from '../menu/Button'
import { Safe } from '../read/safe'
import { Icon } from '../ui/Icon'
import { peek } from '../lib/nav'
import { copy, share } from '../ui/toast'
import { Title } from './bits'
import { Continue } from './Continue'
import { New } from './New'
import { useSome } from './some'
import { Start, TodayRows } from './Today'

export function Home({ go, read, write, about }: { go: Go; read: () => void; write: () => void; about: () => void }) {
  return (
    <>
    <div className="absolute inset-0 overflow-y-auto">
      <div className="mx-auto flex max-w-135 flex-col gap-[16px] px-[20px] pt-[calc(6px+env(safe-area-inset-top))] pb-[84px] lg:max-w-260">
        <header>
          <div className="-mx-2.5 flex items-center justify-between"><MenuButton /><button type="button" onClick={about} className="min-h-11 rounded-full px-1"><span className="rounded-full border border-control px-3 py-1.5 text-[.8125rem] font-semibold">Trial</span></button></div>
          <p className="mb-[4px] text-[.84375rem] leading-[normal] font-semibold text-muted">{dateLine()}</p>
          <h1 className="font-serif text-[calc(23px*var(--tb))] leading-[1.2] font-semibold [overflow-wrap:anywhere]">{greeting()}<Name /></h1>
          <Life go={go} />
        </header>
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
          <div className="flex flex-col gap-4"><Continue read={read} go={go} /><Start /><Today write={write} /></div>
          <div className="flex flex-col gap-4">
            <Explore />
            <Later />
          </div>
        </div>
      </div>
    </div>
    <New />
    </>
  )
}
// Recent and In this chapter need files that nobody waits for: they come once the first page is up
const Recent = lazy(() => import('./Recent')), InChapter = lazy(() => import('./InChapter'))
function Later() {
  const [on, set] = useState(false), some = useSome(); useEffect(() => { const t = setTimeout(() => set(true), 400); return () => clearTimeout(t) }, [])
  return on ? <Safe quiet><Suspense>{some && <Recent />}<InChapter /></Suspense></Safe> : null
}

// from Your details in the menu: the name after the greeting, and the life verse under it
function Name() { const { name: n } = useStore('me'); return n ? <>,<span className="block [overflow-wrap:anywhere] text-primary">{n}</span></> : null }
function Life({ go }: { go: Go }) {
  const { verse } = useStore('me'), { ver } = useStore('prefs'), r = verse ? readRef(verse) : null, t = useData<Text>(r?.v ? textFile(ver, r.b) : null)
  if (!r?.v) return null
  const x = t?.[r.c]?.[r.v - 1]
  return <button type="button" className="mt-2 min-h-11 rounded-xl bg-chip px-3 py-2 font-serif text-[.875rem] leading-[1.45] text-ink2" onClick={() => go({ b: r.b, c: r.c, v: r.v || 1 }, true)}>{x ? quote(x) + ' ' : ''}{BOOKS[r.b][0]} {r.c}:{r.v}</button>
}
function Today({ write }: { write: () => void }) {
  const V = verseOfDay(), t = useData<Text>(textFile('BSB', V.b))?.[V.c]?.[V.v - 1], P = planNow(useStore('plans').list)
  const full = t ? `${quote(t)}\n${V.ref} (BSB)` : ''
  return (
    <section className="flex flex-col gap-2">
      <Title more={P && <span className="text-[max(11px,.75rem)] text-muted">{P.def.name} · day {P.i + 1}</span>}>Today</Title>
      <div className="pic relative isolate flex flex-col gap-1 overflow-hidden rounded-2xl bg-sea pt-3 pr-3 pb-2 pl-4 text-white shadow-1">
        <svg viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7CC4D4" /><stop offset="1" stopColor="#12344A" /></linearGradient></defs><path d="M0 0h120v120H0z" fill="url(#sea)" /><path d="M0 70Q15 64 30 70T60 70 90 70 120 70V120H0Z" fill="#1d5a74" opacity=".8" /><path d="M0 90Q15 84 30 90T60 90 90 90 120 90V120H0Z" fill="#0f3a52" /><path d="M0 0h120v120H0z" opacity=".6" /></svg>
        <p className="text-[max(11px,.75rem)] leading-[normal] font-semibold">Verse of the day</p>
        <button type="button" className="mt-[2px] min-h-11 font-serif text-[.875rem] leading-[1.45]" onClick={() => peek({ kind: 'verse', b: V.b, c: V.c, v: V.v })}>{t ? quote(t) : '…'}</button>
        <div className="flex min-h-11 items-center justify-between text-[.8125rem] font-semibold"><span>{V.ref}</span><span className="flex"><button type="button" className="icb" aria-label="Copy the verse" disabled={!t} onClick={() => copy(full)}><Icon n="copy" size={18} /></button><button type="button" className="icb" aria-label="Share the verse" disabled={!t} onClick={() => share(full)}><Icon n="share" size={18} /></button></span></div>
      </div>
      <TodayRows write={write} />
    </section>
  )
}

const HILLS = <><circle cx="20" cy="42" r="10" fill="#fff" opacity=".55" /></>
function Explore() {
  const p = personOfDay(), w = wordOfDay()
  return (
    <section className="flex flex-col gap-2">
      <Title>Explore</Title>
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
