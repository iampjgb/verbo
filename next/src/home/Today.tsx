import { useEffect, useState } from 'react'
import { BOOKS } from '../lib/bible'
import { menu, push } from '../lib/nav'
import { useData } from '../lib/data'
import { get, put, small, useStore, type Me } from '../lib/store'
import { planNow, verseOfDay } from '../lib/today'
import { dueToday, minutes, name, useVerses } from '../mem/core'
import { isDev, useNotes } from '../notes/db'
import { toast } from '../ui/toast'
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
  const row = (k: string) => k === 'dev' ? rows ? <Row key={k} n="dv" tone="rose" due={due} title={`Devotion · ${dev ? dev.title || 'Today’s devotion' : V.ref}`} text={(dev ? dev.completedAt ? 'Done for today' : 'Pick up where you stopped' : 'Waiting for you') + atDev} onClick={() => dev ? push('note-' + dev.id) : write()} />
      : <Row key={k} n="dv" tone="rose" title="Devotion · Today’s devotion" text="Loading your notes…" onClick={write} />
    : k === 'mem' ? (n > 0 || !l.length) && <Row key={k} n="bulb" tone="amber" due={l.length > 0} title={`Memorize · ${n === 1 ? name(d[0]) : n ? `${n} verses to review` : 'Learn a verse by heart'}`} text={(n ? minutes(n) : 'Choose your first verse') + atMem} onClick={() => push(n ? 'memorize/review' : 'memorize')} />
    : k === 'triv' ? T && <Row key={k} n="ask" tone="violet" title={`Trivia · ${ofDay(T)}`} text={!td || td.k !== dayKey() ? 'Question of the day' : td.ok ? 'You got it right today' : 'Answered today. See the verse'} onClick={() => push('library/trivia/day')} />
    : k === 'plan' ? P && <Row key={k} n="plan" tone="green" due={!P.done} bar={Math.round(P.had / P.def.days.flat().length * 100)} title={`Reading plan · ${P.today.map(([b, c]) => `${BOOKS[b][0]} ${c}`).join(', ')}`} text={`Day ${P.i + 1} of ${P.def.days.length}${P.done ? ' · done for today' : ''}${atRead}`} onClick={() => menu(`plans/p/${P.plan.id}`)} />
    : k === 'spg' ? <Row key={k} n="book" tone="amber" title={`Spurgeon · This ${new Date().getHours() < 15 ? 'morning' : 'evening'}’s reading`} text={`Morning and Evening, ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`} onClick={() => push('library/bk/pre-morning-and-evening/today')} /> : null
  const all = picks.map(row).filter(Boolean)
  return all.length ? <section aria-label="Today" className="card flex flex-col overflow-hidden">{all}</section> : null
}

// Getting started, under Continue until each row is done or the card is hidden. What was done is kept as vnext-gs: {tier, tour, off}
type Done = { tier?: 1; tour?: 1; off?: 1 }
const read = (): Done => { try { return JSON.parse(small('gs') ?? '{}') ?? {} } catch { return {} } }
export function Start() {
  const me = useStore('me'), [d, setD] = useState(read), mark = (x: Done) => { const n = { ...read(), ...x }; small('gs', JSON.stringify(n)); setD(n) }
  useEffect(() => { const f = () => setD(read()); addEventListener('popstate', f); return () => removeEventListener('popstate', f) }, [])
  const L: [Ico, string, string, () => void][] = []
  if (!me.name && !me.verse && !me.skip) L.push(['user', 'Make Home yours', 'Your name, Bible and life verse', () => menu('details')])
  if (!d.tier && !d.off) L.push(['grid', 'Basic or Pro', 'How much you want to see', () => { mark({ tier: 1 }); menu('study') }])
  if (!d.tour && !d.off) L.push(['map', 'Take the tour', 'A short look around Verbo', () => { mark({ tour: 1 }); menu('tour') }])
  if (!L.length) return null
  return (
    <section aria-label="Getting started" className="card flex flex-col overflow-hidden leading-[normal]">
      <div className="flex items-center justify-between pt-[6px] pr-[6px] pl-[16px]"><h2 className="text-[.84375rem] font-semibold text-muted">Getting started</h2><button type="button" aria-label="Hide Getting started" onClick={() => { if (!me.name && !me.verse) put('me', { ...get('me'), skip: 1 } as Me); mark({ off: 1 }); toast('Hidden. It’s all in the menu and Settings.') }} className="min-h-[44px] min-w-[44px] px-[10px] text-[.84375rem] font-semibold active:opacity-70">Hide</button></div>
      {L.map(([n, t, s, go]) => <Row key={t} n={n} tone="none" title={t} text={s} onClick={go} />)}
    </section>
  )
}
