import { useEffect, useState } from 'react'
import { BOOKS } from '../lib/bible'
import { menu, push } from '../lib/nav'
import { useData } from '../lib/data'
import { get, put, small, useStore, type Me } from '../lib/store'
import { planNow, verseOfDay } from '../lib/today'
import { dueToday, minutes, name, useVerses } from '../mem/core'
import { isDev, useNotes } from '../notes/db'
import { toast } from '../ui/toast'
import { Sheet } from '../ui/Sheet'
import { setTier } from '../lib/stx'
import { Row, type Ico } from './bits'
import { ofDay, type Trivia } from './trivia'

// ' · reminder at 6:00 AM' on what is still to be done today (Daily reminder in the menu)
const clock = (t = '') => { const [h, m] = t.split(':'); return `${+h % 12 || 12}:${m} ${+h < 12 ? 'AM' : 'PM'}` }
// the answer given to the question of the day, as Bible trivia keeps it
const triv = () => { try { return (JSON.parse(small('triv') ?? 'null') as { d?: { k: string; ok: boolean } | null } | null)?.d } catch { return null } }, dayKey = () => new Date().toLocaleDateString('en-CA')
const useAt = (k: 'read' | 'dev' | 'mem', due: boolean) => { const r = useStore('remind'); return due && r.time && r[k] ? ` · reminder at ${clock(r.time)}` : '' }

// The rows under the verse of the day, the ones chosen in Edit Home and in its order; the plan only while one is going, memory verses only with something to do
export function TodayRows({ write, picks }: { write: () => void; picks: string[] }) {
  const V = verseOfDay(), { rows } = useNotes(), l = useVerses(), d = dueToday(l), n = d.length, T = useData<Trivia>(picks.includes('triv') ? 'trivia.json' : null), td = triv()
  const mine = (rows ?? []).filter(r => !r.gone && isDev(r.n) && new Date(r.n.createdAt || r.n.updatedAt || 0).toDateString() === new Date().toDateString()).map(r => r.n), dev = mine.find(x => !x.completedAt) ?? mine[0], due = !!rows && !dev?.completedAt
  const atDev = useAt('dev', due), atMem = useAt('mem', l.length > 0)
  const P = planNow(useStore('plans').list), atRead = useAt('read', !!P && !P.done)
  const row = (k: string) => k === 'dev' ? rows ? <Row key={k} n="dv" tone="rose" due={due} act={dev ? dev.completedAt ? 'View' : 'Continue' : 'Start'} title={`Devotion · ${dev ? dev.title || 'Today’s devotion' : V.ref}`} text={(dev ? dev.completedAt ? 'Done for today' : 'Pick up where you stopped' : 'Waiting for you') + atDev} onClick={() => dev ? push('note-' + dev.id) : write()} />
      : <Row key={k} n="dv" tone="rose" title="Devotion · Today’s devotion" text="Loading your notes…" onClick={write} />
    : k === 'mem' ? (n > 0 || !l.length) && <Row key={k} n="bulb" tone="amber" due={l.length > 0} act={n ? 'Review' : 'Choose'} title={`Memorize · ${n === 1 ? name(d[0]) : n ? `${n} verses to review` : 'Learn a verse by heart'}`} text={(n ? minutes(n) : 'Choose your first verse') + atMem} onClick={() => push(n ? 'memorize/review' : 'memorize')} />
    : k === 'triv' ? T && <Row key={k} n="ask" tone="violet" act={td && td.k === dayKey() ? 'See' : 'Answer'} title={`Trivia · ${ofDay(T)}`} text={!td || td.k !== dayKey() ? 'Question of the day' : td.ok ? 'You got it right today' : 'Answered today. See the verse'} onClick={() => push('library/trivia/day')} />
    : k === 'plan' ? P && <Row key={k} n="plan" tone="green" due={!P.done} bar={Math.round(P.had / P.def.days.flat().length * 100)} act={P.done ? 'Done for today' : 'Open'} title={`Reading plan · ${P.today.map(([b, c]) => `${BOOKS[b][0]} ${c}`).join(', ')}`} text={`Day ${P.i + 1} of ${P.def.days.length}${P.done ? ' · done for today' : ''}${atRead}`} onClick={() => menu(`plans/p/${P.plan.id}`)} />
    : k === 'spg' ? <Row key={k} n="book" tone="amber" act="Read" title={`Spurgeon · This ${new Date().getHours() < 15 ? 'morning' : 'evening'}’s reading`} text={`Morning and Evening, ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`} onClick={() => push('library/bk/pre-morning-and-evening/today')} /> : null
  const all = picks.map(row).filter(Boolean)
  return all.length ? <section aria-label="Today" className="card flex flex-col overflow-hidden">{all}</section> : null
}

