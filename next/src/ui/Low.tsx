import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useHold } from '../lib/nav'
import { covered } from '../lib/wide'
import { Box } from './box'
import { Icon } from './Icon'
import { calm } from './move'

// The one drawer from the bottom, as in the live app. The <dialog> fills the window, so the paper grain can lie over the drawer and the darker page alike;
// the browser keeps the focus inside and closes it on Escape. A pull on its top edge makes it taller, lower, or closes it
// shown beside the page, it takes the focus from nobody (beside), as in the live app
export const beside = (e: HTMLDialogElement) => { if (e.open) return; const at = document.activeElement as HTMLElement | null; e.show(); if (at && at !== document.body) at.focus({ preventScroll: true }); else (document.activeElement as HTMLElement | null)?.blur() }
const EASE = 'cubic-bezier(.32,.72,0,1)'
type Pull = { h0: number; y0: number; x0: number; dy: number; ly: number; t: number; v: number; on: boolean; max: number; min: number }
// bare: the name is only said, not shown. tall: always at its full height · head: another top row, given the way to close · pin: a part under it that doesn't scroll · still: it takes the place of another drawer, so it doesn't rise
// hold: Back of the phone closes it. The small drawers (study/parts.tsx) tell nav.ts themselves
// right: beside the Close button (closeable: false leaves that out; done: a button with the word Done instead). back: a way to the page before, in the same drawer
// fit: with a top row of its own, only as tall as what it holds
// grab: its top can be tapped too, to make it taller or shorter
// dock: on a wide screen it stands at the right, or at the left, beside the page, which goes on working (wdDock and wdToc in app.js)
// inset: the way back stands where the name would start
// foot: stays under the part that scrolls
// leaving: called at once when it starts to close, onClose when it is gone. onEsc: when Escape, or Back of the phone, goes somewhere else than Close. shutRef: a button inside closes the drawer with it, as Close does
export type LowProps = { name: string; title?: string; sub?: ReactNode; over?: string; high?: string; stay?: boolean; backName?: string; max?: number; tall?: boolean; fit?: boolean; bare?: boolean; head?: (shut: () => void) => ReactNode; pin?: ReactNode; foot?: ReactNode; body?: string; right?: ReactNode; closeable?: boolean; inset?: boolean; done?: boolean; back?: () => void; leaving?: (esc: boolean) => void; onEsc?: () => void; shutRef?: RefObject<(() => void) | null>; grab?: { name: string; go: () => void }; still?: boolean; dock?: 'right' | 'left'; hold?: boolean; esc?: () => void; box?: RefObject<HTMLDialogElement | null>; onClose: () => void; children: ReactNode | ((shut: () => void) => ReactNode) }
export function Low({ name, title = name, sub, over, high, stay, backName = 'Back', max = 88, tall, fit, bare, head, pin, foot, body = 'pb-[24px]', right, closeable = true, inset, done, back, leaving, onEsc, shutRef, grab, dock, still, hold = true, esc, box: given, onClose, children }: LowProps) {
  const [at, setAt] = useState<HTMLElement | null>(null), own = useRef<HTMLDialogElement>(null), box = given ?? own, low = useRef<HTMLDivElement>(null), gone = useRef(false), d = useRef<Pull | null>(null), base = useRef(0)
  const now = useRef({ leaving, onEsc, onClose }); now.current = { leaving, onEsc, onClose }
  const shut = useCallback((_?: unknown, esc = false) => {
    if (gone.current) return
    gone.current = true
    const end = () => (esc && now.current.onEsc || now.current.onClose)()
    now.current.leaving?.(esc)
    if (calm() || dock) return end()
    low.current!.style.transition = `transform .24s ${EASE}`; low.current!.style.transform = 'translateY(100%)'; box.current!.classList.add('gone'); setTimeout(end, 230)
  }, [box, dock])
  useHold(() => shut(0, true), hold && !stay)
  useLayoutEffect(() => { if (shutRef) shutRef.current = () => shut() })
  useLayoutEffect(() => { const e = box.current!; if (dock) { beside(e); setAt(e); const h = document.documentElement, k = dock === 'left' ? 'data-toc' : 'data-dock'; h.setAttribute(k, ''); return () => { h.removeAttribute(k); e.close() } } if (!e.open) e.showModal(); if (document.activeElement?.matches('button[data-grab]')) e.focus(); setAt(e); return () => e.close() }, [box, dock]) // closing it gives the focus back to what opened it
  useEffect(() => { // a page can't be pulled along with the drawer, and only a listener that isn't passive can say so
    const e = low.current!, still = (x: TouchEvent) => { if (d.current && x.cancelable) x.preventDefault() }
    e.addEventListener('touchmove', still, { passive: false }); return () => e.removeEventListener('touchmove', still)
  }, [])
  useEffect(() => { // no dialog of its own, so the Escape key is heard here, unless someone writes beside it or something lies over both
    if (!dock) return
    const f = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (e.key !== 'Escape' || e.defaultPrevented || covered() || t.closest('input,textarea,[contenteditable]') && !box.current!.contains(t)) return; e.preventDefault(); if (esc) esc(); else shut(0, true) }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [dock, esc, shut, box])
  const down = (e: React.PointerEvent) => {
    const el = low.current!; if (stay || dock || e.clientY - el.getBoundingClientRect().top > 96 || (e.target as Element).closest('input,textarea')) return
    const h0 = el.offsetHeight, H = box.current!.clientHeight; base.current ||= h0
    d.current = { h0, y0: e.clientY, x0: e.clientX, dy: 0, ly: e.clientY, t: e.timeStamp, v: 0, on: false, max: H * .96, min: Math.min(base.current, H * .5) }
  }
  const move = (e: React.PointerEvent) => {
    const m = d.current, el = low.current!; if (!m) return
    const dy = e.clientY - m.y0
    if (!m.on) {
      const dx = Math.abs(e.clientX - m.x0); if (dx > 8 && dx > Math.abs(dy)) { d.current = null; return }
      if (Math.abs(dy) < 6) return
      m.on = true; el.setPointerCapture(e.pointerId); Object.assign(el.style, { transition: 'none', maxHeight: '96%', height: m.h0 + 'px' })
    }
    m.v = (e.clientY - m.ly) / Math.max(1, e.timeStamp - m.t); m.ly = e.clientY; m.t = e.timeStamp; m.dy = dy
    const h = m.h0 - dy; el.style.height = Math.max(m.min, Math.min(m.max, h)) + 'px'
    el.style.transform = h < m.min ? `translateY(${m.min - h}px)` : h > m.max ? `translateY(${-Math.sqrt(h - m.max)}px)` : 'none'
  }
  const up = () => {
    const m = d.current, el = low.current!; d.current = null; if (!m?.on) return
    const eat = (e: Event) => { e.stopPropagation(); e.preventDefault() }; addEventListener('click', eat, true); setTimeout(() => removeEventListener('click', eat, true), 60)
    const aim = m.h0 - m.dy - Math.max(-3, Math.min(3, m.v)) * 180, to = [0, m.min, base.current, m.max].reduce((a, b) => Math.abs(b - aim) < Math.abs(a - aim) ? b : a)
    if (!to) return shut()
    el.style.transition = calm() ? 'none' : `transform .32s ${EASE},height .32s ${EASE}`; el.style.height = to + 'px'; el.style.transform = 'none'
  }
  const inner = <Box value={at}>{typeof children === 'function' ? children(() => shut()) : children}</Box>
  return (
    <dialog ref={box} data-dock={dock} tabIndex={-1} aria-label={name} onCancel={e => { e.preventDefault(); if (stay) return; if (esc) esc(); else shut(0, true) }} onClick={e => { if (e.target === box.current && !stay) shut() }} className={`low sheet group m-0 max-h-none max-w-none overflow-clip border-0 bg-transparent p-0 font-sans text-[1rem] leading-[normal] text-ink outline-none ${dock ? `fixed inset-y-0 z-20 h-full ${dock === 'left' ? 'right-auto left-[92px] w-[340px]' : 'right-0 left-auto w-(--dock)'}` : 'fixed inset-0 h-full w-full'}`}>
      {!dock && <div data-scrim onClick={stay ? undefined : shut} className={`absolute inset-0 wl:left-[92px] ${still ? '' : 'animate-[fade_.24s_ease-out]'} bg-black/42 transition-opacity duration-240 group-[.gone]:opacity-0`} />}
      <div ref={low} data-low-panel onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ maxHeight: dock ? undefined : high ?? max + '%', height: dock ? undefined : high ?? (tall && !fit ? max + '%' : undefined) }} className={`absolute flex flex-col overscroll-contain bg-surface ${dock ? `inset-0 ${dock === 'left' ? 'animate-[left_.24s_cubic-bezier(.32,.72,0,1)] shadow-[1px_0_0_var(--line)]' : `pt-[env(safe-area-inset-top)] shadow-[-1px_0_0_var(--line)] ${still ? '' : 'animate-[dock_.24s_cubic-bezier(.32,.72,0,1)]'}`}` : `inset-x-0 bottom-0 mx-auto ls:right-[env(safe-area-inset-right)] ls:left-[calc(68px+env(safe-area-inset-left))] ls:max-h-[calc(100dvh-12px)]! wl:left-[92px] ${still ? '' : 'animate-[up_.32s_cubic-bezier(.32,.72,0,1)]'} rounded-t-[24px] shadow-3 [@media(min-width:560px)_and_(max-height:559.98px)]:max-w-[600px] [@media(min-width:640px)_and_(min-height:760px)]:max-w-[640px] [@media(min-width:1000px)_and_(min-height:560px)]:max-w-[640px]`}`}>
        {grab ? <button type="button" data-grab aria-label={grab.name} onClick={() => { Object.assign(low.current!.style, { height: '', maxHeight: '' }); grab.go() }} className="block h-[22px] w-full flex-none cursor-grab touch-none focus-visible:outline-offset-[-3px]"><span className={`mx-auto mt-[9px] mb-[2px] block h-[5px] w-[44px] rounded-[3px] bg-muted opacity-40 ${dock ? 'invisible' : ''}`} /></button> : <div data-grab className={`mx-auto h-[5px] w-[44px] flex-none cursor-grab touch-none rounded-[3px] bg-muted opacity-40 ${sub ? 'mt-[12px] mb-[5px]' : 'mt-[9px] mb-[2px]'} ${dock === 'left' ? 'hidden' : dock ? 'invisible' : ''}`} />}
        {head ? head(shut) : <div className={`flex min-h-[48px] flex-none touch-none items-center ${done ? 'pr-[20px]' : 'pr-[8px]'} ${back && !inset ? 'pl-[8px]' : 'pl-[20px]'} leading-[normal] select-none tl:min-h-[60px] tl:py-[6px] txl:min-h-[60px] txl:py-[6px]`}>
          {back && <button type="button" className={`icb active:opacity-70 ${inset ? '' : 'mr-[12px]'}`} aria-label={backName} onClick={back}><Icon n="back" /></button>}
          <div className="min-w-0 flex-1">{over && <p aria-hidden="true" className="text-[.8125rem] font-semibold text-primary">{over}</p>}<h2 className={bare ? 'sr-only' : 'font-serif text-[min(1.25rem,29px)] font-semibold [overflow-wrap:anywhere] tl:leading-[1.2] txl:leading-[1.2]'}>{title}</h2>{sub && <p className="mt-[1px] truncate text-[.84375rem] text-muted">{sub}</p>}</div>
          {right}{done ? <button type="button" className="btn min-h-11 bg-primary text-on-primary" onClick={shut}>Done</button> : stay ? <span className="h-11" /> : closeable && <button type="button" className="icb active:opacity-70" aria-label="Close" onClick={shut}><Icon n="close" /></button>}
        </div>}
        {pin}
        {tall && head ? inner : <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${body}`}>{inner}</div>}
        {foot}
      </div>
    </dialog>
  )
}
