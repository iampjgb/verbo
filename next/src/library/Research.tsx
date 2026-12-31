import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { BOOKS } from '../lib/bible'
import { useData } from '../lib/data'
import { swap } from './way'
import { goTo } from '../menu/go'
import { dress, openCode } from './html'
import { Chips, Page } from './parts'

// The Research shelf: Ephesians exegesis and the Deuteronomy research draft, one chapter at a time, as the live app's reader page
// (onReader, rid eph or deut). Their text is in data/embed.json, which the live app loads at its start. library/rs/eph/2
type Note = (string | number)[]
type Ed = { status: string; ov: Record<string, { t: string; st: string; ov: string; out: string[] }>; n: Note[] }
export const RESEARCH: Record<string, { title: string; b: number; name: string }> = { eph: { title: 'Ephesians exegesis', b: 48, name: 'Ephesians' }, deut: { title: 'Deuteronomy research draft', b: 4, name: 'Deuteronomy' } }
// these notes on one verse cover a passage: in the live app data/embed.json gives them their range this way (DT1)
const DT1: Record<string, number> = { 'Num 33:38; Deut 2:14': 3, 'Exod 20:8–11; Deut 24:18': 15, 'Mark 12:29; Deut 4:35': 4, 'Matt 22:37; Deut 10:12': 5, 'Deut 7:8; Eph 1:4–5': 7, 'Exod 16:4; Matt 4:4': 3, 'Gen 17:10–14; Deut 30:6; Rom 2:29': 16, 'Deut 18:9–22; Acts 3:22': 15, '2 Kgs 14:6; Ezek 18:20': 16, 'Deut 30:11–14; Rom 11:33': 29, 'Deut 10:16; Jer 31:33; Ezek 36:26': 6, 'Deut 30:20; Josh 24:15': 19 }

// text whose Bible references become links, as everywhere in the Library
function Linked({ t, b, c, as = 'p', className }: { t: string; b: number; c: number; as?: 'p' | 'li' | 'span'; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const d = document.createElement('div'); d.textContent = t; ref.current!.replaceChildren(...dress(d, { b, c, at: -1e9, sure: true }).childNodes) }, [t, b, c])
  const go = (e: React.MouseEvent | React.KeyboardEvent) => { const x = (e.target as HTMLElement).closest<HTMLElement>('[data-r]'); if (x && (!('key' in e) || e.key === 'Enter')) { e.preventDefault(); openCode(x.dataset.r!) } }
  const P = as
  return <P ref={ref as never} onClick={go} onKeyDown={go} className={className} />
}

export default function Research({ id, ch, back }: { id: string; ch?: string; back: () => void }) {
  const R = RESEARCH[id], all = useData<{ L: Record<string, Ed> }>('embed.json'), E = all?.L[id], keys = E ? Object.keys(E.ov).sort((a, b) => +a - +b) : [], c = ch && E?.ov[ch] ? ch : keys[0] ?? '1', ov = E?.ov[c]
  const blocks: ReactNode[] = []
  if (E && ov) {
    const joined = id === 'deut' ? E.n.filter(n => String(n[0]) === c && !DT1[n[5] as string]).map(n => n[4]).join('  ') : '', para = joined.indexOf(ov.ov.trim()) === 0 ? joined : ov.ov
    blocks.push(<Block key="ov" label={`Chapter ${c} overview`} title={ov.t} sub={ov.st} paras={[para]} outline={ov.out.map(x => x.replace(/^(\d+:(\d+))\u2013\2(?= )/, '$1'))} b={R.b} c={+c} />)
    E.n.filter(n => String(n[0]) === c).forEach((n, i) => {
      if (id === 'eph') blocks.push(<Block key={i} label={`${R.name} ${n[0]}:${n[1]}`} title={String(n[2])} paras={[String(n[3])]} refs={String(n[4] ?? '')} b={R.b} c={+c} open={() => goTo({ b: R.b, c: +n[0], v: +n[1] }, true)} />)
      else { const v1 = DT1[n[5] as string] || +n[1], v2 = DT1[n[5] as string] || +n[2]; blocks.push(<Block key={i} label={`${R.name} ${n[0]}:${v1}${v2 !== v1 ? `–${v2}` : ''}`} title={String(n[3])} paras={[String(n[4])]} refs={String(n[5] ?? '')} b={R.b} c={+c} open={() => goTo({ b: R.b, c: +n[0], v: v1 }, true)} />) }
    })
  }
  return (
    <Page id={'rs-' + id + c} title={R.title} back={back} gap="gap-[12px]" top={<div className="flex-none pt-[10px] pb-[8px] leading-[normal]">
      <p className="mx-[20px] mb-[8px] text-[.8125rem] font-medium text-muted">Research edition · {R.name} {c}</p>
      {keys.length > 0 && <Chips name="Chapter" list={keys.map(k => [k, k] as [string, string])} now={c} on={k => { if (k !== c) swap(`library/rs/${id}/${k}`) }} className="px-[20px] py-[2px]" />}
    </div>}>
      {!all ? <p role="status" className="text-muted">Opening…</p> : <>
        {E?.status && <p className="m-0 rounded-[10px] bg-chip px-[12px] py-[10px] text-[.8125rem] leading-[1.45] text-muted">{E.status}</p>}
        {blocks}
      </>}
    </Page>
  )
}

function Block({ label, title, sub, paras, outline, refs, b, c, open }: { label: string; title?: string; sub?: string; paras: string[]; outline?: string[]; refs?: string; b: number; c: number; open?: () => void }) {
  return (
    <article className="card flex flex-col gap-[8px] p-[16px] leading-[normal]">
      <p className="m-0 text-[.8125rem] font-semibold text-primary">{label}</p>
      {title && <h3 className="m-0 font-serif text-[1.1875rem] leading-[1.3] font-semibold">{title}</h3>}
      {sub && <p className="m-0 text-[.875rem] leading-[1.4] text-muted">{sub}</p>}
      {paras.filter(Boolean).map((p, i) => <Linked key={i} t={p} b={b} c={c} className="m-0 font-serif text-[1rem] leading-[1.65] text-ink2" />)}
      {!!outline?.length && <ul className="m-0 flex list-disc flex-col gap-[4px] pl-[18px] text-[.875rem] text-ink2">{outline.map((o, i) => <Linked key={i} as="li" t={o} b={b} c={c} />)}</ul>}
      {refs && <p className="m-0 text-[.8125rem] text-muted"><b className="font-semibold">See also</b> <Linked as="span" t={refs} b={b} c={c} /></p>}
      {open && <button type="button" onClick={open} className="btn min-h-[40px] self-start border border-control bg-surface text-[.875rem]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2" /><path d="M19 19v2H6" /></svg>Read the passage</button>}
    </article>
  )
}
export const researchBook = (id: string) => BOOKS[RESEARCH[id].b][0]
