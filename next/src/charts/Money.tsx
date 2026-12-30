import { useEffect, useState } from 'react'
import { textFile, xrefFile, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { push } from '../lib/nav'
import { Page, Wait, useKept } from '../library/parts'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { save, saved, useSaved } from './keep'
import { KINDS, currency, measureFoot, measureSum, measureTerm, moneyFoot, moneySum, moneyTerm, price, read, seeAlso, step, typed, type Kind, type Measure, type Money, type Own, type Term } from './money'
import { Choice, Down, H, Note, Seg, Swap, see } from './parts'

const isMs = (k: string) => k === 'l' || k === 'v'
const pill = 'inline-flex min-h-11 flex-none items-center gap-1.5 rounded-full bg-primary pr-3.5 pl-4 text-[.90625rem] font-semibold text-on-primary'
function useFigures(ms: boolean) {
  const f = ms ? 'measure.json' : 'money.json', D = useData<Money & Measure>(f), own = useSaved<Own>('money'), im = useSaved<string>('units') === 'im', [open, setOpen] = useState(false)
  const M = D as Money | undefined, c = M && !ms ? currency(M, own) : null
  const unit = ms ? <button type="button" className={pill} aria-label={`Units: ${im ? 'US' : 'Metric'}, change`} onClick={() => save('units', im ? 'm' : 'im')}>{im ? 'US' : 'Metric'}<Swap /></button> : c && <button type="button" className={pill} aria-label={`${c.k}. Currency: ${c.n}, change`} onClick={() => setOpen(true)}>{c.k}<Down /></button>
  return { f, D, own, im, unit, sheet: open && M && !ms ? <Currency M={M} own={own} onClose={() => setOpen(false)} /> : null }
}
// library/charts/money
export function MoneyPage({ kind, back }: { kind: string; back: () => void }) {
  const [k, setK] = useKept<Kind>('mn:k', (kind || 'c') as Kind), [u, setU] = useKept<string | null>('mn:u', null), [amt, setAmt] = useKept('mn:a', '1'), [metal, setMetal] = useKept<'S' | 'G'>('mn:m', 'S'), ms = isMs(k), { f, D, own, im, unit, sheet } = useFigures(ms)
  useEffect(() => { if (kind && kind !== k) { setK(kind as Kind); setU(null) } }, [kind])
  const S = !D ? null : isMs(k) ? measureSum(D, k as 'l' | 'v', u, amt, im) : moneySum(D, own, k as 'c' | 'w', u, amt, metal)
  const chip = (x: 'S' | 'G', t: string) => <button type="button" aria-pressed={metal === x} onClick={() => setMetal(x)} className={`min-h-11 rounded-full border px-4 text-[.875rem] ${metal === x ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{t}</button>
  return (
    <Page id={`money:${k}`} title="Money and measures" back={back}>
      <Seg name="Kind" list={KINDS} now={k} on={x => { setK(x); setU(null) }} />
      {!S ? <Wait files={[f]} what="The figures" /> : <>
        <section aria-label="Converter" className="mt-3 rounded-[20px] bg-tint p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-12 flex-none items-center rounded-full border border-control bg-surface"><button type="button" aria-label="One less" className="h-12 w-11 text-center text-[1.5rem] text-primary" onClick={() => setAmt(step(amt, -1))}>−</button><input type="text" inputMode="decimal" aria-label="Amount" value={amt} onChange={e => setAmt(typed(e.target.value))} className="h-11 w-16 bg-transparent text-center text-[max(16px,1.125rem)] font-semibold" /><button type="button" aria-label="One more" className="h-12 w-11 text-center text-[1.5rem] text-primary" onClick={() => setAmt(step(amt, 1))}>+</button></span>
            <Choice name="Coin or weight" className="flex-1 basis-36" list={S.units} now={S.unit} shown={S.units.find(x => x[0] === S.unit)![1]} on={setU} />
          </div>
          {k === 'w' && <div className="mt-2.5 flex items-center gap-2">{chip('S', 'Silver')}{chip('G', 'Gold')}<span className="ml-auto text-[.875rem] text-muted">{S.gram}</span></div>}
          <div className="mt-3 flex items-center justify-between gap-2"><b aria-live="polite" className="min-w-0 font-serif text-[2.125rem] leading-tight font-semibold [overflow-wrap:anywhere]">{S.big}</b>{unit}</div>
          <p className="mt-0.5 text-[.90625rem] leading-snug text-muted">{S.sub}</p>
        </section>
        <H>{S.head}</H>
        <ul className="card py-1">{S.rows.map(r => <li key={r.id}><button type="button" className="flex min-h-14 w-full items-center gap-3 px-4 py-2" onClick={() => push('library/charts/money/' + r.id)}><span className="min-w-0 flex-1"><b className="block text-[.96875rem] font-semibold">{r.n}</b><small className="block text-[.8125rem] text-muted">{r.d}</small></span><em className="flex-none text-[.9375rem] font-semibold not-italic">{r.v}</em><Icon n="next" size={18} /></button></li>)}</ul>
        {S.seen.length > 0 && <><H>See it in the Bible</H><ul className="card py-1">{S.seen.map(r => <li key={r.t}><button type="button" className="block min-h-14 w-full px-4 py-2" onClick={() => see(r.r)}><b className="block text-[.96875rem] font-semibold">{r.t}</b><small className="block text-[.8125rem] text-muted">{r.r}. {r.d}</small><small className="block text-[.8125rem] font-semibold">{r.v}</small></button></li>)}</ul></>}
        <Note>{D && (isMs(k) ? measureFoot(k as 'l' | 'v') : moneyFoot(D, own))}</Note>
      </>}
      {sheet}
    </Page>
  )
}
// library/charts/money/c:denarius
export function TermPage({ id, back }: { id: string; back: () => void }) {
  const ms = isMs(id[0]), { f, D, own, im, unit, sheet } = useFigures(ms), T = !D ? null : ms ? measureTerm(D, id, im) : moneyTerm(D, own, id), [n, setN] = useKept('mt:' + id, 10)
  const fact = (h: string, t: string, wide = false, soft = false) => <div className={`min-w-0 rounded-[14px] bg-chip px-3 py-2.5 ${wide ? 'col-span-2' : ''}`}><dt className="text-[.78125rem] text-muted">{h}</dt><dd className={`mt-0.5 leading-snug [overflow-wrap:anywhere] ${soft ? 'text-[.875rem] font-medium' : 'text-[.9375rem] font-semibold'}`}>{t}</dd></div>
  const left = T ? T.verses.length - n : 0
  return (
    <Page id={`term:${id}`} title={T?.n ?? 'Money and measures'} back={back}>
      {!D ? <Wait files={[f]} what="The figures" /> : !T ? <p className="py-4 text-muted">There is no such coin or measure.</p> : <>
        <div className="flex items-center justify-between gap-2"><b aria-live="polite" className="min-w-0 font-serif text-[2.125rem] leading-tight font-semibold [overflow-wrap:anywhere]">{T.v}</b>{unit}</div>
        <p className="mt-0.5 mb-3.5 text-[.9375rem] text-muted">{T.d}</p>
        <dl className="grid grid-cols-2 gap-2">{fact(T.lang, T.word, true)}{fact('In the BSB', T.bsb)}{fact('In the KJV', T.kjv)}{fact('Where the word comes from', T.from, true, true)}</dl>
        <p className="mt-3.5 px-0.5 text-[.96875rem] leading-normal">{T.note}</p>
        <H>{T.head}</H>
        <ul className="card py-1">{T.verses.slice(0, n).map((v, i) => <Found key={i} v={v} />)}</ul>
        {left > 0 && <button type="button" className="btn mt-3.5 w-full border border-control bg-surface" onClick={() => setN(n + 20)}>Show {Math.min(20, left)} more verses</button>}
        <Note>{ms ? measureFoot(id[0] as 'l' | 'v') : moneyFoot(D, own)}</Note>
      </>}
      {sheet}
    </Page>
  )
}
function Found({ v }: { v: Term['verses'][number] }) {
  const [all, setAll] = useState(false), f = textFile('BSB', v.b), A = useData<Text>(f)?.[v.c], X = seeAlso(useData<Record<string, number[][]>>(xrefFile(v.b)), `${v.c}:${v.v}`)
  const chip = 'flex min-h-11 min-w-11 items-center justify-center', in_ = 'flex min-h-8 min-w-11 items-center justify-center rounded-full bg-chip px-3 text-[.8125rem] font-semibold text-ref'
  return (
    <li className="px-4 py-2.5">
      <button type="button" className="min-h-11 text-[.90625rem] font-semibold text-ref" onClick={() => see(v)}>{v.ref}</button>
      <p className="mb-2 font-serif text-[1.03125rem] leading-normal">{A ? A[v.v - 1] : isBad(f) ? <button type="button" className="min-h-11 font-sans text-[.875rem] underline" onClick={() => retry(f)}>The verse couldn’t be loaded. Try again</button> : 'Loading…'}</p>
      {v.a.map((t, i) => <span key={i} className="mb-1.5 block w-fit rounded-[9px] bg-tint px-2.5 py-1 text-[.84375rem] leading-snug font-semibold text-primary">{t}</span>)}
      {X.length > 0 && <div className="flex flex-wrap items-center gap-x-1.5 text-[.8125rem] text-muted"><span>See also</span>{(all ? X : X.slice(0, 3)).map((x, i) => <button key={i} type="button" className={chip} onClick={() => see(x)}><span className={in_}>{x.t}</span></button>)}{!all && X.length > 3 && <button type="button" className={chip} aria-label={`Show ${X.length - 3} more cross-references`} onClick={() => setAll(true)}><span className={in_}>+{X.length - 3}</span></button>}</div>}
    </li>
  )
}
function Currency({ M, own, onClose }: { M: Money; own: Own | null; onClose: () => void }) {
  const c = currency(M, own), [t, setT] = useState<[string, string]>([c.k, c.own ? String(c.w) : '']), shown = t[0] === c.k ? t[1] : c.own ? String(c.w) : ''
  const put = (x: Own) => save('money', { ...saved<Own>('money'), ...x }), wage = (v: number) => { const w = { ...saved<Own>('money')?.w }; if (v > 0) w[c.k] = v; else delete w[c.k]; put({ w }) }
  return (
    <Sheet title="Currency" onClose={onClose}>
      <p className="mb-2 text-[.875rem] leading-snug text-muted">Coins are shown as a day’s wage in each country, not by exchange rate.</p>
      <div role="group" aria-label="Currency">{M.cur.map(x => { const w = +(own?.w?.[x[0]] ?? 0) || 0, on = x[0] === c.k; return (
        <button key={x[0]} type="button" aria-pressed={on} className={`-mx-2 flex min-h-14.5 w-[calc(100%+1rem)] items-center gap-3.5 rounded-xl px-2 py-1.5 ${on ? 'bg-chip' : ''}`} onClick={() => put({ cur: x[0] })}><b className="w-10.5 flex-none text-[.9375rem] font-semibold">{x[0]}</b><span className="min-w-0 flex-1 text-[.96875rem] font-medium">{x[2]}<small className="block text-[.8125rem] leading-snug font-normal text-muted">{price({ s: x[1], int: x[0] === 'JPY' || x[0] === 'KRW' }, w || x[3])} a day, {w ? 'your figure' : x[5]}</small></span>{on && <Icon n="check" />}</button>) })}</div>
      <label className="mt-3.5 block text-[.875rem] font-semibold text-muted">Your own daily wage in {c.k}<input type="text" inputMode="decimal" value={shown} onChange={e => { const v = e.target.value.replace(/[^\d.]/g, '').slice(0, 9); setT([c.k, v]); wage(read(v)) }} className="mt-1.5 block h-12 w-full rounded-[14px] border border-control bg-chip px-4 text-[max(16px,1rem)] font-normal text-ink" /></label>
      {c.own && <button type="button" className="btn mt-2.5 border border-control bg-surface" onClick={() => { setT([c.k, '']); wage(0) }}>Use the official figure</button>}
    </Sheet>
  )
}
