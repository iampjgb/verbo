import { useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type SelectHTMLAttributes } from 'react'
import { createPortal } from 'react-dom'
import { menuBack, steps } from '../lib/nav'
import { Box } from '../ui/box'
import { TabsSq } from '../tabs/Square'

// What every page and drawer of the menu is made of. Sizes and colours are the live app's: boxes in px, letters in rem, because the size of the app's text is the size of <html>
export const calm = () => document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches
export const EASE = 'cubic-bezier(.32,.72,0,1)'

// ---------- icons only the menu has. The size grows in pages and drawers when the app's text is large
const PATHS = {
  plans: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  cloud: <><path d="M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" /><path d="m9.5 13 2 2 3.5-3.5" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  share: <path d="M12 15V4M8 8l4-4 4 4M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  book: <><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2" /><path d="M19 19v2H6" /></>,
  sliders: <><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
  grip: <>{[7, 12, 17].flatMap(y => [9, 15].map(x => <circle key={x + '-' + y} cx={x} cy={y} r="1.2" fill="currentColor" />))}</>,
  back: <path d="m15 18-6-6 6-6" />, next: <path d="m9 18 6-6-6-6" />, close: <path d="M18 6 6 18M6 6l12 12" />, check: <path d="m5 12 5 5 9-10" />,
}
export type Ico = keyof typeof PATHS
export const Ic = ({ n, size = 22, w = 1.8, zoom = false, className = '' }: { n: Ico; size?: number; w?: number; zoom?: boolean; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${zoom ? 'tl:[zoom:1.15] txl:[zoom:1.3]' : ''} ${className}`}>{PATHS[n]}</svg>
export const Arrow = () => <Ic n="next" size={18} w={2} className="text-muted" />

// ---------- the layer everything lies in: lists and time wheels open inside it
export function Layer({ children }: { children: ReactNode }) {
  const [box, set] = useState<HTMLElement | null>(null)
  return <div ref={set} id="menu" className="pointer-events-none fixed inset-y-0 right-0 left-0 z-40 mx-auto max-w-[540px] min-h-[560px] overflow-clip text-[1rem] leading-[normal] antialiased wm:max-w-none wl:max-w-none lg:left-23 ls:min-h-0 ls:max-w-none"><Box.Provider value={box}>{box && children}</Box.Provider></div>
}

// ---------- a drawer from the bottom. A pull on its top edge makes it taller, lower, or closes it
type Pull = { el: HTMLElement; h0: number; base: number; y0: number; x0: number; dy: number; ly: number; t: number; v: number; on: boolean; max: number; min: number }
export function Low({ name, title, sub, back, children, close, tall, head, foot, max, low, body = 'pb-[24px]' }: { name: string; title?: ReactNode; sub?: boolean; back?: () => void; children: ReactNode; close: () => void; tall?: boolean; head?: ReactNode; foot?: ReactNode; max?: boolean; low?: boolean; body?: string }) {
  const ref = useRef<HTMLDivElement>(null), d = useRef<Pull | null>(null), base = useRef(0), shut = useRef(close); shut.current = close
  useEffect(() => { const e = document.activeElement as HTMLElement | null; ref.current?.focus({ preventScroll: true }); return () => { if (e?.isConnected) e.focus({ preventScroll: true }) } }, [])
  useEffect(() => {
    const el = ref.current!, still = (e: TouchEvent) => { if (d.current && e.cancelable) e.preventDefault() }
    const move = (e: PointerEvent) => {
      const m = d.current; if (!m) return; const dy = e.clientY - m.y0
      if (!m.on) { const dx = Math.abs(e.clientX - m.x0); if (dx > 8 && dx > Math.abs(dy)) { d.current = null; return } if (Math.abs(dy) < 6) return; m.on = true; Object.assign(el.style, { transition: 'none', maxHeight: '96%', height: m.h0 + 'px' }) }
      m.v = (e.clientY - m.ly) / Math.max(1, e.timeStamp - m.t); m.ly = e.clientY; m.t = e.timeStamp; m.dy = dy
      const h = m.h0 - dy; el.style.height = Math.max(m.min, Math.min(m.max, h)) + 'px'; el.style.transform = h < m.min ? `translateY(${m.min - h}px)` : h > m.max ? `translateY(${-Math.sqrt(h - m.max)}px)` : 'none'
    }
    const end = () => {
      const m = d.current; d.current = null; if (!m?.on) return
      const eat = (e: Event) => { e.stopPropagation(); e.preventDefault() }; addEventListener('click', eat, true); setTimeout(() => removeEventListener('click', eat, true), 60)
      const aim = m.h0 - m.dy - Math.max(-3, Math.min(3, m.v)) * 180, to = [0, m.min, m.base, m.max].reduce((a, b) => Math.abs(b - aim) < Math.abs(a - aim) ? b : a)
      el.style.transition = calm() ? 'none' : `transform .32s ${EASE},height .32s ${EASE}`
      if (to) { el.style.height = to + 'px'; el.style.transform = 'none' } else { el.style.transform = 'translateY(100%)'; setTimeout(() => shut.current(), calm() ? 0 : 280) }
    }
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('touchmove', still, { passive: false })
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); removeEventListener('touchmove', still) }
  }, [])
  const down = (e: React.PointerEvent) => {
    const el = ref.current!, r = el.getBoundingClientRect(); if (e.clientY - r.top > 96 || (e.target as Element).closest('input,textarea')) return
    const P = el.parentElement!.clientHeight, h0 = el.offsetHeight; base.current ||= h0
    d.current = { el, h0, base: base.current, y0: e.clientY, x0: e.clientX, dy: 0, ly: e.clientY, t: e.timeStamp, v: 0, on: false, max: P * .96, min: Math.min(base.current, P * .5) }
  }
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={name} tabIndex={-1} data-low onPointerDown={down} className={`pointer-events-auto absolute inset-x-0 bottom-0 z-60 mx-auto flex ${max ? 'max-h-[92%]' : low ? 'max-h-[80%]' : 'max-h-[88%]'} flex-col overscroll-contain rounded-t-[24px] bg-surface shadow-3 outline-none animate-[up_.32s_cubic-bezier(.32,.72,0,1)] wm:max-w-[640px] wl:max-w-[640px] ls:max-h-[calc(100dvh-12px)] ls:max-w-[600px] ${tall ? 'h-[88%]' : ''}`}>
      <div className="mx-auto mt-[9px] mb-[2px] h-[5px] w-[44px] flex-none cursor-grab touch-none rounded-[3px] bg-muted opacity-40" />
      {sub && <button type="button" aria-label="Back to the menu" onClick={() => menuBack(steps() - 1)} className="mt-[2px] mb-[-6px] ml-[8px] flex min-h-[36px] flex-none touch-none items-center gap-[2px] self-stretch px-[12px] text-[.875rem] font-semibold text-link active:opacity-70"><Ic n="back" size={20} w={2} /><span>Menu</span></button>}
      {head ?? <div className="flex min-h-[48px] touch-none items-center pr-[8px] pl-[20px] select-none tl:min-h-[60px] tl:flex-none tl:py-[6px] txl:min-h-[60px] txl:flex-none txl:py-[6px]">{back && <button type="button" aria-label="Back to the plan" onClick={back} className={IB}><Ic n="back" /></button>}<h2 className="min-w-0 flex-1 font-serif text-[calc(20px*min(var(--ts),1.45))] font-semibold tl:leading-[1.2] txl:leading-[1.2]">{title ?? name}</h2><button type="button" aria-label="Close" onClick={close} className={IB}><Ic n="close" /></button></div>}
      <div data-body className={`flex-1 overflow-y-auto ${body}`}>{children}</div>{foot}
    </div>
  )
}
export const IB = 'inline-flex h-[44px] w-[44px] flex-none items-center justify-center rounded-[22px] active:opacity-70'
// the darker page behind a drawer; a tap on it closes the drawer
export const Scrim = ({ close, name = 'Close' }: { close: () => void; name?: string }) => <button type="button" aria-label={name} tabIndex={-1} onClick={close} className="pointer-events-auto absolute inset-0 z-55 h-full w-full animate-[fade_.24s_ease-out] bg-black/42 ls:fixed" />

// ---------- a page: its name, Back, and the square of the tabs as the last thing
// shut and act: a page where something is made has a cross that keeps nothing, and its button beside the name
export function Page({ title, children, more, loose, shut, act, body = 'gap-[16px]' }: { shut?: string; act?: ReactNode; body?: string; title: string; children: ReactNode; more?: ReactNode; loose?: boolean }) {
  const ref = useRef<HTMLDivElement>(null); useEffect(() => { ref.current?.focus({ preventScroll: true }) }, [])
  return (
    <div ref={ref} data-page tabIndex={-1} role="region" aria-label={title} className="pointer-events-auto absolute inset-0 z-40 mx-auto flex flex-col bg-bg outline-none wm:max-w-[820px] wm:shadow-[0_0_0_100vmax_var(--bg)] wl:max-w-[820px] wl:shadow-[0_0_0_100vmax_var(--bg)] ls:px-[max(env(safe-area-inset-left),calc((100vw-760px)/2))]">
      <div className="flex min-h-[52px] flex-none items-center gap-[2px] bg-bg px-[6px] py-[8px]">
        <button type="button" aria-label={shut ?? 'Back'} onClick={() => menuBack()} className={IB}><Ic n={shut ? 'close' : 'back'} /></button>
        <h2 className={`flex-1 font-serif text-[calc(19px*min(var(--ts),1.45))] font-semibold ${loose ? 'truncate' : 'txl:leading-[1.2]'}`}>{title}</h2>{act}
        <TabsSq />
      </div>
      <div data-body className={`flex flex-1 flex-col ${body} overflow-y-auto px-[20px] pt-[16px] pb-[32px]`}>{children}</div>{more}
    </div>
  )
}

// ---------- small parts
export const Lbl = ({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) => <h3 id={id} className={`text-[.875rem] font-semibold text-muted ${className}`}>{children}</h3>
export const ROW = 'flex min-h-[52px] w-full items-center gap-[14px] px-[20px] py-[10px] text-left text-[1rem] active:opacity-70'
export const Row = ({ ic, text, go, arrow = <Arrow />, tone = 'text-primary', size = 22, className = '', zoom }: { ic: Ico; text: string; go: () => void; arrow?: ReactNode; tone?: string; size?: number; className?: string; zoom?: boolean }) => <button type="button" onClick={go} className={`${ROW} ${className}`}><span className={`flex ${tone}`}><Ic n={ic} size={size} zoom={zoom} /></span><span className="flex-1">{text}</span>{arrow}</button>
export const Sw = ({ name, on, flip, control }: { name: string; on: boolean; flip: () => void; control?: boolean }) => <button type="button" role="switch" aria-label={name} aria-checked={on} onClick={flip} className={`relative h-[26px] w-[46px] flex-none rounded-[13px] shadow-[inset_0_0_0_1px_var(--control)] after:absolute after:-inset-x-[4px] after:-inset-y-[10px] after:content-[''] active:opacity-70 ${on ? 'bg-primary' : control ? 'bg-control' : 'bg-line'}`}><span className="absolute top-[2px] h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] transition-[left] duration-160" style={{ left: on ? 22 : 2 }} /></button>
// a switch with its words before it
export const SwRow = ({ name, note, on, flip, bare }: { name: string; note?: string; on: boolean; flip: () => void; bare?: boolean }) => <div className={`flex min-h-[52px] w-full items-center justify-between gap-[14px] py-[10px] text-[1rem] ${bare ? '' : 'px-[20px]'}`}><span>{name}{note && <small className="mt-[2px] block text-[.8125rem] font-normal text-muted">{note}</small>}</span><Sw name={name} on={on} flip={flip} /></div>
export const Seg = <T extends string>({ name, list, now, on, className = '', lit = 'bg-raised' }: { name: string; list: [T, string][]; now: T; on: (k: T) => void; className?: string; lit?: string }) => <div role="group" aria-label={name} className={`flex gap-[4px] rounded-full bg-chip p-[4px] ${className}`}>{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`relative min-h-[40px] flex-1 rounded-full px-[6px] text-center tm:flex-[1_0_auto] tl:flex-[1_0_auto] txl:flex-[1_0_auto] text-[.875rem] font-semibold after:absolute after:-inset-x-[2px] after:-inset-y-[4px] after:content-[''] active:opacity-70 ${k === now ? `${lit} text-ink shadow-1` : 'text-muted'}`}>{t}</button>)}</div>
export const PILL = 'inline-flex min-h-[44px] items-center justify-center gap-[8px] rounded-full border px-[18px] text-center text-[.9375rem] font-semibold active:opacity-70 disabled:opacity-50'
// submit: it sends the form it is in
export const Pill = ({ children, go, pri, off, submit, className = '', ...a }: { children: ReactNode; go?: () => void; submit?: boolean; pri?: boolean; className?: string; off?: boolean; disabled?: boolean; 'aria-busy'?: boolean; 'aria-disabled'?: boolean; style?: CSSProperties }) => <button type={submit ? 'submit' : 'button'} onClick={go} {...a} disabled={off ?? a.disabled} className={`${PILL} ${pri ? 'border-primary bg-primary text-on-primary shadow-p' : 'border-control bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,.04)]'} ${className}`}>{children}</button>
export const Chip = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-center text-[.875rem] whitespace-nowrap active:opacity-70 ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`}>{children}</button>
export const Range = ({ name, min, max, step = 1, now, on, say }: { name: string; min: number; max: number; step?: number; now: number; on: (n: number) => void; say?: string }) => <input type="range" aria-label={name} aria-valuetext={say} min={min} max={max} step={step} value={now} onChange={e => on(+e.target.value)} className="slide min-w-0 flex-1" style={{ '--p': Math.round((now - min) / (max - min) * 100) + '%' } as CSSProperties} />

// ---------- a row that slides to the left. A short pull shows the word, a long one does it at once
const W = 110
// round: its corners, when they aren't those of a card. The Delete key does the same, as in the live app
export function Swipe({ name, go, children, flat, round = 'rounded-[20px]' }: { name: string; go: () => void; children: ReactNode; flat?: boolean; round?: string }) {
  const ref = useRef<HTMLDivElement>(null), g = useRef<{ x: number; y: number; id: number; b: number; w: number; on: boolean; v: number; far: boolean } | null>(null), open = useRef(false), ate = useRef(0), run = useRef(go), [x, setX] = useState(0), [soft, setSoft] = useState(false), [far, setFar] = useState(false); run.current = go
  const shut = () => { open.current = false; setSoft(true); setX(0); setFar(false) }
  useEffect(() => { // anything else that is touched puts it back
    const f = (e: Event) => { if (open.current && !ref.current?.contains(e.target as Node)) shut() }; addEventListener('pointerdown', f, true); addEventListener('scroll', f, true); return () => { removeEventListener('pointerdown', f, true); removeEventListener('scroll', f, true) }
  }, [])
  const act = () => { open.current = false; setSoft(true); setX(ref.current!.offsetWidth); setTimeout(() => { run.current(); setSoft(false); setX(0); setFar(false) }, calm() ? 0 : 230) }
  return <div ref={ref} className={`relative flex-none touch-pan-y ${x > 0 || soft ? 'overflow-hidden' : ''} ${flat ? '' : round}`}
    onKeyDown={e => { if ((e.key === 'Delete' || e.key === 'Backspace' && e.metaKey) && (e.target as Element).tagName === 'BUTTON') { e.preventDefault(); run.current() } }}
    onPointerDown={e => { if (!e.isPrimary || e.pointerType === 'mouse' || e.clientX < 28) return; g.current = { x: e.clientX, y: e.clientY, id: e.pointerId, b: open.current ? W : 0, w: ref.current!.offsetWidth, on: false, v: 0, far: false } }}
    onPointerMove={e => { const m = g.current; if (m?.id !== e.pointerId) return; const dx = e.clientX - m.x, dy = e.clientY - m.y; if (!m.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * .7) { g.current = null; return } if (Math.abs(dx) < 11 || Math.abs(dx) < Math.abs(dy) * 1.6) return; if (dx > 0 && !m.b) { g.current = null; return } m.on = true; m.x += dx < 0 ? -11 : 11; ref.current!.setPointerCapture(e.pointerId); setSoft(false) } m.v = Math.min(m.w, Math.max(0, m.b - (e.clientX - m.x))); const l = m.v > m.w * .56; if (l !== m.far) { m.far = l; setFar(l) } setX(m.v) }}
    onPointerUp={() => { const m = g.current; g.current = null; if (!m?.on) return; ate.current = Date.now(); if (m.far) act(); else if (m.v > W * .5) { open.current = true; setSoft(true); setX(W) } else shut() }}
    onPointerCancel={() => { if (g.current?.on) shut(); g.current = null }}
    onClickCapture={e => { if (Date.now() - ate.current < 380) { ate.current = 0; e.preventDefault(); e.stopPropagation(); return } if (!open.current) return; e.preventDefault(); e.stopPropagation(); if (e.clientX >= ref.current!.getBoundingClientRect().right - W) act(); else shut() }}>
    {x > 0 && <div aria-hidden="true" className={`absolute inset-y-0 right-0 flex items-center gap-[6px] overflow-hidden pl-[16px] text-[.875rem] font-semibold whitespace-nowrap text-white ${far ? 'bg-swipe-red-far' : 'bg-swipe-red'}`} style={{ width: Math.max(x, 0) }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="flex-none"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" /></svg>{name}</div>}
    <div style={{ transform: x ? `translateX(${-x}px)` : undefined }} className={soft ? 'transition-transform duration-240 ease-out' : ''} onTransitionEnd={() => setSoft(false)}>{children}</div>
  </div>
}

// ---------- a list to choose from and a time, in the theme's colours, because the phone's own can't be coloured. The phone's own never opens: a button lies over it
const place = (at: DOMRect, box: DOMRect, w: number) => Math.max(12, Math.min(box.width - w - 12, at.left - box.left))
function Pop({ at, end, name, over, children, width }: { at: HTMLElement; end: () => void; name: string; over: (m: HTMLElement, at: DOMRect, box: DOMRect) => void; children: ReactNode; width?: number; }) {
  const box = useContext(Box) ?? at.closest<HTMLElement>('.box')!, m = useRef<HTMLDivElement>(null) // .box: a page outside the menu
  useLayoutEffect(() => { over(m.current!, at.getBoundingClientRect(), box.getBoundingClientRect()); const f = () => end(); addEventListener('resize', f); addEventListener('popstate', f); return () => { removeEventListener('resize', f); removeEventListener('popstate', f) } }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return createPortal(<div className="pointer-events-auto absolute inset-0 z-90" onPointerDown={e => e.stopPropagation()}><button type="button" tabIndex={-1} aria-label={name} onClick={end} className="absolute inset-0 h-full w-full" /><div ref={m} style={{ width }} className="absolute">{children}</div></div>, box)
}
const pop = (m: HTMLElement, down: boolean) => { if (calm()) return; m.style.transformOrigin = down ? '50% 0' : '50% 100%'; m.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 160, easing: 'ease-out' }) }
export function Choice({ label, list, value, on, className = '', ...a }: { label?: string; list: [string, string][]; value: string; on: (v: string) => void } & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'list' | 'value'>) {
  const [open, setOpen] = useState(false), ref = useRef<HTMLSelectElement>(null), L = useRef<HTMLDivElement>(null), key = useRef(false), end = () => { setOpen(false); if (key.current) ref.current?.focus({ preventScroll: true }) }
  return <span className="relative block min-w-0 flex-1">
    <select ref={ref} aria-label={label} value={value} onChange={e => on(e.target.value)} {...a} onKeyDown={e => { if ([' ', 'Enter', 'ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); key.current = true; setOpen(true) } }} className={`arrows pointer-events-none w-full appearance-none text-ellipsis ${className}`}>{list.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
    <button type="button" tabIndex={-1} aria-hidden="true" data-open onClick={() => { key.current = false; setOpen(true) }} className="absolute inset-0 h-full w-full" />
    {open && <Pop at={ref.current!} end={end} name="Close the list" over={(m, q, v) => {
      const w = Math.min(v.width - 24, Math.max(q.width, 210)); m.style.width = w + 'px'; m.style.left = place(q, v, w) + 'px'
      const u = v.height - (q.bottom - v.top) - 22, o = q.top - v.top - 22, h = m.offsetHeight, dn = h <= u || u >= o, mh = Math.min(h, Math.max(dn ? u : o, 150)), l = L.current!, cur = l.querySelector<HTMLElement>('[aria-selected=true]')
      l.style.maxHeight = mh + 'px'; m.style.top = Math.max(12, dn ? q.bottom - v.top + 6 : q.top - v.top - 6 - mh) + 'px'; if (cur) { l.scrollTop = cur.offsetTop - (mh - cur.offsetHeight) / 2; cur.focus({ preventScroll: true }) } pop(m, dn)
    }}><div ref={L} role="listbox" aria-label={label ?? a['aria-labelledby'] ?? 'Choose'} className="relative overflow-y-auto overscroll-contain rounded-[18px] border border-line bg-surface p-[6px] text-ink shadow-2" onKeyDown={e => {
      e.stopPropagation(); const b = [...L.current!.children] as HTMLElement[], i = b.indexOf(document.activeElement as HTMLElement), to = ({ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: b.length - 1 } as Record<string, number>)[e.key]
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); end() } else if (to !== undefined) { e.preventDefault(); b[Math.max(0, Math.min(b.length - 1, to))].focus() } else if (e.key.length === 1 && e.key !== ' ') [...b.slice(i + 1), ...b].find(x => x.textContent!.toLowerCase().startsWith(e.key.toLowerCase()))?.focus()
    }}>{list.map(([k, t]) => <button key={k} type="button" role="option" aria-selected={k === value} onClick={() => { end(); if (k !== value) on(k) }} className="flex min-h-[46px] w-full items-center gap-[10px] rounded-[12px] px-[12px] py-[8px] text-left text-[1rem] leading-[1.3] font-medium active:bg-chip aria-selected:bg-tint aria-selected:font-semibold"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${k === value ? '' : 'invisible'}`}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg><span>{t}</span></button>)}</div></Pop>}
  </span>
}
const pad = (n: number) => String(n).padStart(2, '0'), HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(String), MINS = Array.from({ length: 60 }, (_, i) => pad(i))
function Wheel({ name, list, now, turns, get }: { name: string; list: string[]; now: number; turns: number; get: { current: number } }) { // hours and minutes go round
  const ref = useRef<HTMLDivElement>(null), n = list.length, mid = turns > 1 ? (turns - 1) / 2 * n : 0, [i, set] = useState(mid + now), t = useRef(0)
  const go = (k: number, soft = false) => ref.current!.scrollTo({ top: 44 * Math.max(0, Math.min(n * turns - 1, k)), behavior: soft && !calm() ? 'smooth' : 'auto' })
  useLayoutEffect(() => go(mid + now), []) // eslint-disable-line react-hooks/exhaustive-deps
  const see = () => { const k = Math.max(0, Math.min(n * turns - 1, Math.round(ref.current!.scrollTop / 44))); get.current = k % n; set(k); clearTimeout(t.current); if (turns > 1) t.current = window.setTimeout(() => { if (ref.current && Math.abs(k - mid) > n * 1.5) ref.current.scrollTop = 44 * (mid + k % n) }, 260) }
  return <div ref={ref} tabIndex={0} role="spinbutton" aria-label={name} aria-valuenow={i % n} aria-valuetext={list[i % n]} onScroll={see} onKeyDown={e => { const d = ({ ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 } as Record<string, number>)[e.key]; if (d) { e.preventDefault(); go(i + d) } }} className="relative h-[220px] flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain outline-none [mask-image:linear-gradient(transparent,#000_38%,#000_62%,transparent)] [scrollbar-width:none] before:block before:h-[88px] before:content-[''] after:block after:h-[88px] after:content-[''] focus-visible:rounded-[14px] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-accent">{Array.from({ length: turns * n }, (_, k) => <b key={k} onClick={() => go(k, true)} className={`flex h-[44px] cursor-pointer snap-center items-center justify-center text-[1.25rem] tabular-nums ${k === i ? 'font-semibold text-ink' : 'font-medium text-muted'}`}>{list[k % n]}</b>)}</div>
}
export function Time({ label, value, on, className = '' }: { label?: string; value: string; on: (v: string) => void; className?: string }) {
  const [open, setOpen] = useState(false), ref = useRef<HTMLInputElement>(null), key = useRef(false), [h0, m0] = value.split(':').map(Number), h = useRef(h0 % 12), m = useRef(m0), a = useRef(+(h0 >= 12))
  const end = () => { setOpen(false); if (key.current) ref.current?.focus({ preventScroll: true }) }, keep = () => { const x = `${pad(h.current + a.current * 12)}:${pad(m.current)}`; end(); if (x !== value.slice(0, 5)) on(x) }, start = (k: boolean) => { key.current = k; h.current = h0 % 12; m.current = m0; a.current = +(h0 >= 12); setOpen(true) }
  const btn = 'min-h-[46px] flex-1 rounded-[23px] border text-center text-[1rem] font-semibold active:opacity-70'
  return <span className="relative block min-w-0 flex-1">
    <input ref={ref} type="time" aria-label={label} value={value} onChange={e => { if (e.target.value) on(e.target.value) }} onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(true) } }} className={`pointer-events-none w-full ${className}`} />
    <button type="button" tabIndex={-1} aria-hidden="true" data-open onClick={() => start(false)} className="absolute inset-0 h-full w-full" />
    {open && <Pop at={ref.current!} end={keep} name="Keep this time and close" over={(e, q, v) => { const w = Math.min(v.width - 24, 290); e.style.width = w + 'px'; e.style.left = Math.max(12, Math.min(v.width - w - 12, q.left - v.left + q.width / 2 - w / 2)) + 'px'; const ht = e.offsetHeight, dn = ht <= v.height - (q.bottom - v.top) - 18; e.style.top = Math.max(12, Math.min(v.height - ht - 12, dn ? q.bottom - v.top + 6 : q.top - v.top - 6 - ht)) + 'px'; (e.firstElementChild as HTMLElement).focus({ preventScroll: true }); pop(e, dn) }}>
      <div role="dialog" aria-label={label ?? 'Choose a time'} tabIndex={-1} onKeyDown={e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); end() } else if (e.key === 'Enter' && (e.target as Element).getAttribute('role') === 'spinbutton') { e.preventDefault(); keep() } }} className="overflow-hidden rounded-[18px] border border-line bg-surface p-[12px] text-ink shadow-2 outline-none">
        <div className="relative flex h-[220px] justify-center gap-[4px] before:absolute before:inset-x-0 before:top-[88px] before:h-[44px] before:rounded-[14px] before:bg-tint before:content-['']"><Wheel name="Hour" list={HOURS} now={h0 % 12} turns={9} get={h} /><Wheel name="Minute" list={MINS} now={m0} turns={5} get={m} /><Wheel name="AM or PM" list={['AM', 'PM']} now={+(h0 >= 12)} turns={1} get={a} /></div>
        <div className="mt-[12px] flex gap-[8px]"><button type="button" onClick={end} className={`${btn} border-control`}>Cancel</button><button type="button" onClick={keep} className={`${btn} border-primary bg-primary text-on-primary`}>Done</button></div>
      </div></Pop>}
  </span>
}
export const clock12 = (t = '07:00') => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${pad(m)}${h < 12 ? ' AM' : ' PM'}` }
