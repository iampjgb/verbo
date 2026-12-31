import { useEffect, useRef, useState } from 'react'
import { isBad, useFile } from '../lib/files'
import { small } from '../lib/store'
import { Pill } from '../menu/frame'
import { Sheet } from '../ui/Sheet'
import { make, questions, suggest, swapBox, swapIn, textOf, type Ask, type En, type Lists } from './spell'

const EN = 'spell/en1.gz', PH = 'spell/ph1.gz'
let made: Lists | null = null
const mine = (): string[] => { try { const a = JSON.parse(small('words') ?? '[]') as unknown; return Array.isArray(a) ? a.map(String) : [] } catch { return [] } }
export type Fixed = { title: string; html: string | null; n: number; early: boolean } // html: null when only the title changed
type Run = { box: HTMLElement; was: string; t0: string; title: string; Q: Ask[] | null; i: number; fx: [string, string][]; done: boolean }

// "Check spelling": the title and the note, one word at a time, on a copy. The note itself changes once, at the end, as one step
export function SpellSheet({ html, title, put, undo, onClose }: { html: string; title: string; put: (x: Fixed) => void; undo: () => void; onClose: () => void }) {
  const E = useFile<En>(EN), P = useFile<string>(PH), [, draw] = useState(0), again = () => draw(z => z + 1), run = useRef<Run | null>(null), [typ, setTyp] = useState<string | null>(null), [my, setMy] = useState(false), field = useRef<HTMLInputElement>(null)
  if (!run.current) { const box = new DOMParser().parseFromString(html, 'text/html').body; run.current = { box, was: box.innerHTML, t0: title, title, Q: null, i: 0, fx: [], done: false } }
  const S = run.current, D = made ??= E && P ? make(E, P) : null, own = mine(), set = new Set(own.map(x => x.toLowerCase()))
  if (D && !S.Q) { S.Q = questions(D, [S.title, textOf(S.box).t], set); S.done = !S.Q.length }
  const q = S.done ? undefined : S.Q?.[S.i], hints = useRef<{ q?: Ask; l: string[] }>({ l: [] }); if (q && D && hints.current.q !== q) hints.current = { q, l: suggest(D, q.w, set).slice(0, 3) }
  const finish = (early: boolean) => { if (S.done) return; S.done = true; if (S.fx.length) put({ title: S.title, html: S.box.innerHTML === S.was ? null : S.box.innerHTML, n: S.fx.length, early }) }
  const next = () => { S.i++; setTyp(null); if (S.Q && S.i >= S.Q.length) finish(false); again() }
  const fix = (x: string) => { x = x.replace(/\s+/g, ' ').trim(); if (!q || !x) return; S.title = swapIn(S.title, q, x); swapBox(textOf(S.box), q, x); S.fx.push([q.w, x]); next() }
  useEffect(() => { if (typ !== null) { const e = field.current; if (e && document.activeElement !== e) { e.focus({ preventScroll: true }); e.setSelectionRange(e.value.length, e.value.length) } } }, [typ])
  const FOOT = 'mt-[4px] flex gap-[8px] pt-[14px] txl:flex-col', n = S.fx.length, close = useRef(() => {}); close.current = () => { finish(true); onClose() }
  const [shut] = useState(() => () => close.current())
  return (
    <Sheet title="Check spelling" onClose={shut} end={q && S.Q!.length > 1 ? `${S.i + 1} of ${S.Q!.length}` : undefined}>
      {!D ? <p role="status" className="py-[10px] text-[.9375rem] text-muted">{isBad(EN) || isBad(PH) ? 'The word list isn’t on this phone yet. Connect to the internet once to get it.' : 'Getting the word list…'}</p>
        : q ? <>
          <p aria-live="polite" className="mb-[14px] max-h-[34vh] overflow-y-auto rounded-[16px] bg-chip px-[16px] py-[14px] text-[1rem] leading-[1.6] wrap-anywhere">{q.a}<mark className="bg-transparent font-bold text-inherit underline decoration-danger decoration-2 underline-offset-4">{q.w}</mark>{q.z}</p>
          {q.n > 1 && <p className="mx-[2px] -mt-[4px] mb-[12px] text-[.84375rem] leading-[1.4] text-muted">It is in this note {q.n} times. All of them change together.</p>}
          <p className="mb-[8px] text-[.84375rem] leading-[1.4] font-medium text-muted">{hints.current.l.length ? 'Did you mean' : 'No suggestion for this word'}</p>
          <div className="mb-[16px] flex flex-wrap gap-[8px]">{hints.current.l.map((x, i) => <Pill key={x} pri={!i} go={() => fix(x)} className="max-w-full flex-none">{x}</Pill>)}{typ === null && <Pill go={() => setTyp(q.w)} className="max-w-full flex-none">Type it</Pill>}</div>
          {typ !== null && <div className="mb-[16px] flex gap-[8px]"><input ref={field} type="text" aria-label="The right word" autoComplete="off" spellCheck value={typ} onChange={e => setTyp(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') fix(typ) }} className="min-h-[44px] min-w-0 flex-1 rounded-[12px] border border-line bg-bg px-[12px] text-[max(16px,1rem)] focus:border-primary focus:shadow-[0_0_0_1px_var(--primary)] focus:outline-0!" /><Pill pri go={() => fix(typ)} className="flex-none">Change</Pill></div>}
          <div className={FOOT}><Pill go={next} className="flex-1 txl:w-full txl:flex-none">Skip</Pill><Pill go={() => { small('words', JSON.stringify([...own.filter(x => x.toLowerCase() !== q.l), q.w])); next() }} className="flex-1 txl:w-full txl:flex-none">Add to my words</Pill></div>
        </> : <>
          <p role="status" className="mb-[12px] text-[.9375rem] leading-[1.5]">{!S.Q!.length ? 'No spelling mistakes found.' : n ? `All done. ${n === 1 ? '1 word' : `${n} words`} fixed.` : 'All done. Nothing was changed.'}</p>
          {S.fx.map(([a, b], i) => <div key={i} className="flex min-h-[44px] flex-wrap items-center gap-x-[10px] gap-y-[2px] text-[.9375rem]"><s className="text-muted">{a}</s><span aria-hidden="true" className="text-muted">→</span><b className="font-semibold">{b}</b></div>)}
          {own.length > 0 && <><button type="button" aria-expanded={my} onClick={() => setMy(!my)} className="min-h-[44px] text-left text-[.875rem] font-semibold text-primary">My words ({own.length})</button>{my && <div className="mb-[16px] flex flex-wrap gap-[8px]">{own.map(w => <button key={w} type="button" aria-label={`Remove ${w} from my words`} onClick={() => { small('words', JSON.stringify(own.filter(x => x !== w))); again() }} className="btn min-h-[44px] max-w-full flex-none border border-control bg-surface">{w} ×</button>)}</div>}</>}
          <div className={FOOT}>{n > 0 && <Pill go={() => { undo(); onClose() }} className="flex-1 txl:w-full txl:flex-none">Undo all</Pill>}<Pill pri go={shut} className="flex-1 txl:w-full txl:flex-none">Done</Pill></div>
        </>}
    </Sheet>
  )
}
