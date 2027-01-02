import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useHold } from '../lib/nav'
import { hap } from './hap'

// The round New button, and the circle that opens from it: every item flies out from the button to its place on a quarter of a circle.
// Home, the Library and later the Journal use it. hold: what a longer press of an item does
export type Make = { k: string; name: string; icon: ReactNode; go: () => void; hold?: () => void }
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, SPAN = 320, SOFT = 'cubic-bezier(.32,.72,0,1)'
const Svg = ({ children, size = 24, w = 1.8 }: { children: ReactNode; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
const Plus = ({ size, w = 1.8 }: { size: number; w?: number }) => <Svg size={size} w={w}><path d="M12 5v14M5 12h14" /></Svg>

export function Fab({ items, label = 'New' }: { items: Make[]; label?: string }) {
  const btn = useRef<HTMLButtonElement>(null), [at, setAt] = useState<{ x: number; y: number; key: boolean } | null>(null)
  const open = (key: boolean) => { const r = btn.current!.getBoundingClientRect(); hap(); setAt({ x: r.right - r.width / 2, y: r.top + r.height / 2, key }) }
  return <>
    <button ref={btn} type="button" aria-label={label} aria-haspopup="menu" aria-expanded={!!at} onClick={e => open(!e.detail)} className={`absolute right-[16px] bottom-[14px] z-10 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-primary text-on-primary shadow-[0_6px_18px_rgba(0,0,0,.24)] active:opacity-70 lg:right-[28px] lg:bottom-[28px] ${at ? 'invisible' : ''}`}><Plus size={20} /></button>
    {at && <Circle at={at} items={items} label={label} end={back => { setAt(null); if (back && at.key) requestAnimationFrame(() => btn.current?.focus({ preventScroll: true })) }} />}
  </>
}
function Circle({ at, items, label, end }: { at: { x: number; y: number; key: boolean }; items: Make[]; label: string; end: (back: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null), gone = useRef(false), hold = useRef<{ t: number; done: boolean }>({ t: 0, done: false }), n = items.length
  // where each one stands: from straight above the button to its left
  const R = n > 4 ? 252 : 204, from = n > 4 ? 90 : 93, W = innerWidth, spots = items.map((_, i) => { const t = (from + (174 - from) / Math.max(1, n - 1) * i) * Math.PI / 180; return { x: Math.max(48, Math.min(W - 48, at.x + R * Math.cos(t))), y: Math.max(40, at.y - R * Math.sin(t)) } })
  const home = (i: number) => `translate(${at.x - spots[i].x}px, ${at.y - spots[i].y}px) scale(.3)`
  const parts = () => ({ all: [...box.current!.querySelectorAll<HTMLElement>('[data-make]')], x: box.current!.querySelector<HTMLElement>('[data-x]')!, dark: box.current!.querySelector<HTMLElement>('[data-dark]')! })
  useLayoutEffect(() => {
    const { all, x, dark } = parts(); (at.key ? all[0] : box.current)?.focus({ preventScroll: true }); if (calm()) return
    dark.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); x.firstElementChild!.animate([{ transform: 'rotate(-135deg)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' })
    all.forEach((e, i) => e.animate([{ transform: home(i), opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: SPAN, delay: i * 42, easing: SOFT, fill: 'backwards' }))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const shut = useCallback(() => {
    if (gone.current) return; gone.current = true
    if (calm()) return end(true)
    const { all, x, dark } = parts(); box.current!.style.pointerEvents = 'none'
    all.forEach((e, i) => e.animate([{ transform: 'none', opacity: 1 }, { transform: home(i), opacity: 0 }], { duration: 160, delay: (n - 1 - i) * 22, easing: 'ease-in', fill: 'both' }))
    x.firstElementChild!.animate([{ transform: 'none' }, { transform: 'rotate(-135deg)' }], { duration: 160, fill: 'both' }); dark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: 60, fill: 'both' }); setTimeout(() => end(true), 300)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useHold(shut) // Back of the phone closes it
  const pick = (f: () => void) => { if (gone.current) return; gone.current = true; end(false); f() }
  useEffect(() => { const f = () => { if (!gone.current) { gone.current = true; end(false) } }; addEventListener('popstate', f); addEventListener('resize', f); return () => { removeEventListener('popstate', f); removeEventListener('resize', f); clearTimeout(hold.current.t) } }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const key = (e: React.KeyboardEvent) => {
    const L = [...parts().all, parts().x], i = L.indexOf(document.activeElement as HTMLElement), d = ({ ArrowDown: 1, ArrowLeft: 1, ArrowUp: -1, ArrowRight: -1, Tab: e.shiftKey ? -1 : 1 } as Record<string, number>)[e.key]
    if (e.key === 'Escape') { e.preventDefault(); shut() } else if (d) { e.preventDefault(); L[(i < 0 ? 0 : i + d + L.length) % L.length].focus() }
  }
  const off = () => clearTimeout(hold.current.t)
  return createPortal(
    <div ref={box} role="menu" aria-label={label} tabIndex={-1} onKeyDown={key} className="fixed inset-0 z-75 outline-none">
      <div data-dark aria-hidden="true" onClick={shut} className="absolute inset-0 bg-night/82 lg:left-[92px]" />
      {items.map((m, i) => (
        <button key={m.k} type="button" role="menuitem" data-make style={{ left: spots[i].x, top: spots[i].y }} onContextMenu={e => e.preventDefault()}
          onPointerDown={() => { hold.current.done = false; if (m.hold) { off(); hold.current.t = window.setTimeout(() => { hold.current.done = true; pick(m.hold!) }, 480) } }} onPointerUp={off} onPointerCancel={off} onPointerLeave={off}
          onClick={() => { off(); if (!hold.current.done) pick(m.go) }}
          className="group absolute -mt-[27px] -ml-[46px] flex w-[92px] touch-manipulation flex-col items-center gap-[5px] text-center text-[.8125rem] leading-[1.2] font-semibold text-white outline-none select-none [-webkit-touch-callout:none]">
          <i className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-disc text-disc-ink shadow-[0_3px_12px_rgba(0,0,0,.3)] group-focus-visible:outline-3 group-focus-visible:outline-offset-3 group-focus-visible:outline-white group-active:scale-94"><Svg>{m.icon}</Svg></i><span>{m.name}</span>
        </button>))}
      <button type="button" role="menuitem" data-x aria-label="Close" onClick={shut} style={{ left: at.x, top: at.y }} className="absolute -mt-[27px] -ml-[27px] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-disc text-disc-ink shadow-[0_3px_12px_rgba(0,0,0,.3)] outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"><span className="rotate-[135deg]"><Plus size={22} w={2.2} /></span></button>
    </div>, document.body)
}
