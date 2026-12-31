import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Icon } from '../ui/Icon'
import { Box } from '../ui/box'

// The reader's drawer from the bottom, as in the live app. The <dialog> fills the window, so the paper grain can lie over the drawer and the darker page alike;
// the browser keeps the focus inside and closes it on Escape. A pull on its top edge makes it taller, lower, or closes it
const EASE = 'cubic-bezier(.32,.72,0,1)', calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
type Pull = { h0: number; y0: number; x0: number; dy: number; ly: number; t: number; v: number; on: boolean; max: number; min: number }
// bare: the name is only said, not shown. tall: always at its full height. pin: what stays above the part that scrolls
// right: beside the Close button (closeable: false leaves that out). back: a way to the page before, in the same drawer. leaving: called at once when it starts to close, onClose when it is gone. onEsc: when Escape goes somewhere else than Close. shutRef: a button inside closes the drawer with it, as Close does
export function Low({ name, title = name, sub, max = 88, tall, pin, bare, body = 'pb-[24px]', right, closeable = true, back, leaving, onEsc, shutRef, onClose, children }: { name: string; title?: string; sub?: string; max?: number; tall?: boolean; pin?: ReactNode; bare?: boolean; body?: string; right?: ReactNode; closeable?: boolean; back?: () => void; leaving?: (esc: boolean) => void; onEsc?: () => void; shutRef?: RefObject<(() => void) | null>; onClose: () => void; children: ReactNode }) {
  const [at, setAt] = useState<HTMLElement | null>(null), box = useRef<HTMLDialogElement>(null), low = useRef<HTMLDivElement>(null), gone = useRef(false), d = useRef<Pull | null>(null), base = useRef(0)
  const now = useRef({ leaving, onEsc, onClose }); now.current = { leaving, onEsc, onClose }
  const shut = useCallback((_?: unknown, esc = false) => {
    if (gone.current) return
    gone.current = true
    const onClose = () => (esc && now.current.onEsc || now.current.onClose)()
    now.current.leaving?.(esc)
    if (calm()) return onClose()
    low.current!.style.transition = `transform .24s ${EASE}`; low.current!.style.transform = 'translateY(100%)'; box.current!.classList.add('gone'); setTimeout(onClose, 230)
  }, [])
  useLayoutEffect(() => { if (shutRef) shutRef.current = () => shut() })
  useLayoutEffect(() => { const e = box.current!; if (!e.open) e.showModal(); setAt(e); return () => e.close() }, []) // closing it gives the focus back to what opened it
  useEffect(() => { // a page can't be pulled along with the drawer, and only a listener that isn't passive can say so
    const e = low.current!, still = (x: TouchEvent) => { if (d.current && x.cancelable) x.preventDefault() }
    e.addEventListener('touchmove', still, { passive: false }); return () => e.removeEventListener('touchmove', still)
  }, [])
  const down = (e: React.PointerEvent) => {
    const el = low.current!; if (e.clientY - el.getBoundingClientRect().top > 96 || (e.target as Element).closest('input,textarea')) return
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
  return (
    <dialog ref={box} aria-label={name} onCancel={e => { e.preventDefault(); shut(0, true) }} onClick={e => { if (e.target === box.current) shut() }} className="low group fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-clip border-0 bg-transparent p-0 font-sans text-[1rem] leading-[normal] text-ink">
      <div onClick={shut} className="absolute inset-0 lg:left-[92px] animate-[fade_.24s_ease-out] bg-black/42 transition-opacity duration-240 group-[.gone]:opacity-0" />
      <div ref={low} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ maxHeight: max + '%', height: tall ? max + '%' : undefined }} className="absolute inset-x-0 bottom-0 mx-auto flex lg:left-[92px] animate-[up_.32s_cubic-bezier(.32,.72,0,1)] flex-col overscroll-contain rounded-t-[24px] bg-surface shadow-3 [@media(min-width:560px)_and_(max-height:559.98px)]:max-w-[600px] [@media(min-width:640px)_and_(min-height:760px)]:max-w-[640px] [@media(min-width:1000px)_and_(min-height:560px)]:max-w-[640px]">
        <div className={`mx-auto h-[5px] w-[44px] flex-none cursor-grab touch-none rounded-[3px] bg-muted opacity-40 ${sub ? 'mt-[12px] mb-[5px]' : 'mt-[9px] mb-[2px]'}`} />
        <div className={`flex min-h-[48px] flex-none touch-none items-center pr-[8px] ${back ? 'pl-[8px]' : 'pl-[20px]'} select-none`}>
          {back && <button type="button" className="icb mr-[12px] active:opacity-70" aria-label="Back" onClick={back}><Icon n="back" /></button>}
          <div className="min-w-0 flex-1"><h2 className={bare ? 'sr-only' : 'font-serif text-[min(1.25rem,29px)] font-semibold'}>{title}</h2>{sub && <p className="mt-[1px] truncate text-[.84375rem] text-muted">{sub}</p>}</div>
          {right}{closeable && <button type="button" className="icb active:opacity-70" aria-label="Close" onClick={shut}><Icon n="close" /></button>}
        </div>
        {pin}
        <div className={`min-h-0 flex-1 overflow-y-auto ${body}`}><Box value={at}>{children}</Box></div>
      </div>
    </dialog>
  )
}
