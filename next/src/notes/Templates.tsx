import { useEffect, useRef, type ReactNode } from 'react'
import { menu, menuBack } from '../lib/nav'
import { Choice, Lbl, Low, Page, Pill, Seg, Sw, Swipe } from '../menu/frame'
import type { On } from '../menu/Menu'
import { useLib } from './db'
import { all, hidden, starts } from './tpl'
import { Gl } from './tools'
import { addPart, bringIn, change, drop, dropPart, isList, keep, movePart, now, put, remove, setPart, setPref, shareAll, typeOf, TYPES, useEd } from './tpledit'

// Your own templates, as in the live app: Manage templates, the page where one is made (ntplMng, ntplEdit), and its Add part drawer
const N = 'block text-[1rem] font-semibold', D = 'block text-[.8125rem] text-muted', L = 'flex flex-col gap-[6px] text-[.8125rem] font-semibold text-muted'
const BOX = 'box-border min-h-[48px] w-full rounded-[14px] border border-line bg-surface px-[14px] text-[max(16px,1rem)] font-normal text-ink'
const SEL = '[font-family:revert] min-h-[44px] rounded-[12px] border border-line bg-surface pl-[10px] text-[max(16px,1rem)] font-normal text-ink'

export default function Manage() {
  const { tpls, prefs } = useLib(), T = all(tpls), mine = T.filter(t => t.mine), off = hidden(prefs), ask = useRef<HTMLInputElement>(null), opts = T.filter(t => t.id === 'b:blank' || t.g !== 'start').map((t): [string, string] => [t.id, t.name])
  return (
    <Page title="Manage templates" body="gap-[10px]">
      <Lbl>Defaults</Lbl>
      <div className={L}><span aria-hidden="true">New Bible notes start with</span><Choice label="New Bible notes start with" list={opts} value={starts(prefs, false)} on={v => setPref({ defBible: v })} className={SEL} /></div>
      <div className={L}><span aria-hidden="true">New book notes start with</span><Choice label="New book notes start with" list={opts} value={starts(prefs, true)} on={v => setPref({ defBook: v })} className={SEL} /></div>
      <Lbl className="mt-[10px]">My templates</Lbl>
      {mine.map((m, i) => { const u = tpls[i]; return <Swipe key={m.id} name="Delete" go={() => void remove(u, i)} flat><button type="button" onClick={() => change(u)} className="flex min-h-[60px] w-full items-center gap-[10px] rounded-[12px] border border-line bg-surface px-[14px] py-[8px] text-left active:opacity-70"><span className="min-w-0 flex-1"><span className={N}>{m.name}</span><span className={D}>{m.desc}</span></span><span className="text-[.875rem] text-muted">Edit</span></button></Swipe> })}
      {!mine.length && <p className="text-[.875rem] text-muted">None yet. Make one with New template, or Save as template from a note.</p>}
      <div className="flex gap-[10px]"><Pill go={() => ask.current!.click()} className="flex-1">Import</Pill><Pill go={() => shareAll(tpls)} className="flex-1">Share mine</Pill></div>
      <input ref={ask} type="file" accept=".json,application/json" aria-label="A file with templates" className="hidden" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void bringIn(f) }} />
      <Lbl className="mt-[10px]">Show in the list</Lbl>
      {T.filter(t => t.id !== 'b:blank').map(t => { const on = !off.includes(t.id); return <div key={t.id} className="flex min-h-[52px] items-center gap-[10px] text-[1rem]"><span className="flex-1">{t.name + (t.mine ? ' (mine)' : '')}</span><Sw name={`Show ${t.name} in the list`} on={on} flip={() => setPref({ hidden: on ? [...off, t.id] : off.filter(x => x !== t.id) })} /></div> })}
    </Page>
  )
}

