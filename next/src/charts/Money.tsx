import { useEffect, useState } from 'react'
import { textFile, xrefFile, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { push } from '../lib/nav'
import { CardRow, Note, Page, Pick, Rows, Seg, Wait, useKept } from '../library/parts'
import { Choice, Pill as Button } from '../menu/frame'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { save, saved, useSaved } from './keep'
import { KINDS, currency, measureFoot, measureSum, measureTerm, moneyFoot, moneySum, moneyTerm, price, read, seeAlso, step, typed, type Kind, type Measure, type Money, type Own, type Term } from './money'
import { Down, Foot, Swap, see } from './parts'

const isMs = (k: string) => k === 'l' || k === 'v'
const pill = 'inline-flex min-h-[44px] flex-none items-center gap-[5px] rounded-[22px] bg-primary pr-[13px] pl-[16px] text-[.90625rem] font-semibold text-on-primary active:opacity-70', BIG = 'min-w-0 font-serif text-[calc(34px*var(--tb))] leading-[1.2] font-semibold [overflow-wrap:anywhere]'
const H = ({ children, className = 'mt-[18px]' }: { children: React.ReactNode; className?: string }) => <h2 className={`mx-[4px] mb-[8px] text-[.875rem] font-semibold text-muted ${className}`}>{children}</h2>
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
  const chip = (x: 'S' | 'G', t: string) => <Pick on={metal === x} go={() => setMetal(x)}>{t}</Pick>, one = 'h-[46px] w-[44px] text-center text-[calc(24px*var(--tb))] active:opacity-70'
  return (
    <Page id={`money:${k}`} title="Money and measures" back={back} gap="">
      <Seg name="Kind" list={KINDS} now={k} on={x => { setK(x); setU(null) }} />
      {!S ? <Wait files={[f]} what="The figures" /> : <>
        <section aria-label="Converter" className="mt-[12px] rounded-[20px] bg-tint px-[16px] py-[14px]">
          <div className="flex items-center gap-[8px] txl:flex-wrap">
            <span className="flex h-[50px] flex-none items-center rounded-[24px] border border-line bg-surface"><button type="button" aria-label="One less" className={one} onClick={() => setAmt(step(amt, -1))}>−</button><input type="text" inputMode="decimal" aria-label="Amount" value={amt} onChange={e => setAmt(typed(e.target.value))} className="h-[44px] w-[62px] bg-transparent text-center text-[max(16px,1rem)] font-semibold" /><button type="button" aria-label="One more" className={one} onClick={() => setAmt(step(amt, 1))}>+</button></span>
            <span className="relative flex h-[50px] min-w-0 flex-1 items-center rounded-[24px] border border-line bg-surface txl:basis-[150px]"><Choice label="Coin or weight" list={S.units} value={S.unit} on={setU} style={{ backgroundImage: 'none' }} className="h-[46px] rounded-[24px] bg-transparent pr-[36px] pl-[16px] text-[1rem] font-semibold" /><span className="pointer-events-none absolute right-[14px] text-muted"><Down /></span></span>
          </div>
          {k === 'w' && <div className="mt-[10px] flex items-center gap-[8px]">{chip('S', 'Silver')}{chip('G', 'Gold')}<span className="ml-auto text-[.875rem] text-muted">{S.gram}</span></div>}
          <div className="mt-[12px] flex items-center justify-between gap-[8px]"><b aria-live="polite" className={BIG}>{S.big}</b>{unit}</div>
          <p className="mt-[2px] text-[.90625rem] leading-[1.45] text-muted">{S.sub}</p>
        </section>
        <H>{S.head}</H>
        <Rows>{S.rows.map(r => <CardRow key={r.id} t={r.n} s={r.d} end={r.v} still go={() => push('library/charts/money/' + r.id)} />)}</Rows>
        {S.seen.length > 0 && <><H className="mt-[20px]">See it in the Bible</H><Rows>{S.seen.map(r => <CardRow key={r.t} bare t={r.t} s={<>{r.r}. {r.d}<span className="block font-semibold text-ink">{r.v}</span></>} go={() => see(r.r)} />)}</Rows></>}
        <Foot>{D && (isMs(k) ? measureFoot(k as 'l' | 'v') : moneyFoot(D, own))}</Foot>
      </>}
      {sheet}
    </Page>
  )
}
// library/charts/money/c:denarius
export function TermPage({ id, back }: { id: string; back: () => void }) {
  const ms = isMs(id[0]), { f, D, own, im, unit, sheet } = useFigures(ms), T = !D ? null : ms ? measureTerm(D, id, im) : moneyTerm(D, own, id), [n, setN] = useKept('mt:' + id, 10)
  const fact = (h: string, t: string, wide = false, soft = false) => <div className={`min-w-0 rounded-[14px] bg-chip px-[12px] py-[10px] ${wide ? 'col-span-2' : ''}`}><dt className="text-[max(11px,.78125rem)] leading-[1.35] text-muted">{h}</dt><dd className={`mt-[2px] leading-[1.35] [overflow-wrap:anywhere] ${soft ? 'text-[.875rem] font-medium' : 'text-[.9375rem] font-semibold'}`}>{t}</dd></div>
  const left = T ? T.verses.length - n : 0
  return (
    <Page id={`term:${id}`} title={T?.n ?? 'Money and measures'} back={back} gap="">
      {!D ? <Wait files={[f]} what="The figures" /> : !T ? <Note>There is no such coin or measure.</Note> : <>
        <div className="flex items-center justify-between gap-[8px]"><b aria-live="polite" className={BIG}>{T.v}</b>{unit}</div>
        <p className="mt-[2px] mb-[14px] text-muted">{T.d}</p>
        <dl className="grid grid-cols-2 gap-[8px]">{fact(T.lang, T.word, true)}{fact('In the BSB', T.bsb)}{fact('In the KJV', T.kjv)}{fact('Where the word comes from', T.from, true, true)}</dl>
        <p className="mx-[2px] mt-[14px] text-[.96875rem] leading-[1.5]">{T.note}</p>
        <H className="mt-[20px]">{T.head}</H>
        <ul className="card overflow-hidden">{T.verses.slice(0, n).map((v, i) => <Found key={i} v={v} first={!i} />)}</ul>
        {left > 0 && <Button className="mt-[14px] w-full" go={() => setN(n + 20)}>Show {Math.min(20, left)} more verses</Button>}
        <Foot>{ms ? measureFoot(id[0] as 'l' | 'v') : moneyFoot(D, own)}</Foot>
      </>}
      {sheet}
    </Page>
  )
}
function Found({ v, first }: { v: Term['verses'][number]; first: boolean }) {
  const [all, setAll] = useState(false), f = textFile('BSB', v.b), A = useData<Text>(f)?.[v.c], X = seeAlso(useData<Record<string, number[][]>>(xrefFile(v.b)), `${v.c}:${v.v}`)
  const chip = 'relative min-h-[44px] py-[5px] after:absolute after:inset-y-0 after:-inset-x-[3px] after:content-[\'\'] active:opacity-70', in_ = 'flex min-h-[32px] items-center rounded-[16px] bg-chip px-[11px] text-[.8125rem] font-semibold text-ref'
  return (
    <li className={`px-[14px] pb-[12px] ${first ? 'pt-[10px]' : 'pt-[11px] line-t'}`}>
      <button type="button" className="relative min-h-[34px] text-[.90625rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-['']" onClick={() => see(v)}>{v.ref}</button>
      <p className="mb-[8px] font-serif text-[1.03125rem] leading-[1.5]">{A ? A[v.v - 1] : isBad(f) ? <button type="button" className="min-h-[44px] font-sans text-[.875rem] underline" onClick={() => retry(f)}>The verse couldn’t be loaded. Try again</button> : 'Loading…'}</p>
      {v.a.map((t, i) => <span key={i} className="mb-[6px] block w-fit rounded-[9px] bg-tint px-[9px] py-[4px] text-[.84375rem] leading-[1.35] font-semibold text-primary">{t}</span>)}
      {X.length > 0 && <div className="flex flex-wrap items-center gap-x-[6px] text-[.8125rem] text-muted"><span>See also</span>{(all ? X : X.slice(0, 3)).map((x, i) => <button key={i} type="button" className={chip} onClick={() => see(x)}><span className={in_}>{x.t}</span></button>)}{!all && X.length > 3 && <button type="button" className={`${chip} after:-right-[8px]`} aria-label={`Show ${X.length - 3} more cross-references`} onClick={() => setAll(true)}><span className={in_}>+{X.length - 3}</span></button>}</div>}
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
      {c.own && <Button className="mt-[10px]" go={() => { setT([c.k, '']); wage(0) }}>Use the official figure</Button>}
    </Sheet>
  )
}
