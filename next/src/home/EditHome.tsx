// Edit Home (the live app's overlay 'hqedit'): the parts of Home in their order, each with a switch, the cards of Today,
// Add a widget, and Reset Home to the usual layout. Drag a row by its grip, or move it with the arrow keys.
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { moveSec, PICKS, resetHome, SEC, toggleSec, togglePick, useHome, type Sec } from './layout'
import { openW } from './widgets/defs'
import { Wic, WIcon } from './widgets/icons'

// the parts the trial doesn't draw yet say so under their name; their switch and place are kept all the same, for the live app
const NOT_YET: Partial<Record<Sec, string>> = { recent: 'Not part of this trial yet', chap: 'Not part of this trial yet' }

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="relative h-11 w-12 flex-none self-center rounded-xl">
      <span aria-hidden="true" className={`absolute top-[9px] left-0 h-[26px] w-12 rounded-full border ${on ? 'border-primary bg-primary' : 'border-control bg-surface'}`} />
      <i aria-hidden="true" className={`absolute top-3 h-5 w-5 rounded-full ${on ? 'left-6 bg-on-primary' : 'left-1 bg-muted'}`} />
    </button>
  )
}

export default function EditHome({ close }: { close: () => void }) {
  const H = useHome(), box = useRef<HTMLDivElement>(null), [drag, setDrag] = useState<{ i: number; dy: number; to: number } | null>(null)
  // the grip: the row follows the finger, the others make room, and it is put where it was let go
  const grab = (e: PointerEvent<HTMLButtonElement>, i: number) => {
    if (e.button > 0) return
    const rows = [...(box.current?.children ?? [])] as HTMLElement[], tops = rows.map(r => r.getBoundingClientRect()), y0 = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault()
    const to = (y: number) => { const mid = tops[i].top + tops[i].height / 2 + y - y0; let t = i; tops.forEach((r, j) => { if (j < i && mid < r.top + r.height / 2) t = Math.min(t, j); if (j > i && mid > r.top + r.height / 2) t = Math.max(t, j) }); return t }
    setDrag({ i, dy: 0, to: i })
    const el = e.currentTarget, mv = (ev: globalThis.PointerEvent) => setDrag({ i, dy: ev.clientY - y0, to: to(ev.clientY) })
    const up = (ev: globalThis.PointerEvent) => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); setDrag(null); const t = to(ev.clientY); if (t !== i) moveSec(i, t) }
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }
  const key = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (!d) return
    e.preventDefault(); if (moveSec(i, i + d)) setTimeout(() => (box.current?.querySelector(`[data-hqi="${i + d}"] [data-grip]`) as HTMLElement | null)?.focus(), 30)
  }
  const shift = (j: number) => { if (!drag || j === drag.i) return 0; const h = (box.current?.children[drag.i] as HTMLElement | undefined)?.offsetHeight ?? 0; return j > drag.i && j <= drag.to ? -h : j < drag.i && j >= drag.to ? h : 0 }
  return (
    <Sheet title="Edit Home" onClose={close} done>
      <div className="pt-2 -mx-1">
        <p className="mb-3 text-[.875rem] leading-[1.45] text-muted">Drag to reorder. Switch off what you don’t need.</p>
        <div ref={box} className="card flex flex-col py-1">
          {H.order.map((k, i) => {
            const [t, d0, ic, kc] = SEC[k as Sec], on = !H.off[k], d = NOT_YET[k as Sec] ?? d0, lift = drag?.i === i
            return (
              <div key={k} data-hqi={i} data-sec={k} className={`relative grid grid-cols-[44px_36px_minmax(0,1fr)_auto] items-center gap-x-1.5 py-1.5 pr-2.5 ${lift ? 'z-2 rounded-[14px] bg-surface shadow-[0_10px_26px_rgba(0,0,0,.18)] outline-2 outline-primary' : 'transition-transform duration-160'}`} style={{ transform: lift ? `translateY(${drag!.dy}px)` : shift(i) ? `translateY(${shift(i)}px)` : undefined }}>
                <button type="button" data-grip aria-label={`Move ${t}. Use the up and down arrow keys.`} className="flex min-h-11 w-11 cursor-grab touch-none items-center justify-center text-muted" onPointerDown={e => grab(e, i)} onKeyDown={e => key(e, i)}><WIcon n="grip" size={20} /></button>
                <Wic n={ic} kc={kc} big />
                <span className="flex min-w-0 flex-col"><span className={`text-[1rem] font-semibold ${on ? 'text-ink' : 'text-muted'}`}>{t}</span><span className="mt-px text-[.8125rem] leading-[1.4] text-muted">{d}</span></span>
                <Switch on={on} label={`Show ${t}`} onClick={() => toggleSec(k)} />
                {k === 'today' && <span role="group" aria-label="Cards in Today" className="col-[2/-1] mt-1.5 mb-1 grid grid-cols-2 gap-1.5">
                  {PICKS.map(([p, name, short]) => { const sel = H.today.includes(p); return (
                    <button key={p} type="button" aria-pressed={sel} aria-label={name} onClick={() => togglePick(p)} className={`min-h-11 min-w-11 rounded-full border px-1.5 py-1 text-[.8125rem] leading-[1.25] font-semibold [overflow-wrap:anywhere] ${sel ? 'border-primary bg-tint text-primary' : 'border-control bg-surface text-ink'}`}>{sel ? '✓ ' : ''}{short}</button>
                  ) })}
                </span>}
              </div>
            )
          })}
        </div>
        <button type="button" className="mt-2.5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-control bg-surface text-[.9375rem] font-semibold text-primary" onClick={() => { close(); openW('add') }}><Icon n="plus" size={18} />Add a widget</button>
        <button type="button" className="mx-auto mt-2.5 block min-h-11 text-[.875rem] font-medium text-muted" onClick={resetHome}>Reset Home to the usual layout</button>
      </div>
    </Sheet>
  )
}
