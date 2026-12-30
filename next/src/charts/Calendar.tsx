import type { PageProps } from '../library/more'
import { Page, useKept } from '../library/parts'
import { BOOKS } from '../lib/bible'
import { back as home, push } from '../lib/nav'
import { fresh, save } from '../notes/db'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import * as cal from './cal'
import { H, Note, Pill, Seg, Words, box, see, spot } from './parts'

const NOW = 'bg-primary text-on-primary'
const Card = ({ f }: { f: cal.CardOf }) => (
  <button type="button" onClick={() => push('library/hcal/' + f.id)} className={`${box} mb-3 flex min-h-15.5 items-center gap-3 px-3.5 py-2.5 ${f.first ? 'outline-2 -outline-offset-2 outline-primary' : ''}`}>
    <span className="min-w-0 flex-1"><b className="block text-[1rem] leading-snug font-semibold">{f.t}</b><small className="mt-0.5 block text-[.8125rem] text-muted">{f.s}</small></span>
    <span className="flex-none text-right"><b className="block text-[.90625rem] font-semibold">{f.w}</b><small className="mt-0.5 block text-[.8125rem] text-muted">{f.i}</small></span>
  </button>
)
type View = { v: 'm' | 'f' | 'y'; k: number | null; d: number | null; y: number | null } // k: a day of the month shown; d: the day tapped; y: the year shown
// library/hcal, and hcal/<feast> for one feast
export default function Calendar({ path, back }: PageProps) {
  const td = cal.today(), [T, setT] = useKept<View>('hcal', { v: 'm', k: null, d: null, y: null }), put = (x: Partial<View>) => setT({ ...T, ...x })
  if (path) return <Feast key={path} id={path} td={td} />
  return (
    <Page id={`hcal:${T.v}`} title="Hebrew calendar" back={back}>
      <Seg name="View" list={[['m', 'Month'], ['f', 'Feasts'], ['y', 'Year']]} now={T.v} on={v => put({ v, d: null })} />
      {T.v === 'm' ? <Month T={T} td={td} put={put} /> : T.v === 'f' ? <Feasts td={td} /> : <Year T={T} td={td} put={put} />}
    </Page>
  )
}
function Head({ t, s, children }: { t: string; s: React.ReactNode; children: React.ReactNode }) {
  return <div className="mt-4 flex items-center gap-0.5 pl-1"><div className="min-w-0 flex-1" aria-live="polite"><h2 className="font-serif text-[1.375rem] leading-tight font-semibold">{t}</h2><p className="mt-0.5 text-[.84375rem] leading-snug text-muted">{s}</p></div>{children}</div>
}
const Arrow = ({ d, name, go }: { d: 'back' | 'next'; name: string; go: () => void }) => <button type="button" className="icb" aria-label={name} onClick={go}><Icon n={d} /></button>
function Month({ T, td, put }: { T: View; td: number; put: (x: Partial<View>) => void }) {
  const M = cal.month(T.k ?? td, T.d, td)
  return (
    <>
      <Head t={M.t} s={<>{M.s}<br />{M.s2}</>}>{M.away && <button type="button" className="mr-1 min-h-11 flex-none rounded-full border border-control bg-surface px-4 text-[.875rem] font-medium" onClick={() => put({ k: null, d: null })}>Today</button>}<Arrow d="back" name="Month before" go={() => put({ k: M.prev, d: null })} /><Arrow d="next" name="Next month" go={() => put({ k: M.next, d: null })} /></Head>
      <div role="group" aria-label={M.t} className="mt-3 grid grid-cols-7 gap-[3px]">
        {[...'SMTWTFS'].map((t, i) => <span key={i} aria-hidden="true" className="pt-0.5 pb-1 text-center text-[.78125rem] font-semibold text-muted">{t}</span>)}
        {M.days.map(d => (
          <button key={d.n} type="button" aria-pressed={T.d === d.n} style={d.col ? { gridColumn: d.col } : undefined} onClick={() => put({ d: T.d === d.n ? null : d.n })}
            className={`relative flex min-h-13 min-w-0 flex-col items-center rounded-[13px] pt-1.5 pb-1 ${d.now ? NOW : d.feast ? 'bg-[color-mix(in_srgb,var(--primary)_15%,transparent)]' : ''} ${T.d === d.n ? d.now ? 'shadow-[0_0_0_2px_var(--bg),0_0_0_4px_var(--primary)]' : 'shadow-[inset_0_0_0_2px_var(--ink)]' : ''}`}>
            <span className="sr-only">{d.label}</span><b aria-hidden="true" className="text-[1rem] leading-tight font-semibold">{d.n}</b><small aria-hidden="true" className={`text-[.71875rem] leading-snug whitespace-nowrap ${d.now ? '' : d.feast ? 'text-ink' : 'text-muted'}`}>{d.g}</small><i className={`mt-0.5 h-[5px] w-[5px] rounded-full ${d.event ? 'bg-current' : ''}`} />
          </button>
        ))}
      </div>
      <p className="mt-3 flex gap-4 px-1 text-[.78125rem] text-muted"><span className="flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded bg-[color-mix(in_srgb,var(--primary)_15%,transparent)]" />Feast</span><span className="flex items-center gap-1.5"><i className="h-[5px] w-[5px] rounded-full bg-ink" />Dated in the Bible</span></p>
      <H side={T.d ? <button type="button" className="min-h-11 px-2 text-[.875rem] font-semibold text-ref" onClick={() => put({ d: null })}>Whole month</button> : undefined}>{M.head}</H>
      {M.feasts.map(f => <Card key={f.id + f.w} f={f} />)}
      <ul>{M.events.map((e, i) => <li key={i}><button type="button" className="flex min-h-13 w-full gap-3 px-1 py-2 text-[.96875rem] leading-snug" onClick={() => see(e.r)}><b className="w-6.5 flex-none text-right font-serif text-[1.0625rem] font-semibold">{e.d}</b><span className="min-w-0 flex-1">{e.t}<small className="mt-px block text-[.8125rem] text-muted">{e.s}</small></span></button></li>)}</ul>
      {M.none && <p className="px-1 py-2 text-[.9375rem] text-muted">{M.none}</p>}
      <Note>{M.note}</Note>
    </>
  )
}
function Feasts({ td }: { td: number }) {
  const F = cal.feasts(td)
  return (
    <>
      <H>Next</H><Card f={F.next} />
      <H>The feasts of the LORD</H>{F.law.map(f => <Card key={f.id} f={f} />)}
      <H>Other feasts in the Bible</H>{F.other.map(f => <Card key={f.id} f={f} />)}
      <H>Every week, month and year</H>{F.rounds.map(f => <button key={f.id} type="button" className={`${box} mb-3 block min-h-15.5 px-3.5 py-2.5`} onClick={() => push('library/hcal/' + f.id)}><b className="block text-[1rem] leading-snug font-semibold">{f.t}</b><small className="mt-0.5 block text-[.8125rem] text-muted">{f.s}</small></button>)}
      <Note>{F.note}</Note>
    </>
  )
}
function Year({ T, td, put }: { T: View; td: number; put: (x: Partial<View>) => void }) {
  const y = T.y ?? cal.yearNow(td), Y = cal.year(y, td)
  return (
    <>
      <Head t={Y.t} s={Y.s}><Arrow d="back" name="Year before" go={() => put({ y: y - 1 })} /><Arrow d="next" name="Next year" go={() => put({ y: y + 1 })} /></Head>
      <ul className="mt-3">{Y.months.map(m => <li key={m.k}><button type="button" className={`flex min-h-15 w-full items-center gap-3 rounded-[14px] px-1.5 py-2 ${m.now ? 'bg-chip' : ''}`} onClick={() => put({ v: 'm', k: m.k, d: null })}><b className="w-6.5 flex-none text-right font-serif text-[1.0625rem] font-semibold">{m.n}</b><span className="min-w-0 flex-1"><b className="block text-[1rem] font-semibold">{m.t}</b><small className="block text-[.8125rem] text-muted">{m.s}</small>{m.f && <small className="block text-[.8125rem]">{m.f}</small>}</span><Icon n="next" size={18} /></button></li>)}</ul>
      <Note>{Y.note}</Note>
    </>
  )
}
function Feast({ id, td }: { id: string; td: number }) {
  const F = cal.page(id, td), up = () => home('library/hcal')
  if (!F) return <Page id="hcalF" title="Hebrew calendar" back={up}><p className="py-4 text-muted">There is no such feast here.</p></Page>
  const remind = () => {
    const u = URL.createObjectURL(new Blob([cal.ics(F.feast!, F.whens.filter(x => x.a > td))], { type: 'text/calendar' })), a = document.createElement('a')
    a.href = u; a.download = `verbo-${id}.ics`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('Open the file and choose Add to Calendar')
  }
  const write = async () => { const n = fresh({ title: F.t, ref: F.r, book: BOOKS[spot(F.r).b][0] }); try { await save(n); push('note-' + n.id) } catch { toast('Not saved. Try again.') } }
  return (
    <Page id={`hcalF:${id}`} title={F.t} back={up}>
      <p className="px-1 text-[.96875rem] leading-normal font-semibold">{F.w}</p>
      <p className="mt-2.5 px-1 text-[.9375rem] leading-relaxed">{F.a}</p>
      <button type="button" className="card mt-3.5 block w-full px-4 py-3.5" onClick={() => see(F.r)}><small className="mb-1 block text-[.84375rem] font-semibold text-muted">{F.r}</small><span className="font-serif text-[1rem] leading-[1.55]"><Words at={F.r} /></span></button>
      {F.groups.map(g => <section key={g.h}><H>{g.h}</H>{g.l.map(r => <button key={r} type="button" className="block min-h-13 w-full px-1 py-2.5" onClick={() => see(r)}><b className="block text-[.84375rem] font-semibold text-muted">{r}</b><span className="mt-0.5 block font-serif text-[1rem] leading-[1.55]"><Words at={r} /></span></button>)}</section>)}
      {F.x && <p className="px-1 py-2 text-[.9375rem] leading-relaxed text-muted">{F.x}</p>}
      {F.years && <><H>In the years ahead</H><p className="px-1 text-[.9375rem] leading-relaxed">{F.years}</p></>}
      {F.dates.length > 0 && <><H>Coming dates</H><ul className="px-1">{F.dates.map(x => <li key={x.k + x.t} className="mb-3 leading-snug"><b className="block text-[.9375rem] font-semibold">{x.t}</b><span className="text-[.90625rem] text-ink2">{x.s}</span></li>)}</ul></>}
      <div className="mt-4 flex flex-wrap gap-2.5"><Pill main className="min-h-12 flex-1" onClick={() => void write()}>Write a note</Pill>{F.feast && <Pill className="min-h-12 flex-1" onClick={remind}>Remind me</Pill>}</div>
    </Page>
  )
}
