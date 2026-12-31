import { useEffect, useMemo, useRef, useState } from 'react'
import { small } from '../lib/store'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { clean } from './plain'
import { build, kindOf, NAMES, safe, type Kind, type Line } from './tidy'

// "Tidy this note" (the live app's tdysh): how the note looks before and after. A tap on a line gives it another style; the words stay the same
export function TidySheet({ x, onClose, use }: { x: { L: Line[]; was: string }; onClose: () => void; use: (html: string | null) => void }) {
  const [after, setAfter] = useState(true), [sel, setSel] = useState<number | null>(null), [n, again] = useState(0), [on, setOn] = useState(() => small('tidy') !== '0'), box = useRef<HTMLDivElement>(null)
  const html = useMemo(() => after ? clean(build(x.L, true).innerHTML) : clean(x.was), [after, x, n]) // eslint-disable-line
  const line = sel === null ? null : x.L[sel], now = line && (/^(sm|more)$/.test(kindOf(line)) ? 'p' : kindOf(line))
  const set = (k: Kind) => { if (!line) return; const was = line.set; line.set = k; let ok = false; try { ok = safe(x.L, x.was, build(x.L)) } catch { /* no */ } if (!ok) { line.set = was; toast('That line cannot take this style') } again(z => z + 1) }
  // the styles stand under the line that was tapped, inside the note, so they scroll with it
  const [spot, setSpot] = useState<{ top: number; h: number } | null>(null)
  useEffect(() => {
    const b = box.current; if (!b) return
    b.querySelectorAll<HTMLElement>('[contenteditable]').forEach(e => e.removeAttribute('contenteditable')); if (!after) return
    b.querySelectorAll<HTMLElement>('[data-ti]').forEach(e => { e.tabIndex = 0; e.setAttribute('role', 'button') })
    const e = sel === null ? null : b.querySelector<HTMLElement>(`[data-ti="${sel}"]`); if (!e) { setSpot(null); return }
    e.classList.add('tdys'); const room = document.createElement(e.nodeName === 'LI' ? 'div' : 'div'); room.className = 'tdy-room'
    if (e.nodeName === 'LI') e.insertBefore(room, [...e.childNodes].find(c => /^(UL|OL)$/.test(c.nodeName)) ?? null); else e.after(room)
    const a = room.getBoundingClientRect(), p = b.parentElement!.getBoundingClientRect(); setSpot({ top: a.top - p.top, h: a.height })
    return () => { room.remove(); e.classList.remove('tdys') }
  }, [html, sel, after])
  const hit = (t: EventTarget) => { const e = (t as Element).closest<HTMLElement>('[data-ti]'); if (!e || !after) return false; const i = +e.dataset.ti!; setSel(sel === i ? null : i); return true }
  const tabs = [['Before', false], ['After', true]] as const
  return (
    <Sheet title="Tidy this note" onClose={onClose} tall
      pin={<><p className="-mt-[6px] mb-[10px] text-[.84375rem] text-muted">Your words stay the same. Tap a line to change its style.</p><div role="tablist" aria-label="Show" className="flex rounded-[12px] bg-chip p-[3px]">{tabs.map(([t, v]) => <button key={t} type="button" role="tab" aria-selected={after === v} onClick={() => { setSel(null); setAfter(v) }} className="min-h-[44px] flex-1 rounded-[10px] text-[.9375rem] font-semibold text-muted aria-selected:bg-raised aria-selected:text-ink aria-selected:shadow-1">{t}</button>)}</div></>}
      foot={<>
        <div className="flex items-center gap-[12px] pb-[4px] text-[.9375rem]"><span className="flex-1">Shape text as I type and paste<small className="block text-[max(11px,.78125rem)] leading-[1.4] text-muted">Type - for a bullet, 1. for a number, [] for a box, # for a heading</small></span><button type="button" role="switch" aria-label="Shape text as I type and paste" aria-checked={on} onClick={() => { small('tidy', on ? '0' : '1'); setOn(!on) }} className={`relative h-[30px] w-[50px] flex-none rounded-full transition-colors after:absolute after:-inset-[7px] after:content-[''] ${on ? 'bg-primary' : 'bg-control'}`}><span className={`absolute top-[2px] h-[26px] w-[26px] rounded-full bg-white shadow-1 transition-[left] ${on ? 'left-[22px]' : 'left-[2px]'}`} /></button></div>
        <div className="flex gap-[10px] pt-[8px]"><button type="button" className="btn min-h-[50px] flex-1 border border-control bg-surface text-[.96875rem]" onClick={onClose}>Cancel</button><button type="button" className="btn min-h-[50px] flex-[1.5] bg-primary text-[.96875rem] text-on-primary" onClick={() => { let b: HTMLElement | null = null; try { b = build(x.L); if (!safe(x.L, x.was, b)) b = null } catch { /* no */ } use(b?.innerHTML ?? null) }}>Tidy note</button></div></>}>
      <div className="relative pt-[4px]">
        <div ref={box} className="ned tdyb" onClick={e => { if (hit(e.target)) e.preventDefault() }} onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && hit(e.target)) e.preventDefault() }} dangerouslySetInnerHTML={{ __html: html }} />
        {spot && line && <div role="group" aria-label="Style of this line" className="absolute inset-x-0 z-[1] flex items-center gap-[6px] overflow-x-auto overflow-y-hidden px-[2px] [scrollbar-width:none]" style={{ top: spot.top, height: spot.h }}>{NAMES.map(([k, t]) => <button key={k} type="button" aria-pressed={now === k} onClick={() => set(k)} className="min-h-[44px] flex-none rounded-[22px] bg-chip px-[14px] text-[.875rem] font-semibold shadow-[0_0_0_1px_var(--line)] aria-pressed:bg-primary aria-pressed:text-on-primary aria-pressed:shadow-none">{t}</button>)}</div>}
      </div>
    </Sheet>
  )
}
