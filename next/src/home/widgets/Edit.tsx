// Edit widgets and Add a widget (the live app's ovWidgets and ovWAdd drawers)
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { BOOKS } from '../../lib/bible'
import { useStore } from '../../lib/store'
import { personOfDay, planNow, wordOfDay } from '../../lib/today'
import { Sheet } from '../../ui/Sheet'
import { Icon } from '../../ui/Icon'
import { add, clean, def, FIRST, move, remove, votdAt, WDEFS } from './defs'
import { WIcon, WName, type Open } from './Tiles'

export default function Edit({ page, set }: { page: Exclude<Open, null>; set: (o: Open) => void }) {
  return page === 'add' ? <Add done={() => set('edit')} /> : <Widgets close={() => set(null)} />
}

// what each widget shows now, under its name; three of them are on Home's Today too
const IN_TODAY = new Set(['votd', 'plan', 'memorize'])
function useTitle() {
  const P = planNow(useStore('plans').list), { b, c, v } = useStore('place'), w = wordOfDay()
  return (id: string): string => ({ votd: votdAt(0).ref, plan: P ? P.def.name : 'Start a plan', memorize: 'Memory verses', person: personOfDay().name, word: `${w.say} · ${w.means}`, people: 'Who’s here', refs: `${BOOKS[b]?.[0]} ${c}:${v}`, note: 'Your most recent note' } as Record<string, string>)[id] ?? ''
}

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="relative h-11 w-12 flex-none">
      <span aria-hidden="true" className={`absolute top-[9px] left-[3px] h-[26px] w-[42px] rounded-full border ${on ? 'border-primary bg-primary' : 'border-line bg-chip'}`} />
      <i aria-hidden="true" className={`absolute top-3 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.35)] transition-[left] duration-160 ${on ? 'left-[22px]' : 'left-1.5'}`} />
    </button>
  )
}

