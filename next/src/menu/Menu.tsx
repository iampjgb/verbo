import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { menuBack, menuShut, steps, useMenu } from '../lib/nav'
import { covered } from '../lib/wide'
import { Calendar } from './Calendar'
import { Drawer } from './Drawer'
import { calm, EASE, Layer, Scrim } from './frame'
import { Settings, StudyEdit } from './Settings'
import { Share } from './Share'
import { Details, Remind, Tour } from './Small'

// The side menu, its pages and its drawers. An address is a page, then what lies on it: plans, settings, offline/erase, study/cm
const Plans = lazy(() => import('./Plans')), PlanLow = lazy(() => import('./Plans').then(m => ({ default: m.PlanLow }))), Offline = lazy(() => import('./Offline')), OfflineLow = lazy(() => import('./Offline').then(m => ({ default: m.OfflineLow }))), About = lazy(() => import('./About')), AboutLow = lazy(() => import('./About').then(m => ({ default: m.AboutLow }))), Updates = lazy(() => import('./About').then(m => ({ default: m.Updates }))), Privacy = lazy(() => import('./About').then(m => ({ default: m.Privacy })))
const Tpls = lazy(() => import('../notes/Templates')), TplEdit = lazy(() => import('../notes/Templates').then(m => ({ default: m.Edit }))), TplLow = lazy(() => import('../notes/Templates').then(m => ({ default: m.AddPart })))
export type On = { rest: string[]; close: () => void; sub: boolean }
const PAGES: Record<string, ComponentType> = { plans: Plans, calendar: Calendar, offline: Offline, about: About, updates: Updates, privacy: Privacy, share: Share, templates: Tpls, template: TplEdit }
const LOWS: Record<string, ComponentType<On>> = { menu: Drawer, settings: Settings, study: StudyEdit, details: Details, remind: Remind, tour: Tour, plans: PlanLow, offline: OfflineLow, about: AboutLow, template: TplLow }
type View = { id: number; page: string; low: string; rest: string[]; sub: boolean }
const read = (path: string): Omit<View, 'id'> => {
  if (!path) return { page: '', low: '', rest: [], sub: false }
  const [, a = '', ...rest] = path.split('/'), sub = !!history.state?.sub
  return PAGES[a] ? { page: a, low: rest.length ? a : '', rest, sub } : { page: '', low: a || 'menu', rest, sub }
}
const T: KeyframeAnimationOptions = { duration: 320, easing: EASE, fill: 'both' }
const tops = new Map<string, number>() // how far a page was scrolled, for the way back
let n = 0

