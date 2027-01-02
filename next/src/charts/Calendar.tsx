import type { PageProps } from '../library/more'
import { Credit, LINE, Lab, Note, Page, Pick, Seg, Shown, Tile, useKept } from '../library/parts'
import { IB, Ic, Pill } from '../menu/frame'
import { BOOKS } from '../lib/bible'
import { back as home, push } from '../lib/nav'
import { fresh, save } from '../notes/db'
import { toast } from '../ui/toast'
import * as cal from './cal'
import { Words, see, spot } from './parts'

const NOW = 'bg-primary text-on-primary', TXT = 'mx-[4px] text-[.9375rem] leading-[1.6]'
const Card = ({ f }: { f: cal.CardOf }) => <Tile t={f.t} s={f.s} w={f.w} i={f.i} first={f.first} go={() => push('library/hcal/' + f.id)} />
type View = { v: 'm' | 'f' | 'y'; k: number | null; d: number | null; y: number | null } // k: a day of the month shown; d: the day tapped; y: the year shown
// library/hcal, and hcal/<feast> for one feast
export default function Calendar({ path, back }: PageProps) {
  const td = cal.today(), [T, setT] = useKept<View>('hcal', { v: 'm', k: null, d: null, y: null }), put = (x: Partial<View>) => setT({ ...T, ...x })
  if (path) return <Feast key={path} id={path} td={td} />
  return (
    <Page id={`hcal:${T.v}`} title="Hebrew calendar" back={back} gap="gap-[16px]">
      <Seg plain name="View" list={[['m', 'Month'], ['f', 'Feasts'], ['y', 'Year']]} now={T.v} on={v => put({ v, d: null })} />
      {T.v === 'm' ? <Month T={T} td={td} put={put} /> : T.v === 'f' ? <Feasts td={td} /> : <Year T={T} td={td} put={put} />}
    </Page>
  )
}
function Head({ t, s, children }: { t: string; s: React.ReactNode; children: React.ReactNode }) {
  return <div className="mt-[4px] ml-[4px] flex items-center gap-[2px]"><div className="min-w-0 flex-1" aria-live="polite"><h2 className="font-serif text-[calc(22px*var(--tb))] leading-[1.25] font-bold">{t}</h2><p className="mt-[2px] text-[.84375rem] leading-[1.4] text-muted">{s}</p></div>{children}</div>
}
const Arrow = ({ d, name, go }: { d: 'back' | 'next'; name: string; go: () => void }) => <button type="button" className={IB} aria-label={name} onClick={go}><Ic n={d} w={2.2} /></button>
function Month({ T, td, put }: { T: View; td: number; put: (x: Partial<View>) => void }) {
  const M = cal.month(T.k ?? td, T.d, td)
  return (
    <>
      <Head t={M.t} s={<>{M.s}<br />{M.s2}</>}>{M.away && <Pick on={false} className="mr-[4px] ml-[8px]" go={() => put({ k: null, d: null })}>Today</Pick>}<Arrow d="back" name="Month before" go={() => put({ k: M.prev, d: null })} /><Arrow d="next" name="Next month" go={() => put({ k: M.next, d: null })} /></Head>
      <div role="group" aria-label={M.t} className="grid grid-cols-[repeat(7,1fr)] gap-[3px]">
        {[...'SMTWTFS'].map((t, i) => <span key={i} aria-hidden="true" className="pt-[2px] pb-[4px] text-center text-[max(11px,.78125rem)] font-semibold text-muted">{t}</span>)}
        {M.days.map(d => (
          <button key={d.n} type="button" aria-pressed={T.d === d.n} style={d.col ? { gridColumn: d.col } : undefined} onClick={() => put({ d: T.d === d.n ? null : d.n })}
            className={`flex min-h-[52px] flex-col items-center rounded-[13px] pt-[6px] pb-[5px] ${d.now ? NOW : d.feast ? 'bg-[color-mix(in_srgb,var(--primary)_15%,transparent)]' : ''} ${T.d === d.n ? d.now ? 'shadow-[0_0_0_2px_var(--bg),0_0_0_4px_var(--primary)]' : 'shadow-[inset_0_0_0_2px_var(--ink)]' : ''}`}>
            <span className="sr-only">{d.label}</span><b aria-hidden="true" className="text-[1rem] leading-[1.2] font-semibold">{d.n}</b><small aria-hidden="true" className={`text-[max(11px,.71875rem)] leading-[1.3] whitespace-nowrap ${d.now ? '' : d.feast ? 'text-ink' : 'text-muted'}`}>{d.g}</small><i className={`mt-[2px] h-[5px] w-[5px] rounded-full ${d.event ? 'bg-current' : ''}`} />
          </button>
        ))}
      </div>
      <p className="mx-[4px] flex gap-[16px] text-[max(11px,.78125rem)] text-muted"><span className="flex items-center gap-[6px]"><i className="h-[14px] w-[14px] rounded-[4px] bg-[color-mix(in_srgb,var(--primary)_15%,transparent)]" />Feast</span><span className="flex items-center gap-[6px]"><i className="h-[5px] w-[5px] rounded-full bg-ink" />Dated in the Bible</span></p>
      <Lab><span className="flex-1">{M.head}</span>{T.d && <button type="button" className="relative min-h-[44px] px-[4px] font-semibold after:absolute after:-inset-x-[6px] after:inset-y-0 after:content-[''] active:opacity-70" onClick={() => put({ d: null })}>Whole month</button>}</Lab>
      {M.feasts.map(f => <Card key={f.id + f.w} f={f} />)}
      {M.events.length > 0 && <ul>{M.events.map((e, i) => <li key={i}><button type="button" className={`${LINE} gap-[12px] pt-[11px] pb-[10px] active:opacity-70`} onClick={() => see(e.r)}><b className="w-[26px] flex-none text-right font-serif text-[1.0625rem] leading-[1.3] font-semibold">{e.d}</b><span className="min-w-0 flex-1">{e.t}<small className="mt-px block text-[.8125rem] text-muted">{e.s}</small></span></button></li>)}</ul>}
      {M.none && <Note>{M.none}</Note>}
      <Credit>{M.note}</Credit>
    </>
  )
}
function Feasts({ td }: { td: number }) {
  const F = cal.feasts(td)
  return (
    <>
      <Lab>Next</Lab><Card f={F.next} />
      <Lab>The feasts of the LORD</Lab>{F.law.map(f => <Card key={f.id} f={f} />)}
      <Lab>Other feasts in the Bible</Lab>{F.other.map(f => <Card key={f.id} f={f} />)}
      <Lab>Every week, month and year</Lab>{F.rounds.map(f => <Tile key={f.id} t={f.t} s={f.s} go={() => push('library/hcal/' + f.id)} />)}
      <Credit>{F.note}</Credit>
    </>
  )
}
function Year({ T, td, put }: { T: View; td: number; put: (x: Partial<View>) => void }) {
  const y = T.y ?? cal.yearNow(td), Y = cal.year(y, td)
  return (
    <>
      <Head t={Y.t} s={Y.s}><Arrow d="back" name="Year before" go={() => put({ y: y - 1 })} /><Arrow d="next" name="Next year" go={() => put({ y: y + 1 })} /></Head>
      <ul>{Y.months.map((m, i, a) => <li key={m.k}><button type="button" className={`flex min-h-[60px] w-full items-center gap-[12px] px-[6px] pt-[10px] pb-[9px] active:opacity-70 ${m.now ? 'rounded-[14px] bg-chip' : a[i - 1]?.now ? '' : 'line-t'}`} onClick={() => put({ v: 'm', k: m.k, d: null })}><b className="w-[26px] flex-none text-right font-serif text-[1.0625rem] font-semibold">{m.n}</b><span className="min-w-0 flex-1"><b className="text-[1rem] leading-[1.3] font-semibold">{m.t}</b><small className="block text-[.8125rem] leading-[1.4] text-muted">{m.s}</small>{m.f && <small className="block text-[.8125rem] leading-[1.4]">{m.f}</small>}</span><span className="flex-none text-muted"><Ic n="next" size={18} /></span></button></li>)}</ul>
      <Credit>{Y.note}</Credit>
    </>
  )
}
function Feast({ id, td }: { id: string; td: number }) {
  const F = cal.page(id, td), up = () => home('library/hcal')
  if (!F) return <Page id="hcalF" title="Hebrew calendar" back={up}><Note>There is no such feast here.</Note></Page>
  const remind = () => {
    const u = URL.createObjectURL(new Blob([cal.ics(F.feast!, F.whens.filter(x => x.a > td))], { type: 'text/calendar' })), a = document.createElement('a')
    a.href = u; a.download = `verbo-${id}.ics`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('Open the file and choose Add to Calendar')
  }
  const write = async () => { const n = fresh({ title: F.t, ref: F.r, book: BOOKS[spot(F.r).b][0] }); try { await save(n); push('note-' + n.id) } catch { toast('Not saved. Try again.') } }
  return (
    <Page id={`hcalF:${id}`} title={F.t} back={up} gap="gap-[16px]">
      <p className="mx-[4px] text-[.96875rem] leading-[1.5] font-semibold">{F.w}</p>
      <p className={TXT}>{F.a}</p>
      <Shown r={F.r} go={() => see(F.r)}><Words at={F.r} /></Shown>
      {F.groups.map(g => <section key={g.h} aria-label={g.h}><Lab className="mt-[8px] pb-[9px]">{g.h}</Lab><ul>{g.l.map(r => <li key={r}><button type="button" className={`${LINE} flex-col gap-[2px] pt-[11px] pb-[10px] active:opacity-70`} onClick={() => see(r)}><b className="text-[1rem] leading-[1.5] font-semibold text-muted">{r}</b><span className="font-serif text-[1rem] leading-[1.55]"><Words at={r} /></span></button></li>)}</ul></section>)}
      {F.x && <Note>{F.x}</Note>}
      {F.years && <><Lab>In the years ahead</Lab><p className={`-mt-[4px] ${TXT}`}>{F.years}</p></>}
      {F.dates.length > 0 && <><Lab>Coming dates</Lab><ul>{F.dates.map(x => <li key={x.k + x.t} className="mx-[4px] mb-[12px] flex flex-col gap-[2px] leading-[1.4]"><b className="font-semibold">{x.t}</b><span className="text-[.90625rem] text-ink2">{x.s}</span></li>)}</ul></>}
      <div className="mt-[10px] flex gap-[10px]"><Pill pri className="min-h-[48px]! flex-1" go={() => void write()}>Write a note</Pill>{F.feast && <Pill className="min-h-[48px]! flex-1" go={remind}>Remind me</Pill>}</div>
    </Page>
  )
}
