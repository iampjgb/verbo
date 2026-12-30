import { useEffect, useState } from 'react'
import { menu, push } from '../lib/nav'
import { useData } from '../lib/data'
import { get, put, small, useStore, type Me } from '../lib/store'
import { verseOfDay } from '../lib/today'
import { dueToday, minutes, name, useVerses } from '../mem/core'
import { isDev, useNotes } from '../notes/db'
import { soon, toast } from '../ui/toast'
import { Row, type Ico } from './bits'
import { ofDay, type Trivia } from './trivia'

// ' · reminder at 6:00 AM' on what is still to be done today (Daily reminder in the menu)
const clock = (t = '') => { const [h, m] = t.split(':'); return `${+h % 12 || 12}:${m} ${+h < 12 ? 'AM' : 'PM'}` }
const useAt = (k: 'read' | 'dev' | 'mem', due: boolean) => { const r = useStore('remind'); return due && r.time && r[k] ? ` · reminder at ${clock(r.time)}` : '' }

// The rows under the verse of the day: devotion, memory verses, the question of the day
export function TodayRows({ write }: { write: () => void }) {
  const V = verseOfDay(), { rows } = useNotes(), l = useVerses(), d = dueToday(l), n = d.length, T = useData<Trivia>('trivia.json')
  const mine = (rows ?? []).filter(r => !r.gone && isDev(r.n) && new Date(r.n.createdAt || r.n.updatedAt || 0).toDateString() === new Date().toDateString()).map(r => r.n), dev = mine.find(x => !x.completedAt) ?? mine[0], due = !!rows && !dev?.completedAt
  const atDev = useAt('dev', due), atMem = useAt('mem', l.length > 0)
  return (
    <section aria-label="Today" className="card flex flex-col overflow-hidden">
      {rows ? <Row n="dv" tone="rose" due={due} title={`Devotion · ${dev ? dev.title || 'Today’s devotion' : V.ref}`} text={(dev ? dev.completedAt ? 'Done for today' : 'Pick up where you stopped' : 'Waiting for you') + atDev} onClick={() => dev ? push('note-' + dev.id) : write()} />
        : <Row n="dv" tone="rose" title="Devotion · Today’s devotion" text="Loading your notes…" onClick={write} />}
      {(n > 0 || !l.length) && <Row n="bulb" tone="amber" due={l.length > 0} title={`Memorize · ${n === 1 ? name(d[0]) : n ? `${n} verses to review` : 'Learn a verse by heart'}`} text={(n ? minutes(n) : 'Choose your first verse') + atMem} onClick={() => push(n ? 'memorize/review' : 'memorize')} />}
      {T && <Row n="ask" tone="violet" title={`Trivia · ${ofDay(T)}`} text="Question of the day" onClick={() => soon('Bible trivia')} />}
    </section>
  )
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
