import { useEffect, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import { file, type Pdf } from './db'
import type { Doc } from './pdf'

// The pages of a PDF as they are. Only the pages near the screen are drawn; the rest keep their place (pdfMount in app.js)
const MOST = 960 // on a wide screen a page doesn't grow without end; zoom does the rest
export function Pages({ id, pdf, start, at }: { id: string; pdf: Pdf; start: number; at: (page: number) => void }) {
  const box = useRef<HTMLDivElement>(null), inn = useRef<HTMLDivElement>(null), zoom = useRef<(z: number, x?: number, y?: number) => void>(() => {}), z = useRef(1), [cur, setCur] = useState(start), [zoomed, setZoomed] = useState(1), tell = useRef(at)
  tell.current = at
  useEffect(() => {
    const el = box.current!, I = inn.current!, pg = [...I.children] as HTMLElement[], live = new Map<number, number>(); let doc: Doc | null = null, dead = false, raf = 0, idle = 0, now = start
    const clear = (d: HTMLElement) => { const c = d.firstChild as HTMLCanvasElement | null; if (c) { c.width = c.height = 0; c.remove() } }
    const draw = async (n: number) => {
      if (!doc || dead) return
      const d = pg[n - 1], dpr = Math.min(3, devicePixelRatio || 1), h = (px: number) => px / pdf.rat[n - 1]; let px = d.clientWidth * dpr
      if (px * h(px) > 9e6) px *= Math.sqrt(9e6 / (px * h(px)))
      px = Math.round(px)
      if (!px || live.get(n) === px) return
      live.set(n, px)
      try {
        const p = await doc.getPage(n), v0 = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: px / v0.width }), c = document.createElement('canvas'); c.width = px; c.height = Math.round(v.height)
        await p.render({ canvas: c, canvasContext: c.getContext('2d'), viewport: v, background: '#fff' }).promise
        if (dead || live.get(n) !== px) { c.width = c.height = 0; return }
        clear(d); d.append(c)
      } catch { if (live.get(n) === px) live.set(n, 0) }
    }
    const io = new IntersectionObserver(es => { for (const e of es) { const n = pg.indexOf(e.target as HTMLElement) + 1; if (e.isIntersecting) { live.set(n, live.get(n) ?? 0); void draw(n) } else { live.delete(n); clear(e.target as HTMLElement) } } }, { root: el, rootMargin: '90% 0px' })
    pg.forEach(d => io.observe(d))
    const foot = () => { const mid = el.scrollTop + el.clientHeight * .4; let lo = 0, hi = pg.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (pg[m].offsetTop <= mid) lo = m; else hi = m - 1 } if (lo + 1 === now) return; now = lo + 1; setCur(now); clearTimeout(idle); idle = window.setTimeout(() => tell.current(now), 500) }
    const set = (to: number, cx?: number, cy?: number, moving = false) => {
      to = Math.max(1, Math.min(4, to)); const r = el.getBoundingClientRect(), x = (cx ?? r.left + r.width / 2) - r.left, y = (cy ?? r.top + r.height / 2) - r.top, k = to / z.current
      if (Math.abs(k - 1) > .001) { const l = el.scrollLeft, t = el.scrollTop; z.current = to; I.style.width = `calc(min(100%, ${MOST}px) * ${to})`; el.scrollLeft = (l + x) * k - x; el.scrollTop = (t + y) * k - y }
      if (!moving) { setZoomed(to); for (const n of live.keys()) void draw(n); foot() }
    }
    zoom.current = set
    let g: { d: number; z: number; x: number; y: number } | null = null, tap = 0
    const dist = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
    const down = (e: TouchEvent) => { if (e.touches.length === 2) g = { d: dist(e.touches), z: z.current, x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2 } }
    const move = (e: TouchEvent) => { if (g && e.touches.length === 2) { e.preventDefault(); set(g.z * dist(e.touches) / g.d, g.x, g.y, true) } }, up = (e: TouchEvent) => { if (g && e.touches.length < 2) { g = null; set(z.current) } }
    const click = (e: MouseEvent) => { if (e.timeStamp - tap < 320) { set(z.current > 1.05 ? 1 : 2, e.clientX, e.clientY); tap = 0 } else tap = e.timeStamp }
    const scroll = () => { raf ||= requestAnimationFrame(() => { raf = 0; foot() }) }
    el.addEventListener('scroll', scroll, { passive: true }); el.addEventListener('touchstart', down, { passive: true }); el.addEventListener('touchmove', move, { passive: false }); el.addEventListener('touchend', up); el.addEventListener('click', click)
    const w = new ResizeObserver(() => { for (const n of live.keys()) void draw(n) }); w.observe(el)
    el.scrollTop = Math.max(0, (pg[start - 1]?.offsetTop ?? 8) - 8); tell.current(start)
    void (async () => {
      const b = await file(id); if (!b) throw new Error('gone')
      const d = await (await import('./pdf')).openPdf(b); if (dead) return void d.loadingTask.destroy()
      doc = d; for (const n of live.keys()) void draw(n)
    })().catch(() => { if (!dead) toast(navigator.onLine === false ? 'The PDF reader isn’t saved on this phone yet. Connect to the internet once.' : 'These pages could not be drawn. Try Text.') })
    return () => { dead = true; io.disconnect(); w.disconnect(); clearTimeout(idle); cancelAnimationFrame(raf); el.removeEventListener('scroll', scroll); el.removeEventListener('touchstart', down); el.removeEventListener('touchmove', move); el.removeEventListener('touchend', up); el.removeEventListener('click', click); pg.forEach(clear); void doc?.loadingTask.destroy() }
  }, [id, pdf, start])
  const n = pdf.n.toLocaleString('en-US')
  return <>
    <div ref={box} tabIndex={0} role="region" aria-label="Pages of the PDF" className="relative min-h-0 flex-1 touch-pan-x touch-pan-y overflow-auto bg-chip p-2">
      <div ref={inn} className="mx-auto" style={{ width: `min(100%, ${MOST}px)` }}>{pdf.rat.map((r, i) => <div key={i} role="img" aria-label={`Page ${i + 1}`} className="pdfp" style={{ aspectRatio: r }} />)}</div>
    </div>
    <footer className="relative flex flex-none items-center justify-between bg-surface px-3 pb-[env(safe-area-inset-bottom)] text-[.8125rem] text-muted">
      <i aria-hidden="true" className="absolute top-0 left-0 h-0.5 bg-primary" style={{ width: `${cur / pdf.n * 100}%` }} />
      <button type="button" className="icb" aria-label="Zoom out" disabled={zoomed <= 1} onClick={() => zoom.current(z.current / 1.4)}><Icon n="minus" /></button><p role="status">Page {cur.toLocaleString('en-US')} of {n}</p><button type="button" className="icb" aria-label="Zoom in" disabled={zoomed >= 4} onClick={() => zoom.current(z.current * 1.4)}><Icon n="plus" /></button>
    </footer>
  </>
}
