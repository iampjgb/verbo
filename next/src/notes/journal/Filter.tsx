import { useState } from 'react'
import { Pill } from '../../menu/frame'
import { Low } from '../../ui/Low'
import { G, Opt } from './bits'
import { BY, count, has, keyOf, month, type Entry, type Filter, type View, type When } from './view'

// How the Journal is shown: what it is grouped by and the filters, in a drawer, and list or cards
const WHEN: [When, string][] = [['any', 'Any time'], ['week', 'Last 7 days'], ['month', 'This month'], ['year', 'This year'], ['range', 'Choose dates']]
const PILL = 'inline-flex min-h-[36px] items-center gap-[6px] rounded-[18px] px-[13px]', HOLD = 'group inline-flex min-h-[44px] flex-none items-center py-[3px] text-[.875rem] font-semibold whitespace-nowrap outline-none active:opacity-70', RING = 'group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent'
export function Bar({ view, F, set, open }: { view: View; F: Filter; set: (v: View) => void; open: () => void }) {
  const n = count(F), cards = view.v === 'cards'
  return <div className="mt-[2px] -mb-[4px] flex items-center gap-[8px]">
    <button type="button" onClick={open} className={HOLD}><span className={`${PILL} ${RING} bg-chip`}>{view.g === 'none' ? 'No groups' : 'By ' + BY.find(b => b[0] === view.g)![1].toLowerCase().replace('bible book', 'book')}<G n="down" size={14} w={2.2} fixed /></span></button>
    <button type="button" onClick={open} className={HOLD}><span className={`${PILL} ${RING} ${n ? 'bg-primary text-on-primary' : 'bg-chip'}`}>{n ? `Filter · ${n}` : 'Filter'}</span></button>
    <span className="flex-1" />
    <button type="button" className="icb active:opacity-70" aria-label={cards ? 'Show as a list' : 'Show as cards'} onClick={() => set({ ...view, v: cards ? 'list' : 'cards' })}><G n={cards ? 'list' : 'cards'} w={1.9} fixed /></button>
  </div>
}

const Part = ({ t, children }: { t: string; children: React.ReactNode }) => <div><p className="mb-[8px] text-[.875rem] font-semibold text-muted">{t}</p>{children}</div>
const Set = ({ children }: { children: React.ReactNode }) => <div className="flex flex-wrap gap-[8px]">{children}</div>
export function FilterSheet({ all, found, view, F, setView, setF, onClose }: { all: Entry[]; found: number; view: View; F: Filter; setView: (v: View) => void; setF: (f: Filter) => void; onClose: () => void }) {
  const H = has(all), put = (o: Partial<Filter>) => setF({ ...F, ...o })
  return (
    <Low name="Group and filter" onClose={onClose} body="p-[6px_20px_20px]" foot={<Foot found={found} clear={() => setF({ w: 'any', a: '', z: '', b: '', t: '', d: false, f: false })} />}>
      <div className="flex flex-col gap-[16px]">
        <Part t="Group by"><Set>{BY.map(([k, t]) => <Opt key={k} on={view.g === k} go={() => setView({ ...view, g: k })}>{t}</Opt>)}</Set></Part>
        <Part t="When"><Set>{WHEN.map(([k, t]) => <Opt key={k} on={F.w === k} go={() => put({ w: k })}>{t}</Opt>)}</Set>{F.w === 'range' && <Days F={F} put={put} />}</Part>
        {H.books.length > 0 && <Part t="Bible book"><Set><Opt on={!F.b} go={() => put({ b: '' })}>Any book</Opt>{H.books.map(b => <Opt key={b} on={F.b === b} go={() => put({ b: F.b === b ? '' : b })}>{b}</Opt>)}</Set></Part>}
        {H.tags.length > 0 && <Part t="Tags"><Set><Opt on={!F.t} go={() => put({ t: '' })}>Any tag</Opt>{H.tags.map(t => <Opt key={t} on={F.t === t} go={() => put({ t: F.t === t ? '' : t })}>{t}</Opt>)}</Set></Part>}
        <Part t="Show only"><Set><Opt on={F.d} go={() => put({ d: !F.d })}>Drafts</Opt><Opt on={F.f} go={() => put({ f: !F.f })}>With photos or files</Opt></Set></Part>
        <Part t="Order"><Set><Opt on={view.o === 'new'} go={() => setView({ ...view, o: 'new' })}>Newest first</Opt><Opt on={view.o === 'old'} go={() => setView({ ...view, o: 'old' })}>Oldest first</Opt></Set></Part>
      </div>
    </Low>
  )
}
// "Show 12" closes the drawer with its movement, as its cross does
const Foot = ({ found, clear }: { found: number; clear: () => void }) => <div className="flex flex-none gap-[10px] bg-surface px-[20px] pt-[10px] pb-[calc(16px+env(safe-area-inset-bottom))]"><Pill go={clear} className="min-h-[50px]! flex-1 bg-transparent! shadow-none!">Clear</Pill><Pill pri go={() => (document.querySelector('dialog[open][aria-label="Group and filter"] [aria-label="Close"]') as HTMLElement | null)?.click()} className="min-h-[50px]! flex-[2]">Show {found}</Pill></div>

// the first and the last day, tapped on a month
function Days({ F, put }: { F: Filter; put: (o: Partial<Filter>) => void }) {
  const [m, setM] = useState(() => { const d = F.a ? new Date(+F.a.slice(0, 4), +F.a.slice(5, 7) - 1, 1) : new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) }), Y = m.getFullYear(), M = m.getMonth()
  const go = (k: number) => setM(new Date(Y, M + k, 1)), hint = !F.a ? 'Tap the first day' : !F.z ? 'Now tap the last day' : ''
  return <div className="mt-[12px]">
    <div className="mb-[4px] flex items-center gap-[4px]"><b aria-live="polite" className="flex-1 text-[1rem] font-semibold">{month(M)} {Y}</b><button type="button" className="icb" aria-label="Month before" onClick={() => go(-1)}><G n="back" size={20} /></button><button type="button" className="icb" aria-label="Month after" onClick={() => go(1)}><G n="next" size={20} /></button></div>
    <div className="grid grid-cols-7 gap-[4px] text-center">
      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((t, i) => <small key={i} aria-hidden="true" className="py-[4px] text-[max(11px,.75rem)] font-medium text-muted">{t}</small>)}
      {Array.from({ length: m.getDay() }, (_, i) => <span key={'e' + i} />)}
      {Array.from({ length: new Date(Y, M + 1, 0).getDate() }, (_, i) => { const k = keyOf(new Date(Y, M, i + 1)), on = !!F.a && k >= F.a && k <= (F.z || F.a); return <button key={k} type="button" aria-label={`${i + 1} ${month(M)}`} aria-pressed={on} onClick={() => put(!F.a || F.z ? { a: k, z: '' } : k < F.a ? { a: k, z: F.a } : { z: k })} className={`min-h-[42px] rounded-[12px] text-center text-[.9375rem] active:opacity-70 ${on ? 'bg-primary font-semibold text-on-primary' : 'font-medium'}`}>{i + 1}</button> })}
    </div>
    {hint && <p role="status" className="mt-[8px] text-[.875rem] text-muted">{hint}</p>}
  </div>
}
