import type { ReactNode } from 'react'
import type { BookHl } from '../../lib/store'
import { Pic } from '../../read/VerseBar'

// The menu under words that are picked in a book (.ubar in the live app): bookmark the page, five colours, note, look up, copy, share, listen, and take the highlight off
export const COLORS: Record<string, string> = { gold: '#FFD666', green: '#7CCB8D', blue: '#7FA8F5', pink: '#F58FB0', purple: '#B196E6' }
const P: Record<string, ReactNode> = { look: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>, listen: <><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></> }
const Act = ({ ic, children, go, red }: { ic: string; children: string; go: () => void; red?: boolean }) => (
  <button type="button" onClick={go} className={`flex min-h-[56px] min-w-0 flex-1 flex-col items-center justify-center gap-[4px] text-center text-[max(11px,.6875rem)] font-medium active:opacity-70 txl:max-[360px]:flex-[1_0_30%] ${red ? 'text-remove' : ''}`}>
    {P[ic] ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">{P[ic]}</svg> : <Pic n={ic} />}<span className="max-w-full truncate">{children}</span></button>
)
const IB = 'inline-flex h-[44px] w-[44px] flex-none items-center justify-center rounded-[22px] active:opacity-70'
export type Do = { bookmark: () => void; color: (c: string) => void; note: () => void; look: () => void; copy: () => void; share: () => void; listen: () => void; remove: () => void; close: () => void }
export const SelBar = ({ q, hl, saved, low, go }: { q: string; hl: BookHl | undefined; saved: boolean; low: boolean; go: Do }) => (
  <div role="toolbar" aria-label="Selected text" className={`absolute inset-x-[8px] z-7 animate-[lift_.16s_ease-out] rounded-[18px] bg-bar px-[6px] pt-[6px] pb-[4px] text-[1rem] leading-[normal] text-on-bar shadow-2 select-none wm:mx-auto wm:max-w-[572px] wl:mx-auto wl:max-w-[572px] ${low ? 'bottom-[calc(130px+env(safe-area-inset-bottom))]' : 'bottom-[calc(84px+env(safe-area-inset-bottom))] wl:bottom-[20px]'}`}>
    <div className="flex items-center pl-[12px]">
      <span className="min-w-0 flex-1 truncate text-[.9375rem] font-semibold">{q.length > 34 ? q.slice(0, 34).trim() + '…' : q}</span>
      <button type="button" aria-label="Bookmark this page" aria-pressed={saved} onClick={go.bookmark} className={IB}><svg width="24" height="24" viewBox="0 0 24 24" fill={saved ? '#FF7A90' : 'none'} stroke={saved ? '#FF7A90' : '#fff'} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z" /></svg></button>
      <button type="button" aria-label="Close selection tools" onClick={go.close} className={IB}><Pic n="close" /></button>
    </div>
    <div className="flex items-center justify-between px-[6px]">{Object.entries(COLORS).map(([k, c]) => (
      <button key={k} type="button" aria-label={`Highlight ${k}`} onClick={() => go.color(k)} className="inline-flex h-[44px] w-[44px] flex-none items-center justify-center active:opacity-70"><span style={{ background: c }} className={`h-[30px] w-[30px] rounded-[14px] border border-white/35 ink:[filter:saturate(.62)_brightness(.97)] ${hl?.c === k ? 'shadow-[0_0_0_3px_var(--on-bar)]' : ''}`} /></button>))}</div>
    <div className="mt-[2px] flex txl:max-[360px]:flex-wrap">
      <Act ic="note" go={go.note}>{hl?.nid ? 'Open note' : 'Note'}</Act>
      {q.length <= 40 && q.split(' ').length <= 3 && <Act ic="look" go={go.look}>Look up</Act>}
      <Act ic="copy" go={go.copy}>Copy</Act><Act ic="share" go={go.share}>Share</Act><Act ic="listen" go={go.listen}>Listen</Act>
      {hl && <Act ic="remove" red go={go.remove}>Remove</Act>}
    </div>
  </div>
)
