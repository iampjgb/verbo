import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { hap } from '../../ui/hap'
import { calm } from '../../ui/move'
import type { Work } from '../Book'
import { safe } from '../html'
import { called, findPage, glimpse, lens } from './measure'

// The page slider of a book (scrStart to scrJump in app.js): three small pages show where the thumb is, and letting go opens the one in the middle.
// The first page catches the thumb again, and there nothing changes
export type Pages = { now: number; all: number; per: number } // per: pages in a letter
type Drag = { from: number; page: number; was: number; top: number; bottom: number; W: number; H: number; room: number; wide: number; ground: CSSProperties; P: Pages }
const at = (page: number, all: number) => (page - 1) / Math.max(1, all - 1), along = (x: number) => `calc(22px + (100% - 44px) * ${x.toFixed(4)})`

export function useSlider({ on, work, P, sc, page, jump, sliding }: { on: boolean; work: Work; P: Pages | null; sc: RefObject<HTMLElement | null>; page: RefObject<HTMLElement | null>; jump: (page: number, back: boolean) => void; sliding: (x: boolean) => void }): { bar: ReactNode; over: ReactNode } {
  const inp = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null), [d, setD] = useState<Drag | null>(null), g = useRef<Drag | null>(null), [show, setShow] = useState<'' | 'on' | 'gone' | 'go'>(''), key = useRef(0), dot = useRef<HTMLElement>(null), t = useRef(0), hold = useRef(0)
  const all = d?.P.all ?? P?.all ?? 1, fill = (v: number) => inp.current?.style.setProperty('--pf', (v / Math.max(1, +inp.current.max)).toFixed(5))
  useLayoutEffect(() => { if (!inp.current || !P || g.current || performance.now() < hold.current) return; inp.current.value = String(P.now - 1); fill(P.now - 1) }, [P])
  useEffect(() => () => clearTimeout(t.current), [])
  const say = (p: number) => `Page ${p.toLocaleString('en-US')} of ${all.toLocaleString('en-US')}`, name = (p: number, per: number) => called(work, findPage(work, p, per).sec)
  const start = () => {
    const s = sc.current, el = page.current, b = box.current; if (g.current || !s || !el || !b || !P) return
    clearTimeout(t.current); const r = el.getBoundingClientRect(), hd = el.querySelector('header')!.getBoundingClientRect(), c = getComputedStyle(s), top = hd.bottom - r.top, bottom = r.bottom - b.getBoundingClientRect().top
    g.current = { from: P.now, page: P.now, was: P.now, top, bottom, W: s.clientWidth, H: s.clientHeight, wide: el.clientWidth, room: r.height - top - bottom, ground: { fontFamily: c.fontFamily, fontSize: c.fontSize, lineHeight: c.lineHeight }, P }
    setD(g.current); setShow('on'); sliding(true)
  }
  const move = () => {
    const e = inp.current!; let p = +e.value + 1
    if (!g.current && Date.now() - key.current > 800) start()
    const m = g.current
    if (m) {
      const near = Math.max(1, 8 * (m.P.all - 1) / Math.max(40, e.getBoundingClientRect().width - 44)); if (Math.abs(p - m.from) <= near && p !== m.from) { p = m.from; e.value = String(p - 1) }
      if (p !== m.page) {
        if (p === m.from) { hap('snap'); if (!calm()) dot.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.7)' }, { transform: 'scale(1)' }], { duration: 160 }) } else if (name(p, m.P.per) !== name(m.page, m.P.per)) hap()
        g.current = { ...m, was: m.page, page: p }; setD(g.current)
      }
    }
    fill(p - 1)
  }
  const end = (drop: boolean) => {
    const m = g.current, e = inp.current!; if (!m) return
    g.current = null; const p = +e.value + 1, back = drop || p === m.from
    if (back && p !== m.from) { // the thumb goes back where it was
      const a = +e.value, z = m.from - 1, t0 = performance.now(); hold.current = t0 + 260
      const step = (t: number) => { const k = calm() ? 1 : Math.min(1, Math.max(0, t - t0) / 180), v = Math.round(a + (z - a) * (1 - (1 - k) ** 3)); e.value = String(v); fill(v); if (k < 1) requestAnimationFrame(step) }; step(t0)
    }
    setShow(back ? 'gone' : 'go'); sliding(false); if (!back) { hap('jump'); jump(p, true) }
    t.current = window.setTimeout(() => { if (!g.current) { setD(null); setShow('') } }, 260)
  }
  const keyed = () => { if (g.current) end(false); else if (Date.now() - key.current < 800) { const p = +inp.current!.value + 1; if (P && p !== P.now) jump(p, false) } }
  // React has no event of its own for letting a slider go
  const last = useRef(keyed); last.current = keyed
  useEffect(() => { const e = inp.current!, f = () => last.current(); e.addEventListener('change', f); return () => e.removeEventListener('change', f) }, [])
  const ticks = lens(work).cum, every = Math.max(1, Math.ceil(ticks.length / 60)), spots = !P ? [] : ticks.flatMap((c, k) => { const p = Math.round(c * P.per) + 1; return k && !((k - 1) % every) && p > 1 && p <= P.all ? [at(p, P.all)] : [] })
  const shown = d?.page ?? P?.now ?? 1
  const bar = (
    <div ref={box} data-slider className={`absolute inset-x-0 bottom-full z-3 h-[44px] bg-bg px-[20px] shadow-[0_-8px_18px_rgba(0,0,0,.08)] ${on ? '' : 'pointer-events-none invisible opacity-0'} ${show === 'on' ? 'held' : ''}`}>
      <div className="relative h-full">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${show === 'on' ? '' : 'opacity-0'}`}>{spots.map((x, i) => <i key={i} style={{ left: along(x) }} className="absolute top-[16px] -ml-px h-[12px] w-[2px] rounded-[1px] bg-muted opacity-45" />)}</div>
        <input ref={inp} type="range" min={0} max={Math.max(1, all - 1)} step={1} defaultValue={0} aria-label="Go to page" aria-valuetext={P ? `${say(shown)}, ${name(shown, P.per)}` : undefined} className="pager absolute inset-0"
          onPointerDown={start} onTouchStart={start} onInput={move} onKeyDown={() => { key.current = Date.now() }} onPointerUp={() => end(false)} onTouchEnd={() => end(false)} onPointerCancel={() => end(true)} onTouchCancel={() => end(true)} onBlur={() => end(true)} />
        {d && show === 'on' && <i ref={dot} aria-hidden="true" style={{ left: along(at(d.from, d.P.all)) }} className="pointer-events-none absolute top-[17px] -ml-[5px] h-[10px] w-[10px] rounded-full border-2 border-primary bg-bg" />}
      </div>
    </div>
  )
  return { bar, over: d && d.room >= 170 ? <Glance d={d} work={work} show={show} name={name(d.page, d.P.per)} say={say(d.page)} /> : null }
}

function Glance({ d, work, show, name, say }: { d: Drag; work: Work; show: string; name: string; say: string }) {
  const row = useRef<HTMLDivElement>(null), line = useRef<HTMLSpanElement>(null), was = useRef(name), [up, setUp] = useState(false)
  const w = Math.max(110, Math.min(d.wide * .66, (d.room - 118) * d.W / d.H)), k = w / d.W, h = d.H * k, mid = d.wide / 2, on = up && show === 'on'
  useEffect(() => { const f = requestAnimationFrame(() => setUp(true)); return () => cancelAnimationFrame(f) }, [])
  useLayoutEffect(() => {
    const dir = Math.sign(d.page - d.was); if (!dir || calm()) return
    if (Math.abs(d.page - d.was) > 3) row.current!.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' }); else row.current!.animate([{ transform: `translateX(${dir * 40}px)`, opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 160, easing: 'cubic-bezier(.32,.72,0,1)' })
    if (was.current !== name) line.current!.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 160 }); was.current = name
  }, [d.page])
  return (
    <div aria-hidden="true" data-glance style={{ top: d.top, bottom: d.bottom }} className={`absolute inset-x-0 z-6 flex flex-col items-center justify-center overflow-hidden bg-bg transition-opacity duration-160 motion-reduce:transition-none ${on ? '' : 'pointer-events-none opacity-0'}`}>
      <div className="mb-[10px] inline-flex min-h-[30px] flex-none items-center rounded-full border border-line bg-surface px-[12px] text-[max(11px,.78125rem)] font-semibold text-muted">Started on page {d.from.toLocaleString('en-US')}</div>
      <div ref={row} style={{ width: d.wide, height: h, transform: on ? undefined : show === 'go' ? 'scale(1.04)' : 'translateY(12px) scale(.94)' }} className="relative flex-none transition-transform duration-160 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none">
        {[-1, 0, 1].map(o => <Small key={o} work={work} page={d.page + o} d={d} k={k} style={{ width: w, height: h, left: mid - w / 2 + o * (w + 12) }} side={!!o} />)}
      </div>
      <div className="mt-[14px] min-h-[44px] flex-none text-center"><b className="block text-[1rem] font-semibold">{say}</b><span ref={line} className="mt-[2px] block text-[.8125rem] text-muted">{name}</span></div>
    </div>
  )
}
const sign = (d: string) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const SIGN: Record<string, string> = { Picture: sign('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/>'), Table: sign('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M3 14.5h18M9 5v14"/>') }
// one page as a small picture
function Small({ work, page, d, k, style, side }: { work: Work; page: number; d: Drag; k: number; style: CSSProperties; side: boolean }) {
  const ref = useRef<HTMLDivElement>(null), g = glimpse(work, page, d.P.per), html = g?.html ?? ''
  useLayoutEffect(() => {
    const e = ref.current; if (!e) return
    const r = (work.safe ?? safe)(html); r.querySelectorAll('.blank').forEach(x => x.insertAdjacentHTML('afterbegin', SIGN[x.textContent!] ?? '')); r.querySelectorAll('[href]').forEach(x => x.removeAttribute('href')); e.replaceChildren(...r.childNodes)
  }, [html, work])
  return <div style={style} className={`absolute top-0 overflow-hidden rounded-[10px] border border-line bg-bg shadow-[0_6px_22px_rgba(0,0,0,.18)] ${side ? 'opacity-50' : ''} ${g ? '' : 'invisible'}`}>
    <div ref={ref} style={{ width: d.W, height: d.H, transform: `scale(${k})`, ...d.ground }} className="uhtml small absolute top-0 left-0 origin-top-left overflow-hidden px-[22px] py-[18px] text-left text-ink" /></div>
}
