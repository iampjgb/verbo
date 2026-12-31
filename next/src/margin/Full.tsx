import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as PE } from 'react'
import { toast } from '../ui/toast'
import { GAP, TW, box, color, newId, path, rub, type Mark, type Rec } from './core'
import { pw, type MbPrefs } from './db'

// Write big, full height, as in the live app (fwOpen, fwFit, fwDraw, fwWire): the margin as wide as the screen, every page under the last.
// One finger writes, two scroll. The verse beside the place shows above it. Smaller goes back to the strip and its box
type Dm = { L: number; R: number; M: number; X1: number; X2: number; x0: number; y0: number; W: number; H: number }
export type FullAt = { i: number; y: number; lf: boolean }
type G = { i: number; f: number; A: [number, number]; w: number; top: number; h: number }
const Ic = ({ d, z = 21 }: { d: string; z?: number }) => <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.split('|').map((x, i) => <path key={i} d={x} />)}</svg>
const step = (s: Mark) => s.q ? 3 : 2

export function Full({ at, rec, D, P, mid, theme, title, edge, short, put, pref, smaller, done }: {
  at: FullAt; rec: Rec; D: Dm; P: MbPrefs; mid: boolean; theme: string; title: string; edge: 'b' | 't' | 'l' | 'r'; short: boolean
  put: (i: number, z: Mark[]) => void; pref: (o: Partial<MbPrefs>) => void; smaller: (i: number, x: number, y: number) => void; done: (i: number, y: number) => void
}) {
  const sc = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), [w, setW] = useState(0), [lf, setLf] = useState(at.lf)
  const [live, setLive] = useState<{ i: number; s: Mark } | null>(null), [rubbed, setRubbed] = useState<{ i: number; L: Mark[] } | null>(null), [verse, setVerse] = useState<[string, string]>(['', ''])
  const last = useRef<{ i: number; y: number } | null>(null), tm = useRef(0)
  const area = (i: number): [number, number] => rec.bl[i] ? [5 - D.x0, D.W - D.x0 - 5] : mid ? [D.X1 + 2, D.X2 - GAP - 2] : D.R > 0 && !(lf && D.L) ? [TW + GAP + 3, D.W - D.x0 - 5] : [5 - D.x0, -GAP - 3]
  // the pages, one under the other, each as wide as the screen: its name above it
  const LABEL = 30, gs: G[] = []; { let top = 0; rec.lines.forEach((_, i) => { top += LABEL; const A = area(i), f = Math.min(w / (A[1] - A[0]), 9) || 1, h = Math.round(D.H * f); gs.push({ i, f, A, w: w / f, top, h }); top += h }) }
  const G0 = useRef(gs); G0.current = gs
  useLayoutEffect(() => { const s = sc.current!, f = () => setW(s.clientWidth); const o = new ResizeObserver(f); o.observe(s); f(); return () => o.disconnect() }, [])
  // where the screen is: the page, and the height on it
  const here = (ink = false) => { if (ink && last.current) return last.current; const s = sc.current!, y = s.scrollTop + s.clientHeight * (ink ? .3 : 0) + 1; let q = G0.current[0]; for (const g of G0.current) if (g.top <= y) q = g; return { i: q.i, y: Math.max(0, y - q.top) / q.f - D.y0 } }
  const to = (p: { i: number; y: number }) => { const q = G0.current.find(z => z.i === p.i) ?? G0.current[0]; if (q && sc.current) sc.current.scrollTop = q.top + (p.y + D.y0) * q.f - 4 }
  const went = useRef(false)
  useLayoutEffect(() => { if (!w || went.current) return; went.current = true; to({ i: at.i, y: at.y - 6 }); see() }) // eslint-disable-line react-hooks/exhaustive-deps
  // the verse beside the place, and the bar that says how far down the pages are
  const see = () => { const s = sc.current; if (!s || !G0.current.length) return; const p = here(), y = p.y + s.clientHeight * .3 / (G0.current[0]?.f ?? 1), L = rec.lines[p.i] ?? []
    let n = 0; for (const l of L.filter(z => z.v)) if (!n || (!l.r && l.y <= y)) n = l.v!
    if (!n) setVerse(v => v[0] === 'Blank page' ? v : ['Blank page', '']); else { const k = `${title}:${n}`; setVerse(v => v[0] === k ? v : [k, rec.lines.flat().filter(l => l.v === n).map(l => l.s).join(' ').replace(/^\d+\s*/, '')]) }
    const H = s.clientHeight, h = Math.max(40, H * H / Math.max(H, s.scrollHeight)), i = bar.current?.firstElementChild as HTMLElement | null
    if (i) { i.style.height = h + 'px'; i.style.top = (H - h) * (s.scrollTop / Math.max(1, s.scrollHeight - H)) + 'px' } if (bar.current) bar.current.hidden = s.scrollHeight <= H + 4 }
  const by = (d: number) => { const s = sc.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) s.scrollTop += d; else s.scrollTo({ top: s.scrollTop + d, behavior: 'smooth' }) }
  useEffect(() => { if (!P.fw1) { pref({ fw1: 1 }); toast('One finger writes. Two fingers scroll.') } }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const s = sc.current!; s.focus({ preventScroll: true }) }, [])
  useEffect(() => () => clearTimeout(tm.current), [])

  // ---- fingers and the pen
  const A = useRef<{ id: number; g: G; was: Mark[]; now?: Mark[]; x: number; y: number; s?: Mark; ch?: boolean } | null>(null)
  const fingers = useRef(new Map<number, number>()), pan = useRef<{ y: number; t: number } | null>(null)
  const mid0 = () => { let t = 0; fingers.current.forEach(v => { t += v }); return t / fingers.current.size }
  const startPan = () => { pan.current = { y: mid0(), t: sc.current!.scrollTop } }
  const pt = (g: G, cx: number, cy: number): [number, number] => { const s = sc.current!, r = s.getBoundingClientRect(), u = (cx - r.left) / r.width, v = (cy - r.top + s.scrollTop - g.top) / g.h
    return [+Math.max(g.A[0] + 1, Math.min(g.A[1] - 1, g.A[0] + u * g.w)).toFixed(2), +Math.max(2 - D.y0, Math.min(D.H - D.y0 - 2, v * D.H - D.y0)).toFixed(2)] }
  const rubAt = (x: number, y: number) => { const a = A.current!, R = 13 / a.g.f, out: Mark[] = []; let ch = false; for (const s of a.now!) { const z = s.e ? null : rub(s, x, y, R); if (z) { ch = true; out.push(...z) } else out.push(s) } if (ch) { a.now = out; a.ch = true; setRubbed({ i: a.g.i, L: out }) } }
  const drop = () => { const a = A.current; if (!a) return; A.current = null; setLive(null); setRubbed(null) }
  const down = (e: PE<HTMLDivElement>) => {
    if (e.button > 0) return; clearTimeout(tm.current); if (e.pointerType !== 'touch') e.preventDefault()
    if (P.tool === 'hand' || e.pointerType === 'touch') { fingers.current.set(e.pointerId, e.clientY); if (P.tool === 'hand' || fingers.current.size > 1) { drop(); startPan(); return } }
    if (A.current || pan.current) return
    const s0 = sc.current!, y = e.clientY - s0.getBoundingClientRect().top + s0.scrollTop, g = G0.current.find(z => y >= z.top && y < z.top + z.h); if (!g) { if (e.pointerType === 'touch') startPan(); return }
    const [x, yy] = pt(g, e.clientX, e.clientY), T = e.pointerType === 'pen' && (e.buttons & 32) ? 'er' : P.tool === 'sel' ? 'pen' : P.tool, was = rec.ink[g.i] ?? []
    if (T === 'er') { A.current = { id: e.pointerId, g, was, now: was, x, y: yy }; rubAt(x, yy) }
    else { const tt = T as 'pen' | 'hl' | 'ul', m = Math.min(1, 4 / g.f), s: Mark = { i: newId(), t: tt, c: P.col[tt], w: +(pw(P, tt) * (tt === 'pen' ? .62 : .8) * m).toFixed(2), p: [x, yy] }
      if (tt === 'ul') { if (P.wavy) s.s = 1; s.p = [x, yy, x, yy] } else if (tt === 'pen' && P.shape) { s.k = P.shape; s.p = [x, yy, x, yy] }
      else if (tt === 'pen') { if (P.pens[P.pn]?.k === 'cil') s.g = 1; if (!P.even && e.pointerType === 'pen' && e.pressure > 0 && e.pressure !== .5) { s.q = 1; s.p.push(+e.pressure.toFixed(2)) } }
      A.current = { id: e.pointerId, g, was, x, y: yy, s }; setLive({ i: g.i, s: { ...s } }) }
    try { s0.setPointerCapture(e.pointerId) } catch { /* captured anyway */ }
  }
  const move = (e: PE<HTMLDivElement>) => {
    if (fingers.current.has(e.pointerId)) fingers.current.set(e.pointerId, e.clientY)
    if (pan.current && fingers.current.has(e.pointerId)) { sc.current!.scrollTop = pan.current.t - (mid0() - pan.current.y); return }
    const a = A.current; if (!a || e.pointerId !== a.id) return
    const evs = (e.nativeEvent.getCoalescedEvents?.() ?? []) as PointerEvent[]
    for (const q of evs.length ? evs : [e.nativeEvent]) {
      const [x, y] = pt(a.g, q.clientX, q.clientY)
      if (!a.s) { const n = Math.max(1, Math.ceil(Math.hypot(x - a.x, y - a.y) * a.g.f / 6)), x0 = a.x, y0 = a.y; for (let i = 1; i <= n; i++) rubAt(x0 + (x - x0) * i / n, y0 + (y - y0) * i / n); a.x = x; a.y = y; continue }
      const s = a.s; if (s.k || s.t === 'ul') { let ey = y; if (s.t === 'ul' && Math.abs(y - s.p[1]) < Math.abs(x - s.p[0]) * .16) ey = s.p[1]; s.p[2] = x; s.p[3] = ey; continue }
      const k = step(s), n = s.p.length; if (Math.hypot(x - s.p[n - k], y - s.p[n - k + 1]) < 1.1 / a.g.f) continue
      s.p.push(x, y); if (s.q) s.p.push(+(q.pressure || .5).toFixed(2))
    }
    if (a.s) setLive({ i: a.g.i, s: { ...a.s, p: a.s.p.slice() } })
  }
  const up = (e: PE<HTMLDivElement>) => {
    const had = fingers.current.delete(e.pointerId); if (pan.current && had) { if (fingers.current.size) startPan(); else pan.current = null; return }
    const a = A.current; if (!a || e.pointerId !== a.id) return; A.current = null
    if (!a.s) { setRubbed(null); if (a.ch) put(a.g.i, a.now!); return }
    setLive(null); const s = a.s; if (e.type === 'pointercancel' && s.p.length < 8) return
    if ((s.k || s.t === 'ul') && Math.hypot(s.p[2] - s.p[0], s.p[3] - s.p[1]) < 8 / a.g.f) { if (s.k) toast('Drag to draw the shape'); return }
    put(a.g.i, [...a.was, s]); if (s.k) pref({ shape: '' })
    const b = box(s); last.current = { i: a.g.i, y: b[1] }
    const S = sc.current!, y = a.g.top + (b[3] + D.y0) * a.g.f - S.scrollTop; if (y > S.clientHeight * .8) tm.current = window.setTimeout(() => { if (!A.current && !pan.current) by(S.clientHeight * .42) }, 800) // the writing goes down: the pages follow
  }
  const key = (e: React.KeyboardEvent) => { const S = sc.current!, d = ({ ArrowDown: 60, ArrowUp: -60, PageDown: S.clientHeight * .8, PageUp: -S.clientHeight * .8 } as Record<string, number>)[e.key]
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const p = here(true); done(p.i, p.y) } else if (d) { e.preventDefault(); by(d) } }
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key !== 'Escape' || e.defaultPrevented) return; e.preventDefault(); e.stopPropagation(); const p = here(true); done(p.i, p.y) }; addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true) }) // eslint-disable-line react-hooks/exhaustive-deps
  // the bar at the side: drag it to go far
  const kb = useRef<{ y: number; t: number } | null>(null)

  // ---- what a page shows: its ruled lines, and the marks in the part of it that is open
  const paint = (s: Mark) => { const c = color(s, theme), fill = !!s.q && !s.k; return <path key={s.i} d={path(s)} fill={fill ? c : 'none'} stroke={fill ? 'none' : c} strokeWidth={s.w} strokeLinecap={s.b ? 'butt' : 'round'} strokeLinejoin="round" opacity={s.o ? .5 : undefined} /> }
  const page = (g: G) => {
    const L0 = rubbed?.i === g.i ? rubbed.L : rec.ink[g.i] ?? [], L = live?.i === g.i ? [...L0, live.s] : L0, inA = L.filter(s => { const b = box(s); return !(b[2] < g.A[0] || b[0] > g.A[0] + g.w) })
    let sp = 26; while (sp * g.f > 112) sp /= 2; while (sp * g.f < 46) sp *= 2
    let d = ''; for (let y = sp; y < D.H; y += sp) d += `M${g.A[0]} ${y - D.y0}h${g.w}`
    const under = inA.filter(s => s.t === 'md' || (s.t === 'hl' && !s.o)), over = inA.filter(s => s.t !== 'md' && !(s.t === 'hl' && !s.o))
    return <svg aria-hidden="true" viewBox={`${g.A[0]} ${-D.y0} ${g.w} ${D.H}`} style={{ height: g.h }} className="block w-full touch-none">
      <path d={d} fill="none" stroke="color-mix(in srgb, var(--ink) 18%, transparent)" strokeWidth={1.2 / g.f} />
      {under.map(s => s.t === 'md' ? <rect key={s.i} x={s.p[0]} y={s.p[1]} width={s.u} height={s.h} rx={4} fill="var(--chip)" transform={s.a ? `rotate(${s.a} ${s.p[0]} ${s.p[1]})` : undefined} /> : paint(s))}
      {over.map(s => s.t === 'tx' ? <text key={s.i} fill={color(s, theme)} style={{ font: `450 ${s.w}px Inter, sans-serif` }} transform={s.a ? `rotate(${s.a} ${s.p[0]} ${s.p[1]})` : undefined}>{(s.m ?? '').split('\n').map((t, n) => <tspan key={n} x={s.p[0]} y={s.p[1] + s.w * (1.02 + 1.34 * n)}>{t}</tspan>)}</text> : paint(s))}
    </svg>
  }
  const pad = edge === 'b' ? 'pb-[calc(84px+env(safe-area-inset-bottom))]' : short ? '' : edge === 'l' ? 'pl-[86px]' : edge === 'r' ? 'pr-[86px]' : ''
  const tb = 'grid h-[44px] w-[46px] flex-none place-items-center rounded-[22px] bg-chip text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent'
  let n = 0
  return (
    <div role="dialog" aria-label="Write big" onContextMenu={e => e.preventDefault()} className={`absolute inset-0 z-[3] box-border flex touch-none flex-col overscroll-none bg-[color-mix(in_srgb,var(--ink)_9%,var(--bg))] font-sans text-ink ${pad}`}>
      <div className={`flex flex-none items-center gap-[7px] bg-surface pt-[calc(6px+env(safe-area-inset-top))] pr-[10px] pb-[6px] pl-[16px] shadow-[0_1px_8px_rgba(0,0,0,.08)] ${edge === 't' ? 'mb-[92px]' : 'mb-[10px]'}`}>
        <h2 className="flex-1 font-serif text-[1.125rem] font-semibold">Write big</h2>
        {!mid && D.L > 0 && D.R > 0 && <button type="button" className={tb} aria-label="The other margin" onClick={() => { const p = here(); setLf(v => !v); went.current = false; requestAnimationFrame(() => { to(p); see() }) }}><Ic d="M12 4v16|M8 8l-4 4 4 4|M16 8l4 4-4 4" /></button>}
        <button type="button" className={tb} aria-label="Smaller" onClick={() => { const p = here(), Ar = area(p.i); pref({ bf: 0 }); smaller(p.i, Ar[0] + 2, Math.max(8 - D.y0, Math.min(D.H - D.y0 - 50, p.y))) }}><Ic d="M20 10h-6V4|M4 14h6v6|M14 10l7-7|M10 14l-7 7" /></button>
        <button type="button" className="h-[44px] flex-none rounded-[22px] bg-primary px-[18px] text-[.96875rem] font-semibold text-on-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent" onClick={() => { const p = here(true); done(p.i, p.y) }}>Done</button>
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div aria-live="off" className="mx-[10px] mb-[8px] flex-none rounded-[14px] bg-surface px-[14px] py-[8px] font-serif text-[.90625rem] leading-[1.45] text-ink"><span className="line-clamp-3">{verse[0] && <b className="mr-[8px] font-sans text-[max(11px,.78125rem)] font-semibold text-muted">{verse[0]}</b>}{verse[1]}</span></div>
        <div className="relative mx-[10px] mb-[10px] min-h-0 min-w-0 flex-1 cursor-crosshair overflow-hidden rounded-[16px] bg-surface">
          <div ref={sc} tabIndex={0} aria-label="Write here. One finger writes, two fingers scroll" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onScroll={see} onKeyDown={key}
            className="absolute inset-0 touch-none overflow-x-hidden overflow-y-auto outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {w > 0 && gs.map(g => { const bl = !!rec.bl[g.i]; if (!bl) n++; return <div key={g.i}><p className="h-[30px] bg-[color-mix(in_srgb,var(--ink)_6%,var(--surface))] px-[14px] text-[max(11px,.78125rem)] leading-[30px] font-medium text-muted">{bl ? 'Blank page' : 'Page ' + n}</p>{page(g)}</div> })}
          </div>
          <div ref={bar} aria-hidden="true" className="absolute inset-y-0 right-0 w-[26px] cursor-grab touch-none"
            onPointerDown={e => { e.preventDefault(); kb.current = { y: e.clientY, t: sc.current!.scrollTop }; e.currentTarget.setPointerCapture(e.pointerId) }}
            onPointerMove={e => { const k = kb.current; if (!k) return; const S = sc.current!, H = S.clientHeight, h = (bar.current!.firstElementChild as HTMLElement).offsetHeight; S.scrollTop = k.t + (e.clientY - k.y) * (S.scrollHeight - H) / Math.max(1, H - h) }}
            onPointerUp={() => { kb.current = null }} onPointerCancel={() => { kb.current = null }}><i className="absolute right-[5px] w-[6px] rounded-[3px] bg-[color-mix(in_srgb,var(--ink)_42%,transparent)]" /></div>
        </div>
      </div>
    </div>
  )
}
