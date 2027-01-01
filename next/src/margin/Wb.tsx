import { useHold } from '../lib/nav'
import { useEffect, useLayoutEffect, useReducer, useRef, useState, type KeyboardEvent as KE, type PointerEvent as PE, type ReactNode, type RefObject } from 'react'
import { Grains, Ic, Line, SHAPES, SHAPES_IC, Tag, Tool } from '../ink/tools'
import { toast } from '../ui/toast'
import { PAL, PN_D, PN_N, PN_R, WIDTHS, color, colorName, ink as mix, lightest, pnMm, pnPx, pnWs, sixOf, toHsl, type PenKind } from './core'
import { ptOf, pw, type Bar5, type MbPrefs } from './db'

// The Margin Bible's writing bar, as the live app has it at every width (wmake, wpaint, crow, penPanel, palette, pplace):
// the hand, five pens that remember their kind, color and thickness, the underline, the eraser and shapes; undo and redo; emoji, Add, and folding the bar away.
// On a wide screen it docks at any edge (dragged by its dots, or a tap on them moves it on). On a phone it stands at the bottom with what fits.
// Beside it, the colors and thicknesses of the tool in hand. A tap on the pen in hand opens its panel: kind, thickness, colors, pressure.
type Edge = NonNullable<Bar5['dk']>
type T3 = 'pen' | 'hl' | 'ul'
export type WbProps = {
  P: MbPrefs; pref: (o: Partial<MbPrefs>) => void; theme: string
  clean: boolean; unclean: () => void
  can: [boolean, boolean]; step: (d: -1 | 1) => void
  wide: boolean; short: boolean; ready: boolean
  emoji: () => void; more: () => void
  clear: { label: string; go: () => void } | null // the eraser's panel: clear the page on the screen (asked twice)
  host: RefObject<HTMLElement | null> // the pages: a touch there turns the colors into a dot on a phone
}
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')
const ICON = {
  grip: 'M9 6h.01|M15 6h.01|M9 12h.01|M15 12h.01|M9 18h.01|M15 18h.01',
  hand: 'M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4.5-2 7.5-6 7.5-3 0-4.5-1.5-6-4.5l-1.7-3.2a1.4 1.4 0 0 1 2.4-1.4L8 14',
  sel: 'M4 9V6a2 2 0 0 1 2-2h3|M15 4h3a2 2 0 0 1 2 2v3|M20 15v3a2 2 0 0 1-2 2h-3|M9 20H6a2 2 0 0 1-2-2v-3',
  undo: 'M9 14 4 9l5-5|M4 9h10.5a5.5 5.5 0 0 1 0 11H11', redo: 'M15 14l5-5-5-5|M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
  emo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2|M9 10h.01|M15 10h.01',
  more: 'M12 5v14|M5 12h14', fold: 'M9 4v5H4|M15 4v5h5|M9 20v-5H4|M15 20v-5h5', x: 'M6 6l12 12M18 6 6 18',
}
const SAY: Record<Edge, string> = { b: 'at the bottom', t: 'at the top', l: 'on the left', r: 'on the right' }

