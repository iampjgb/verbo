import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

// A drawer from the bottom. The browser's own <dialog> keeps the focus inside, makes the page behind it still, and closes on Escape.
// sub: a line under its name. foot: stays at the bottom while the rest scrolls
export function Sheet({ title, sub, onClose, children, pin, foot }: { title: string; sub?: ReactNode; onClose: () => void; children: ReactNode; pin?: ReactNode; foot?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), gone = useRef(false)
  const close = useCallback(() => {
    if (gone.current) return
    gone.current = true
    ref.current?.classList.add('out')
    setTimeout(onClose, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230)
  }, [onClose])
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal() }, [])
  return (
    <dialog ref={ref} className="sheet" aria-label={title} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === ref.current) close() }}>
      <header className="flex flex-none items-center justify-between pt-2 pr-2 pl-5">
        {sub ? <div className="min-w-0"><h2 className="font-serif text-[1.1875rem] font-semibold">{title}</h2><p className="text-[.8125rem] text-muted">{sub}</p></div> : <h2 className="font-serif text-[1.1875rem] font-semibold">{title}</h2>}
        <button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button>
      </header>
      {pin && <div className="flex-none px-5 pb-3">{pin}</div>}
      <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 ${foot ? 'pb-4' : 'pb-[calc(24px+env(safe-area-inset-bottom))]'}`}>{children}</div>
      {foot && <div className="flex-none px-5 pt-[10px] pb-[calc(14px+env(safe-area-inset-bottom))]">{foot}</div>}
    </dialog>
  )
}
