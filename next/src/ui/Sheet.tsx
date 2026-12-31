import { useCallback, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

// A drawer from the bottom. The browser's own <dialog> keeps the focus inside, makes the page behind it still, and closes on Escape.
// sub: a line under its name. foot: stays at the bottom while the rest scrolls. back: a Back arrow before the title, for a page inside the drawer. done: a Done button in place of the cross (Edit Home). stay: only its own buttons close it (a recording is running). tall: as high as the screen allows, whatever is in it. end: a few words before the cross (2 of 5). high: a fixed height (72%). over: what it is, small and in color above its name. live: the measures of the live app's drawers (.sheet, .sh-head); acts: buttons before the cross, there
export function Sheet({ title, onClose, children, sub, pin, foot, back, done, label, stay, tall, end, high, over, live, acts, backName = 'Back' }: { backName?: string; title: string; sub?: ReactNode; onClose: () => void; children: ReactNode; pin?: ReactNode; foot?: ReactNode; back?: () => void; done?: boolean; label?: string; stay?: boolean; tall?: boolean; end?: string; high?: string; over?: string; live?: boolean; acts?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), gone = useRef(false)
  const close = useCallback(() => {
    if (gone.current) return
    gone.current = true
    ref.current?.classList.add('out')
    setTimeout(onClose, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230)
  }, [onClose])
  useLayoutEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); return () => d.close() }, []) // closing it gives the focus back to what opened it
  if (live) return (
    <dialog ref={ref} className="sheet max-h-[88dvh]! rounded-t-[24px]! bg-surface!" style={high ? { height: high } : undefined} aria-label={label ?? title} onCancel={e => { e.preventDefault(); if (!stay) close() }} onClick={e => { if (e.target === ref.current && !stay) close() }}>
      <span aria-hidden="true" className="mx-auto mt-[9px] mb-[2px] block h-[5px] w-[44px] flex-none rounded-[3px] bg-muted opacity-40" />
      <header className={`flex min-h-[48px] flex-none items-center pr-[8px] tl:py-[6px] txl:py-[6px] ${back ? 'pl-[8px]' : 'pl-[20px]'}`}>
        {back && <button type="button" className="icb" aria-label={backName} onClick={back}><Icon n="back" /></button>}
        <h2 className="min-w-0 flex-1 font-serif text-[calc(20px*min(var(--ts,1),1.45))] leading-[normal] font-semibold tl:leading-[1.2] txl:leading-[1.2]">{title}</h2>{acts}
        {!back && <button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button>}
      </header>
      {pin}<div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[calc(20px+env(safe-area-inset-bottom))]">{children}</div>{foot}
    </dialog>
  )
  return (
    <dialog ref={ref} className={tall ? 'sheet h-[92%] max-h-[92dvh]!' : 'sheet'} style={high ? { height: high } : undefined} aria-label={label ?? title} onCancel={e => { e.preventDefault(); if (!stay) close() }} onClick={e => { if (e.target === ref.current && !stay) close() }}>
      <header className={back || done ? `flex flex-none items-center gap-3 pt-2 ${back ? 'pl-1' : 'pl-5'} ${done ? 'pr-5' : 'pr-2'}` : 'flex flex-none items-center justify-between pt-2 pr-2 pl-5'}>
        {back && <button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button>}
        {over ? <div className="min-w-0 flex-1"><p aria-hidden="true" className="text-[.8125rem] font-semibold text-primary">{over}</p><h2 className="font-serif text-[1.1875rem] leading-[1.3] font-semibold">{title}</h2></div> : sub ? <div className={`min-w-0 ${back || done ? 'flex-1' : ''}`}><h2 className="font-serif text-[1.1875rem] font-semibold">{title}</h2><p className="text-[.8125rem] text-muted">{sub}</p></div> : <h2 className={`font-serif text-[1.1875rem] font-semibold ${back || done ? 'min-w-0 flex-1' : ''}`}>{title}</h2>}
        {done ? <button type="button" className="btn min-h-11 bg-primary text-on-primary" onClick={close}>Done</button> : stay ? <span className="h-11" /> : end ? <span className="flex items-center"><span className="mr-[4px] text-[.875rem] text-muted">{end}</span><button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button></span> : <button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button>}
      </header>
      {pin && <div className="flex-none px-5 pb-3">{pin}</div>}
      <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 ${foot ? 'pb-4' : 'pb-[calc(24px+env(safe-area-inset-bottom))]'}`}>{children}</div>
      {foot && <div className="flex-none px-5 pt-[10px] pb-[calc(14px+env(safe-area-inset-bottom))]">{foot}</div>}
    </dialog>
  )
}
