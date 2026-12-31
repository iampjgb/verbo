import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import { ate, unEat } from './Layer'
import { MAX, closeAll, closeTab, goTab, hideAll, holdMenu, newTab, pin, shotOf, showAll, sqMenu, useTabs, type Ic, type Tab } from './tabs'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// lines of the few pictures the shared icons don't have
const D: Partial<Record<Ic, string>> & Record<'pin' | 'here' | 'add', string> = {
  pin: 'M12 17v5M9 3h6l-1 6 4 4H6l4-4z', map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14', book: 'M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h14',
  player: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z', here: 'M5 12h14m-6-6 6 6-6 6', add: 'M7.500 3.500h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4zM12 8v8M8 12h8',
}
const Svg = ({ d, size = 20, w = 1.9 }: { d: string; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>
const TabIc = ({ ic }: { ic?: Ic }) => ic && D[ic] ? <Svg d={D[ic]!} size={16} /> : <Icon n={(ic ?? 'home') as 'home'} size={16} />

// ---------- the tabs, as cards: tap to switch, X or a swipe to close, touch and hold to pin
export default function Switcher() {
  const { list, cur } = useTabs(), n = list.length, ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.focus({ preventScroll: true }); const f = (e: KeyboardEvent) => { if (e.key === 'Escape') hideAll() }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  return (
    <div ref={ref} data-tabs role="dialog" aria-modal="true" aria-label="Tabs" tabIndex={-1} className="fixed inset-0 z-70 flex flex-col bg-[color-mix(in_srgb,var(--ink)_6%,var(--bg))] leading-[normal] outline-none">
      <div className="flex flex-none items-center justify-between pt-[calc(env(safe-area-inset-top)+12px)] pr-[12px] pb-[8px] pl-[18px]">
        <h2 className="m-0 text-[calc(22px*var(--tb))] font-bold text-ink">{n === 1 ? '1 tab' : `${n} tabs`}</h2>
        <button type="button" onClick={closeAll} className="min-h-[44px] px-[6px] text-[.9375rem] font-semibold text-primary active:opacity-70">Close all</button>
      </div>
      {n >= MAX && <p className="mx-[18px] mt-0 mb-[6px] text-[.84375rem] leading-[1.45] text-muted">Up to {MAX} tabs. A new tab closes the oldest one that isn’t pinned.</p>}
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] content-start gap-[14px] overflow-y-auto px-[16px] pt-[4px] pb-[20px] wm:grid-cols-[repeat(3,minmax(0,1fr))] wl:grid-cols-[repeat(4,minmax(0,1fr))]">
        {list.map(t => <Card key={t.id} t={t} cur={t.id === cur} />)}
      </div>
      <div className="flex flex-none items-center justify-between bg-[color-mix(in_srgb,var(--surface)_94%,transparent)] pt-[10px] pr-[18px] pb-[calc(env(safe-area-inset-bottom)+12px)] pl-[18px] shadow-[0_-6px_20px_rgba(0,0,0,.06)]">
        <button type="button" onClick={() => { if (newTab(false)) hideAll() }} className="inline-flex min-h-[44px] items-center gap-[6px] px-[6px] text-[1rem] font-semibold text-primary active:opacity-70"><Icon n="plus" size={22} w={2.2} />New tab</button>
        <button type="button" onClick={hideAll} className="min-h-[44px] px-[6px] text-[1rem] font-semibold text-primary active:opacity-70">Done</button>
      </div>
    </div>
  )
}

function Card({ t, cur }: { t: Tab; cur: boolean }) {
  const box = useRef<HTMLDivElement>(null), g = useRef<{ x: number; y: number; dx: number; on: boolean; hold: number } | null>(null), eat = useRef(0), [x, setX] = useState(0), [soft, setSoft] = useState(true)
  const title = t.title || 'Home', kind = t.kind || 'Home'
  const unhold = () => { if (g.current?.hold) { clearTimeout(g.current.hold); g.current.hold = 0 } }
  const end = () => {
    const m = g.current; unhold(); g.current = null; if (!m) return; setSoft(true)
    if (m.on && Math.abs(m.dx) > 90) { eat.current = Date.now() + 400; setX(m.dx > 0 ? 420 : -420); setTimeout(() => closeTab(t.id), calm() ? 0 : 160) }
    else { setX(0); if (m.on) eat.current = Date.now() + 400 }
  }
  return (
    <div ref={box} data-ptid={t.id} className={`relative flex touch-pan-y flex-col overflow-hidden rounded-[16px] bg-surface ${cur ? 'shadow-[0_0_0_3px_var(--primary)]' : 'shadow-[0_1px_3px_rgba(0,0,0,.12)]'} ${soft ? 'transition-[transform,opacity] duration-160 motion-reduce:transition-none' : ''}`}
      style={{ transform: x ? `translateX(${x}px)` : undefined, opacity: x ? Math.max(.2, 1 - Math.abs(x) / 260) : undefined }}
      onContextMenu={e => e.preventDefault()}
      onPointerDown={e => {
        if ((e.target as Element).closest('[data-x]') || e.button > 0) return
        const m = { x: e.clientX, y: e.clientY, dx: 0, on: false, hold: 0 }; g.current = m
        m.hold = window.setTimeout(() => { m.hold = 0; if (g.current !== m || m.on) return; g.current = null; eat.current = Date.now() + 700; try { navigator.vibrate?.(10) } catch { /* no buzz */ } pin(t.id); toast(t.pin ? 'Unpinned' : 'Pinned. It stays when you close all') }, 550)
      }}
      onPointerMove={e => {
        const m = g.current; if (!m) return; m.dx = e.clientX - m.x; const dy = e.clientY - m.y
        if (m.hold && (Math.abs(m.dx) > 10 || Math.abs(dy) > 10)) unhold()
        if (!m.on && Math.abs(m.dx) > 12 && Math.abs(m.dx) > Math.abs(dy) * 1.4) { m.on = true; setSoft(false); box.current?.setPointerCapture(e.pointerId) }
        if (m.on) setX(m.dx)
      }}
      onPointerUp={end} onPointerCancel={end}>
      <div className="flex h-[38px] flex-none items-center gap-[7px] pr-[3px] pl-[10px]">
        <span className="flex text-primary"><TabIc ic={t.ic} /></span>
        <span className="min-w-0 flex-1 truncate text-[.875rem] font-semibold text-ink">{title}</span>
        {t.pin && <span className="flex flex-none text-primary" title="Pinned"><Svg d={D.pin} size={13} w={2.2} /></span>}
        <button type="button" data-x aria-label={`Close ${title}`} onClick={() => closeTab(t.id)} className="relative flex h-[32px] w-[32px] flex-none items-center justify-center rounded-[16px] text-muted after:absolute after:-inset-[6px] after:content-[''] active:opacity-70"><Svg d="M6 6l12 12M18 6 6 18" size={16} w={2.4} /></button>
      </div>
      <button type="button" data-open aria-current={cur ? 'true' : 'false'} aria-label={`${kind}, ${title}${t.pin ? ', pinned' : ''}${cur ? ', open now' : ''}. Touch and hold to ${t.pin ? 'unpin' : 'pin'}`}
        onClick={() => { if (Date.now() < eat.current || ate()) return; goTab(t.id) }} className="block flex-none cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
        <Preview t={t} />
      </button>
    </div>
  )
}

// a small copy of the page, or its words when there is no picture (after the app was closed)
function Preview({ t }: { t: Tab }) {
  const ref = useRef<HTMLSpanElement>(null), [w, setW] = useState(0), sh = shotOf(t.id)
  useLayoutEffect(() => { const e = ref.current; if (!e) return; setW(e.clientWidth); const o = new ResizeObserver(() => setW(e.clientWidth)); o.observe(e); return () => o.disconnect() }, [])
  useEffect(() => { const e = ref.current; if (!sh || !e) return; requestAnimationFrame(() => e.querySelectorAll<HTMLElement>('[data-pst]').forEach(d => { d.scrollTop = +(d.dataset.pst ?? 0) })) }, [sh, w])
  const W = w || 160, k = W / (sh ? sh.w : 390)
  return (
    <span ref={ref} className="relative block h-[200px] overflow-hidden bg-bg">
      {sh ? <span inert aria-hidden="true" className="pointer-events-none absolute top-0 left-0 block origin-top-left overflow-hidden" style={{ width: sh.w, height: sh.h, transform: `scale(${k})` }} dangerouslySetInnerHTML={{ __html: sh.html }} />
        : <span inert aria-hidden="true" className="pointer-events-none absolute top-0 left-0 flex h-[470px] w-[390px] origin-top-left flex-col gap-[14px] bg-bg px-[26px] py-[34px]" style={{ transform: `scale(${k})` }}>
          <span className="text-[.9375rem] font-semibold text-muted">{t.kind || 'Home'}{t.chip ? ' · ' + t.chip : ''}</span>
          <span className="font-serif text-[calc(34px*var(--tb))] leading-[1.2] font-semibold text-ink">{t.title || 'Home'}</span>
          <span className="line-clamp-9 font-serif text-[1.25rem] leading-[1.6] text-ink2">{t.prev}</span>
        </span>}
    </span>
  )
}

// ---------- the hold on the square of the tabs
export function SqMenu() {
  const { cur } = useTabs(), first = useRef<HTMLButtonElement>(null), shut = () => sqMenu(false)
  useEffect(() => { first.current?.focus({ preventScroll: true }); const f = (e: KeyboardEvent) => { if (e.key === 'Escape') shut() }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const It = ({ children, go, r }: { children: ReactNode; go: () => void; r?: typeof first }) => <button ref={r} type="button" role="menuitem" onClick={() => { shut(); go() }} className="min-h-[50px] px-[18px] text-left text-[.9375rem] font-medium text-ink active:opacity-70">{children}</button>
  return (<>
    <button type="button" data-tabs aria-label="Close" tabIndex={-1} onClick={shut} className="fixed inset-0 z-70 bg-black/16" />
    <div data-tabs role="menu" aria-label="Tabs" className="fixed top-[calc(54px+env(safe-area-inset-top))] right-[10px] z-71 flex min-w-[210px] flex-col overflow-hidden rounded-[16px] bg-surface py-[4px] leading-[normal] shadow-3 animate-[up_.16s_ease-out]">
      <It r={first} go={() => newTab(false)}>New tab</It>
      <It go={() => closeTab(cur)}>Close this tab</It>
      <It go={showAll}>Show all tabs</It>
    </div>
  </>)
}

// ---------- the hold on any button or link
export function HoldMenu() {
  const { hold } = useTabs(), first = useRef<HTMLButtonElement>(null)
  useEffect(() => { first.current?.focus({ preventScroll: true }) }, [])
  if (!hold) return null
  const el = hold.el, shut = () => holdMenu(null)
  const run = (how: 'here' | 'new' | 'pin') => {
    shut(); unEat(); if (!el.isConnected) return
    if (how !== 'here' && !newTab(true, how === 'pin')) return
    setTimeout(() => { el.click(); if (how !== 'here') setTimeout(() => toast(how === 'pin' ? 'Opened in a new pinned tab' : 'Opened in a new tab'), 120) }, 30)
  }
  const B = 'flex min-h-[50px] cursor-pointer items-center gap-[14px] rounded-[12px] px-[12px] text-left text-[1rem] text-ink focus-visible:outline-2 focus-visible:outline-primary active:opacity-70'
  return (<>
    <div data-tabs aria-hidden="true" onClick={shut} className="fixed inset-0 z-84 bg-black/28" />
    <div data-tabs role="dialog" aria-label="Open options" className="fixed right-[16px] bottom-[calc(env(safe-area-inset-bottom)+90px)] left-[16px] z-85 mx-auto flex max-w-[480px] flex-col rounded-[20px] bg-surface px-[8px] pt-[8px] pb-[6px] leading-[normal] shadow-2">
      <p className="mx-[12px] mt-[8px] mb-[6px] truncate text-[.9375rem] font-bold text-ink">{hold.lbl}</p>
      <button ref={first} type="button" onClick={() => run('here')} className={B}><Svg d={D.here} />Open here</button>
      <button type="button" onClick={() => run('new')} className={B}><Svg d={D.add} />Open in new tab</button>
      <button type="button" onClick={() => run('pin')} className={B}><Svg d={D.pin} />Open in new tab and pin</button>
      <button type="button" onClick={shut} className={`${B} justify-center font-semibold text-primary`}>Cancel</button>
    </div>
  </>)
}
