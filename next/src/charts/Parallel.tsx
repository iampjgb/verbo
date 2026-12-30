import { useDeferredValue, useEffect, useMemo } from 'react'
import type { Go } from '../App'
import { useData } from '../lib/data'
import { push } from '../lib/nav'
import { Chips, Credit, Find, Page, Wait, useKept } from '../library/parts'
import { reader } from './Charts'
import { gospels, oldStories, type Event, type Filter, type Old } from './harmony'
import { Seg } from './parts'

const chip = 'flex min-h-9.5 w-full flex-col items-center justify-center rounded-[10px] bg-primary px-1 text-[.78125rem] leading-tight font-semibold text-on-primary'
export default function Parallel({ ot, go, back }: { ot: boolean; go: Go; back: () => void }) {
  const [tab, setTab] = useKept<'go' | 'ot'>('par:t', ot ? 'ot' : 'go'), [q, setQ] = useKept('par:q', ''), [f, setF] = useKept<Filter>('par:f', 'tl'), dq = useDeferredValue(q), old = tab === 'ot', read = reader(go)
  useEffect(() => { if (ot) setTab('ot') }, [ot])
  const N = useData<number[][]>('conc/vmap.json'), H = useData<Event[]>(old ? null : 'harmony.json'), T = useData<Old[]>(old ? 'ot-parallels.json' : null), G = useMemo(() => H ? gospels(H, f, dq, N) : null, [H, f, dq, N]), O = useMemo(() => T ? oldStories(T, dq, N) : null, [T, dq, N]), X = old ? O : G
  const pin = <div className="flex flex-col gap-3"><Seg name="Part of the Bible" list={[['go', 'Gospels'], ['ot', 'Old Testament']]} now={tab} on={k => { setTab(k); setQ('') }} /><Find q={q} set={setQ} hint={old ? 'Search stories or 2 Kings 20' : 'Search events, places or John 6'} />{!old && G && <Chips name="Show" list={G.chips} now={f} on={setF} />}</div>
  const head = (h: string, sub: string) => <div className="flex items-baseline justify-between gap-2 pt-4 pb-1"><h2 className="text-[.875rem] font-semibold text-primary">{h}</h2><small className="text-right text-[.78125rem] font-medium text-muted">{sub}</small></div>
  const name = (n: string, id: string) => <button type="button" className="min-h-14 min-w-0 flex-1 basis-28 py-2 pr-1.5 @max-[16rem]:col-span-full text-[.90625rem] leading-tight font-semibold [overflow-wrap:anywhere]" onClick={() => push('library/charts/event/' + id)}>{n}</button>
  return (
    <Page id={`par:${tab}:${f}:${dq}`} title="Parallel stories" back={back} pin={pin}>
      {X?.count && <p role="status" className="text-[.875rem] text-muted">{X.count}</p>}
      {!X ? <Wait files={[old ? 'ot-parallels.json' : 'harmony.json']} what={old ? 'The parallel stories' : 'The harmony'} /> : X.none && <p className="py-4 text-muted">Nothing matches. Try a name, a place or a reference.</p>}
      {old ? O?.secs.map(s => <section key={s.h} aria-label={s.h}>{head(s.h, s.sub)}{s.rows.map(r => <div key={r.id} className="flex min-h-14 flex-wrap items-center gap-1">{name(r.name, r.id)}<div className="ml-auto flex max-w-55 flex-wrap justify-end gap-1 py-1">{r.cells.map((c, i) => <button key={i} type="button" aria-label={`${c.s} ${c.t}. ${c.label}`} className="flex min-h-11 min-w-17" onClick={() => read(c.b, c.c, c.v)}><span className={chip}><small className="text-[.71875rem] font-medium">{c.s}</small> {c.t}</span></button>)}</div></div>)}</section>)
        : G && !G.none && <div className="@container">
          <div aria-hidden="true" className="sticky -top-2 z-3 -mx-1 grid min-h-9 grid-cols-[minmax(0,1fr)_repeat(4,51px)] @max-[16rem]:grid-cols-4 items-center gap-1 bg-bg px-1 text-center text-[.8125rem] font-semibold"><span className="@max-[16rem]:hidden" />{['Matt', 'Mark', 'Luke', 'John'].map(b => <span key={b}>{b}</span>)}</div>
          {G.secs.map(s => <section key={s.h} aria-label={s.h}>{head(s.h, s.sub)}{s.rows.map(r => <div key={r.id} className="grid min-h-14 grid-cols-[minmax(0,1fr)_repeat(4,51px)] @max-[16rem]:grid-cols-4 items-center gap-1">{name(r.name, r.id)}{r.cells.map((c, i) => c ? <button key={i} type="button" aria-label={c.label} className="flex min-h-12 items-center" onClick={() => read(c.b, c.c, c.v)}><span className={chip}>{c.t}</span></button> : <span key={i} role="img" aria-label={`Not in ${['Matthew', 'Mark', 'Luke', 'John'][i]}`} className="h-1.5 w-1.5 justify-self-center rounded-full bg-control opacity-55" />)}</div>)}</section>)}
        </div>}
      <Credit>{old ? 'Verbo chose these parallels from the well-known pairs in Samuel, Kings, Chronicles, the Law and the Prophets. Verses are matched by their shared words, so a match can be a verse or two off.' : 'Events, order and references from Theographic Bible Metadata (CC BY-SA 4.0), except the parable of the wineskins, which Verbo added. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently. Tap an event to see its accounts together, or a box to read that Gospel.'}</Credit>
    </Page>
  )
}
