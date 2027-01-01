import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as PE, type ReactNode } from 'react'
import { BOOKS, CHAPTERS, VERSIONS, bookName, chapterAt, label, textFile, type Heads, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { put, useStore } from '../lib/store'
import { file } from '../notes/db'
import { SHAPES as SHP } from '../ink/tools'
import { FONTS as FACES } from '../read/Chapter'
import { titleFile } from '../read/rows'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { BASE, CH, CW, circled, EMOJI, FONTS, GAP, LIGHTS, NAMES, PENS, PH, TW, WIDTHS, box, color, fileId, inside, key, lay, look, marks, newId, path, rub, token, xf, type Blank, type Line, type Look, type Mark, type Rec } from './core'
import { useGrain } from './grain'
import { Wb } from './Wb'
import { Big, type BigAt } from './Big'
import { Full, type FullAt } from './Full'
import { keys, prefs, ptOf, putFile, pw, read, save, setPrefs, type MbPrefs } from './db'

// Margin Bible: the chapter as a fixed page to write on, in the live app's own records. One chapter, one version, its pages in a column.
// at: the record and the place to open, from margin/<key>@<page>,<y> (pencils in Read, the Journal and Search open it so)
type Tool = MbPrefs['tool']
type Step = { i: number; a: Mark[]; b: Mark[] } | { pg: 1 | -1; i: number; z: Blank; ink: Mark[] }
type Sel = { i: number; ids: string[] }
type D = ReturnType<typeof dims>
const Ic = ({ d, z = 24 }: { d: string; z?: number }) => <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.split('|').map((x, i) => <path key={i} d={x} />)}</svg>
const hitBox = (s: Mark, x: number, y: number, pad: number) => s.t === 'tx' || s.t === 'md' ? inside(s, x, y, pad) : (() => { const q = box(s); return x >= q[0] - pad && x <= q[2] + pad && y >= q[1] - pad && y <= q[3] + pad })()

// the size of the paper, and where the text sits on it: a margin is as wide as chosen, and never narrower than the marks already in it
export function dims(rec: Rec, P: MbPrefs, mid: boolean) {
  if (mid) { const M = rec.m || 96, X1 = CW + GAP, X2 = X1 + M + GAP; return { L: 0, R: 0, M, X1, X2, x0: 18, y0: 24, W: X2 + CW + 36, H: CH + 62 } }
  let l = 0, r = 0
  rec.ink.forEach(Pg => Pg.forEach(s => { const b = box(s); if (b[0] < -GAP) l = Math.max(l, -b[0] - GAP); if (b[2] > TW + GAP) r = Math.max(r, b[2] - TW - GAP) }))
  const s = P.side, ml = P.ml ?? P.mw, mr = P.mr ?? P.mw
  const L = s !== 'right' ? Math.max(ml, l) : l > 8 ? Math.max(ml, l) : 0, R = s !== 'left' ? Math.max(mr, r) : r > 8 ? Math.max(mr, r) : 0
  const x0 = L ? L + GAP : 18
  return { L, R, M: 0, X1: 0, X2: 0, x0, y0: 24, W: x0 + TW + (R ? GAP + R : 18), H: PH + 62 }
}
// a free place in the margin of a page, near the top of what is on the screen: for a typed note, an emoji, a picture or a file
function spot(D: D, top: number, u: number) {
  const y = Math.max(4, Math.min(D.H - D.y0 - 80, top))
  if (D.M) return { x: D.X1 + 4, y, u: Math.min(u, D.M - 8) }
  if (D.R) return { x: TW + GAP + 6, y, u: Math.min(u, D.R - 12) }
  if (D.L) return { x: -D.L - GAP + 6, y, u: Math.min(u, D.L - 12) }
  return { x: 8, y, u }
}