// Getting started, under Continue until each row is done or the card is hidden. What was done is kept as vnext-gs: {tier, tour, off}
type Done = { tier?: 1; tour?: 1; off?: 1 }
const read = (): Done => { try { return JSON.parse(small('gs') ?? '{}') ?? {} } catch { return {} } }
export function Start() {
  const me = useStore('me'), [d, setD] = useState(read), mark = (x: Done) => { const n = { ...read(), ...x }; small('gs', JSON.stringify(n)); setD(n) }
  useEffect(() => { const f = () => setD(read()); addEventListener('popstate', f); return () => removeEventListener('popstate', f) }, [])
  const [sheet, setSheet] = useState<'' | 'hs' | 'tier'>(''), hs = iosTab() && Date.now() - (+(small('addhs') ?? 0) || 0) > 12096e5
  const L: [Ico, string, string, () => void][] = []
  if (hs) L.push(['plus', 'Add Verbo to your Home Screen', 'Safari can clear notes kept in a tab', () => setSheet('hs')])
  if (!me.name && !me.verse && !me.skip) L.push(['user', 'Make Home yours', 'Your name, Bible and life verse', () => menu('details')])
  if (!d.tier && !d.off) L.push(['grid', 'Basic or Pro', 'How much you want to see', () => setSheet('tier')])
  if (!d.tour && !d.off) L.push(['map', 'Take the tour', 'A short look around Verbo', () => { mark({ tour: 1 }); menu('tour') }])
  const sheets = <>{sheet === 'hs' && <HomeScreen close={() => setSheet('')} />}{sheet === 'tier' && <Tier close={() => { mark({ tier: 1 }); setSheet('') }} />}</>
  if (!L.length) return sheets
  return (
    <>
    <section aria-label="Getting started" className="card flex flex-col overflow-hidden leading-[normal]">
      <div className="flex items-center justify-between pt-[6px] pr-[6px] pl-[16px]"><h2 className="text-[.84375rem] font-semibold text-muted">Getting started</h2><button type="button" aria-label="Hide Getting started" onClick={() => { if (iosTab()) small('addhs', String(Date.now())); if (!me.name && !me.verse) put('me', { ...get('me'), skip: 1 } as Me); mark({ off: 1 }); toast('Hidden. It’s all in the menu and Settings.') }} className="min-h-[44px] min-w-[44px] px-[10px] text-[.84375rem] font-semibold active:opacity-70">Hide</button></div>
      {L.map(([n, t, s, go]) => <Row key={t} n={n} tone="none" title={t} text={s} onClick={go} />)}
    </section>
    {sheets}
    </>
  )
}

// an iPhone or iPad in a Safari tab, not opened from the Home Screen: Safari may clear what a tab keeps (stIosTab in the live app)
const iosTab = () => { try { return (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && (navigator as { standalone?: boolean }).standalone !== true && !matchMedia('(display-mode: standalone)').matches } catch { return false } }
const HSL = 'm-0 text-[.875rem] leading-[1.4] font-semibold text-muted', HSOL = 'mt-[6px] mb-[16px] list-decimal pl-[22px] text-[.9375rem] leading-[1.6]'
function HomeScreen({ close }: { close: () => void }) {
  const { rows } = useNotes(), hl = useStore('hl'), has = (rows ?? []).some(r => !r.gone) || Object.keys(hl).length > 0
  return (
    <Sheet title="Add Verbo to your Home Screen" onClose={close}>
      <p className="mb-[14px] text-[.9375rem] leading-[1.55]">Safari can clear what a website saved when you haven’t opened it for about a week. On your Home Screen, Verbo keeps your notes safer, and it opens like an app.</p>
      {has && <div className="mb-[18px] rounded-[16px] bg-chip px-[16px] py-[14px] text-[.875rem] leading-[1.5]">What you already wrote stays in Safari. Save a backup first, then open Verbo from your Home Screen and restore it there.<br /><button type="button" className="btn mt-[8px] border border-control bg-surface" onClick={() => { close(); menu('offline') }}>Go to backup</button></div>}
      <p className={HSL}>iOS 26 and newer</p>
      <ol className={HSOL}><li>Tap the menu button by the address bar, then Share. If you see Share already, tap it.</li><li>Tap Add to Home Screen. If it is missing, tap View More.</li><li>Keep Open as Web App on, then tap Add.</li></ol>
      <p className={HSL}>iOS 18 and older</p>
      <ol className={HSOL}><li>Tap the Share button.</li><li>Tap Add to Home Screen, then Add.</li></ol>
      <button type="button" className="btn w-full bg-primary text-on-primary" onClick={close}>Done</button>
    </Sheet>
  )
}
// Basic or Pro from Getting started: only the choice, not all of Edit Study (the live app's tier drawer)
function Tier({ close }: { close: () => void }) {
  const s = useStore('stx')
  return (
    <Sheet title="Basic or Pro" onClose={close} done>
      <p className="mb-[12px] text-[.9375rem] leading-[1.5]">How much do you want to see?</p>
      <div role="group" aria-label="How much to show" className="mb-[6px] grid grid-cols-2 gap-[10px] txl:grid-cols-1">{([['basic', 'Basic', 'Clean page. One short commentary, cross-references, words and notes.'], ['pro', 'Pro', 'Everything: all commentaries, people, maps, topics, pictures and more.']] as const).map(([t, n, d]) => <button key={t} type="button" aria-pressed={s.t === t} onClick={() => setTier(t)} className={`flex flex-col gap-[3px] rounded-[18px] px-[14px] py-[13px] text-left active:opacity-70 ${s.t === t ? 'bg-tint shadow-[inset_0_0_0_2.5px_var(--primary)]' : 'bg-surface shadow-[var(--sh1),inset_0_0_0_1px_var(--line)]'}`}><b className={`font-serif text-[1.0625rem] font-semibold ${s.t === t ? 'text-primary' : ''}`}>{n}</b><span className="text-[.8125rem] leading-[1.4] text-ink2">{d}</span></button>)}</div>
      <p className="mt-[10px] text-[.84375rem] text-muted">You can change this anytime in Settings.</p>
    </Sheet>
  )
}
