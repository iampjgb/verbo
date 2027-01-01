import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useHold } from '../../lib/nav'
import { verseOfDay } from '../../lib/today'
import type { T } from '../tpl'
import { G, toneOf } from './bits'

// The round New button of the Journal where it does one thing (Devotions, Notes, Margins), and the small menu that it opens in a folder
export const FAB = 'absolute right-[16px] bottom-[14px] z-10 flex h-[54px] items-center justify-center rounded-[27px] bg-primary text-on-primary shadow-[0_6px_18px_rgba(0,0,0,.24)] active:opacity-70 wl:right-[28px] wl:bottom-[28px]'
export const One = ({ label, go }: { label: string; go: () => void }) => <button type="button" aria-label={label} onClick={go} className={`${FAB} w-[54px]`}><G n="plus" size={20} fixed /></button>

const HEAD = 'mx-[12px] mt-[8px] mb-[2px] text-[.84375rem] font-semibold text-muted'
const Item = ({ ic, tone, t, s, go }: { ic: ReactNode; tone: string; t: string; s: string; go: () => void }) => <button type="button" role="menuitem" onClick={go} className="flex min-h-[64px] w-full items-center gap-[12px] rounded-[14px] px-[12px] py-[8px] text-left focus-visible:outline-offset-2 active:opacity-70"><span aria-hidden="true" className={`grid h-[40px] w-[40px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,currentColor_11%,var(--surface))] text-[.84375rem] font-semibold ${tone}`}>{ic}</span><span className="min-w-0 flex-1"><b className="block text-[1rem] font-semibold">{t}</b><small className="block truncate text-[.8125rem] tl:whitespace-normal txl:whitespace-normal text-muted">{s}</small></span></button>
// favs: the first three favorite templates. verse: no devotion was written today yet, so a new one starts with today's verse
export function NewMenu({ favs, verse, use, note, every, onClose }: { favs: T[]; verse: boolean; use: (t: T) => void; note: () => void; every: () => void; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null); useHold(onClose)
  useEffect(() => { const was = document.activeElement as HTMLElement | null; box.current?.querySelector<HTMLElement>('[role=menu]')?.focus({ preventScroll: true }); return () => { if (was?.isConnected) was.focus({ preventScroll: true }) } }, [])
  const key = (e: React.KeyboardEvent) => {
    const L = [...box.current!.querySelectorAll<HTMLElement>('[role=menuitem]')], i = L.indexOf(document.activeElement as HTMLElement), d = ({ ArrowDown: 1, ArrowUp: -1, Tab: e.shiftKey ? -1 : 1 } as Record<string, number>)[e.key]
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose() } else if (d) { e.preventDefault(); L[(i < 0 ? 0 : i + d + L.length) % L.length].focus() }
  }
  const then = (f: () => void) => () => { onClose(); f() }
  return createPortal(
    <div ref={box} onKeyDown={key} className="fixed inset-0 z-55 leading-[normal] text-ink wl:left-[92px]">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 animate-[fade_.24s_ease-out] bg-black/42" />
      <div role="menu" aria-label="New" tabIndex={-1} className="absolute right-[16px] bottom-[calc(140px+max(4px,env(safe-area-inset-bottom)))] max-h-[calc(100%-200px)] w-[272px] max-w-[calc(100%-32px)] animate-[lift_.16s_ease-out] overflow-y-auto rounded-[20px] bg-surface p-[6px] shadow-2 outline-none wl:bottom-[144px]">
        {favs.length > 0 && <h2 className={HEAD}>Devotion · {verse ? verseOfDay().ref : 'no verse'}</h2>}
        {favs.slice(0, 3).map(t => <Item key={t.id} ic={t.ab} tone={toneOf(t.name)} t={t.name} s={t.desc || 'Your template'} go={then(() => use(t))} />)}
        <h2 className={HEAD}>Note</h2>
        <Item ic={<G n="nt" fixed />} tone="text-link" t="Blank note" s="Just start writing" go={then(note)} />
        <Item ic={<G n="tpl" fixed />} tone="text-muted" t="All templates" s="Choose a verse, star your favorites" go={then(every)} />
      </div>
      <button type="button" role="menuitem" onClick={onClose} className="absolute right-[16px] bottom-[calc(74px+max(4px,env(safe-area-inset-bottom)))] flex h-[54px] min-w-[54px] items-center justify-center rounded-[27px] bg-primary px-[22px] text-[calc(16px*min(var(--ts),1.3))] font-semibold text-on-primary shadow-[0_6px_18px_rgba(0,0,0,.24)] active:opacity-70 wl:right-[28px] wl:bottom-[28px]">Close</button>
    </div>, document.body)
}