function Widgets({ close }: { close: () => void }) {
  const L = clean(useStore('widgets').list) ?? FIRST, off = WDEFS.filter(d => !L.some(w => w.id === d.id)), title = useTitle()
  const box = useRef<HTMLDivElement>(null), [drag, setDrag] = useState<{ i: number; dy: number; to: number } | null>(null)
  // the grip: the finger moves the row, the others make room, and it is put where it was let go
  const grab = (e: PointerEvent<HTMLButtonElement>, i: number) => {
    const rows = [...(box.current?.children ?? [])] as HTMLElement[], tops = rows.map(r => r.getBoundingClientRect()), y0 = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault()
    const at = (y: number) => { const mid = tops[i].top + tops[i].height / 2 + y - y0; let to = i; tops.forEach((r, j) => { if (j < i && mid < r.top + r.height / 2) to = Math.min(to, j); if (j > i && mid > r.top + r.height / 2) to = Math.max(to, j) }); return to }
    setDrag({ i, dy: 0, to: i })
    const el = e.currentTarget, mv = (ev: globalThis.PointerEvent) => setDrag({ i, dy: ev.clientY - y0, to: at(ev.clientY) })
    const up = (ev: globalThis.PointerEvent) => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); setDrag(null); const to = at(ev.clientY); if (to !== i) move(i, to) }
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }
  const key = (e: KeyboardEvent, i: number) => { const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (!d) return; e.preventDefault(); if (move(i, i + d)) requestAnimationFrame(() => (box.current?.children[i + d]?.querySelector('[data-grip]') as HTMLElement | null)?.focus()) }
  const shift = (j: number) => { if (!drag || j === drag.i) return 0; const h = (box.current?.children[drag.i] as HTMLElement | undefined)?.offsetHeight ?? 0; return j > drag.i && j <= drag.to ? -h : j < drag.i && j >= drag.to ? h : 0 }
  return (
    <Sheet title="Edit widgets" onClose={close}>
      <p className="mx-1 text-[.8125rem] text-muted">Drag to reorder.</p>
      {L.length > 0 && <>
        <h3 className="mx-1 mt-3.5 mb-1.5 text-[.8125rem] font-semibold text-muted">On Home</h3>
        <div ref={box} className="card p-0">
          {L.map((w, i) => { const d = def(w.id)!, sub = [title(w.id), IN_TODAY.has(w.id) ? 'already in Today' : ''].filter(Boolean).join(' · ')
            return (
              <div key={w.id} data-wid={w.id} className={`relative flex min-h-[58px] items-center gap-2.5 rounded-2xl bg-surface py-1 pr-1 pl-3 ${drag?.i === i ? 'z-3 shadow-[0_10px_24px_rgba(0,0,0,.18)]' : 'transition-transform duration-160'}`} style={{ transform: drag?.i === i ? `translateY(${drag.dy}px)` : shift(i) ? `translateY(${shift(i)}px)` : undefined }}>
                <WName ic={d.ic} kc={d.kc} name={d.name} desc={sub} />
                <Switch on label={`Remove ${d.name}`} onClick={() => remove(w.id)} />
                <button type="button" data-grip aria-label={`Move ${d.name}. Use the arrow keys.`} className="flex h-11 w-10 flex-none touch-none items-center justify-center text-muted" onPointerDown={e => grab(e, i)} onKeyDown={e => key(e, i)}><WIcon n="grip" size={20} /></button>
              </div>
            ) })}
        </div>
      </>}
      {off.length > 0 && <>
        <h3 className="mx-1 mt-3.5 mb-1.5 text-[.8125rem] font-semibold text-muted">Hidden</h3>
        <div className="card p-0">
          {off.map(d => (
            <div key={d.id} className="flex min-h-[58px] items-center gap-2.5 py-1 pr-1 pl-3">
              <WName ic={d.ic} kc={d.kc} name={d.name} desc={d.desc} />
              <Switch on={false} label={`Show ${d.name}`} onClick={() => add([d.id])} />
              <span className="w-10 flex-none" />
            </div>
          ))}
        </div>
      </>}
    </Sheet>
  )
}

function Add({ done }: { done: () => void }) {
  const L = clean(useStore('widgets').list) ?? FIRST, [pick, setPick] = useState<Record<string, boolean>>({}), n = WDEFS.filter(d => pick[d.id] && !L.some(w => w.id === d.id))
  return (
    <Sheet title="Add a widget" onClose={done}>
      <div className="flex flex-col gap-3 pt-1">
        <p className="text-[.875rem] leading-[1.45] text-muted">Tap the widgets you want, then Add.</p>
        {WDEFS.map(d => L.some(w => w.id === d.id)
          ? <div key={d.id} className="flex items-center gap-3 py-1.5"><WName ic={d.ic} kc={d.kc} name={d.name} desc={d.desc} /><span className="px-2 text-[.8125rem] font-semibold text-muted">On Home</span></div>
          : <button key={d.id} type="button" role="checkbox" aria-checked={!!pick[d.id]} onClick={() => setPick(p => ({ ...p, [d.id]: !p[d.id] }))} className={`flex w-full items-center gap-3 rounded-[14px] px-1.5 py-2 ${pick[d.id] ? 'bg-tint' : ''}`}>
              <WName ic={d.ic} kc={d.kc} name={d.name} desc={d.desc} />
              <span aria-hidden="true" className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full ${pick[d.id] ? 'bg-primary text-on-primary' : 'bg-chip text-transparent'}`}><Icon n="check" size={16} /></span>
            </button>)}
        {n.length > 0 && <button type="button" className="btn sticky bottom-2 mt-1 w-full bg-primary text-on-primary shadow-p" onClick={() => { add(n.map(d => d.id)); done() }}>{n.length === 1 ? 'Add ' + n[0].name : `Add ${n.length} widgets`}</button>}
      </div>
    </Sheet>
  )
}
