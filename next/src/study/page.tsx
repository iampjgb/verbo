import type { ReactNode } from 'react'
import { LANG, bookName } from '../lib/bible'
import { peek } from '../lib/nav'
import { Icon } from '../ui/Icon'
import { useVerse } from './parts'
import type { Para, Seg } from './text'

// Parts of a full page (a profile), with the live app's sizes: boxes in px, letters in rem. The drawers have their own in ./parts
export const Card = ({ children, className = 'py-[14px]', name }: { children: ReactNode; className?: string; name?: string }) => <section aria-label={name} className={`card px-[16px] ${className}`}>{children}</section>
export const Lbl = ({ children, more }: { children: ReactNode; more?: ReactNode }) => <h2 className="flex items-center gap-[8px] text-[.875rem] font-semibold text-muted">{children}{more}</h2>
export const Ai = ({ className = '' }: { className?: string }) => <span className={`rounded-full bg-chip px-[8px] py-[2px] text-[max(11px,.6875rem)] font-semibold whitespace-nowrap text-word ${className}`}>Made with AI</span>
export const Less = ({ children, go, on, arrow = true, className = '' }: { children: ReactNode; go: () => void; on?: boolean; arrow?: boolean; className?: string }) => <button type="button" aria-expanded={on} onClick={go} className={`relative min-h-[36px] pt-[8px] text-center text-[.875rem] after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] font-semibold text-primary active:opacity-70 ${className}`}>{children}{arrow && <> <span className={`inline-block align-[-3px] ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={16} /></span></>}</button>
export const Small = ({ children, className = 'mt-[8px]' }: { children: ReactNode; className?: string }) => <p className={`text-[max(11px,.75rem)] leading-[1.5] text-muted ${className}`}>{children}</p>
export const Quiet = ({ children }: { children: ReactNode }) => <p role="status" className="mx-[4px] text-muted">{children}</p>

// a sign that stands right before or after a link stays on the link's line
type G = Seg & { pre?: string; post?: string }
export function glue(l: Seg[]): G[] {
  const o = l.map((g): G => ({ ...g }))
  o.forEach((g, i) => {
    if (!g.to) return
    const a = o[i - 1], b = o[i + 1]; let m
    if (a && !a.to && a.k !== 'note' && (m = /[(\[“‘"]+$/.exec(a.t))) { g.pre = m[0]; a.t = a.t.slice(0, -m[0].length) }
    if (b && !b.to && b.k !== 'note' && (m = /^(?:[)\],.;:!?”’"]|'s?)+/.exec(b.t))) { g.post = m[0]; b.t = b.t.slice(m[0].length) }
  })
  return o.filter(g => g.to || g.t)
}
// links in the colour of the text, with only their line coloured
export const Linked = ({ l }: { l: Seg[] }) => <>{glue(l).map((s, i) => s.to
  ? <span key={i} className="whitespace-nowrap">{s.pre}<button type="button" onClick={() => peek(s.to!)} className={`inline underline decoration-[1.5px] underline-offset-[3px] ${s.k === 'ref' ? `decoration-ref decoration-dotted` : `decoration-ent decoration-dashed`}`}>{s.t}</button>{s.post}</span>
  : s.k === 'note' ? <span key={i} className="mx-px inline-block rounded-full bg-chip px-[8px] align-[1px] text-[max(11px,.78125rem)] leading-[21px] font-medium whitespace-nowrap text-word">{s.t}</span> : s.t)}</>
// the text of an article: figs are the pictures that follow each paragraph
// end: nothing stands below the last paragraph
export function Rd({ l, clamp, end, figs = [] }: { l: Para[]; clamp?: boolean; end?: boolean; figs?: ReactNode[][] }) {
  let n = -1
  return <>{l.map((p, i) => {
    if (p.k === 'h' || p.k === 'h2') return <h3 key={i} className={`${i ? p.k === 'h' ? 'mt-[18px]' : 'mt-[16px]' : 'mt-[4px]'} ${p.k === 'h' ? 'mb-[7px] font-serif text-[1.0625rem] leading-[1.3]' : 'mb-[6px] text-[.9375rem] leading-[1.4]'} font-semibold`}><Linked l={p.segs} /></h3>
    n++; const f = figs[n] ?? [], last = end && i === l.length - 1 && !f.length
    return <div key={i} className="contents"><p className={`text-[.9375rem] leading-[1.6] [overflow-wrap:anywhere] ${clamp ? 'mb-[4px] line-clamp-5' : last ? '' : 'mb-[11px]'} ${(p.k === 'li' && !p.n) ? "relative pl-[16px] before:absolute before:top-[.72em] before:left-[2px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-muted before:content-['']" : p.k === 'on' ? 'pl-[16px]' : ''}`}>{p.n && <b className="mr-[8px] font-semibold">{p.n}</b>}<Linked l={p.segs} /></p>{f}</div>
  })}</>
}

// a verse in a page: its reference, and all of its words
export function Vs({ r }: { r: number[] }) {
  const [b, c, v] = r, cross = r.length > 4 && r[3] !== c, z = r.length > 4 ? cross ? v + 2 : r[4] : r[3] && r[3] > v ? r[3] : v, { t, ver } = useVerse(b, c, v, z)
  return <button type="button" onClick={() => peek({ kind: 'verse', b, c, v, ...(z > v ? { z } : {}) })} className="block w-full py-[9px] text-[1rem] leading-[1.5] active:opacity-70"><b className="mt-[2px] block font-semibold">{`${bookName(b, ver)} ${c}:${v}${cross ? `–${r[3]}:${r[4]}` : z > v ? `–${z}` : ''}`}</b><span lang={LANG[ver] ?? 'en'} className="mt-[2px] block font-serif">{t ?? 'Loading…'}</span></button>
}
