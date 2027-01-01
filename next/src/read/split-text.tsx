import { memo, useLayoutEffect, useRef, useState } from 'react'
import { Html } from '../library/Book'
import { dress, openCode, safe } from '../library/html'
import { peek, push, type At } from '../lib/nav'
import { useFile } from '../lib/files'
import { useEnts, useVix, type Ents, type Vix } from '../study/data'
import { Sheet } from '../ui/Sheet'
import { putNames, type Find } from '../library/reader/names'
import { namer } from './split-names'
import { useWords, wordsIn } from './split-words'
import type { Below } from './split-content'
import './split.css'

type Open = { note: string; n: string } | { table: string }

let last: { k: string; f: Find } | null = null
const finder = (E: Ents, V: Vix, b: number, c: number) => { const k = `${b}.${c}`; if (last?.k !== k) last = { k, f: namer(E, V, b, c) }; return last.f }
// one entry of a commentary. It is put on the page once, and again when the names arrive, so a selection isn't lost
export const Rich = memo(function Rich({ html, b, c, open }: { html: string; b: number; c: number; open: (x: Open) => void }) {
  const { E } = useEnts(), V = useVix(), W = useWords(html), vm = useFile('conc/vmap.json') // vmap: how many verses a chapter has, so a link to a verse that isn't there is no link
  const box = useRef<HTMLDivElement>(null), to = useRef(new Map<string, At>())
  useLayoutEffect(() => {
    const root = dress(safe(html), { b, c, at: b < 0 ? -1e9 : 0, sure: b >= 0 }, 'below-'); to.current = new Map()
    const f = E && V && finder(E, V, b, c); if (f || W) putNames(root, t => [...(f ? f(t, false) : []), ...(W ? wordsIn(W, t) : [])].sort((x, y) => x.i - y.i), to.current)
    box.current!.replaceChildren(...root.childNodes)
  }, [html, b, c, E, V, W, vm])
  const tap = (e: React.MouseEvent | React.KeyboardEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-to],[data-r],a.ufn,button[data-full]'); if (!t) return
    e.preventDefault()
    if (t.dataset.to) peek(to.current.get(t.dataset.to)!)
    else if (t.dataset.r) openCode(t.dataset.r)
    else if (t.dataset.full) open({ table: t.closest('.utbl')?.querySelector('table')?.outerHTML ?? '' })
    else open({ note: t.dataset.h ?? '', n: t.textContent ?? '' })
  }
  return <div ref={box} className="below-cm" onClick={tap} onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).getAttribute('role') === 'button') tap(e) }} />
})

const label = 'font-sans text-[max(11px,.75rem)] font-bold text-primary'
// The text of the lower pane. data-v is what keeps the two panes on the same verse. Ids belong to the upper pane only
export const Blocks = memo(function Blocks({ x, b, c, jump }: { x: Below; b: number; c: number; jump: (v: number) => void }) {
  const [open, setOpen] = useState<Open | null>(null)
  return <>
    {x.blocks.map((k, i) => (
      <div key={i} data-v={k.v} className="mb-[6px] py-[6px]">
        {k.k === 'verse' ? <button type="button" className="align-baseline leading-[inherit]" onClick={() => jump(k.v)}><Num>{k.n}</Num><span lang={x.lang}>{k.t}</span></button>
          : k.k === 'head' ? <p className={label}>{k.n}</p>
          : k.k === 'note' ? <button type="button" className="w-full leading-[inherit]" onClick={() => push('note-' + k.note)}><span className={`block ${label}`}>{k.n}</span><span className="block font-bold">{k.t}</span><span className="block text-ink2">{k.ps![0]}</span></button>
          : <>
            <button type="button" className={`min-h-[28px] leading-[normal] ${label}`} onClick={() => jump(k.v)}>{k.n}</button>
            {k.t && <p className="mt-[2px] font-bold">{k.t}</p>}
            {k.html !== undefined && <Rich html={k.html} b={b} c={c} open={setOpen} />}
            {k.ps?.map((t, j) => <p key={j} className="mt-[4px] text-ink2">{t}</p>)}
          </>}
      </div>))}
    {open && ('note' in open ? <Sheet title={`Note ${open.n}`} onClose={() => setOpen(null)}><Html html={open.note} className="book note" /></Sheet> : <Sheet title="Table" onClose={() => setOpen(null)}><Html html={open.table} className="book wide overflow-x-auto" /></Sheet>)}
  </>
})
const Num = ({ children }: { children: string }) => <span className="mr-[4px] align-[.45em] font-sans text-[.6em] font-semibold text-muted">{children}</span>