export default function Margin({ back, at: open0 = '' }: { back: () => void; at?: string }) {
  const place = useStore('prefs'), at = useStore('place'), theme = place.theme
  // opened at a record: its version and chapter, and that copy of it
  const [want0] = useState(() => { const m = /^(mb\/([A-Z]{3})\/([^/]+)\/(\d+)\/(\d+))(?:@(\d+),(-?[\d.]+))?$/.exec(open0); return m ? { key: m[1], ver: m[2], b: +m[4], c: +m[5], i: m[6] ? +m[6] : null, y: m[7] ? +m[7] : 0 } : null })
  const [P, setP] = useState<MbPrefs>(() => want0 ? setPrefs({ ver: want0.ver }) : prefs())
  useLayoutEffect(() => { if (want0) put('place', { b: want0.b, c: want0.c, v: 1 }) }, [want0])
  const ver = (P.ver && P.ver !== 'GRK' ? P.ver : place.ver === 'GRK' ? 'BSB' : place.ver), { b, c } = at
  const T = useData<Text>(textFile(ver, b)), H = useData<Heads>(titleFile(ver)), A = T?.[c]
  const [rec0, setRec] = useState<Rec | null>(null), [k, setK] = useState(''), [forId, setFor] = useState(''), id = `${ver}/${b}/${c}`, [bad, setBad] = useState(false), [clean, setClean] = useState(false)
  const [sheet, setSheet] = useState<'' | 'set' | 'add' | 'shape' | 'emoji' | 'voice'>(''), [sel, setSel] = useState<Sel | null>(null), [edit, setEdit] = useState<{ i: number; s: Mark | null } | null>(null)
  const undo = useRef<Step[]>([]), redo = useRef<Step[]>([]), [, bump] = useState(0)
  const [big, setBig] = useState<BigAt | null>(null), [full, setFull] = useState<FullAt | null>(null) // Write big (Big.tsx), and full height (Full.tsx)
  const rec = rec0 && forId === id ? rec0 : null // never the last chapter's page under this chapter's name
  const recRef = useRef<Rec | null>(null), kRef = useRef(''), dirty = useRef(false), timer = useRef(0)
  const flush = useCallback(async () => {
    clearTimeout(timer.current); if (!dirty.current || !recRef.current || !kRef.current) return
    dirty.current = false
    try { await save(kRef.current, recRef.current) } catch { dirty.current = true; toast('Not saved. Your phone may be full.', { label: 'Try again', go: () => void flush() }) }
  }, [])
  const later = () => { dirty.current = true; clearTimeout(timer.current); timer.current = window.setTimeout(() => void flush(), 450) }
  const setR = (n: Rec) => { recRef.current = n; setRec(n) }
  // a chapter keeps the margin it was written with (sd); a new choice here becomes its margin
  const pref = (o: Partial<MbPrefs>) => { const n = setPrefs(o); setP(n); const r = recRef.current; if (r && ('side' in o || 'mw' in o) && o.side !== 'mid') { setR({ ...r, sd: { s: n.side, l: n.ml ?? n.mw, r: n.mr ?? n.mw } }); if (marks(r)) later() } }
  const mid = k ? k.split('/')[2][0] === 'c' : P.side === 'mid'

  // the chapter: the copy asked for, else the one with marks that was written in last, else a fresh page in the look chosen now
  const want = token({ f: P.f, fs: P.fs, lh: P.ls }, P.side === 'mid')
  useEffect(() => { const f = () => void flush(); addEventListener('pagehide', f); return () => { removeEventListener('pagehide', f); void flush() } }, [flush])
  useEffect(() => {
    let off = false
    void (async () => {
      await flush(); setBad(false); setSel(null)
      try {
        const bi = b, mine = (await keys()).filter(q => { const x = q.split('/'); return x[1] === ver && +x[3] === bi && +x[4] === c })
        const w = want0 && want0.ver === ver && want0.b === b && want0.c === c ? want0.key : ''
        let best: [string, Rec] | null = null
        for (const q of mine) { const r = await read(q); if (!r) continue; if (q === w) { best = [q, r]; break } if (marks(r) && (!best || r.at > best[1].at)) best = [q, r] }
        if (off) return
        undo.current = []; redo.current = []
        if (best) { setR(best[1]); kRef.current = best[0]; setK(best[0]); setFor(`${ver}/${bi}/${c}`); return }
        const hf = titleFile(ver)
        if (!A || (hf && !H && !isBad(hf))) { recRef.current = null; kRef.current = ''; setRec(null); setK(''); return } // the headings too, so the page is laid out once
        const tk = want, L = look(tk), heads: Record<number, string[]> = {}
        for (const [v, t, z] of H?.[BOOKS[b][0]]?.[c] ?? []) if (!z) (heads[v] ??= []).push(t)
        const lines = lay(`${bookName(b, ver)} ${c}`, A, heads, L, L.mid)
        setR({ v: 1, sd: { s: P.side, l: P.ml ?? P.mw, r: P.mr ?? P.mw }, ...(L.mid ? { m: 96 } : {}), lines, ink: lines.map(() => []), bl: lines.map(() => 0), gone: {}, at: 0 })
        kRef.current = key(ver, tk, b, c); setK(kRef.current); setFor(`${ver}/${b}/${c}`)
      } catch { if (!off) setBad(true) }
    })()
    return () => { off = true }
  }, [ver, b, c, A, H, want, flush]) // eslint-disable-line react-hooks/exhaustive-deps

  const change = (i: number, a: Mark[], z: Mark[]) => {
    const r = recRef.current; if (!r) return
    const now = new Set(z.map(s => s.i)), gone = { ...r.gone }; a.forEach(s => { if (!now.has(s.i)) gone[s.i] = 1 }); z.forEach(s => { delete gone[s.i] })
    setR({ ...r, gone, ink: r.ink.map((Pg, j) => j === i ? z : Pg), sd: r.sd ?? { s: P.side, l: P.ml ?? P.mw, r: P.mr ?? P.mw } }); later()
  }
  // a blank page after page i, or that page taken away again
  const page = (add: boolean, i: number, z: Blank, ink: Mark[]) => {
    const r = recRef.current; if (!r) return
    const L = r.lines.slice(), I = r.ink.slice(), B = r.bl.slice(), gone = { ...r.gone }
    if (add) { L.splice(i, 0, []); I.splice(i, 0, ink); B.splice(i, 0, z); delete gone[z.i]; ink.forEach(s => { delete gone[s.i] }) }
    else { L.splice(i, 1); I.splice(i, 1); B.splice(i, 1); gone[z.i] = 1; ink.forEach(s => { gone[s.i] = 1 }) }
    setR({ ...r, lines: L, ink: I, bl: B, gone }); later()
  }
  const did = (s: Step) => { undo.current.push(s); redo.current = []; bump(x => x + 1) }
  const put1 = (i: number, z: Mark[]) => { const a = recRef.current?.ink[i] ?? []; did({ i, a, b: z }); change(i, a, z); setClean(false) }
  const stepBack = (d: -1 | 1) => {
    const F = d < 0 ? undo.current : redo.current, To = d < 0 ? redo.current : undo.current, x = F.pop(); if (!x) return; To.push(x); setSel(null)
    if ('pg' in x) page(d < 0 ? x.pg < 0 : x.pg > 0, x.i, x.z, x.ink); else change(x.i, d < 0 ? x.b : x.a, d < 0 ? x.a : x.b)
    setClean(false); bump(v => v + 1)
  }

  // the size on the screen, and zoom: two fingers, Ctrl and the wheel, or the slider in Page and margins
  const view = useRef<HTMLDivElement>(null), [vw, setVw] = useState(390), [vh, setVh] = useState(800), [zoom, setZoom] = useState(1), zoomRef = useRef(1); zoomRef.current = zoom
  useLayoutEffect(() => { const v = view.current; if (!v) return; const f = () => { setVw(v.clientWidth); setVh(v.clientHeight + 56) }, o = new ResizeObserver(f); o.observe(v); f(); return () => o.disconnect() }, [])
  // a chapter opens with the margin it was written with
  const S = useMemo(() => rec?.sd && !mid ? { ...P, side: rec.sd.s, ml: rec.sd.l, mr: rec.sd.r } : P, [rec, P, mid]), L = look(k ? k.split('/')[2] : want)
  const Dm = useMemo(() => rec ? dims(rec, S, mid) : null, [rec, S, mid]), short = vh < 520 && vw >= 560, wide = vw >= 760 || short, edge = short ? P.dks ?? (P.lefty ? 'l' : 'r') : !wide ? 'b' : P.dk ?? 'b'
  // as the live app's fit(): the bar at a side takes its room, and with room two pages stand side by side
  const cols = wide && rec && rec.lines.length > 1 && (vw >= 1000 || short) ? 2 : 1, av = vw - (wide && (edge === 'l' || edge === 'r') ? 86 : 0) - (wide ? 40 : 16)
  const K0 = Dm ? Math.min(wide ? 1.75 : 1.6, (av - (wide ? 18 : 12) * (cols - 1)) / (Dm.W * cols)) : 1, K = K0 * zoom
  const k0 = useRef(K0); k0.current = K0
  const zoomTo = useCallback((z: number, cx: number, cy: number) => {
    const v = view.current; if (!v) return; z = Math.max(.6, Math.min(5, z)); const r = v.getBoundingClientRect(), was = k0.current * zoomRef.current, fx = (v.scrollLeft + cx - r.left) / was, fy = (v.scrollTop + cy - r.top) / was
    zoomRef.current = z; setZoom(z); requestAnimationFrame(() => { v.scrollLeft = fx * k0.current * z - (cx - r.left); v.scrollTop = fy * k0.current * z - (cy - r.top) })
  }, [])
  useEffect(() => {
    const v = view.current; if (!v) return; let pin: { d: number; z: number } | null = null
    const two = (e: TouchEvent) => { const a = e.touches[0], q = e.touches[1]; return { d: Math.hypot(a.clientX - q.clientX, a.clientY - q.clientY) || 1, x: (a.clientX + q.clientX) / 2, y: (a.clientY + q.clientY) / 2 } }
    const ts = (e: TouchEvent) => { if (e.touches.length === 2) { if (e.cancelable) e.preventDefault(); pin = { d: two(e).d, z: zoomRef.current } } }
    const tm = (e: TouchEvent) => { if (!pin || e.touches.length < 2) return; if (e.cancelable) e.preventDefault(); const t = two(e); zoomTo(pin.z * t.d / pin.d, t.x, t.y) }
    const te = (e: TouchEvent) => { if (pin && e.touches.length < 2) { pin = null; if (Math.abs(zoomRef.current - 1) < .06) { zoomRef.current = 1; setZoom(1) } } }
    const wh = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); zoomTo(zoomRef.current * Math.exp(-e.deltaY / 300), e.clientX, e.clientY) }
    v.addEventListener('touchstart', ts, { passive: false }); v.addEventListener('touchmove', tm, { passive: false }); v.addEventListener('touchend', te); v.addEventListener('wheel', wh, { passive: false })
    return () => { v.removeEventListener('touchstart', ts); v.removeEventListener('touchmove', tm); v.removeEventListener('touchend', te); v.removeEventListener('wheel', wh) }
  }, [zoomTo])
  // the phone must never zoom the whole screen here: the tools would slide out of reach, and a turned phone keeps its zoom. Only the page zooms (the live app's wire)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const vp = document.querySelector<HTMLMetaElement>('meta[name="viewport"]'), was = vp?.content, lock = 'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover'
    if (vp) vp.content = lock
    const no = (e: Event) => { if (e.cancelable) e.preventDefault() }, many = (e: TouchEvent) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault() }, r = root.current
    const G = ['gesturestart', 'gesturechange', 'gestureend']; G.forEach(n => document.addEventListener(n, no, { passive: false }))
    r?.addEventListener('dblclick', no); r?.addEventListener('touchmove', many, { passive: false })
    let t = 0; const vv = window.visualViewport, fix = () => { if (!vp || !vv || vv.scale <= 1.02 || t) return; vp.content = lock.replace('maximum-scale=1,', 'maximum-scale=1.001,'); t = window.setTimeout(() => { t = 0; vp.content = lock }, 60) }
    vv?.addEventListener('resize', fix)
    return () => { if (vp && was != null) vp.content = was; G.forEach(n => document.removeEventListener(n, no)); r?.removeEventListener('dblclick', no); r?.removeEventListener('touchmove', many); vv?.removeEventListener('resize', fix); clearTimeout(t) }
  }, [])
  // opened at a place: that page and height come to the top, once
  const went = useRef(false)
  useLayoutEffect(() => { if (went.current || !rec || !Dm || !want0 || want0.i == null || k !== want0.key) return; went.current = true; const s = view.current?.querySelector<HTMLElement>(`section[data-page="${want0.i}"]`); if (s && view.current) view.current.scrollTop = s.offsetTop + (Dm.y0 + want0.y) * K - 60 })

  // the page most on the screen, and the height of the top of the screen on it
  const here = () => { const v = view.current; if (!v || !rec) return { i: 0, y: 20 }; const r = v.getBoundingClientRect(), m0 = r.top + r.height * .35; let best = 0, by = 20; v.querySelectorAll<HTMLElement>('section[data-page]').forEach(s => { const q = s.getBoundingClientRect(); if (q.top <= m0) { best = +s.dataset.page!; by = Math.max(20, (r.top + 40 - q.top) / K - (Dm?.y0 ?? 24)) } }); return { i: best, y: by } }
  const addMark = (s: Mark, i: number) => { const r = recRef.current; if (!r) return; put1(i, [...r.ink[i], s]); pref({ tool: 'sel' }); setSel({ i, ids: [s.i] }) }
  const place0 = (u: number) => { const h = here(); return { i: h.i, ...spot(Dm!, h.y, u) } }
  const addText = (m: string, w: number, sTo: Mark | null, i0: number) => {
    const r = recRef.current; if (!r) return
    if (sTo && i0 >= 0) { if (!m.trim()) { put1(i0, r.ink[i0].filter(z => z.i !== sTo.i)); setSel(null) } else put1(i0, r.ink[i0].map(z => z.i === sTo.i ? { ...z, m: m.slice(0, 4000), w } : z)); return }
    if (!m.trim()) return
    const q = place0(150); addMark({ i: newId(), t: 'tx', c: 'ink', w, p: [Math.round(q.x), Math.round(q.y)], m: m.slice(0, 4000), u: Math.max(20, Math.round(q.u)) }, q.i)
  }
  const addEmoji = (e: string) => { const w = 30, u = Math.round(w * 1.32), q = place0(u); addMark({ i: newId(), t: 'tx', c: 'ink', w, p: [Math.round(q.x + Math.max(0, Math.min(q.u - u, q.u / 2 - u / 2))), Math.round(q.y)], e: 1, m: e, u }, q.i) }
  const addFile = async (f: File, d: 'img' | 'aud' | 'doc', secs?: number) => {
    if (f.size > 40 * 1048576) { toast('This file is too big for the Margin Bible. Pick one under 40 MB.'); return }
    const id = fileId()
    try { await putFile(id, f) } catch { toast('Not saved. Your phone may be full.'); return }
    let ratio = 0; if (d === 'img') { try { const bm = await createImageBitmap(f); ratio = bm.height / bm.width; bm.close() } catch { ratio = .75 } }
    const q = place0(d === 'img' ? 160 : 150), u = Math.max(20, Math.round(q.u)), s: Mark = { i: newId(), t: 'md', c: 'ink', w: 1, p: [Math.round(q.x), Math.round(q.y)], d, f: id, u, h: d === 'img' ? Math.max(1, Math.round(u * ratio)) : 44, m: (f.name || (d === 'aud' ? 'Voice note' : 'File')).slice(0, 200) }
    if (secs != null) s.l = Math.round(secs)
    addMark(s, q.i)
  }
  // Write big: a pen in hand, and the box beside where the screen is (the live app's bigOpen)
  const openBig = () => { setSheet(''); if (!rec || !Dm) return; if (!/^(pen|hl|ul|er)$/.test(P.tool)) pref({ tool: ptOf(P, P.pn) }); setClean(false); setSel(null); const q = place0(32); if (P.bf) setFull({ i: q.i, y: q.y, lf: P.side === 'left' }); else setBig({ i: q.i, x: q.x, y: q.y }) }
  const openFull = (i: number, y: number, lf: boolean) => { setBig(null); pref({ bf: 1 }); if (!/^(pen|hl|ul|er)$/.test(P.tool)) pref({ tool: ptOf(P, P.pn) }); setFull({ i, y, lf }) }
  // Done in full height: the hand in use, and the page where the writing was on the screen
  const fullDone = (i: number, y: number) => { setFull(null); pref({ tool: 'hand' }); requestAnimationFrame(() => { const v = view.current, s = v?.querySelector<HTMLElement>(`section[data-page="${i}"]`); if (!v || !s || !Dm) return; const r = s.getBoundingClientRect(), q = v.getBoundingClientRect(), yy = r.top + (y + Dm.y0) * K; if (yy < q.top + 40 || yy > q.bottom - 160) v.scrollTop += yy - q.top - q.height * .35 }) }
  useEffect(() => { setBig(null); setFull(null) }, [id])
  const blank = () => { const r = recRef.current; if (!r) return; const i = here().i + 1, z: Blank = { i: newId(), p: P.bp }; did({ pg: 1, i, z, ink: [] }); page(true, i, z, []); setSheet(''); requestAnimationFrame(() => view.current?.querySelector(`section[data-page="${i}"]`)?.scrollIntoView({ block: 'start' })) }
  const unblank = (i: number) => { const r = recRef.current; if (!r) return; const z = r.bl[i]; if (!z) return; did({ pg: -1, i, z, ink: r.ink[i] }); page(false, i, z, r.ink[i]); setSel(null); toast('Blank page removed', { label: 'Undo', go: () => stepBack(-1) }) }

  const go = (d: -1 | 1) => { const i = chapterAt(b, c) + d, x = CHAPTERS[i]; if (!x) return; void flush(); put('place', { b: x.b, c: x.c, v: 1 }); view.current?.scrollTo({ top: 0 }) }
  const prev = CHAPTERS[chapterAt(b, c) - 1], next = CHAPTERS[chapterAt(b, c) + 1]
  // where the writing bar stands (Wb.tsx): the pages keep clear of it
  const clearPage = (() => { if (!rec || clean) return null; const h = here(), bl = rec.bl[h.i]; if (!rec.ink[h.i]?.length) return null; const no = rec.bl.slice(0, h.i + 1).filter(z => !z).length
    return { label: bl ? 'Clear the blank page' : rec.lines.length > 1 ? 'Clear page ' + no : 'Clear this page', go: () => { put1(h.i, []); setSel(null); toast('Page cleared', { label: 'Undo', go: () => stepBack(-1) }) } } })()
  const tool = P.tool, wait = !rec && (bad || !A), failed = !A && isBad(textFile(ver, b))
  const selMarks = sel && rec ? (rec.ink[sel.i] ?? []).filter(s => sel.ids.includes(s.i)) : []

  return (
    <div ref={root} role="dialog" aria-label="Margin Bible" className="fixed inset-0 z-70 overflow-hidden bg-[color-mix(in_srgb,var(--ink)_9%,var(--bg))] font-sans text-ink select-none">
      <div className="absolute inset-x-0 top-0 z-3 flex h-[calc(56px+env(safe-area-inset-top))] items-center gap-[6px] bg-surface pt-[env(safe-area-inset-top)] pr-[calc(10px+env(safe-area-inset-right))] pl-[calc(4px+env(safe-area-inset-left))] shadow-[0_1px_8px_rgba(0,0,0,.08)]">
        <button type="button" aria-label="Close Margin Bible" onClick={() => { void flush(); back() }} className="grid h-[44px] w-[44px] flex-none place-items-center rounded-[12px]"><Ic d="m15 6-6 6 6 6" z={22} /></button>
        <button type="button" onClick={() => setSheet('set')} aria-label={`${bookName(b, ver)} ${c}, ${ver}. Page and margins`} className="flex h-[44px] min-w-0 items-center gap-[5px] rounded-[22px] bg-chip px-[14px] font-serif text-[1rem] font-semibold whitespace-nowrap"><span className="min-w-0 overflow-hidden text-ellipsis">{bookName(b, ver)} {c}</span><b className="flex-none font-semibold">· {ver}</b></button>
        <span className="flex-1" />
        <div role="group" aria-label="View" className="flex flex-none rounded-[22px] bg-chip p-[3px]">
          {([['Clean', true], ['Marked', false]] as const).map(([t, v]) => <button key={t} type="button" aria-pressed={clean === v} onClick={() => { setClean(v); setSel(null) }} className={`min-h-[38px] rounded-[19px] px-[12px] text-[calc(13.5px*min(var(--ts),1.3))] font-semibold ${clean === v ? 'bg-raised text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}
        </div>
      </div>

      <div ref={view} tabIndex={0} role="region" aria-label="Page" className={`absolute left-[env(safe-area-inset-left)] right-[env(safe-area-inset-right)] top-[calc(56px+env(safe-area-inset-top))] bottom-0 overflow-auto overscroll-contain outline-none ${tool === 'hand' || clean || P.pen ? 'touch-pan-x touch-pan-y' : 'touch-none'}`}>
        {wait ? <div role="status" className="flex flex-col items-center gap-[14px] px-[24px] pt-[60px] text-center text-[.9375rem] text-muted">
          {bad ? 'Your marks could not be read, so this page is not open for writing. Close Margin Bible and try again.' : failed ? <>This chapter is not on this phone yet. Connect to the internet and try again.<button type="button" className="btn bg-surface text-ink shadow-1" onClick={() => retry(textFile(ver, b))}>Try again</button></> : 'Opening the chapter…'}
        </div> : rec && Dm && <div className={`mx-auto grid w-max min-w-full justify-center ${!wide ? 'gap-[12px] px-[8px] pt-[10px] pb-[180px]' : `gap-[18px] px-[20px] ${edge === 't' ? 'pt-[92px] pb-[60px]' : edge === 'b' ? 'pt-[18px] pb-[118px]' : edge === 'l' ? 'pt-[18px] pb-[60px] pl-[96px]' : 'pt-[18px] pb-[60px] pr-[96px]'}`}`} style={{ gridTemplateColumns: `repeat(${cols}, ${Dm.W * K}px)` }}>
          {rec.lines.map((lines, i) => { const bl = rec.bl[i]; return <Page key={bl ? bl.i : 'p' + i} i={i} n={rec.bl.slice(0, i + 1).filter(z => !z).length} lines={lines} ink={rec.ink[i]} blank={bl || null} all={rec.lines.length} D={Dm} K={K} P={P} L={L} mid={mid} ver={ver} b={b} c={c} A={A} theme={theme} clean={clean} tool={tool}
            sel={sel?.i === i ? sel.ids : null} pick={ids => setSel(ids.length ? { i, ids } : null)} done={z => put1(i, z)} unblank={() => unblank(i)} open={s => setEdit({ i, s })} penFound={() => { pref({ pen: 1 }); toast('Pencil found. Your finger now moves the page.') }} /> })}
          <nav aria-label="Chapters" className="col-span-full flex flex-wrap justify-center gap-[10px] py-[10px] [contain:inline-size]">
            {prev && <button type="button" className="btn min-h-[48px] bg-surface px-[20px] text-ink shadow-1" onClick={() => go(-1)}>Back to {bookName(prev.b, ver)} {prev.c}</button>}
            {next && <button type="button" className="btn min-h-[48px] bg-surface px-[20px] text-ink shadow-1" onClick={() => go(1)}>Next: {bookName(next.b, ver)} {next.c}</button>}
          </nav>
        </div>}
      </div>

      {sel && selMarks.length > 0 && rec ? <Chosen L={selMarks} edit={selMarks.length === 1 && selMarks[0].t === 'tx' && !selMarks[0].e ? () => setEdit({ i: sel.i, s: selMarks[0] }) : null}
        set={z => { const by = new Map(z.map(q => [q.i, q])); put1(sel.i, rec.ink[sel.i].map(s => by.get(s.i) ?? s)) }}
        drop={() => { const ids = new Set(sel.ids); put1(sel.i, rec.ink[sel.i].filter(s => !ids.has(s.i))); toast(sel.ids.length === 1 ? 'Removed' : `${sel.ids.length} marks removed`, { label: 'Undo', go: () => stepBack(-1) }); setSel(null) }}
        done={() => setSel(null)} />
        : <Wb P={P} pref={o => { setSel(null); pref(o) }} theme={theme} clean={clean} unclean={() => setClean(false)} can={[undo.current.length > 0, redo.current.length > 0]} step={stepBack} wide={wide} short={short} ready={!!rec} emoji={() => setSheet('emoji')} more={() => setSheet('add')} clear={clearPage} host={view} />}
      {sheet === 'set' && <Options P={P} pref={pref} ver={ver} locked={!!rec && marks(rec) > 0} mid={mid} zoom={zoom} setZoom={z => { zoomRef.current = z; setZoom(z) }} onClose={() => setSheet('')} />}
      {big && rec && Dm && <Big key={big.i + ':' + big.x + ':' + id} at={big} rec={rec} D={Dm} K={K} P={P} mid={mid} theme={theme} view={view} put={put1} pref={pref} close={() => { setBig(null); pref({ tool: 'hand' }) }} full={openFull} />}
      {full && rec && Dm && <Full key={id} at={full} rec={rec} D={Dm} P={P} mid={mid} theme={theme} title={`${bookName(b, ver)} ${c}`} edge={edge} short={short} put={put1} pref={pref} smaller={(i, x, y) => { setFull(null); setBig({ i, x, y }) }} done={fullDone} />}
      {sheet === 'add' && <Add onClose={() => setSheet('')} big={openBig} note={() => { setSheet(''); setEdit({ i: -1, s: null }) }} emoji={() => setSheet('emoji')} voice={() => setSheet('voice')} blank={blank} file={(f, d) => { setSheet(''); void addFile(f, d) }} P={P} pref={pref} />}
      {sheet === 'shape' && <Shapes P={P} pick={s => { pref({ tool: 'pen', shape: s }); setSheet('') }} onClose={() => setSheet('')} />}
      {sheet === 'emoji' && <Sheet title="Emoji" onClose={() => setSheet('')}><div role="group" aria-label="Emoji" className="grid grid-cols-6 gap-[4px]">{EMOJI.map(e => <button key={e} type="button" aria-label={e} onClick={() => { setSheet(''); addEmoji(e) }} className="grid h-[48px] place-items-center rounded-[12px] text-[28px] active:bg-chip">{e}</button>)}</div></Sheet>}
      {sheet === 'voice' && <Voice onClose={() => setSheet('')} done={(f, s) => { setSheet(''); void addFile(f, 'aud', s) }} />}
      {edit && <Typed s={edit.s} onClose={() => setEdit(null)} done={(m, w) => { const e = edit; setEdit(null); addText(m, w, e.s, e.i) }} />}
    </div>
  )
}

// ---- one page: the words as they were laid out, the marks over and under them, and the pen
function Page({ i, n, lines, ink, blank, all, D, K, P, L, mid, ver, b, c, A, theme, clean, tool, sel, pick, done, unblank, open, penFound }: {
  i: number; n: number; lines: Line[]; ink: Mark[]; blank: Blank | null; all: number; D: D; K: number; P: MbPrefs; L: Look; mid: boolean; ver: string; b: number; c: number; A?: string[]; theme: string; clean: boolean; tool: Tool
  sel: string[] | null; pick: (ids: string[]) => void; done: (z: Mark[]) => void; unblank: () => void; open: (s: Mark) => void; penFound: () => void
}) {
  const [live, setLive] = useState<Mark[] | null>(null), [rubbed, setRubbed] = useState<Mark[] | null>(null), [eye, setEye] = useState<[number, number] | null>(null), [lasso, setLasso] = useState<number[] | null>(null), [moved, setMoved] = useState<Mark[] | null>(null)
  const ref = useRef<HTMLDivElement>(null), words = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; pen?: boolean; touch?: boolean; t: Tool; x: number; y: number; s?: Mark; h?: [number, number]; e?: [number, number]; line?: boolean; was?: Mark[]; now?: Mark[]; lasso?: number[]; mv?: Mark[] } | null>(null)
  // the point on the page, from the page as the screen shows it now (right while a turned phone lays out again), and kept on the page (the live app's pt)
  const pt = (cx: number, cy: number) => { const r = ref.current!.getBoundingClientRect(), k = r.width / D.W || K, w = 2 + pw(P, tool === 'hl' || tool === 'ul' ? tool : 'pen') / 2; return [+(Math.max(w, Math.min(D.W - w, (cx - r.left) / k)) - D.x0).toFixed(1), +(Math.max(w, Math.min(D.H - w, (cy - r.top) / k)) - D.y0).toFixed(1)] }
  // the words of a line, from the page as the browser drew it (the live app's words())
  const cache = useRef<Record<number, number[][]>>({})
  useEffect(() => { cache.current = {} }, [lines, K])
  const wordsOf = (j: number) => {
    if (cache.current[j]) return cache.current[j]
    const d = words.current?.children[0]?.children[j] as HTMLElement | undefined, t = d?.lastChild, out: number[][] = []
    if (!d || !t || t.nodeType !== 3) return out
    const s = t.nodeValue ?? '', r = document.createRange(), B = ref.current!.getBoundingClientRect(), re = /[^\s\u2014]+\u2014?|\u2014/g; let m: RegExpExecArray | null
    while ((m = re.exec(s))) { r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const q = r.getBoundingClientRect(); out.push([(q.left - B.left) / K - D.x0, (q.right - B.left) / K - D.x0]) }
    if (out.length && d.firstChild !== t) out[0][0] = Math.max(0, out[0][0])
    return cache.current[j] = out
  }
  // the word under the pointer: [line, word]. near: the nearest one, while a highlight is drawn (the live app's hit())
  const hit = (x: number, y: number, near: boolean): [number, number] | null => {
    if (mid) {
      const m = D.X1 + D.M / 2, R = x > m, a = R ? D.X2 : 0; if (!near && (x < a - 7 || x > a + CW + 16)) return null
      const Lr = lines.map((l, j) => [l, j] as const).filter(q => !!q[0].r === R); if (!Lr.length) return null
      let q = Lr.find(z => y >= z[0].y && y < z[0].y + z[0].h)
      if (!q) { let bd = near ? 1e9 : 5; Lr.forEach(z => { const dd = Math.max(z[0].y - y, y - z[0].y - z[0].h); if (dd < bd) { bd = dd; q = z } }); if (!q) return null }
      const W = wordsOf(q[1]); if (!W.length || (!near && x > W[W.length - 1][1] + 16)) return null
      const w = W.findIndex(z => x <= z[1] + 2.5); return [q[1], w < 0 ? W.length - 1 : w]
    }
    let j = lines.findIndex(l => y >= l.y && y < l.y + l.h)
    if (j < 0) { if (!near) { j = lines.findIndex(l => y >= l.y - 5 && y < l.y + l.h + 5); if (j < 0) return null } else { j = 0; let bd = 1e9; lines.forEach((l, q) => { const dd = Math.abs(y - l.y - l.h / 2); if (dd < bd) { bd = dd; j = q } }) } }
    const W = wordsOf(j); if (!W.length) return null
    if (!near && (x < -7 || x > W[W.length - 1][1] + 16)) return null
    const w = W.findIndex(q => x <= q[1] + 2.5); return [j, w < 0 ? W.length - 1 : w]
  }
  // a highlight or an underline on whole words, line by line (the live app's span())
  const span = (t: 'hl' | 'ul', a: [number, number], z: [number, number]): Mark[] => {
    if (a[0] > z[0] || (a[0] === z[0] && a[1] > z[1])) [a, z] = [z, a]
    const out: Mark[] = [], hl = t === 'hl'
    for (let j = a[0]; j <= z[0]; j++) {
      const W = wordsOf(j), l = lines[j]; if (!W.length) continue
      const x0 = W[j === a[0] ? a[1] : 0][0], x1 = W[j === z[0] ? z[1] : W.length - 1][1], w = hl ? Math.round(l.h * .76 * 10) / 10 : WIDTHS.ul[P.wi.ul]
      const y = hl ? l.y + l.h * .53 : l.y + l.h * .5 + L.fs * (l.k === 't' ? .62 : .47) * (l.k === 'h' ? 1 : BASE[L.f] / BASE[0]) + w * .3
      const s: Mark = { i: newId(), t, c: P.col[t], w, p: [x0 - 1, y, x1 + 1, y].map(v => +v.toFixed(1)), b: 1 }; if (!hl && P.wavy) s.s = 1; out.push(s)
    }
    return out
  }
  // the arms of a bracket point to the words, whichever margin it stands in
  const brk = (a: number, bb: number, cc: number, d: number) => { const w = Math.max(5, Math.min(14, Math.abs(cc - a))), e = (a + cc) / 2, right = mid ? (e < D.X1 ? e > CW / 2 : e < D.X2 - GAP ? e < D.X1 + D.M / 2 : e > D.X2 + CW / 2) : e > TW / 2, x = right ? Math.max(a, cc) : Math.min(a, cc); return [right ? x - w : x + w, bb, x, d] }
  const onMark = (x: number, y: number) => [...ink].reverse().find(s => hitBox(s, x, y, 4))
  const R = 11 / K
  const openFile = async (s: Mark) => { if (!s.f || s.d === 'aud') return; const x = await file(s.f).catch(() => undefined); if (!(x instanceof Blob)) { toast('This file isn’t on this phone.'); return } const u = URL.createObjectURL(x), a = document.createElement('a'); a.href = u; a.download = s.m || 'file'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000) }

  // a stroke that a second finger or a lost touch leaves behind is dropped, as the live app's drop()
  const drop = () => { drag.current = null; setLive(null); setRubbed(null); setLasso(null); setMoved(null); setEye(null) }
  const down = (e: PE<HTMLDivElement>) => {
    const touch = e.pointerType === 'touch'
    if (e.pointerType === 'pen' && !P.pen) penFound()
    if (touch && !e.isPrimary) { if (drag.current?.touch) drop(); return } // two fingers move and zoom the page
    if (touch && drag.current?.touch && drag.current.id !== e.pointerId) drop() // the last touch ended without a word
    if (clean || (e.button > 0 && e.pointerType !== 'pen') || drag.current || (touch && P.pen)) return
    const t: Tool = e.pointerType === 'pen' && (e.buttons & 32) ? 'er' : tool, [x, y] = pt(e.clientX, e.clientY)
    if (t === 'hand') { const s = onMark(x, y); if (s?.t === 'md' && s.d === 'doc') void openFile(s); return }
    e.preventDefault(); try { ref.current!.setPointerCapture(e.pointerId) } catch { /* the pointer is gone */ }
    const A0 = { id: e.pointerId, pen: e.pointerType === 'pen', touch, t, x, y }
    if (t === 'sel') {
      if (sel?.length && ink.some(s => sel.includes(s.i) && hitBox(s, x, y, 8))) { drag.current = { ...A0, mv: ink.filter(s => sel.includes(s.i)) }; return }
      drag.current = { ...A0, lasso: [x, y] }; setLasso([x, y]); return
    }
    if (t === 'er') { drag.current = { ...A0, was: ink, now: ink }; setEye([x, y]); erase(x, y); return }
    const h = t !== 'pen' && !blank ? hit(x, y, false) : null
    if (h) { drag.current = { ...A0, h, e: h }; setLive(span(t as 'hl' | 'ul', h, h)); return }
    const tt = t as 'pen' | 'hl' | 'ul', q = tt === 'pen' && !P.shape && !P.even && e.pointerType === 'pen' && e.pressure > 0 && e.pressure !== .5
    const s: Mark = { i: newId(), t: tt, c: P.col[tt], w: pw(P, tt), p: q ? [x, y, +e.pressure.toFixed(2)] : [x, y] }
    if (tt === 'pen' && !P.shape && P.pens[P.pn]?.k === 'cil') s.g = 1 // the pencil
    if (q) s.q = 1
    const line = tt === 'ul'; if (line && P.wavy) s.s = 1
    if (tt === 'hl' && ink.some(z => z.d === 'img' && inside(z, x, y))) s.o = 1
    if (tt === 'pen' && P.shape) { s.k = P.shape; s.p = [x, y, x, y] }
    drag.current = { ...A0, s, line }; setLive([{ ...s }])
  }
  const erase = (x: number, y: number) => {
    const d = drag.current!; let ch = false; const out: Mark[] = []
    for (const s of d.now!) { const r = s.e ? (inside(s, x, y) ? [] : null) : rub(s, x, y, R); if (r) { ch = true; out.push(...r) } else out.push(s) }
    if (ch) { d.now = out; setRubbed(out) }
  }
  const move = (e: PE<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) { if (tool === 'er' && e.pointerType !== 'touch' && !clean) { const [x, y] = pt(e.clientX, e.clientY); setEye([x, y]) } return }
    const evs = (e.nativeEvent.getCoalescedEvents?.() ?? []) as PointerEvent[]
    for (const ev of evs.length ? evs : [e.nativeEvent]) {
      const [x, y] = pt(ev.clientX, ev.clientY)
      if (d.t === 'er') { const n0 = Math.max(1, Math.ceil(Math.hypot(x - d.x, y - d.y) / (6 / K))); for (let j = 1; j <= n0; j++) erase(d.x + (x - d.x) * j / n0, d.y + (y - d.y) * j / n0); d.x = x; d.y = y; setEye([x, y]); continue }
      if (d.lasso) { d.lasso.push(x, y); continue }
      if (d.mv) { const dx = x - d.x, dy = y - d.y; setMoved(d.mv.map(s => xf(s, { m: (a, q) => [a + dx, q + dy] }))); continue }
      if (d.h) { const h = hit(x, y, true); if (h && (h[0] !== d.e![0] || h[1] !== d.e![1])) d.e = h; continue }
      const s = d.s!
      if (s.k) { let ex = x, ey = y; if (s.k === 'line' || s.k === 'arrow') { if (Math.abs(y - d.y) < Math.abs(x - d.x) * .07) ey = d.y; else if (Math.abs(x - d.x) < Math.abs(y - d.y) * .07) ex = d.x } s.p = (s.k === 'brack' ? brk(d.x, d.y, ex, ey) : [d.x, d.y, ex, ey]).map(v => +v.toFixed(1)); continue }
      if (d.line) { const ey = Math.abs(y - d.y) < Math.abs(x - d.x) * .14 ? d.y : y; s.p = [d.x, d.y, x, ey].map(v => +v.toFixed(1)); continue }
      const k = s.q ? 3 : 2; if (Math.hypot(x - s.p[s.p.length - k], y - s.p[s.p.length - k + 1]) < .7) continue
      s.p.push(x, y); if (s.q) s.p.push(+(ev.pressure || .5).toFixed(2))
    }
    if (d.lasso) setLasso(d.lasso.slice())
    else if (d.h) setLive(span(d.t as 'hl' | 'ul', d.h, d.e!))
    else if (d.s) setLive([{ ...d.s, p: d.s.p.slice() }])
  }
  const up = (e: PE<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return
    drag.current = null; if (e.pointerType === 'touch') setEye(null)
    if (d.t === 'er') { setRubbed(null); if (d.now !== d.was) done(d.now!); return }
    if (d.lasso) {
      setLasso(null); const Q = d.lasso, span0 = Q.reduce((m, v, j) => j % 2 ? m : Math.max(m, Math.hypot(v - Q[0], Q[j + 1] - Q[1])), 0)
      if (span0 < 6) { const s = onMark(d.x, d.y); pick(s ? [s.i] : []); if (s && s.t === 'tx' && !s.e && sel?.length === 1 && sel[0] === s.i) open(s); return }
      const got = circled(ink, Q); if (!got.length) toast('Nothing in the circle. Draw it around what you want to move.'); pick(got.map(s => s.i)); return
    }
    if (d.mv) { const mv = moved; setMoved(null); if (mv) { const by = new Map(mv.map(q => [q.i, q])); done(ink.map(s => by.get(s.i) ?? s)) } return }
    setLive(null)
    let L0: Mark[] = d.h ? span(d.t as 'hl' | 'ul', d.h, d.e!) : d.s ? [d.s] : []
    const s = L0[0]
    if (s?.k && Math.hypot(s.p[2] - s.p[0], s.p[3] - s.p[1]) < 7) { L0 = []; toast('Drag to draw the shape') }
    if (d.line && s && (s.p.length < 4 || Math.hypot(s.p[2] - s.p[0], s.p[3] - s.p[1]) < 4)) L0 = []
    if (L0.length) done([...ink, ...L0])
  }
  const movedBy = moved ? new Map(moved.map(q => [q.i, q])) : null, shownInk = movedBy ? ink.map(s => movedBy.get(s.i) ?? s) : rubbed ?? ink, list = clean ? [] : live ? [...shownInk, ...live] : shownInk
  const under = list.filter(s => s.t === 'hl' && !s.o), over = list.filter(s => (s.t !== 'hl' || s.o) && s.t !== 'tx' && s.t !== 'md'), boxes = list.filter(s => s.t === 'tx' || s.t === 'md')
  const G = useGrain([...shownInk, ...(live ?? [])], s => color(s, theme))
  const paint = (s: Mark) => { const col0 = color(s, theme), col = s.g ? G.url(col0) : col0, fill = !!s.q && !s.k; return <path key={s.i} d={path(s)} fill={fill ? col : 'none'} stroke={fill ? 'none' : col} strokeWidth={s.w} strokeLinecap={s.b ? 'butt' : 'round'} strokeLinejoin="round" opacity={s.o ? .5 : undefined} /> }
  const label0 = `${bookName(b, ver)} ${c}${blank ? `, blank page after page ${n}` : `, page ${n}`}`
  // a frame around what is chosen, and the line drawn around marks to choose them
  const chosen = sel && !clean ? shownInk.filter(s => sel.includes(s.i)) : []
  const fr = chosen.length ? chosen.map(box).reduce((a, z) => [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.max(a[2], z[2]), Math.max(a[3], z[3])]) : null
  const extra = <>{fr && <rect x={fr[0] - 4} y={fr[1] - 4} width={fr[2] - fr[0] + 8} height={fr[3] - fr[1] + 8} rx={6} fill="none" stroke="var(--primary)" strokeWidth={1.4 / K} strokeDasharray={`${5 / K} ${4 / K}`} />}{lasso && <polyline points={lasso.join(' ')} fill="color-mix(in srgb, var(--primary) 8%, transparent)" stroke="var(--primary)" strokeWidth={1.2 / K} strokeDasharray={`${4 / K} ${3 / K}`} />}</>
  const svg = (Lm: Mark[], more?: ReactNode) => <svg aria-hidden="true" width={D.W} height={D.H} className="absolute top-0 left-0 overflow-visible">{G.defs}<g transform={`translate(${D.x0} ${D.y0})`}>{Lm.map(paint)}{more}</g></svg>
  const paper = blank ? blank.p : P.paper, lineH = Math.round(L.fs * L.lh / 100)
  const ruled = paper === 'lines' ? { backgroundImage: `repeating-linear-gradient(transparent 0 ${lineH - 1}px, color-mix(in srgb, var(--ink) 13%, transparent) ${lineH - 1}px ${lineH}px)` } : paper === 'dots' ? { backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--ink) 26%, transparent) .8px, transparent 1.1px)', backgroundSize: `${+(lineH * .6).toFixed(1)}px ${+(lineH * .6).toFixed(1)}px` } : undefined
  return (
    <section aria-label={label0} data-page={i} data-w={D.W} data-x0={D.x0} className="relative overflow-hidden rounded-[4px] bg-surface shadow-[0_2px_14px_rgba(0,0,0,.15)]" style={{ width: D.W * K, height: D.H * K }}>
      <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onPointerLeave={() => { if (!drag.current) setEye(null) }} className={`absolute top-0 left-0 origin-top-left ${tool === 'hand' || clean ? 'cursor-grab' : tool === 'er' ? 'cursor-none' : tool === 'sel' ? 'cursor-default' : 'cursor-crosshair'}`} style={{ width: D.W, height: D.H, transform: `scale(${K})` }}>
        {!blank && !clean && (mid ? <i aria-hidden="true" className="absolute inset-y-0" style={{ left: D.x0 + D.X1, width: D.M, ...ruled }} /> : <>{D.L ? <i aria-hidden="true" className="absolute inset-y-0 left-0" style={{ width: D.L, ...ruled }} /> : null}{D.R ? <i aria-hidden="true" className="absolute inset-y-0" style={{ left: D.x0 + TW + GAP, width: D.R, ...ruled }} /> : null}</>)}
        {blank && <i aria-hidden="true" className="absolute inset-0" style={ruled} />}
        {svg(under)}
        <div ref={words} aria-hidden={blank ? 'true' : undefined} className="pointer-events-none absolute" style={{ left: D.x0, top: D.y0, width: mid ? D.X2 + CW : TW }}>
          <Words lines={lines} D={D} L={L} ver={ver} A={A} />
        </div>
        {svg(over, extra)}
        {boxes.map(s => <Boxed key={s.i} s={s} D={D} theme={theme} play={tool === 'hand'} />)}
        {all > 1 && !blank && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[9px] text-center text-[max(11px,.6875rem)] font-medium text-muted">{n}</div>}
        {blank && <div className="absolute inset-x-0 top-[2px] flex items-center justify-center gap-[4px] text-[.75rem] font-semibold text-muted"><span>Blank page, after page {n}</span><button type="button" aria-label="Remove this blank page" onClick={unblank} onPointerDown={e => e.stopPropagation()} className="grid h-[44px] w-[44px] place-items-center rounded-full"><Ic d="M6 6l12 12M18 6 6 18" z={18} /></button></div>}
        {eye && tool === 'er' && <i aria-hidden="true" className="pointer-events-none absolute rounded-full bg-[color-mix(in_srgb,var(--ink)_12%,transparent)] ring-1 ring-muted" style={{ left: D.x0 + eye[0] - R, top: D.y0 + eye[1] - R, width: R * 2, height: R * 2 }} />}
      </div>
    </section>
  )
}

// the words: every line where it was laid out, never broken again. The size and font come from the page's own look
function Words({ lines, D, L, ver, A }: { lines: Line[]; D: D; L: Look; ver: string; A?: string[] }) {
  const mid = L.mid
  return <div style={{ fontSize: L.fs, fontFamily: FACES[FONTS[L.f]] ?? FACES.Literata, fontKerning: 'none', fontVariantLigatures: 'none', fontFeatureSettings: '"kern" 0, "liga" 0, "calt" 0', fontOpticalSizing: 'none', textRendering: 'geometricPrecision' }}>
    {lines.map((l, j) => <div key={j} className={`absolute left-0 whitespace-pre ${l.k === 't' ? `font-semibold ${mid ? 'text-[1.25em]' : 'text-[1.5em]'}` : l.k === 'h' ? 'font-sans text-[.84em] font-semibold' : 'font-normal'}`} style={{ top: l.y, left: l.r ? D.X2 : 0, height: l.h, lineHeight: l.h + 'px' }}>
      {l.n ? <sup className="relative mr-[.355em] align-[.42em] font-sans text-[.62em] leading-none font-semibold text-muted">{A && label(ver, A, l.n - 1).length > String(l.n).length ? <><span className="invisible">{l.n}</span><span className="absolute top-0 right-0 leading-normal whitespace-nowrap">{label(ver, A, l.n - 1)}</span></> : l.n}</sup> : null}{l.s}
    </div>)}
  </div>
}

// a typed note, an emoji, a picture, a voice note or a file on the page. A voice note plays with the hand tool
function Boxed({ s, D, theme, play }: { s: Mark; D: D; theme: string; play: boolean }) {
  const [url, setUrl] = useState('')
  useEffect(() => { if (s.t !== 'md' || (s.d !== 'img' && s.d !== 'aud') || !s.f) return; let u = '', off = false; void file(s.f).then(x => { if (off || !(x instanceof Blob)) return; u = URL.createObjectURL(x); setUrl(u) }).catch(() => {}); return () => { off = true; if (u) URL.revokeObjectURL(u) } }, [s.t, s.d, s.f])
  const st = { left: D.x0 + s.p[0], top: D.y0 + s.p[1], width: s.u, transform: s.a ? `rotate(${s.a}deg)` : undefined, transformOrigin: '0 0' }
  if (s.t === 'tx') return <div className="pointer-events-none absolute break-words whitespace-pre-wrap" style={{ ...st, fontSize: s.w, lineHeight: 1.34, color: s.e ? undefined : color({ t: 'pen', c: s.c }, theme) }}>{s.m}</div>
  const kind = s.d === 'img' ? 'Picture' : s.d === 'aud' ? 'Voice note' : 'File', clock = s.l ? ` ${Math.floor(s.l / 60)}:${String(Math.floor(s.l % 60)).padStart(2, '0')}` : ''
  return <figure className={`absolute m-0 ${play && s.d === 'aud' ? '' : 'pointer-events-none'}`} style={st} onPointerDown={e => { if (play && s.d === 'aud') e.stopPropagation() }}>
    {s.d === 'img' && url ? <img src={url} alt={s.m || kind} className="block rounded-[6px]" style={{ width: s.u, height: s.h }} />
      : s.d === 'aud' && url ? <div className="flex items-center rounded-[10px] bg-chip px-[4px]" style={{ height: s.h }}><audio src={url} controls preload="none" aria-label={`${kind}${clock}`} className="h-[32px] min-w-0 flex-1" /></div>
      : <div className="flex items-center justify-center rounded-[8px] bg-chip px-[8px] text-center text-[12px] font-semibold text-muted" style={{ height: s.h }}>{kind}{s.m && s.d !== 'aud' ? `: ${s.m}` : clock}</div>}
    {s.cp && <figcaption className="pt-[4px] text-[11.5px] leading-[15.4px] text-ink2">{s.cp}</figcaption>}
  </figure>
}

// ---- what is chosen: move it by dragging, or size, turn, recolor or remove it here
function Chosen({ L, set, drop, done, edit }: { L: Mark[]; set: (z: Mark[]) => void; drop: () => void; done: () => void; edit: (() => void) | null }) {
  const B = L.map(box).reduce((a, z) => [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.max(a[2], z[2]), Math.max(a[3], z[3])]), cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2
  const around = (k: number, a: number) => set(L.map(s => xf(s, { m: (x, y) => { const z = [(x - cx) * k, (y - cy) * k], r = a * Math.PI / 180; return [cx + z[0] * Math.cos(r) - z[1] * Math.sin(r), cy + z[0] * Math.sin(r) + z[1] * Math.cos(r)] }, a, k })))
  const light = L.every(s => s.t === 'hl'), inks = light ? LIGHTS : L.some(s => s.t !== 'md' && !s.e) ? PENS : null
  const recolor = (c: string) => set(L.map(s => s.t === 'md' || s.e ? s : s.t === 'hl' ? ((LIGHTS as readonly string[]).includes(c) ? { ...s, c } : s) : ((PENS as readonly string[]).includes(c) ? { ...s, c } : s)))
  const btn = 'flex h-[50px] min-w-[46px] flex-1 flex-col items-center justify-center rounded-[14px] px-[2px] text-[.6875rem] font-semibold'
  return (
    <div role="toolbar" aria-label="Change it" className="absolute inset-x-[8px] bottom-[calc(12px+env(safe-area-inset-bottom))] z-4 mx-auto flex max-w-[520px] flex-col gap-[4px] rounded-[24px] bg-bar p-[6px] text-on-bar shadow-[0_6px_22px_rgba(0,0,0,.2)]">
      <p role="status" className="px-[10px] pt-[2px] text-[.8125rem] font-semibold">{L.length === 1 ? '1 mark chosen. Drag it to move it.' : `${L.length} marks chosen. Drag them to move them.`}</p>
      {inks && <div role="group" aria-label="Color" className="flex flex-wrap justify-center gap-[2px]">{inks.map(c => <button key={c} type="button" aria-label={NAMES[c]} onClick={() => recolor(c)} className="grid h-[40px] w-[36px] place-items-center"><i className="block h-[22px] w-[22px] rounded-full" style={{ background: `var(--mb-${light ? 'hl' : 'pen'}-${c})` }} /></button>)}</div>}
      <div className="flex items-center justify-between gap-[2px]">
        <button type="button" className={btn} onClick={() => around(1.15, 0)}><Ic d="M12 5v14|M5 12h14" z={20} />Bigger</button>
        <button type="button" className={btn} onClick={() => around(1 / 1.15, 0)}><Ic d="M5 12h14" z={20} />Smaller</button>
        <button type="button" className={btn} onClick={() => around(1, 15)}><Ic d="M20 12a8 8 0 1 1-2.3-5.6|M20 4v5h-5" z={20} />Turn</button>
        {edit && <button type="button" className={btn} onClick={edit}><Ic d="M4 20l1-4L16 5l3 3L8 19z" z={20} />Edit</button>}
        <button type="button" className={btn} onClick={drop}><Ic d="M5 7h14|M9 7V4h6v3|M7 7l1 13h8l1-13" z={20} />Remove</button>
        <button type="button" className={btn} onClick={done}><Ic d="M5 12l5 5 9-10" z={20} />Done</button>
      </div>
    </div>
  )
}

// ---- adding things, and the page's own choices
function Add({ onClose, note, emoji, big, voice, blank, file: pickFile, P, pref }: { onClose: () => void; note: () => void; emoji: () => void; big: () => void; voice: () => void; blank: () => void; file: (f: File, d: 'img' | 'doc') => void; P: MbPrefs; pref: (o: Partial<MbPrefs>) => void }) {
  const img = useRef<HTMLInputElement>(null), doc = useRef<HTMLInputElement>(null)
  const Row = ({ name, sub, d, go }: { name: string; sub: string; d: string; go: () => void }) => <button type="button" onClick={go} className="flex min-h-[56px] w-full items-center gap-[14px] rounded-[14px] px-[6px] text-left active:bg-chip"><span className="grid h-[40px] w-[40px] flex-none place-items-center rounded-[12px] bg-chip"><Ic d={d} z={22} /></span><span className="flex flex-col"><b className="text-[.9375rem] font-semibold">{name}</b><span className="text-[.8125rem] text-muted">{sub}</span></span></button>
  return (
    <Sheet title="Add" onClose={onClose}>
      <Row name="Typed note" sub="Words in the margin" d="M5 6h14|M12 6v13|M9 19h6" go={note} />
      <Row name="Emoji" sub="A small sign beside a verse" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2|M9 10h.01|M15 10h.01" go={emoji} />
      <Row name="Write big" sub="Write with your whole hand, and it lands small" d="M4 20l1-4L15 6l3 3L8 19z|M3 8V3h5M21 16v5h-5" go={big} />
      <Row name="Picture" sub="From your photos or files" d="M4 5h16v14H4z|M4 16l5-5 4 4 3-3 4 4|M15 9h.01" go={() => img.current?.click()} />
      <Row name="Voice note" sub="Record what you want to say" d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3|M5 11a7 7 0 0 0 14 0|M12 18v3" go={voice} />
      <Row name="File" sub="A PDF or any other file" d="M7 3h7l5 5v13H7z|M14 3v5h5" go={() => doc.current?.click()} />
      <Row name="Blank page" sub="After the page on the screen" d="M6 3h12v18H6z|M9 8h6|M9 12h6" go={blank} />
      <section className="pt-[10px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">Paper of a new blank page</h3><div role="group" aria-label="Paper of a new blank page" className="flex gap-[8px]">{([['plain', 'Plain'], ['lines', 'Lines'], ['dots', 'Dots']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={P.bp === k} onClick={() => pref({ bp: k })} className={`flex min-h-[44px] flex-1 items-center justify-center rounded-[14px] text-[.875rem] font-semibold ${P.bp === k ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}>{t}</button>)}</div></section>
      <input ref={img} type="file" accept="image/*" hidden aria-label="Choose a picture" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) pickFile(f, 'img') }} />
      <input ref={doc} type="file" hidden aria-label="Choose a file" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) pickFile(f, f.type.startsWith('image/') ? 'img' : 'doc') }} />
    </Sheet>
  )
}
function Shapes({ P, pick, onClose }: { P: MbPrefs; pick: (s: string) => void; onClose: () => void }) {
  return <Sheet title="Shapes" onClose={onClose}><div role="group" aria-label="Shapes" className="grid grid-cols-4 gap-[8px]">{SHP.map(([k, n, d]) => <button key={k} type="button" aria-pressed={P.tool === 'pen' && P.shape === k} onClick={() => pick(k)} className={`flex min-h-[72px] flex-col items-center justify-center gap-[4px] rounded-[14px] text-[.75rem] font-semibold ${P.tool === 'pen' && P.shape === k ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}><Ic d={d} />{n}</button>)}</div></Sheet>
}
function Typed({ s, onClose, done }: { s: Mark | null; onClose: () => void; done: (m: string, w: number) => void }) {
  const [m, setM] = useState(s?.m ?? ''), [w, setW] = useState(s?.w ?? 14)
  return (
    <Sheet title={s ? 'Typed note' : 'New typed note'} onClose={onClose}>
      <textarea autoFocus value={m} onChange={e => setM(e.target.value)} aria-label="Words" rows={5} maxLength={4000} className="w-full rounded-[14px] bg-chip p-[12px] text-[16px] text-ink outline-none" />
      <div role="group" aria-label="Size" className="mt-[10px] flex gap-[8px]">{([[11, 'Small'], [14, 'Medium'], [18, 'Large']] as const).map(([v, t]) => <button key={v} type="button" aria-pressed={w === v} onClick={() => setW(v)} className={`flex min-h-[44px] flex-1 items-center justify-center rounded-[14px] text-[.875rem] font-semibold ${w === v ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}>{t}</button>)}</div>
      <button type="button" className="btn mt-[14px] w-full bg-primary text-on-primary" onClick={() => done(m, w)}>{s && !m.trim() ? 'Remove the note' : 'Done'}</button>
    </Sheet>
  )
}
// a voice note: recorded here, kept as a file on the page
function Voice({ onClose, done }: { onClose: () => void; done: (f: File, secs: number) => void }) {
  const [on, setOn] = useState(false), [t, setT] = useState(0), [err, setErr] = useState(''), rec = useRef<MediaRecorder | null>(null), parts = useRef<Blob[]>([]), t0 = useRef(0)
  useEffect(() => { if (!on) return; const x = setInterval(() => setT((Date.now() - t0.current) / 1000), 250); return () => clearInterval(x) }, [on])
  useEffect(() => () => { rec.current?.stream.getTracks().forEach(z => z.stop()) }, [])
  const start = async () => {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }), r = new MediaRecorder(st); parts.current = []
      r.ondataavailable = e => { if (e.data.size) parts.current.push(e.data) }
      r.onstop = () => { st.getTracks().forEach(z => z.stop()); const type = r.mimeType || 'audio/webm', ext = /mp4|aac/.test(type) ? 'm4a' : 'webm'; done(new File(parts.current, `Voice note.${ext}`, { type }), (Date.now() - t0.current) / 1000) }
      rec.current = r; t0.current = Date.now(); r.start(); setOn(true)
    } catch { setErr('The microphone isn’t available. Allow it for Verbo in your settings and try again.') }
  }
  return (
    <Sheet title="Voice note" onClose={onClose}>
      <div className="flex flex-col items-center gap-[14px] py-[10px]">
        <p role="status" className="text-[1.5rem] font-semibold tabular-nums">{Math.floor(t / 60)}:{String(Math.floor(t % 60)).padStart(2, '0')}</p>
        {err && <p className="text-center text-[.875rem] text-danger">{err}</p>}
        {!('MediaRecorder' in window) ? <p className="text-center text-[.875rem] text-muted">This browser can’t record. Add a sound file with File instead.</p>
          : on ? <button type="button" className="btn bg-primary text-on-primary" onClick={() => { rec.current?.stop(); setOn(false) }}>Stop and add</button>
          : <button type="button" className="btn bg-primary text-on-primary" onClick={() => void start()}>Start recording</button>}
      </div>
    </Sheet>
  )
}

