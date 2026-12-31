import { useEffect, useLayoutEffect, useReducer, useRef, useState, useSyncExternalStore, type PointerEvent as PE } from 'react'
import { ALL, colorName, DEF, inkStyles, KIND, mm, nameOf, px, RANGE, widths, type Kind, type Pens } from './pal'
import { fresh, setPens, setTool, useTool } from './pens'
import { cv, Grains, Ic, Line, SHAPES, SHAPES_IC, Tag, Tool } from './tools'
import { lefty as leftHand } from './pens'
import './ink.css'

// The writing tools (the live app's dpBar, clrRow, clrPlace and shpGrid): a bar of pens docked at one edge, the colors and thicknesses of the
// tool in use beside it, and a panel for any color and thickness. Put it inside a box with position: relative that covers the writing area;
// the bar fills that box and docks at its edges. With flat, the box is the strip above the note that the tools stand in.
export type BarProps = {
  undo: () => void; redo: () => void; can: [boolean, boolean]
  done?: () => void   // handwriting in a note: Back to typing
  clear?: () => void  // Drawing: the eraser's panel offers Clear the drawing
  hand?: boolean      // the notebook: a hand that turns pages and never writes
  flat?: boolean      // the tools stand in a column beside the note (dpBar's K.flat)
  dk?: Edge           // the notebook keeps where its tools stand itself (dpBar's K.dk)
  setDk?: (e: Edge) => void
}

type Edge = Pens['dk']
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')
// the live app's wide screens (WD.m: a rail, or an upright tablet) and a phone on its side (WD.ls)
const media = (q: string) => {
  const m = typeof matchMedia === 'function' ? matchMedia(q) : null
  const on = (f: () => void) => { m?.addEventListener('change', f); return () => m?.removeEventListener('change', f) }
  return () => useSyncExternalStore(on, () => !!m?.matches)
}
export const useWide = media('(min-width: 1000px) and (min-height: 560px), (min-width: 640px) and (min-height: 760px)')
const useSide = media('(min-width: 560px) and (max-height: 559.98px)')
// a color chosen from all of them takes the place of one of the six, never Ink, going back from the last (the live app's P.sx; not kept)
let sx = -1
const ICON = {
  grip: 'M9 6h.01|M15 6h.01|M9 12h.01|M15 12h.01|M9 18h.01|M15 18h.01',
  hand: 'M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v7c0 4.500-2 7.500-6 7.500-3 0-4.500-1.500-6-4.500l-1.700-3.200a1.400 1.400 0 0 1 2.400-1.400L8 14',
  undo: 'M9 14 4 9l5-5|M4 9h10.500a5.500 5.500 0 0 1 0 11H11', redo: 'M15 14l5-5-5-5|M20 9H9.500a5.500 5.500 0 0 0 0 11H13',
  fold: 'M9 4v5H4|M15 4v5h5|M9 20v-5H4|M15 20v-5h5', type: 'M5 6V4h14v2|M12 4v16|M9 20h6',
}

