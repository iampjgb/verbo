import { useCallback, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

// A drawer from the bottom. The browser's own <dialog> keeps the focus inside, makes the page behind it still, and closes on Escape.
export function Sheet({ title, onClose, children, pin }: { title: string; onClose: () => void; children: ReactNode; pin?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), gone = useRef(false)
  const close = useCallback(() => {
    if (gone.current) return
    gone.current = true
    ref.current?.classList.add('out')
    setTimeout(onClose, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230)
  }, [onClose])
  useLayoutEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); return () => d.close() }, []) // closing it gives the focus back to what opened it
  return (
    <dialog ref={ref} className="sheet" aria-label={title} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === ref.current) close() }}>
      <header className="flex flex-none items-center justify-between pt-2 pr-2 pl-5">
        <h2 className="font-serif text-[1.1875rem] font-semibold">{title}</h2>
        <button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button>
      </header>
      {pin && <div className="flex-none px-5 pb-3">{pin}</div>}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(24px+env(safe-area-inset-bottom))]">{children}</div>
    </dialog>
  )
}