const CHIP = 'min-h-[40px] rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70', plain = 'border-control bg-surface font-medium text-ink'
export function Edit() {
  const ed = useEd(), { tpls } = useLib(), box = useRef<HTMLDivElement>(null), drag = useRef<{ i: number; el: HTMLElement } | null>(null), none = !ed
  useEffect(() => { if (none) menuBack() }, [none]) // opened by its address, with nothing to change
  useEffect(() => () => { setTimeout(() => { if (!location.hash.startsWith('#menu/template')) drop() }) }, [])
  if (!ed) return null
  const at = tpls.findIndex(t => t.id === ed.id)
  // the grip: the part follows the finger past the others
  const move = (e: React.PointerEvent) => {
    const m = drag.current; if (!m) return; const r = box.current!.children[m.i]?.getBoundingClientRect(); if (!r) return
    if (e.clientY < r.top - 4 && movePart(m.i, -1)) m.i--; else if (e.clientY > r.bottom + 4 && movePart(m.i, 1)) m.i++
    ;[...box.current!.children].forEach((x, k) => x.toggleAttribute('data-drag', k === m.i))
  }
  const end = () => { drag.current = null; box.current?.querySelectorAll('[data-drag]').forEach(x => x.removeAttribute('data-drag')) }
  return (
    <Page title={ed.fresh ? 'New template' : 'Edit template'} shut="Close without saving" body="gap-[12px]" act={<Pill pri className="mr-[6px]" go={() => void keep().then(ok => { if (ok) menuBack() })}>Save</Pill>}>
      <input aria-label="Template name" placeholder="Template name" value={ed.name} onChange={e => put({ name: e.target.value })} autoComplete="off" className={BOX} />
      <Lbl className="mt-[4px]">Show for</Lbl>
      <Seg lit="bg-surface" name="Show for" list={[['bible', 'Bible'], ['books', 'Books'], ['both', 'Both']]} now={ed.show} on={show => put({ show })} />
      <Lbl className="mt-[6px]">Parts</Lbl>
      <p className="-mt-[4px] text-[.8125rem] text-muted">Drag the grip to reorder. Tap a part to edit it.</p>
      <div ref={box} className="flex touch-pan-y flex-col gap-[8px]" onPointerMove={move} onPointerUp={end} onPointerCancel={end}>{ed.parts.map((p, i) => {
        const T = typeOf(p.t), open = ed.sel === i, l = isList(p.t), n = p.n || 1, hint = p.t === 'h' || l
        return <div key={i} className={`rounded-[12px] border bg-surface data-drag:border-primary data-drag:shadow-2 ${open ? 'border-primary' : 'border-line'} ${p.sub ? 'ml-[24px]' : ''}`}>
          <div className="flex min-h-[68px] items-center gap-[8px] py-[4px] pr-[8px]">
            <span aria-hidden="true" onPointerDown={e => { e.preventDefault(); drag.current = { i, el: e.currentTarget }; box.current!.setPointerCapture(e.pointerId); box.current!.children[i].toggleAttribute('data-drag', true) }} className="flex w-[36px] cursor-grab touch-none items-center justify-center self-stretch text-muted"><svg width="20" height="20" viewBox="0 0 24 24">{[7, 12, 17].flatMap(y => [9, 15].map(x => <circle key={x + '-' + y} cx={x} cy={y} r="1.2" fill="currentColor" stroke="currentColor" strokeWidth="1.8" />))}</svg></span>
            <span aria-hidden="true" className="flex h-[32px] w-[32px] flex-none items-center justify-center rounded-[8px] bg-chip text-ink2"><Gl n={T[3]} size={18} /></span>
            <button type="button" aria-expanded={open} onClick={() => put({ sel: open ? -1 : i })} className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center text-left"><span className="block text-[.9375rem] font-semibold">{p.t === 'hr' ? 'Divider' : p.title || T[1]}</span><span className={D}>{T[1] + (p.hint ? ` · “${p.hint}”` : '') + (l ? ` · ${n} ${n === 1 ? 'item' : 'items'}` : '')}</span></button>
          </div>
          {open && <div className="flex flex-col gap-[10px] px-[12px] pt-[4px] pb-[12px]">
            {p.t !== 'hr' && <label className={L}>Title<input aria-label="Part title" value={p.title ?? ''} onChange={e => setPart(i, { title: e.target.value })} autoComplete="off" className={BOX.replace('text-ink', 'text-muted')} /></label>}
            {hint && <label className={L}>Hint<input aria-label="Hint" placeholder="A faded prompt, shown until you write" value={p.hint ?? ''} onChange={e => setPart(i, { hint: e.target.value })} autoComplete="off" className={BOX.replace('text-ink', 'text-muted')} /></label>}
            {l && <div className="flex items-center gap-[6px] text-[.8125rem] font-semibold text-muted">Items to start with<span className="flex-1" /><Step name="Fewer items" go={() => setPart(i, { n: Math.max(1, n - 1) })}>−</Step><b className="min-w-[24px] text-center">{n}</b><Step name="More items" go={() => setPart(i, { n: Math.min(10, n + 1) })}>+</Step></div>}
            <div className="flex flex-wrap gap-[8px]">
              {(hint || p.t === 'draw') && <button type="button" aria-pressed={!!p.sub} onClick={() => setPart(i, { sub: !p.sub })} className={`${CHIP} ${p.sub ? 'border-primary bg-primary font-semibold text-on-primary' : plain}`}>Sub-part</button>}
              <button type="button" aria-label="Move up" onClick={() => movePart(i, -1)} className={`${CHIP} ${plain}`}>↑</button><button type="button" aria-label="Move down" onClick={() => movePart(i, 1)} className={`${CHIP} ${plain}`}>↓</button>
              <span className="flex-1" /><button type="button" onClick={() => dropPart(i)} className={`${CHIP} border-control bg-surface font-medium text-danger`}>Remove</button>
            </div>
          </div>}
        </div>
      })}</div>
      <button type="button" onClick={() => menu('template/add')} className="flex min-h-[48px] flex-none items-center justify-center gap-[6px] rounded-[12px] border border-control text-[.9375rem] font-semibold text-ink active:opacity-70"><Gl n="plus" size={18} />Add part</button>
      {!ed.fresh && at >= 0 && <Pill go={() => { const u = tpls[at]; menuBack(1, () => void remove(u, at)) }} className="mt-[12px] text-danger!">Delete template</Pill>}
    </Page>
  )
}
const Step = ({ name, go, children }: { name: string; go: () => void; children: ReactNode }) => <button type="button" aria-label={name} onClick={go} className="inline-flex h-[44px] w-[44px] flex-none items-center justify-center rounded-[22px] text-[.8333rem] font-normal">{children}</button>

export function AddPart({ close }: On) {
  return <Low name="Add part" close={close} body="pb-[calc(16px+env(safe-area-inset-bottom))]">{TYPES.map(([t, n, d, ic]) => <button key={t} type="button" onClick={() => { if (now()) addPart(t); close() }} className="flex min-h-[60px] w-full items-center gap-[12px] px-[20px] py-[8px] text-left active:opacity-70"><span aria-hidden="true" className="flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[10px] bg-chip text-primary"><Gl n={ic} size={20} /></span><span className="min-w-0 flex-1"><span className={N}>{n}</span><span className={D}>{d}</span></span></button>)}</Low>
}
