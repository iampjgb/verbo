import { useRef } from 'react'
import { peekClose } from '../lib/nav'
import { showAll, sqMenu, useTabs } from './tabs'

// The square with the number of tabs: on every page, always the last item. A tap shows the tabs; a hold offers New tab, Close this tab and Show all tabs
export function TabsSq({ className = '' }: { className?: string }) {
  const { list } = useTabs(), n = list.length, t = useRef(0), held = useRef(0)
  const up = () => { clearTimeout(t.current); t.current = 0 }
  return (
    <button type="button" data-tabsq aria-label={n === 1 ? 'Tabs, 1 open' : `Tabs, ${n} open`}
      onClick={() => { if (Date.now() - held.current < 900) { held.current = 0; return } peekClose(); showAll() }}
      onPointerDown={e => { if (e.button > 0) return; up(); t.current = window.setTimeout(() => { t.current = 0; held.current = Date.now(); try { navigator.vibrate?.(10) } catch { /* no buzz */ } sqMenu(true) }, 500) }}
      onPointerUp={up} onPointerCancel={up} onPointerLeave={up} onContextMenu={e => e.preventDefault()}
      className={`order-99 flex h-[44px] w-[44px] flex-none items-center justify-center select-none [-webkit-touch-callout:none] active:opacity-70 ${className}`}>
      <span className="h-[22px] min-w-[22px] rounded-[6px] border-2 border-current px-[4px] text-center text-[max(11px,calc(12px*min(var(--ts),1.12)))] leading-[18px] font-bold">{n}</span>
    </button>
  )
}