export function Bar(p: BarProps) {
  inkStyles()
  const { P, er, sh, hand: hand0, sel: sel0 } = useTool()
  const wide = useWide(), side0 = useSide(), ink = !!p.done, flat = !!p.flat
  const side = !wide && side0 && !flat // dpBar's .sh: the bar fills the side of a phone turned sideways
  const hd = !!p.hand && hand0
  const [lefty] = useState(leftHand) // I write with my left hand (the live app's verbo-mb lefty): the tools turn around, and stand at the left of a phone on its side
  const sel = sel0 && sel0.live() ? sel0 : null
  // where the bar stands: at the top when flat, at the side of a phone on its side, at the bottom of a phone, else where it was put
  const dk: Edge = flat ? 't' : p.dk ?? (!wide && side0 ? (lefty ? 'l' : 'r') : !wide ? 'b' : P.dk)
  const vert = dk === 'l' || dk === 'r'
  const [pan, setPan] = useState<'' | 'pen' | 'sel' | 'sh' | 'er'>('')
  const [crh, setCrh] = useState(false) // the colors shrink to a dot while writing on a phone
  const [drag, setDrag] = useState(false)
  const [, bump] = useReducer((n: number) => n + 1, 0)
  const root = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), cr = useRef<HTMLDivElement>(null), pnl = useRef<HTMLDivElement>(null)
  const pens = useRef<(HTMLButtonElement | null)[]>([]), erB = useRef<HTMLButtonElement>(null), shB = useRef<HTMLButtonElement>(null)
  const D = useRef<{ x: number; y: number; id: number; m?: boolean } | null>(null), moved = useRef(false)
  const live = useRef({ er, hd, wide, flat }); live.current = { er, hd, wide, flat }

  // the writing starts: the eraser and shapes are off, nothing is chosen (dpBar: P.er = 0; P.sh = ''; _dpSel = null)
  useEffect(() => { fresh() }, [])
  // a shape that was chosen is gone; a new one was chosen and the colors come back (shPick, _dpWake)
  useEffect(() => { if (sel0 && !sel0.live()) setTool({ sel: null }) })
  useEffect(() => { if (sel0) setCrh(false) }, [sel0])
  useEffect(() => { if (pan === 'sel' && !sel) setPan('') }, [pan, sel])
  // a touch anywhere else closes the panel; a touch on the writing area of a phone shrinks the colors to a dot (the host's pointerdown, _dpShut)
  useEffect(() => {
    const f = (e: PointerEvent) => {
      const t = e.target as Node | null
      if (!t || [bar, pnl, cr].some(r => r.current?.contains(t))) return
      setPan('')
      const L = live.current, host = root.current?.parentElement
      if (!L.er && !L.hd && (!L.wide || L.flat) && (L.flat ? !host?.contains(t) : !!host?.contains(t))) setCrh(true)
    }
    document.addEventListener('pointerdown', f, true); return () => document.removeEventListener('pointerdown', f, true)
  }, [])
  useEffect(() => {
    const r = root.current; if (!r) return
    const f = () => bump(), o = new ResizeObserver(f); o.observe(r); addEventListener('resize', f)
    return () => { o.disconnect(); removeEventListener('resize', f) }
  }, [])

  const shut = () => setPan('')
  // a tap on any tool lets go of the shape that was chosen (dpBar: shOff)
  const tap = (f: () => void) => () => { if (sel0) setTool({ sel: null }); f() }
  const z = sel ?? P.l[P.i]
  const setC = (c: string, more = false) => {
    if (sel) { sel.setC(c); setTool({ sel: { ...sel, c } }) }
    if (!sel || (more && !P.six.includes(c))) setPens(Q => {
      if (!sel) Q.l[Q.i].c = c
      if (more && !Q.six.includes(c)) { sx = sx > 0 ? sx - 1 : 5; if (Q.six[sx] === 'ink') sx = sx > 0 ? sx - 1 : 5; Q.six[sx] = c }
    })
  }
  const setW = (w: number) => { if (sel) { sel.setW(w); setTool({ sel: { ...sel, w } }) } else setPens(Q => { Q.l[Q.i].w = w }) }
  const dock = (e: Edge) => { shut(); if (p.setDk) p.setDk(e); else setPens(Q => { Q.dk = e }) }
  const more = () => setPan(sel ? 'sel' : 'pen')

  const onPen = (i: number) => {
    if (hd) { setTool({ hand: false }); if (!er && !sh && P.i === i) return }
    if (!er && P.i === i) { setPan(pan ? '' : 'pen'); return }
    setPens(Q => { Q.i = i }); setTool({ er: false, sh: '' }); setCrh(false); shut()
  }
  const onEr = () => {
    if (hd) { setTool({ hand: false }); if (er) return }
    if (er) { if (pan === 'er') shut(); else if (p.clear) setPan('er'); return }
    setTool({ er: true, sh: '' }); shut()
  }
  const onSh = () => { if (hd) setTool({ hand: false }); if (pan && pan !== 'pen') shut(); else setPan('sh') }
  const pick = (k: string) => { setTool({ er: false, sh: sh === k ? '' : k }); setCrh(false); shut() }

  // grip: a tap moves the bar to the next edge, a drag puts it at the nearest one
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

  // the colors and the panel stand beside the bar, at the tool they belong to (clrPlace, place)
  useLayoutEffect(() => {
    const r = root.current, b = bar.current; if (!r || !b) return
    const R = r.getBoundingClientRect(), B = b.getBoundingClientRect(), c = cr.current, q = pnl.current
    if (c) {
      const s = c.style, gap = flat ? 10 : 20; s.left = s.right = s.top = s.bottom = 'auto'; const w = c.offsetWidth, h = c.offsetHeight
      if (!vert) { s.left = Math.round(crh ? lefty ? Math.min(R.width - w - 6, B.right - R.left - w - 4) : Math.max(6, B.left - R.left + 4) : Math.max(6, Math.min(R.width - w - 6, B.left - R.left + B.width / 2 - w / 2))) + 'px'; if (dk === 'b') s.bottom = Math.round(R.bottom - B.top + gap) + 'px'; else s.top = Math.round(B.bottom - R.top + gap) + 'px' }
      else { s.top = Math.round(Math.max(66, B.top - R.top + B.height / 2 - h / 2)) + 'px'; if (dk === 'l') s.left = Math.round(B.right - R.left + gap) + 'px'; else s.right = Math.round(R.right - B.left + gap) + 'px' }
    }
    const a = pan === 'er' ? erB.current : pan === 'pen' ? pens.current[P.i] : shB.current
    if (q && pan && a) {
      const A = a.getBoundingClientRect(), s = q.style; s.left = s.right = s.top = s.bottom = 'auto'
      if (!vert) { s.left = Math.max(12, Math.min(R.width - q.offsetWidth - 12, A.left + A.width / 2 - R.left - q.offsetWidth / 2)) + 'px'; if (dk === 'b') s.bottom = R.bottom - B.top + 12 + 'px'; else s.top = B.bottom - R.top + 12 + 'px' }
      else { s.top = Math.max(12, Math.min(R.height - q.offsetHeight - 14, A.top + A.height / 2 - R.top - q.offsetHeight / 2)) + 'px'; if (dk === 'l') s.left = B.right - R.left + 12 + 'px'; else s.right = R.right - B.left + 12 + 'px' }
    }
  })

  // ---- looks (index.html: .pbh .mb-wb .mb-wt .mb-tl3 .mb-tw .mb-ws and their docked, phone and flat forms)
  const fold = !!P.fold
  const pad = flat ? 'pl-[100px] pr-[16px] py-[4px]' : side ? 'px-[5px] py-[6px]' : !wide ? (ink ? 'px-[6px] py-[5px]' : 'pl-[14px] pr-[12px] py-[5px]') : vert ? 'px-[5px] py-[8px]' : 'px-[8px] py-[5px]'
  const barCls = cx('absolute z-[4] flex items-center box-border pointer-events-auto touch-none text-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', pad,
    flat ? cx('left-0 right-0 top-0 bottom-auto h-[65px] min-h-[66px] max-w-none max-h-none overflow-x-auto overflow-y-hidden justify-start gap-[1px]', lefty && 'flex-row-reverse')
      : cx('rounded-[32px] bg-surface border border-solid border-[color:color-mix(in_srgb,var(--ink)_26%,var(--surface))] max-w-[calc(100%-24px)] min-h-[66px] overflow-visible',
        drag ? 'opacity-[.92] shadow-[0_12px_34px_rgba(0,0,0,.28)]' : 'transition-[translate] duration-[.18s] shadow-[0_6px_22px_rgba(0,0,0,.16)]',
        '[html[data-vbt=dark]_&]:shadow-[0_0_0_1px_rgba(255,255,255,.1),0_8px_30px_rgba(0,0,0,.5)]',
        wide ? 'gap-[1px]' : 'gap-0', vert && 'flex-col', !vert && lefty && 'flex-row-reverse',
        side ? 'top-[6px] bottom-[6px] max-h-none justify-between' : 'max-h-[calc(100%-20px)]',
        vert && !side && 'top-1/2 [transform:translateY(-50%)] [@media(max-height:700px)]:overflow-x-hidden [@media(max-height:700px)]:overflow-y-auto',
        dk === 'b' ? 'left-1/2 [transform:translateX(-50%)] bottom-[calc(18px+env(safe-area-inset-bottom))]' : dk === 't' ? 'left-1/2 [transform:translateX(-50%)] top-[14px]' : dk === 'l' ? 'left-[14px]' : 'right-[14px]'))
  const btn = (x?: string | false) => cx('relative border-0 bg-transparent p-0 flex items-center justify-center text-ink rounded-[14px] cursor-pointer disabled:opacity-[.32] disabled:cursor-default focus-visible:[outline-offset:-1px]',
    'aria-pressed:bg-chip aria-pressed:shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--ink)_45%,transparent)]',
    wide ? 'w-[44px]' : 'w-[39px]', side ? 'flex-[1_1_0] min-h-0 h-auto' : cx('flex-none', vert ? 'h-[42px]' : 'h-[48px]'), x)
  // a pen or the eraser: the picture of the tool stands out of the bar, and rises when it is in use
  const tl = cx('relative border-0 bg-transparent p-0 flex flex-col gap-[2px] items-center justify-center text-ink rounded-none self-stretch cursor-pointer focus-visible:[outline-offset:-4px] focus-visible:rounded-[12px]',
    flat ? 'flex-none w-[40px] h-auto my-[-4px] overflow-hidden'
      : vert ? cx('w-auto mx-[-5px]', side ? 'flex-[1_1_0] min-h-0 h-auto' : 'flex-none h-[38px]', dk === 'l' ? '[clip-path:inset(0_-24px_0_0)]' : '[clip-path:inset(0_0_0_-24px)]')
        : cx('flex-none', wide ? 'w-[40px]' : 'w-[39px]', 'h-auto my-[-5px]', dk === 't' ? '[clip-path:inset(0_0_-24px_0)]' : '[clip-path:inset(-24px_0_0_0)]'))
  const pic = (on: boolean) => cx('absolute pointer-events-none transition-[translate] duration-[.18s] ease-[cubic-bezier(.3,1.4,.6,1)]',
    flat ? cx('left-1/2 top-0 ml-[-18px]', on ? '[translate:0_1px]' : '[translate:0_18px]')
      : dk === 't' ? cx('left-1/2 bottom-0 ml-[-18px] [rotate:180deg]', on ? '[translate:0_14px]' : '[translate:0_-5px]')
        : dk === 'l' ? cx('top-1/2 mt-[-48px] right-[30px] [rotate:90deg]', on ? '[translate:14px_0]' : '[translate:-5px_0]')
          : dk === 'r' ? cx('top-1/2 mt-[-48px] left-[30px] [rotate:-90deg]', on ? '[translate:-14px_0]' : '[translate:5px_0]')
            : cx('left-1/2 top-0 ml-[-18px]', on ? '[translate:0_-14px]' : '[translate:0_5px]'))
  const tag = cx('absolute left-1/2 ml-[-15px] rounded-[7px] bg-surface shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_30%,var(--surface))] pointer-events-none', vert ? 'hidden' : dk === 't' && !flat ? 'top-[9px]' : 'bottom-[9px]')
  const sp = cx('flex-none bg-[color-mix(in_srgb,var(--ink)_20%,transparent)]', vert ? 'w-[28px] h-px my-[3px]' : 'w-px h-[28px] mx-[6px]', (!wide || fold) && 'hidden')
  // folded, only the grip, the pen in use and the last button stay (.mb-wb.fold)
  const gone = (keep = false) => fold && !keep ? 'hidden' : ''

  // ---- the colors beside the bar (clrRow)
  const rowOn = (!!sel || !er) && !fold && !pan && !hd
  const cb = 'w-[44px] border-0 bg-transparent p-0 grid place-items-center cursor-pointer touch-manipulation focus-visible:[outline-offset:-2px]', cbtn = cx(cb, 'h-[44px] rounded-full')
  const row = !rowOn ? null : crh
    ? <div ref={cr} role="group" aria-label="Color and thickness" className="absolute z-[4] flex items-center pointer-events-auto box-border p-0 text-ink">
      <button type="button" className={cbtn} aria-label={'Colors, now ' + nameOf(z.c)} onClick={() => setCrh(false)}><i className="block w-[22px] h-[22px] rounded-full shadow-[0_0_0_2.5px_var(--surface),0_0_0_4px_color-mix(in_srgb,var(--ink)_45%,var(--surface)),0_2px_8px_rgba(0,0,0,.3)]" style={{ background: cv(z.c) }} /></button>
    </div>
    : <div ref={cr} role="group" aria-label="Color and thickness" className={cx('absolute z-[4] flex items-center pointer-events-auto box-border rounded-[24px] bg-surface text-ink border border-solid border-[color:color-mix(in_srgb,var(--ink)_26%,var(--surface))] shadow-[0_6px_22px_rgba(0,0,0,.16)]', vert ? 'flex-row px-[3px] py-[7px]' : 'flex-col px-[7px] py-[3px]')}>
      <div role="group" aria-label="Color" className={cx('flex', vert && 'flex-col')}>
        {P.six.map(c => { const me = c === z.c; return <button key={c} type="button" className={cbtn} aria-pressed={me} aria-label={nameOf(c) + (me ? ', in use. More colors' : '')} onClick={() => me ? more() : setC(c)}>
          <i className={cx('block rounded-full', me ? 'w-[28px] h-[28px] shadow-[0_0_0_2.5px_var(--surface),0_0_0_5px_var(--ink)]' : 'w-[24px] h-[24px] shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_24%,transparent)]')} style={{ background: cv(c) }} />
        </button> })}
      </div>
      <div role="group" aria-label="Thickness" className={cx('flex', vert ? 'flex-col w-auto line-l' : 'w-full justify-between line-t')}>
        {widths(z.k, z.w).map((v, i) => { const me = v === z.w; return <button key={i} type="button" className={cx(cb, 'rounded-[12px] aria-pressed:bg-[color-mix(in_srgb,var(--ink)_13%,transparent)]', vert ? 'flex-none h-[44px]' : 'flex-[1_1_0] h-[38px]')} aria-pressed={me} aria-label={'Thickness ' + mm(v) + (me ? ', in use. Any thickness' : '')} onClick={() => me ? more() : setW(v)}>
          <Line k={z.k} c={z.c} px={px(z.k, v)} />
        </button> })}
      </div>
    </div>

  // ---- the panel: kind, thickness, all colors and pressure (panel), the shapes (shpGrid), or Clear the drawing (erp)
  const panCls = cx('absolute z-[8] pointer-events-auto box-border w-[min(366px,100%-24px)] px-[14px] py-[12px] rounded-[22px] bg-surface text-ink overflow-y-auto overscroll-contain shadow-[0_8px_30px_rgba(0,0,0,.24)] border border-solid border-[color:color-mix(in_srgb,var(--ink)_22%,var(--surface))]', flat ? 'max-h-none' : 'max-h-[88%]')
  let panel = null
  if (pan === 'sh') panel = <div ref={pnl} className={panCls}>
    <div role="group" aria-label="Shapes" className="grid grid-cols-4 gap-[4px]">
      {SHAPES.map(x => <button key={x[0]} type="button" aria-pressed={sh === x[0]} onClick={() => pick(x[0])} className="border-0 rounded-[14px] bg-transparent min-h-[64px] flex flex-col items-center justify-center gap-[4px] text-[.8125rem] text-ink cursor-pointer aria-pressed:bg-chip focus-visible:[outline-offset:0]">
        <Ic d={x[2]} /><span>{x[1]}</span>
      </button>)}
    </div>
  </div>
  else if (pan === 'er') panel = <div ref={pnl} className={panCls}>
    {p.clear && <button type="button" onClick={() => { p.clear!(); shut() }} className="block w-full min-h-[48px] mt-[8px] border-0 line-t p-0 text-left font-semibold text-[.96875rem] text-danger cursor-pointer">Clear the drawing</button>}
  </div>
  else if (pan === 'pen' || pan === 'sel') {
    const [lo, hi] = RANGE[z.k], hl = z.k === 'hl'
    const kind = (k: Kind) => setPens(Q => { const y = Q.l[Q.i]; if (y.k === k) return; if ((k === 'hl') !== (y.k === 'hl')) { y.w = DEF[k]; y.c = k === 'hl' ? 'gold' : 'ink' } y.k = k })
    panel = <div ref={pnl} className={panCls}>
      {!sel && <div role="group" aria-label="Kind" className="flex p-[3px] mt-[2px] mb-[6px] rounded-[14px] bg-chip">
        {(['pen', 'cil', 'hl'] as Kind[]).map(k => <button key={k} type="button" aria-pressed={z.k === k} onClick={() => kind(k)} className="flex-1 min-h-[42px] border-0 rounded-[11px] bg-transparent font-semibold text-[.875rem] text-muted cursor-pointer aria-pressed:bg-raised aria-pressed:text-ink aria-pressed:shadow-1">{KIND[k]}</button>)}
      </div>}
      <label className="flex items-center gap-[12px] min-h-[50px]">
        <span className="flex-none w-[56px] h-[44px] grid place-items-center rounded-[12px] bg-bg overflow-hidden"><Line k={z.k} c={z.c} px={z.w} /></span>
        <input type="range" min={0} max={100} step={1} aria-label="Thickness" aria-valuetext={mm(z.w)} value={Math.round(Math.sqrt((z.w - lo) / (hi - lo)) * 100)}
          onChange={e => { const v = +e.currentTarget.value / 100; setW(Math.round((lo + (hi - lo) * v * v) * 100) / 100) }} className="flex-1 min-w-0 h-[44px] accent-primary touch-none" />
        <b className="w-[34px] text-right font-semibold text-[.9375rem] tabular-nums">{mm(z.w)}</b>
      </label>
      <div role="group" aria-label="Color" className="flex items-center gap-[4px] flex-wrap">
        {P.six.map(c => <button key={c} type="button" aria-label={nameOf(c)} aria-pressed={z.c === c} onClick={() => setC(c)} className="group w-[44px] h-[44px] border-0 bg-transparent p-0 grid place-items-center rounded-full cursor-pointer">
          <i className="block w-[26px] h-[26px] rounded-full shadow-[0_0_0_1px_color-mix(in_srgb,var(--ink)_20%,transparent)] group-aria-pressed:shadow-[0_0_0_3px_var(--raised),0_0_0_5.5px_var(--primary)]" style={{ background: cv(c) }} />
        </button>)}
      </div>
      <div role="group" aria-label="All colors" className="grid grid-cols-9 gap-[4px] mt-[10px] mb-[2px]">
        {ALL.map((h, j) => { const c = 'p' + j; return <button key={c} type="button" aria-label={colorName(h)} aria-pressed={z.c === c} onClick={() => setC(c, true)} style={{ background: cv(c) }} className="border-0 p-0 h-[36px] rounded-[9px] cursor-pointer shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ink)_9%,transparent)] aria-pressed:relative aria-pressed:z-[1] aria-pressed:shadow-[0_0_0_2.5px_var(--surface),0_0_0_5px_var(--primary)]" /> })}
      </div>
      {!hl && !sel && <div className="flex items-center gap-[12px] mt-[8px] pt-[10px] line-t font-medium text-[.90625rem] leading-[1.3]">
        <span className="flex-1">Press harder for a thicker line<small className="block mt-[2px] text-[.78125rem] text-muted">With a pen that feels pressure, like Apple Pencil</small></span>
        <button type="button" role="switch" aria-label="Press harder for a thicker line" aria-checked={!P.even} onClick={() => setPens(Q => { Q.even = Q.even ? 0 : 1 })}
          className="group flex-none relative w-[48px] h-[44px] border-0 bg-transparent p-0 cursor-pointer before:content-[''] before:absolute before:left-0 before:right-0 before:top-[9px] before:h-[26px] before:rounded-[13px] before:bg-control aria-checked:before:bg-primary">
          <i className="absolute left-[3px] top-[12px] w-[20px] h-[20px] rounded-full bg-surface transition-[left] duration-[.15s] group-aria-checked:left-[25px]" />
        </button>
      </div>}
    </div>
  }

  // ---- the bar
  const grains = P.l.filter(y => y.k === 'cil').map(y => y.c).concat(z.k === 'cil' ? [z.c] : [])
  return <div ref={root} className="vk-tools absolute inset-0 pointer-events-none z-[2] leading-[normal]">
    <Grains colors={grains}>
      <div ref={bar} role="toolbar" aria-label="Writing tools" aria-orientation={vert ? 'vertical' : 'horizontal'} className={barCls}>
        <button type="button" aria-label="Move the tools" onPointerDown={gripDown} onPointerMove={gripMove} onPointerUp={gripUp} onPointerCancel={gripUp}
          onClick={tap(() => { if (moved.current) return; const L: Edge[] = ['b', 'l', 't', 'r']; dock(L[(L.indexOf(dk) + 1) % 4]) })}
          className={cx('relative flex-none border-0 bg-transparent p-0 flex items-center justify-center rounded-[14px] cursor-grab text-muted touch-none focus-visible:[outline-offset:-1px]', vert ? 'w-[44px] h-[32px]' : 'w-[36px] h-[48px]', (!wide || flat) && 'hidden')}>
          <Ic d={ICON.grip} size={22} />
        </button>
        {p.hand && <button type="button" aria-label="Hand: turn pages, no writing" aria-pressed={hd} onClick={tap(() => { setTool({ hand: !hand0 }); shut() })} className={btn(gone())}><Ic d={ICON.hand} /></button>}
        {P.l.map((y, i) => { const on = !er && !hd && P.i === i, cur = !hd && P.i === i; return <button key={i} ref={b => { pens.current[i] = b }} type="button" aria-label={KIND[y.k] + ', ' + nameOf(y.c) + ', thickness ' + mm(y.w)} aria-pressed={on} onClick={tap(() => onPen(i))} className={cx(tl, gone(cur))}>
          <Tool k={y.k} c={y.c} w={y.w} className={pic(on)} /><Tag k={y.k} c={y.c} w={y.w} className={tag} />
        </button> })}
        <button ref={erB} type="button" aria-label="Eraser" aria-pressed={er && !hd} onClick={tap(onEr)} className={cx(tl, gone())}><Tool k="er" className={pic(er && !hd)} /></button>
        <button ref={shB} type="button" aria-label="Shapes" aria-pressed={!!sh && !hd} onClick={tap(onSh)} className={btn(gone())}><Ic d={SHAPES_IC} /></button>
        <i className={sp} />
        <button type="button" aria-label="Undo stroke" disabled={!p.can[0]} onClick={tap(p.undo)} className={btn(gone())}><Ic d={ICON.undo} /></button>
        <button type="button" aria-label="Redo stroke" disabled={!p.can[1]} onClick={tap(p.redo)} className={btn((!wide || fold) && 'hidden')}><Ic d={ICON.redo} /></button>
        <i className={sp} />
        {/* the live app hides this too when folded with Back to typing last, and then nothing brings the tools back; here it stays on a wide screen */}
        <button type="button" aria-label={fold ? 'Show all the tools' : 'Fold the tools away'} aria-expanded={!fold} onClick={tap(() => { shut(); setPens(Q => { Q.fold = Q.fold ? 0 : 1 }) })}
          className={btn((!wide || flat) && 'hidden')}><Ic d={ICON.fold} size={22} /></button>
        {p.done && <button type="button" aria-label="Back to typing" onClick={tap(p.done)} className={btn()}><Ic d={ICON.type} /></button>}
      </div>
      {row}
      {panel}
    </Grains>
  </div>
}
