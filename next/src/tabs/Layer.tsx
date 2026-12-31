import { lazy, Suspense, useEffect } from 'react'
import { useHold } from '../lib/nav'
import { hideAll, holdMenu, sqMenu, useTabs } from './tabs'

const Switcher = lazy(() => import('./Switcher')), SqMenu = lazy(() => import('./Switcher').then(m => ({ default: m.SqMenu }))), HoldMenu = lazy(() => import('./Switcher').then(m => ({ default: m.HoldMenu })))

// Things with a hold of their own, and parts where a hold means something else, never offer Open in new tab
const SKIP = 'input,textarea,select,[contenteditable="true"],[contenteditable=""],.verse,header,[data-bars],[role="toolbar"],[role="switch"],[role="slider"],[role="tab"],[aria-pressed],[data-tabsq],[data-tabs],[data-hold],[data-act]'
let eat = 0
export const ate = () => Date.now() < eat
export const unEat = () => { eat = 0 }

// Touch and hold a button or link anywhere: Open here, Open in new tab, or in a new pinned tab
function wire(busy: () => boolean) {
  let tm = 0, sx = 0, sy = 0, el: HTMLElement | null = null
  const clear = () => { clearTimeout(tm); tm = 0 }
  const down = (e: PointerEvent) => {
    clear(); if (!e.isPrimary || e.button > 0 || busy()) return
    const b = (e.target as Element | null)?.closest?.('button,a'); if (!(b instanceof HTMLElement) || b.closest(SKIP)) return
    el = b; sx = e.clientX; sy = e.clientY
    tm = window.setTimeout(() => {
      tm = 0; if (!el?.isConnected) return; eat = Date.now() + 900; try { navigator.vibrate?.(10) } catch { /* no buzz */ }
      const lbl = (el.getAttribute('aria-label') || el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60); holdMenu({ lbl: lbl || 'This item', el })
    }, 520)
  }
  const move = (e: PointerEvent) => { if (tm && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) clear() }
  const click = (e: MouseEvent) => { if (eat && Date.now() < eat && !(e.target as Element | null)?.closest?.('[data-tabs]')) { eat = 0; e.stopPropagation(); e.preventDefault() } }
  const ctx = (e: Event) => { if (tm || busy()) e.preventDefault() }
  document.addEventListener('pointerdown', down, true); document.addEventListener('pointermove', move, true); document.addEventListener('click', click, true); document.addEventListener('contextmenu', ctx, true)
  for (const k of ['pointerup', 'pointercancel', 'scroll']) document.addEventListener(k, clear, true)
  return () => {
    clear(); document.removeEventListener('pointerdown', down, true); document.removeEventListener('pointermove', move, true); document.removeEventListener('click', click, true); document.removeEventListener('contextmenu', ctx, true)
    for (const k of ['pointerup', 'pointercancel', 'scroll']) document.removeEventListener(k, clear, true)
  }
}

let busyNow = false
export function TabsLayer() {
  const { open, sq, hold } = useTabs(); busyNow = open || !!hold
  useHold(hideAll, open); useHold(() => sqMenu(false), sq); useHold(() => holdMenu(null), !!hold) // Back of the phone closes them
  useEffect(() => wire(() => busyNow), [])
  useEffect(() => { if (!hold) return; const f = (e: KeyboardEvent) => { if (e.key === 'Escape') holdMenu(null) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [hold])
  return <Suspense>{open && <Switcher />}{sq && <SqMenu />}{hold && <HoldMenu />}</Suspense>
}