// the underline as a tool on the desk: its line in the color, over a ruler (pnTool 'ul')
function UlTool({ c, className }: { c: string; className: string }) {
  const l = 'var(--ptl,#d9b27c)', sh = (x: string, n: number) => `color-mix(in srgb,${x} ${100 - n}%,#000)`, li = (x: string, n: number) => `color-mix(in srgb,${x} ${100 - n}%,#fff)`
  return <svg className={className} width="36" height="96" viewBox="0 0 36 96" aria-hidden="true">
    <defs><linearGradient id="mbul" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style={{ stopColor: sh(l, 18) }} /><stop offset=".3" style={{ stopColor: li(l, 22) }} /><stop offset="1" style={{ stopColor: sh(l, 8) }} /></linearGradient></defs>
    <path d="M5 13h26" style={{ stroke: c }} strokeWidth="3" strokeLinecap="round" />
    <rect x="7" y="19" width="22" height="80" rx="1.5" fill="url(#mbul)" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M7 ${24 + i * 5}h${i % 2 ? 5 : 9}`} stroke="#4b3516" />)}
  </svg>
}

export function Wb(p: WbProps) {
  const { P, pref, theme, clean } = p
  const T = P.tool, edge: Edge = p.short ? (P.dks ?? (P.lefty ? 'l' : 'r')) : !p.wide ? 'b' : (P.dk ?? 'b'), vert = edge === 'l' || edge === 'r', np = !p.wide && !p.short
  const [pan, setPan] = useState<'' | 'tool' | 'pal' | 'shape' | 'er' | 'hand'>('')
  useHold(() => setPan(''), !!pan) // Back of the phone closes the panel
  const [crh, setCrh] = useState(false), [drag, setDrag] = useState(false), [sure, setSure] = useState(false)
  const [, bump] = useReducer((n: number) => n + 1, 0)
  const root = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), cr = useRef<HTMLDivElement>(null), pnl = useRef<HTMLDivElement>(null)
  const pens = useRef<(HTMLButtonElement | null)[]>([]), btns = useRef<Record<string, HTMLButtonElement | null>>({})
  const D = useRef<{ x: number; y: number; id: number; m?: boolean } | null>(null), moved = useRef(false), slot = useRef<number | null>(null)
  const pn = P.pens[P.pn] ?? P.pens[0], fold = !!P.fold, shOn = T === 'pen' && !!P.shape ? P.shape : ''
  const css = (t: T3 | PenKind, c: string) => color({ t: t === 'hl' ? 'hl' : t === 'ul' ? 'ul' : 'pen', c }, theme)
  const live = useRef({ T, np, short: p.short }); live.current = { T, np, short: p.short }

  // a touch anywhere else closes the panel; a touch on the page of a phone turns the colors into a dot (the live app's _crh)
  useEffect(() => {
    const f = (e: PointerEvent) => {
      const t = e.target as Node | null
      if (!t || [bar, pnl, cr].some(r => r.current?.contains(t))) return
      setPan(''); setSure(false)
      const L = live.current; if ((L.np || L.short) && /^(pen|hl|ul)$/.test(L.T) && p.host.current?.contains(t)) setCrh(true)
    }
    document.addEventListener('pointerdown', f, true); return () => document.removeEventListener('pointerdown', f, true)
  }, [p.host])
  useEffect(() => { const r = root.current; if (!r) return; const o = new ResizeObserver(() => bump()); o.observe(r); return () => o.disconnect() }, [])
  useEffect(() => { if (pan !== 'pal') slot.current = null }, [pan])
  useEffect(() => { setSure(false) }, [pan])

  const shut = () => setPan('')
  const toggle = (w: typeof pan) => setPan(pan === w ? '' : w)
  // a color for the tool: one not among its six takes the place of the one not used for longest, and keeps that place while the colors are open (ink, six)
  const six = (t: T3) => sixOf(P.six[t], t, P.col[t])
  const setInk = (t: T3, c: string) => {
    c = c.startsWith('#') ? c.toLowerCase() : c
    const L = six(t), use = { ...((P as MbPrefs & { use?: Record<string, Record<string, number>> }).use ?? {}) }, u = { ...(use[t] ?? {}) }
    let i = L.indexOf(c)
    if (i < 0) { i = slot.current ?? (() => { let j = 0; L.forEach((x, k) => { if (x !== P.col[t] && (L[j] === P.col[t] || (u[x] || 0) < (u[L[j]] || 0))) j = k }); return j })(); slot.current = i; delete u[L[i]]; L[i] = c }
    u[c] = Date.now(); use[t] = u
    const o: Partial<MbPrefs> & { use?: unknown } = { col: { ...P.col, [t]: c }, six: { ...P.six, [t]: L }, use }
    if (t !== 'ul' && ptOf(P, P.pn) === t) o.pens = P.pens.map((z, k) => k === P.pn ? { ...z, c } : z)
    pref(o)
  }
  const setPen = (o: Partial<MbPrefs['pens'][number]>) => { const L = P.pens.map((z, k) => k === P.pn ? { ...z, ...o } : z), t = L[P.pn].k === 'hl' ? 'hl' : 'pen'; pref({ pens: L, tool: t, col: { ...P.col, [t]: L[P.pn].c } }) }
  // the pens: a tap takes one up; a tap on the one in hand opens its panel (pnPick)
  const pnPick = (i: number) => {
    const z = P.pens[i], t = ptOf(P, i)
    if (P.pn === i && T === t && !clean && !shOn) { setPan(pan === 'tool' || pan === 'pal' ? '' : 'tool'); return }
    if (clean) p.unclean()
    setCrh(false); shut(); pref({ pn: i, tool: t, shape: '', col: { ...P.col, [t]: z.c } })
  }
  // the hand, the underline and the eraser (pick)
  const pick = (t: 'hand' | 'ul' | 'er') => {
    if (t === 'hand' && (T === 'hand' || T === 'sel') && !clean) { if (T === 'sel') { pref({ tool: 'hand' }); toast('Move the page') } else toggle('hand'); return }
    if (t === 'er' && T === 'er' && !clean) { toggle('er'); return }
    if (t === 'ul' && T === 'ul' && !clean) { toggle('tool'); return }
    if (clean) p.unclean()
    setCrh(false); shut(); pref({ tool: t })
  }
  const shPick = (k: string) => {
    if (shOn === k) { pref({ shape: '' }); shut(); return }
    if (clean) p.unclean()
    let i = P.pn, L = P.pens
    if (L[i].k !== 'pen') { i = L.findIndex(z => z.k === 'pen'); if (i < 0) { i = 0; L = L.map((z, j) => j === 0 ? { k: 'pen', c: 'ink', w: 2.4 } : z) } }
    setCrh(false); shut(); pref({ pens: L, pn: i, tool: 'pen', shape: k, col: { ...P.col, pen: L[i].c } })
    if (!shOn) toast('Drag to draw it. Tap a pen to write again.')
  }
  const dock = (e: Edge) => { shut(); pref(p.short ? { dks: e } : { dk: e }); toast('Tools ' + SAY[e]) }
  const lasso = () => { shut(); if (clean) p.unclean(); pref({ tool: 'sel' }); toast('Draw a circle around the things you want') }

  // the dots: a tap moves the bar to the next edge, a drag puts it at the nearest one
  const gripDown = (e: PE<HTMLButtonElement>) => { if (e.button > 0) return; e.preventDefault(); D.current = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* not held */ } }
  const gripMove = (e: PE) => {
    const d = D.current, b = bar.current; if (!d || !b || e.pointerId !== d.id) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.m && Math.hypot(dx, dy) < 6) return
    if (!d.m) { d.m = true; shut(); setDrag(true) }
    b.style.translate = dx + 'px ' + dy + 'px'
  }
  const gripUp = (e: PE) => {
    const d = D.current; if (!d) return; D.current = null; setDrag(false); if (bar.current) bar.current.style.translate = ''
    if (!d.m) return; moved.current = true; setTimeout(() => { moved.current = false }, 60)
    const r = root.current; if (e.type !== 'pointerup' || !r) return
    const R = r.getBoundingClientRect(), x = (e.clientX - R.left) / R.width, y = (e.clientY - R.top) / R.height
    dock(([['l', x], ['r', 1 - x], ['t', y], ['b', 1 - y]] as [Edge, number][]).sort((a, b) => a[1] - b[1])[0][0])
  }
  // the arrows move along the bar
  const keys = (e: KE<HTMLDivElement>) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key]; if (!d) return
    const L = [...(bar.current?.querySelectorAll('button') ?? [])].filter(b => b.offsetWidth && !b.disabled), i = L.indexOf(document.activeElement as HTMLButtonElement); if (i < 0) return
    e.preventDefault(); e.stopPropagation(); L[(i + d + L.length) % L.length].focus()
  }

  // the colors and the panel stand beside the bar, at the tool they belong to (clrPlace, pplace)
  useLayoutEffect(() => {
    const r = root.current, b = bar.current; if (!r || !b) return
    const R = r.getBoundingClientRect(), B = b.getBoundingClientRect(), c = cr.current, q = pnl.current
    if (c) {
      const s = c.style, gap = 20; s.left = s.right = s.top = s.bottom = 'auto'; const w = c.offsetWidth, h = c.offsetHeight
      if (!vert) { s.left = Math.round(crh ? Math.max(6, B.left - R.left + 4) : Math.max(6, Math.min(R.width - w - 6, B.left - R.left + B.width / 2 - w / 2))) + 'px'; if (edge === 'b') s.bottom = Math.round(R.bottom - B.top + gap) + 'px'; else s.top = Math.round(B.bottom - R.top + gap) + 'px' }
      else { s.top = Math.round(Math.max(66, B.top - R.top + B.height / 2 - h / 2)) + 'px'; if (edge === 'l') s.left = Math.round(B.right - R.left + gap) + 'px'; else s.right = Math.round(R.right - B.left + gap) + 'px' }
    }
    const A = (pan === 'shape' ? btns.current.sh : pan === 'er' ? btns.current.er : pan === 'hand' ? btns.current.hand : T === 'ul' ? btns.current.ul : pens.current[P.pn]) ?? b
    if (q && pan) {
      const a = (A.offsetWidth ? A : b).getBoundingClientRect(), s = q.style; s.left = s.right = s.top = s.bottom = 'auto'; const pw0 = q.offsetWidth
      if (!vert) { s.left = Math.max(12, Math.min(R.width - pw0 - 12, a.left + a.width / 2 - R.left - pw0 / 2)) + 'px'; s.maxHeight = R.height - B.height - 100 + 'px'; if (edge === 'b') s.bottom = R.bottom - B.top + 12 + 'px'; else s.top = B.bottom - R.top + 12 + 'px' }
      else { s.maxHeight = R.height - 90 + 'px'; const ph = Math.min(q.offsetHeight, R.height - 90); s.top = Math.max(70, Math.min(R.height - ph - 14, a.top + a.height / 2 - R.top - ph / 2)) + 'px'; if (edge === 'l') s.left = B.right - R.left + 12 + 'px'; else s.right = R.right - B.left + 12 + 'px' }
    }
  })

  // ---- looks (index.html: .mb-wb, .mb-wt, .mb-tl3, .mb-tw, .mb-ws, docked and on a phone)
  // for the left hand the tools run the other way along a bar at the top or bottom (.lefty .mb-wb)
  const barCls = cx(!!P.lefty && !vert && 'flex-row-reverse', 'absolute z-[4] flex items-center box-border pointer-events-auto touch-none text-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden leading-[normal]',
    'rounded-[32px] bg-surface border border-solid border-[color:color-mix(in_srgb,var(--ink)_26%,var(--surface))] min-h-[66px] overflow-visible',
    drag ? 'opacity-[.92] shadow-[0_12px_34px_rgba(0,0,0,.28)]' : 'transition-[translate] duration-[.18s] shadow-[0_6px_22px_rgba(0,0,0,.16)] motion-reduce:transition-none',
    '[html[data-vbt=dark]_&]:shadow-[0_0_0_1px_rgba(255,255,255,.1),0_8px_30px_rgba(0,0,0,.5)]',
    np ? 'gap-0 px-[6px] py-[5px] w-[calc(100%-12px)] max-w-[430px] justify-between left-1/2 [transform:translateX(-50%)] bottom-[calc(12px+env(safe-area-inset-bottom))]'
      : cx('gap-[1px] max-w-[calc(100%-24px)]', vert ? 'flex-col px-[5px] py-[8px]' : 'px-[8px] py-[5px]',
        p.short && vert ? 'top-[calc(56px+env(safe-area-inset-top)+6px)] bottom-[6px] justify-between max-h-none' : 'max-h-[calc(100%-76px)]',
        vert && !p.short && 'top-[calc(50%+28px)] [transform:translateY(-50%)] [@media(max-height:700px)]:overflow-x-hidden [@media(max-height:700px)]:overflow-y-auto',
        edge === 'b' ? 'left-1/2 [transform:translateX(-50%)] bottom-[calc(18px+env(safe-area-inset-bottom))]' : edge === 't' ? 'left-1/2 [transform:translateX(-50%)] top-[calc(68px+env(safe-area-inset-top))]' : edge === 'l' ? 'left-[calc(14px+env(safe-area-inset-left))]' : 'right-[calc(14px+env(safe-area-inset-right))]'))
  const btn = (x?: string | false) => cx('relative border-0 bg-transparent p-0 flex items-center justify-center text-ink rounded-[14px] cursor-pointer disabled:opacity-[.32] disabled:cursor-default focus-visible:[outline-offset:-1px]',
    'aria-pressed:bg-chip aria-pressed:shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--ink)_45%,transparent)]',
    np ? 'flex-[1_1_0] min-w-0 h-[48px]' : cx(p.short && vert ? 'flex-[1_1_0] min-h-0 h-auto w-[44px]' : cx('flex-none w-[44px]', vert ? 'h-[42px]' : 'h-[48px]')), x)
  // a pen, the underline or the eraser: the picture of the tool stands out of the bar, and rises when it is in hand
  const tl = (x?: string | false) => cx('relative border-0 bg-transparent p-0 flex flex-col gap-[2px] items-center justify-center text-ink rounded-none self-stretch cursor-pointer focus-visible:[outline-offset:-4px] focus-visible:rounded-[12px]',
    vert ? cx('w-auto mx-[-5px]', p.short ? 'flex-[1_1_0] min-h-0 h-auto' : 'flex-none h-[38px]', edge === 'l' ? '[clip-path:inset(0_-24px_0_0)]' : '[clip-path:inset(0_0_0_-24px)]')
      : cx(np ? 'flex-[1_1_0] min-w-0' : 'flex-none w-[40px]', 'h-auto my-[-5px]', edge === 't' ? '[clip-path:inset(0_0_-24px_0)]' : '[clip-path:inset(-24px_0_0_0)]'), x)
  const pic = (on: boolean) => cx('absolute pointer-events-none transition-[translate] duration-[.18s] ease-[cubic-bezier(.3,1.4,.6,1)] motion-reduce:transition-none',
    edge === 't' ? cx('left-1/2 bottom-0 ml-[-18px] [rotate:180deg]', on ? '[translate:0_14px]' : '[translate:0_-5px]')
      : edge === 'l' ? cx('top-1/2 mt-[-48px] right-[30px] [rotate:90deg]', on ? '[translate:14px_0]' : '[translate:-5px_0]')
        : edge === 'r' ? cx('top-1/2 mt-[-48px] left-[30px] [rotate:-90deg]', on ? '[translate:-14px_0]' : '[translate:5px_0]')
          : cx('left-1/2 top-0 ml-[-18px]', on ? '[translate:0_-14px]' : '[translate:0_5px]'))
  const tag = cx('absolute left-1/2 ml-[-15px] rounded-[7px] bg-surface shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_30%,var(--surface))] pointer-events-none', vert ? 'hidden' : edge === 't' ? 'top-[9px]' : 'bottom-[9px]')
  const sp = cx('flex-none bg-[color-mix(in_srgb,var(--ink)_20%,transparent)]', vert ? 'w-[28px] h-px my-[3px]' : 'w-px h-[28px] mx-[6px]', (np || fold) && 'hidden')
  // folded, only the dots, the pen in hand and the last button stay (.mb-wb.fold)
  const gone = (keep = false) => fold && !keep ? 'hidden' : ''
  const on = (k: string) => !clean && T === k

  // ---- the colors beside the bar (crow, clrRow): shown for a pen, the highlighter and the underline
  const t3: T3 | null = T === 'pen' || T === 'hl' || T === 'ul' ? T : null
  const rowOn = !!t3 && !clean && !pan && !fold && p.ready
  const cb = 'w-[44px] border-0 bg-transparent p-0 grid place-items-center cursor-pointer touch-manipulation focus-visible:[outline-offset:-2px]', cbtn = cx(cb, 'h-[44px] rounded-full')
  let row: ReactNode = null
  if (rowOn && t3) {
    const cur = P.col[t3], W = t3 === 'ul' ? { k: 'pen' as PenKind, list: WIDTHS.ul, on: pw(P, 'ul'), px: (v: number) => v, pick: (v: number) => pref({ wi: { ...P.wi, ul: WIDTHS.ul.indexOf(v) } }) }
      : { k: pn.k, list: pnWs(pn.k, pn.w), on: pn.w, px: (v: number) => pnPx(pn.k, v), pick: (v: number) => setPen({ w: v }) }
    row = crh && (np || p.short)
      ? <div ref={cr} role="group" aria-label="Color and thickness" className="absolute z-[4] flex items-center pointer-events-auto box-border p-0 text-ink">
        <button type="button" className={cbtn} aria-label={'Colors, now ' + colorName(cur, t3 === 'hl')} onClick={() => setCrh(false)}><i className="block w-[22px] h-[22px] rounded-full shadow-[0_0_0_2.5px_var(--surface),0_0_0_4px_color-mix(in_srgb,var(--ink)_45%,var(--surface)),0_2px_8px_rgba(0,0,0,.3)]" style={{ background: css(t3, cur) }} /></button>
      </div>
      : <div ref={cr} role="group" aria-label="Color and thickness" className={cx('absolute z-[4] flex items-center pointer-events-auto box-border rounded-[24px] bg-surface text-ink border border-solid border-[color:color-mix(in_srgb,var(--ink)_26%,var(--surface))] shadow-[0_6px_22px_rgba(0,0,0,.16)] leading-[normal]', vert ? 'flex-row px-[3px] py-[7px]' : 'flex-col px-[7px] py-[3px]')}>
        <div role="group" aria-label="Color" className={cx('flex', vert && 'flex-col')}>
          {six(t3).map(c => { const me = c === cur; return <button key={c} type="button" className={cbtn} aria-pressed={me} aria-label={colorName(c, t3 === 'hl') + (me ? ', in use. More colors' : '')} onClick={() => me ? setPan('pal') : setInk(t3, c)}>
            <i className={cx('block rounded-full', me ? 'w-[28px] h-[28px] shadow-[0_0_0_2.5px_var(--surface),0_0_0_5px_var(--ink)]' : 'w-[24px] h-[24px] shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_24%,transparent)]')} style={{ background: css(t3, c) }} />
          </button> })}
        </div>
        <div role="group" aria-label="Thickness" className={cx('flex', vert ? 'flex-col w-auto line-l' : 'w-full justify-between line-t')}>
          {W.list.map((v, i) => { const me = v === W.on; return <button key={i} type="button" className={cx(cb, 'rounded-[12px] aria-pressed:bg-[color-mix(in_srgb,var(--ink)_13%,transparent)]', vert ? 'flex-none h-[44px]' : 'flex-[1_1_0] h-[38px]')} aria-pressed={me} aria-label={'Thickness ' + pnMm(v) + (me ? ', in use. Any thickness' : '')} onClick={() => me ? setPan('tool') : W.pick(v)}>
            <Line k={W.k} c={css(t3, cur)} px={W.px(v)} />
          </button> })}
        </div>
      </div>
  }

  // ---- the panels beside the bar
  const panCls = cx('absolute z-[8] pointer-events-auto box-border px-[14px] py-[12px] rounded-[22px] bg-surface text-ink overflow-y-auto overscroll-contain shadow-[0_8px_30px_rgba(0,0,0,.24)] border border-solid border-[color:color-mix(in_srgb,var(--ink)_22%,var(--surface))] leading-[normal]',
    pan === 'hand' ? 'w-auto' : pan === 'pal' ? 'w-[min(384px,100%-16px)]' : 'w-[min(366px,100%-24px)]')
  const dot = (t: T3, c: string, go: () => void) => <button key={c} type="button" aria-label={colorName(c, t === 'hl')} aria-pressed={P.col[t] === c} onClick={go} className="group w-[44px] h-[44px] border-0 bg-transparent p-0 grid place-items-center rounded-full cursor-pointer">
    <i className="block w-[26px] h-[26px] rounded-full shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_20%,transparent)] group-aria-pressed:shadow-[0_0_0_3px_var(--raised),0_0_0_5.5px_var(--primary)]" style={{ background: css(t, c) }} />
  </button>
  const dots = (t: T3) => <div role="group" aria-label="Color" className="flex items-center gap-[4px] flex-wrap">
    {six(t).map(c => dot(t, c, () => setInk(t, c)))}
    {pan !== 'pal' && <button type="button" aria-label="More colors" aria-expanded={false} onClick={() => setPan('pal')} className="w-[44px] h-[44px] border-0 bg-transparent p-0 grid place-items-center rounded-full cursor-pointer"><i className="block w-[26px] h-[26px] rounded-full bg-[conic-gradient(var(--mb-pen-red),var(--mb-pen-orange),var(--mb-hl-yellow),var(--mb-pen-green),var(--mb-pen-blue),var(--mb-pen-purple),var(--mb-pen-red))]" /></button>}
  </div>
  const choice = 'flex-1 min-h-[42px] border-0 rounded-[11px] bg-transparent font-semibold text-[.875rem] text-muted cursor-pointer aria-pressed:bg-raised aria-pressed:text-ink aria-pressed:shadow-1'
  const row2 = 'flex items-center gap-[12px] w-full min-h-[48px] border-0 bg-transparent px-[6px] text-left font-semibold text-[.9375rem] text-ink rounded-[12px] cursor-pointer aria-pressed:bg-chip'
  let panel: ReactNode = null
  if (pan === 'tool' && T === 'ul') panel = <div ref={pnl} className={panCls}>
    {dots('ul')}
    <div role="group" aria-label="Thickness" className="flex flex-wrap items-center gap-[4px] mt-[8px]">
      {['Thin', 'Medium', 'Thick'].map((n, i) => <button key={n} type="button" aria-label={n} aria-pressed={P.wi.ul === i} onClick={() => pref({ wi: { ...P.wi, ul: i } })} className="grid w-[52px] h-[44px] place-items-center rounded-[12px] aria-pressed:bg-chip"><i className="block w-[28px] rounded-full bg-ink" style={{ height: [2, 3.5, 6][i] }} /></button>)}
      {([['Straight', 0], ['Wavy', 1]] as const).map(([n, v]) => <button key={n} type="button" aria-pressed={(P.wavy ? 1 : 0) === v} onClick={() => pref({ wavy: v })} className="min-h-[44px] rounded-[12px] px-[12px] text-[.875rem] font-semibold aria-pressed:bg-chip">{n}</button>)}
    </div>
  </div>
  else if (pan === 'tool') {
    const t = ptOf(P, P.pn), [lo, hi] = PN_R[pn.k], hl = pn.k === 'hl'
    const kind = (k: PenKind) => { if (pn.k === k) return; const x = (k === 'hl') !== hl; setPen({ k, ...(x ? { w: PN_D[k], c: sixOf(P.six[k === 'hl' ? 'hl' : 'pen'], k === 'hl' ? 'hl' : 'pen', '')[0] } : {}) }) }
    panel = <div ref={pnl} className={panCls}>
      <div role="group" aria-label="Kind" className="flex p-[3px] mt-[2px] mb-[6px] rounded-[14px] bg-chip">
        {(['pen', 'cil', 'hl'] as PenKind[]).map(k => <button key={k} type="button" aria-pressed={pn.k === k} onClick={() => kind(k)} className={choice}>{PN_N[k]}</button>)}
      </div>
      <label className="flex items-center gap-[12px] min-h-[50px]">
        <span className="flex-none w-[56px] h-[44px] grid place-items-center rounded-[12px] bg-bg overflow-hidden"><Line k={pn.k} c={css(t, pn.c)} px={pn.w} /></span>
        <input type="range" min={0} max={100} step={1} aria-label="Thickness" aria-valuetext={pnMm(pn.w)} value={Math.round(Math.sqrt((pn.w - lo) / (hi - lo)) * 100)}
          onChange={e => { const v = +e.currentTarget.value / 100; setPen({ w: Math.round((lo + (hi - lo) * v * v) * 100) / 100 }) }} className="flex-1 min-w-0 h-[44px] accent-primary touch-none" />
        <b className="w-[34px] text-right font-semibold text-[.9375rem] tabular-nums">{pnMm(pn.w)}</b>
      </label>
      {dots(t)}
      {!hl && <div className="flex items-center gap-[12px] mt-[8px] pt-[10px] line-t font-medium text-[.90625rem] leading-[1.3]">
        <span className="flex-1">Press harder for a thicker line<small className="block mt-[2px] text-[.78125rem] text-muted">With a pen that feels pressure, like Apple Pencil</small></span>
        <button type="button" role="switch" aria-label="Press harder for a thicker line" aria-checked={!P.even} onClick={() => pref({ even: P.even ? 0 : 1 })}
          className="group flex-none relative w-[48px] h-[44px] border-0 bg-transparent p-0 cursor-pointer before:content-[''] before:absolute before:left-0 before:right-0 before:top-[9px] before:h-[26px] before:rounded-[13px] before:bg-control aria-checked:before:bg-primary">
          <i className="absolute left-[3px] top-[12px] w-[20px] h-[20px] rounded-full bg-surface transition-[left] duration-[.15s] group-aria-checked:left-[25px]" />
        </button>
      </div>}
    </div>
  }
  else if (pan === 'pal' && t3) panel = <Palette key={t3} box={pnl} cls={panCls} t={t3} P={P} css={css} dots={dots(t3)} pick={c => setInk(t3, c)} done={shut} />
  else if (pan === 'shape') panel = <div ref={pnl} className={panCls}>
    <div role="group" aria-label="Shapes" className="grid grid-cols-4 gap-[4px]">
      {SHAPES.map(x => <button key={x[0]} type="button" aria-pressed={shOn === x[0]} onClick={() => shPick(x[0])} className="border-0 rounded-[14px] bg-transparent min-h-[64px] flex flex-col items-center justify-center gap-[4px] text-[.8125rem] text-ink cursor-pointer aria-pressed:bg-chip focus-visible:[outline-offset:0]">
        <Ic d={x[2]} /><span>{x[1]}</span>
      </button>)}
    </div>
  </div>
  else if (pan === 'er') panel = <div ref={pnl} className={panCls}>
    <button type="button" onClick={lasso} className={cx(row2, 'justify-between')}><span>Select several, then delete</span><Ic d={ICON.sel} size={20} /></button>
    {p.clear && <button type="button" onClick={() => { if (!sure) { setSure(true); return } p.clear!.go(); shut() }} className="block w-full min-h-[48px] mt-[4px] border-0 line-t bg-transparent px-[6px] text-left font-semibold text-[.96875rem] text-danger cursor-pointer">{sure ? 'Tap again to clear every mark on it' : p.clear.label}</button>}
  </div>
  else if (pan === 'hand') panel = <div ref={pnl} className={panCls}>
    {([['Move the page', ICON.hand, false], ['Select several', ICON.sel, true]] as const).map(([n, d, s]) => <button key={n} type="button" aria-pressed={(T === 'sel') === s} onClick={() => { if (s) lasso(); else { shut(); pref({ tool: 'hand' }) } }} className={row2}><Ic d={d} size={20} /><span>{n}</span></button>)}
  </div>

  // ---- the bar
  const grains = [...P.pens.filter(z => z.k === 'cil').map(z => css('pen', z.c))]
  const hand = T === 'sel' && !clean
  return <div ref={root} className="absolute inset-0 pointer-events-none z-[4]">
    <Grains colors={grains}>
      <div ref={bar} role="toolbar" aria-label="Writing tools" aria-orientation={vert ? 'vertical' : 'horizontal'} onKeyDown={keys} className={barCls}>
        <button type="button" aria-label="Move the tools" onPointerDown={gripDown} onPointerMove={gripMove} onPointerUp={gripUp} onPointerCancel={gripUp}
          onClick={() => { if (moved.current) return; const L: Edge[] = ['b', 'l', 't', 'r']; dock(L[(L.indexOf(edge) + 1) % 4]) }}
          className={cx('relative flex-none border-0 bg-transparent p-0 flex items-center justify-center rounded-[14px] cursor-grab text-muted touch-none focus-visible:[outline-offset:-1px]', vert ? 'w-[44px] h-[32px]' : 'w-[36px] h-[48px]', np && 'hidden')}>
          <Ic d={ICON.grip} size={22} />
        </button>
        <button ref={b => { btns.current.hand = b }} type="button" aria-label={hand ? 'Selecting several. Tap to stop' : 'Move the page'} aria-pressed={on('hand') || hand} onClick={() => pick('hand')} className={btn(gone())}><Ic d={hand ? ICON.sel : ICON.hand} /></button>
        {P.pens.map((z, i) => { const me = !clean && P.pn === i && T === ptOf(P, i) && !shOn, cur = P.pn === i, c = css(z.k, z.c)
          return <button key={i} ref={b => { pens.current[i] = b }} type="button" aria-label={PN_N[z.k] + ', ' + colorName(z.c, z.k === 'hl') + ', thickness ' + pnMm(z.w)} aria-pressed={me} onClick={() => pnPick(i)} className={tl(cx(gone(cur), np && i === 3 && P.pn !== 3 && 'hidden'))}>
            <Tool k={z.k} c={c} w={z.w} className={pic(me)} /><Tag k={z.k} c={c} w={z.w} className={tag} />
          </button> })}
        <button ref={b => { btns.current.ul = b }} type="button" aria-label="Underline" aria-pressed={on('ul')} onClick={() => pick('ul')} className={tl(gone())}><UlTool c={css('ul', P.col.ul)} className={pic(on('ul'))} /></button>
        <button ref={b => { btns.current.er = b }} type="button" aria-label="Eraser" aria-pressed={on('er')} onClick={() => pick('er')} className={tl(gone())}><Tool k="er" className={pic(on('er'))} /></button>
        <button ref={b => { btns.current.sh = b }} type="button" aria-label={shOn ? `Shapes, now ${SHAPES.find(x => x[0] === shOn)?.[1] ?? ''}` : 'Shapes'} aria-pressed={!!shOn && !clean} onClick={() => toggle('shape')} className={btn(gone())}><Ic d={SHAPES.find(x => x[0] === shOn)?.[2] ?? SHAPES_IC} /></button>
        <i className={sp} />
        <button type="button" aria-label="Undo" disabled={!p.can[0]} onClick={() => { p.step(-1); if (np) toast('Undone', { label: 'Redo', go: () => p.step(1) }) /* a phone has no Redo button (undo1) */ }} className={btn(gone())}><Ic d={ICON.undo} /></button>
        <button type="button" aria-label="Redo" disabled={!p.can[1]} onClick={() => p.step(1)} className={btn(cx(gone(), np && 'hidden'))}><Ic d={ICON.redo} /></button>
        <i className={sp} />
        <button type="button" aria-label="Emoji" onClick={() => { shut(); p.emoji() }} className={btn(cx(gone(), np && 'hidden'))}><Ic d={ICON.emo} /></button>
        <button type="button" aria-label="Add, and page options" onClick={() => { shut(); p.more() }} className={btn(gone())}><Ic d={ICON.more} /></button>
        <button type="button" aria-label={fold ? 'Show all the tools' : 'Fold the tools away'} aria-expanded={!fold} onClick={() => { shut(); pref({ fold: fold ? 0 : 1 }) }} className={btn(np && 'hidden')}><Ic d={ICON.fold} size={22} /></button>
      </div>
      {row}
      {panel}
    </Grains>
  </div>
}

// ---- all the colors: your six, the grid, and for a pen or the underline a color of your own from two sliders (palette)
function Palette({ box, cls, t, P, css, dots, pick, done }: { box: RefObject<HTMLDivElement | null>; cls: string; t: T3; P: MbPrefs; css: (t: T3, c: string) => string; dots: ReactNode; pick: (c: string) => void; done: () => void }) {
  const hl = t === 'hl', cur = P.col[t], sat = .72, lo = .16
  const [hue, setHue] = useState(() => { const q = toHsl(/^#/.test(cur) ? cur : '#1f1f22'); return q[1] > .08 ? Math.round(q[0]) % 360 : 200 })
  const light = (() => { const q = toHsl(/^#/.test(cur) ? cur : '#1f1f22'); return Math.round(Math.max(0, Math.min(1, (q[2] - lo) / (lightest(hue) - lo))) * 100) })()
  const go = (h: number, d: number) => { setHue(h); pick(mix(h, sat, lo + (lightest(h) - lo) * d / 100)) }
  const ramp = (L: string[]) => `linear-gradient(90deg,${L.join(',')})`
  const slider = 'w-full h-[44px] accent-primary touch-none'
  return <div ref={box} data-pal="" className={cls}>
    <div className="flex items-center justify-between mb-[6px]"><h2 className="m-0 text-[1.0625rem] font-semibold">{hl ? 'Highlighter color' : t === 'ul' ? 'Underline color' : 'Pen color'}</h2><button type="button" onClick={done} className="min-h-[44px] px-[10px] font-semibold text-primary">Done</button></div>
    <div aria-label="Your colors">{dots}</div>
    <div role="group" aria-label="All colors" className="grid grid-cols-9 gap-[4px] mt-[10px] mb-[2px]">
      {PAL[hl ? 'hl' : 'pen'].flat().map(c => <button key={c} type="button" aria-label={colorName(c, hl)} aria-pressed={cur === c} onClick={() => pick(c)} style={{ background: css(t, c) }} className="border-0 p-0 h-[36px] rounded-[9px] cursor-pointer shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ink)_9%,transparent)] aria-pressed:relative aria-pressed:z-[1] aria-pressed:shadow-[0_0_0_2.5px_var(--surface),0_0_0_5px_var(--primary)]" />)}
    </div>
    {!hl && <>
      <h3 className="mt-[12px] mb-[2px] text-[.875rem] font-semibold text-muted">Mix your own</h3>
      <input type="range" min={0} max={359} step={1} aria-label="Color" aria-valuetext={colorName(cur, false)} value={hue} onChange={e => go(+e.currentTarget.value, light)} className={slider} style={{ backgroundImage: ramp([0, 40, 80, 120, 160, 200, 240, 280, 320, 359].map(v => css(t, mix(v, sat, .45)))) }} />
      <input type="range" min={0} max={100} step={1} aria-label="Dark to light" aria-valuetext={colorName(cur, false)} value={light} onChange={e => go(hue, +e.currentTarget.value)} className={slider} style={{ backgroundImage: ramp([0, .25, .5, .75, 1].map(v => css(t, mix(hue, sat, lo + (lightest(hue) - lo) * v)))) }} />
    </>}
  </div>
}
