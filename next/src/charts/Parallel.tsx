import { useDeferredValue, useEffect, useMemo } from 'react'
import type { Go } from '../App'
import { useData } from '../lib/data'
import { push } from '../lib/nav'
import { Credit, Find, Note, Page, Pick, Seg, Wait, useKept } from '../library/parts'
import { reader } from './Charts'
import { gospels, oldStories, type Event, type Filter, type Old } from './harmony'

const chip = 'flex min-h-[38px] w-full items-center justify-center rounded-[10px] bg-primary text-center text-[max(11px,.78125rem)] font-semibold text-on-primary'
export default function Parallel({ ot, go, back }: { ot: boolean; go: Go; back: () => void }) {
  const [tab, setTab] = useKept<'go' | 'ot'>('par:t', ot ? 'ot' : 'go'), [q, setQ] = useKept('par:q', ''), [f, setF] = useKept<Filter>('par:f', 'tl'), dq = useDeferredValue(q), old = tab === 'ot', read = reader(go)
  useEffect(() => { if (ot) setTab('ot') }, [ot])
  const N = useData<number[][]>('conc/vmap.json'), H = useData<Event[]>(old ? null : 'harmony.json'), T = useData<Old[]>(old ? 'ot-parallels.json' : null), G = useMemo(() => H ? gospels(H, f, dq, N) : null, [H, f, dq, N]), O = useMemo(() => T ? oldStories(T, dq, N) : null, [T, dq, N]), X = old ? O : G
  const head = (h: string, sub: string) => <div className="flex items-baseline justify-between gap-[8px] pt-[10px] pb-[4px] text-[.875rem] font-semibold text-primary"><h2>{h}</h2><small className="text-right text-[max(11px,.78125rem)] font-medium text-muted">{sub}</small></div>
  const name = (n: string, id: string) => <button type="button" className={`min-h-[56px] min-w-0 py-[8px] pr-[6px] text-[.90625rem] leading-[1.3] font-semibold [overflow-wrap:anywhere] active:opacity-70 ${old ? '' : 'txl:col-span-full'}`} onClick={() => push('library/charts/event/' + id)}>{n}</button>
  const row = (i: number) => `grid min-h-[56px] items-center gap-[4px] ${i ? 'pt-px line-t' : ''}`
  return (
    <Page id={`par:${tab}:${f}:${dq}`} title="Parallel stories" back={back} gap="gap-[16px]">
      <Seg name="Part of the Bible" list={[['go', 'Gospels'], ['ot', 'Old Testament']]} now={tab} on={k => { setTab(k); setQ('') }} />
      <Find q={q} set={setQ} hint={old ? 'Search stories or 2 Kings 20' : 'Search events, places or John 6'} />
      {!old && G && <div role="group" aria-label="Show" className="row0 -mx-[16px] -my-[2px] flex gap-[8px] overflow-x-auto overflow-y-hidden px-[16px] py-[2px] [mask-image:linear-gradient(90deg,#000_88%,transparent)]">{G.chips.map(([k, t]) => <Pick key={k} on={k === f} go={() => setF(k)} className="relative min-h-[40px]! after:absolute after:inset-x-0 after:-inset-y-[3px] after:content-['']">{t}</Pick>)}</div>}
      {X?.count && <Note>{X.count}</Note>}
      {!X ? <Wait files={[old ? 'ot-parallels.json' : 'harmony.json']} what={old ? 'The parallel stories' : 'The harmony'} /> : X.none && <Note>Nothing matches. Try a name, a place or a reference.</Note>}
      {old ? O?.secs.map(s => <section key={s.h} aria-label={s.h}>{head(s.h, s.sub)}{s.rows.map((r, i) => <div key={r.id} className={`${row(i)} grid-cols-[minmax(0,1fr)_auto]`}>{name(r.name, r.id)}<div className="flex max-w-[212px] flex-wrap justify-end gap-[4px] py-[4px]">{r.cells.map((c, i) => <button key={i} type="button" aria-label={`${c.s} ${c.t}. ${c.label}`} className="flex min-h-[46px] py-px active:opacity-70" onClick={() => read(c.b, c.c, c.v)}><span className={`${chip} min-h-[44px]! min-w-[68px] flex-col px-[5px] leading-[1.25]`}><small className="text-[max(11px,.71875rem)] leading-[1.2] font-medium">{c.s}</small>{' '}{c.t}</span></button>)}</div></div>)}</section>)
        : G && !G.none && <div>
          <div aria-hidden="true" className="sticky -top-[16px] z-3 -mx-[16px] -mt-[10px] grid min-h-[50px] grid-cols-[minmax(0,1fr)_repeat(4,51px)] items-center gap-[4px] bg-bg px-[16px] pt-[16px] text-center text-[calc(13px*min(var(--ts),1.5))] font-semibold txl:grid-cols-4"><span className="txl:col-span-full" />{['Matt', 'Mark', 'Luke', 'John'].map(b => <i key={b} className="not-italic">{b}</i>)}</div>
          {G.secs.map(s => <section key={s.h} aria-label={s.h}>{head(s.h, s.sub)}{s.rows.map((r, i) => <div key={r.id} className={`${row(i)} grid-cols-[minmax(0,1fr)_repeat(4,51px)] txl:grid-cols-4`}>{name(r.name, r.id)}{r.cells.map((c, i) => c ? <button key={i} type="button" aria-label={c.label} className="flex min-h-[48px] py-[5px] active:opacity-70" onClick={() => read(c.b, c.c, c.v)}><span className={chip}>{c.t}</span></button> : <span key={i} role="img" aria-label={`Not in ${['Matthew', 'Mark', 'Luke', 'John'][i]}`} className="h-[6px] w-[6px] justify-self-center rounded-full bg-control opacity-55" />)}</div>)}</section>)}
        </div>}
      <Credit>{old ? 'Verbo chose these parallels from the well-known pairs in Samuel, Kings, Chronicles, the Law and the Prophets. Verses are matched by their shared words, so a match can be a verse or two off.' : 'Events, order and references from Theographic Bible Metadata (CC BY-SA 4.0), except the parable of the wineskins, which Verbo added. Dates are estimates. Years follow the chronology Theographic uses, Floyd Nolen Jones’s, which builds on Ussher’s. Many scholars date these events differently. Tap an event to see its accounts together, or a box to read that Gospel.'}</Credit>
    </Page>
  )
}
