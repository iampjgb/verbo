import { useCallback, useLayoutEffect, useRef } from 'react'
import { Icon } from '../ui/Icon'
import { useChoices } from './split-content'

// What to show below the Bible text: every commentary, the chapter guide, your notes, and every Bible
export function BelowSheet({ b, c, now, pick, onClose }: { b: number; c: number; now: string; pick: (res: string) => void; onClose: () => void }) {
  const list = useChoices(b, c), ref = useRef<HTMLDialogElement>(null), gone = useRef(false)
  const close = useCallback(() => { if (gone.current) return; gone.current = true; ref.current?.classList.add('out'); setTimeout(onClose, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230) }, [onClose])
  useLayoutEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); return () => d.close() }, []) // closing it gives the focus back to what opened it
  return (
    <dialog ref={ref} aria-label="Show below the Bible text" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === ref.current) close() }}
      className="sheet h-[80%] max-w-none! rounded-t-[24px]! bg-surface! leading-[normal] backdrop:bg-[rgba(0,0,0,.42)]! sm:max-w-[640px]! lg:left-[92px]!">
      <div aria-hidden="true" className="mx-auto mt-[9px] mb-[2px] h-[5px] w-[44px] flex-none rounded-[3px] bg-muted opacity-40" />
      <header className="flex min-h-[48px] flex-none items-center pr-[8px] pl-[20px]">
        <h2 className="min-w-0 flex-1 font-serif text-[1.25rem] font-semibold">Show below</h2>
        <button type="button" className="icb" aria-label="Close" onClick={close}><Icon n="close" /></button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[24px]">
        {list.map(x => <div key={x.res}>
          {x.group && <h3 className="mx-[20px] mt-[14px] mb-[2px] text-[.8125rem] font-semibold text-ink2">{x.group}</h3>}
          <button type="button" aria-pressed={x.res === now} onClick={() => { pick(x.res); close() }} className="flex min-h-[52px] w-full items-center gap-[14px] px-[20px] py-[10px]">
            <span className="flex min-w-0 flex-1 flex-col"><span className="text-[1rem] font-semibold">{x.name}</span><span className="text-[.8125rem] text-muted">{x.sub}</span></span>
            {x.res === now && <span className="text-primary"><Icon n="check" size={20} /></span>}
          </button>
        </div>)}
        <p className="mx-[20px] mt-[14px] mb-[24px] text-[.8125rem] leading-[1.45] text-muted">With the panes linked, scrolling either one keeps the other on the same verse.</p>
      </div>
    </dialog>
  )
}