// ---- where the margin is, the paper, the version, and the look of the words
function Options({ P, pref, ver, locked, mid, zoom, setZoom, onClose }: { P: MbPrefs; pref: (o: Partial<MbPrefs>) => void; ver: string; locked: boolean; mid: boolean; zoom: number; setZoom: (z: number) => void; onClose: () => void }) {
  const Row = ({ name, children }: { name: string; children: ReactNode }) => <section className="pt-[14px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">{name}</h3><div role="group" aria-label={name} className="flex flex-wrap gap-[8px]">{children}</div></section>
  const Pick = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`flex min-h-[44px] flex-1 items-center justify-center rounded-[14px] px-[8px] text-[.875rem] font-semibold ${on ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}>{children}</button>
  const sides = ([['left', 'Left'], ['right', 'Right'], ['both', 'Both'], ['mid', 'Center']] as const).filter(x => !locked || (x[0] === 'mid') === mid)
  const Slide = ({ name, min, max, v, go, text }: { name: string; min: number; max: number; v: number; go: (n: number) => void; text: string }) => <section className="pt-[14px]"><div className="mb-[6px] flex justify-between text-[.8125rem] font-semibold text-muted"><h3>{name}</h3><output>{text}</output></div><input type="range" aria-label={name} aria-valuetext={text} min={min} max={max} step={1} value={v} onChange={e => go(+e.target.value)} className="w-full accent-primary" /></section>
  return (
    <Sheet title="Page and margins" onClose={onClose}>
      <p className="text-[.875rem] leading-[1.45] text-muted">Your own copy to write in. The page never moves, so your marks stay on the words.</p>
      <Row name="Where is the margin?">{sides.map(([k, t]) => <Pick key={k} on={P.side === k || (mid && k === 'mid')} go={() => pref({ side: k })}>{t}</Pick>)}</Row>
      {locked && <p className="pt-[8px] text-[.8125rem] text-muted">{mid ? 'You wrote in this chapter, so its margin stays in the center.' : 'You wrote in this chapter, so the center margin is not here. It would move the words.'}</p>}
      {!mid && <Slide name="Margin width" min={60} max={330} v={P.mw} go={v => pref({ mw: v, ml: undefined, mr: undefined })} text={`${P.mw}`} />}
      <Row name="Paper in the margin">{([['plain', 'Plain'], ['lines', 'Lines'], ['dots', 'Dots']] as const).map(([k, t]) => <Pick key={k} on={P.paper === k} go={() => pref({ paper: k })}>{t}</Pick>)}</Row>
      {/* the live app's setLefty: the tools turn around, in notes and Drawing too, and the margin moves to the left */}
      <div className="flex items-center gap-[12px] pt-[14px] text-[.9375rem] font-medium leading-[1.3]">
        <span className="flex-1">I write with my left hand<small className="mt-[2px] block text-[.8125rem] font-normal text-muted">The tools turn around, in notes and Drawing too, and the margin moves to the left</small></span>
        <button type="button" role="switch" aria-label="I write with my left hand" aria-checked={!!P.lefty} onClick={() => { const on = !P.lefty; pref({ lefty: on ? 1 : 0, ...(!mid && P.side === (on ? 'right' : 'left') ? { side: on ? 'left' : 'right' } : {}) }) }}
          className="group relative h-[44px] w-[48px] flex-none before:absolute before:top-[9px] before:right-0 before:left-0 before:h-[26px] before:rounded-[13px] before:bg-control before:content-[''] aria-checked:before:bg-primary">
          <i className="absolute top-[12px] left-[3px] h-[20px] w-[20px] rounded-full bg-surface transition-[left] duration-150 group-aria-checked:left-[25px]" />
        </button>
      </div>
      <section className="pt-[14px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">Bible</h3><select aria-label="Bible" value={ver} onChange={e => pref({ ver: e.target.value })} className="arrows min-h-[44px] appearance-none w-full rounded-[14px] bg-chip px-[12px] text-[16px] text-ink">{VERSIONS.map(v => <option key={v[0]} value={v[0]}>{v[1]}</option>)}</select></section>
      {!locked && <>
        <section className="pt-[14px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">Font of the words</h3><select aria-label="Font of the words" value={P.f} onChange={e => pref({ f: +e.target.value })} className="arrows min-h-[44px] appearance-none w-full rounded-[14px] bg-chip px-[12px] text-[16px] text-ink">{FONTS.map((f, j) => <option key={f} value={j}>{f}</option>)}</select></section>
        <Slide name="Size of the words" min={12} max={30} v={P.fs} go={v => pref({ fs: v, size: v === 15 ? 's' : v === 20 ? 'l' : 'm' })} text={String(P.fs)} />
        <Slide name="Line spacing" min={120} max={260} v={P.ls} go={v => pref({ ls: v })} text={(P.ls / 100).toFixed(1)} />
      </>}
      {locked && <p className="pt-[14px] text-[.8125rem] text-muted">The words keep the font and size they had when you first wrote here.</p>}
      <Slide name="Zoom" min={60} max={500} v={Math.round(zoom * 100)} go={v => setZoom(v / 100)} text={`${Math.round(zoom * 100)}%`} />
    </Sheet>
  )
}