export default function Menu() {
  const path = useMenu(), deep = steps(), was = useRef({ path: '', deep: 0 }), [views, setViews] = useState<View[]>([]), els = useRef(new Map<number, HTMLElement>()), end = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    const p = was.current; if (p.path === path) return
    end.current?.(); const now = read(path), dir = deep > p.deep || !p.path ? 1 : -1, old = views[views.length - 1], from = read(p.path); was.current = { path, deep }
    if (old?.page) { const b = els.current.get(old.id)?.querySelector('[data-page] [data-body]'); if (b) tops.set(p.deep + old.page, b.scrollTop) }
    // the same page with another drawer on it: only the drawer changes
    if (old && from.page === now.page && path) return setViews([{ ...now, id: old.id }])
    if (!path && !old?.page) return setViews([])
    const next = path ? { ...now, id: ++n } : null
    if (calm() || !old && !now.page) return setViews(next ? [next] : [])
    setViews([...(old ? [old] : []), ...(next ? [next] : [])]); move.current = { dir, old: old?.id, next: next?.id }
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps
  // a new page comes in from the right over the old one, which goes a little to the left; Back is the same the other way round. The page of the trial under it moves too
  useEffect(() => { // Escape goes one step back, unless a drawer of the trial or a list lies on top
    const f = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (e.key !== 'Escape' || e.defaultPrevented || !steps() || covered() || (t.matches('input,textarea') && !t.closest('[data-low]'))) return; e.preventDefault(); menuBack() }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [])
  const move = useRef<{ dir: number; old?: number; next?: number } | null>(null)
  useLayoutEffect(() => {
    const v = views[views.length - 1], top = v && v.page ? tops.get(steps() + v.page) : 0, m = move.current
    if (!m) return; move.current = null
    const a = m.old === undefined ? null : els.current.get(m.old) ?? null, b = m.next === undefined ? null : els.current.get(m.next) ?? null, under = document.querySelector<HTMLElement>('[data-under]'), A: Animation[] = []
    const W = innerWidth, x = (k: number) => ({ transform: `translateX(${k * W}px)` }), go = (e: HTMLElement | null, f: number, t: number) => { if (e) A.push(e.animate([x(f), x(t)], T)) }
    const aP = !!views.find(q => q.id === m.old)?.page, bP = !!views.find(q => q.id === m.next)?.page
    if (m.dir > 0) { if (b) { b.style.zIndex = '2'; go(b, 1, 0) } go(a, 0, -.28); if (!aP) go(under, 0, -.28) }
    else { if (a) { a.style.zIndex = '2'; a.style.boxShadow = '-14px 0 28px rgba(0,0,0,.14)'; go(a, 0, 1) } go(b, -.28, 0); if (!bP) go(under, -.28, 0); if (b && top) { const s = b.querySelector('[data-page] [data-body]'); if (s) s.scrollTop = top } }
    const done = end.current = () => { if (end.current !== done) return; end.current = null; A.forEach(q => q.cancel()); if (b) b.style.zIndex = ''; setViews(l => l.filter(q => q.id !== m.old)) }; setTimeout(done, 330)
  }, [views])
  return <Layer>{views.map((v, i) => <div key={v.id} ref={e => { if (e) els.current.set(v.id, e); else els.current.delete(v.id) }} inert={i < views.length - 1 || v.id !== views[views.length - 1].id} className="absolute inset-0"><Shown v={v} /></div>)}</Layer>
}

function Shown({ v }: { v: View }) {
  const P = PAGES[v.page], L = LOWS[v.low], close = v.page ? () => menuBack(1) : () => menuShut()
  // Settings, Your details and Daily reminder come in beside the menu, and go back beside it
  const ref = useRef<HTMLDivElement>(null), was = useRef(v.low), [out, setOut] = useState('')
  useLayoutEffect(() => {
    const a = was.current, b = v.low; was.current = b; if (a === b || !(a === 'menu' || b === 'menu') || !a || !b || b === 'tour' || calm()) return
    setOut(a); const d = b === 'menu' ? -1 : 1, box = ref.current!, now = box.querySelector<HTMLElement>('[data-now] > :last-child'); if (now) { now.style.animation = 'none'; now.animate(d > 0 ? [{ transform: 'translateX(100%)' }, { transform: 'none' }] : [{ transform: 'translateX(-100%)' }, { transform: 'none' }], T).finished.then(q => q.cancel(), () => {}) }
    const t = setTimeout(() => setOut(''), 330); return () => { clearTimeout(t); setOut('') }
  }, [v.low])
  useLayoutEffect(() => { if (!out) return; const e = ref.current!.querySelector<HTMLElement>('[data-was] > :last-child'); if (e) { e.style.animation = 'none'; e.style.zIndex = out === 'menu' ? '59' : '61'; e.animate([{ transform: 'none' }, { transform: `translateX(${out === 'menu' ? -100 : 100}%)` }], T) } }, [out])
  const O = LOWS[out]
  return <div ref={ref} className="contents">
    {P && <Suspense>{<P />}</Suspense>}
    {L && <>{v.low !== 'tour' && !(v.low === 'plans' && /^(p|remind)$/.test(v.rest[0])) && <Scrim close={close} name={v.low === 'offline' ? 'Cancel' : 'Close'} />}<div data-now className="contents"><Suspense><L key={v.low} rest={v.rest} close={close} sub={v.sub} /></Suspense></div></>}
    {O && <div data-was className="contents" inert><O rest={[]} close={() => {}} sub /></div>}
  </div>
}
