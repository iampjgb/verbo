import { useEffect, useRef, useState } from 'react'
import { push } from '../lib/nav'
import { iso } from '../lib/today'
import { Icon } from '../ui/Icon'
import { box } from './box'
import { day, list, save, useVerses, type Verse } from './core'
import { Glyph, pill } from './parts'
import { make, ready, type Kind, type Q } from './quiz'
import { begin } from './session'
import { stop } from './sound'

// The quiz that is going on. pick: the answer chosen; seq: the pieces put in order; res: right or not, for each question answered
type State = { q: Q[]; i: number; pick: string | null; seq: number[]; res: boolean[] }
const quiz = box<State | null>(null)
const start = (q: Q[]) => quiz.set({ q, i: 0, pick: null, seq: [], res: [] })
async function build(l: Verse[]) { await ready(l); const q = make(list()); if (q.length) start(q); return q.length > 0 }
export async function openQuiz(l: Verse[]) { stop(); if (!await build(l)) return false; if (location.hash === '#memorize') push('memorize/quiz'); return true }
// a miss brings the verse back tomorrow; a right answer changes nothing, since choosing is easier than remembering
function mark(ok: boolean, o: Partial<State>) {
  const z = quiz.get()!, id = z.q[z.i].id, tm = day(1), l = list()
  if (!ok && l.some(x => x.id === id && x.due > tm)) save(l.map(x => x.id === id && x.due > tm ? { ...x, due: tm } : x))
  quiz.set({ ...z, ...o, res: [...z.res, ok] })
}
const ASK: Record<Kind, string> = { ref: 'Which verse is this?', word: 'Fill in the missing word', end: 'How does it end?', order: 'Put the words in order' }
const DID: Record<Kind, string> = { ref: 'Which verse is this?', word: 'Missing word', end: 'How it ends', order: 'Words in order' }
const Tick = ({ size = 22 }) => <Icon n="check" size={size} w={2.6} />
const good = 'text-ok', warn = 'text-(--warn)'

export function Quiz({ back }: { back: () => void }) {
  const z = quiz.use(), l = useVerses(), next = useRef<HTMLButtonElement>(null), body = useRef<HTMLDivElement>(null), [busy, setBusy] = useState(false), out = useRef(back); out.current = back
  // opened by its address: a new quiz
  useEffect(() => { let on = true; if (!quiz.get()) void build(list()).then(ok => { if (on && !ok) out.current() }); return () => { on = false; quiz.set(null) } }, [])
  const done = !!z && z.res.length > z.i
  useEffect(() => { if (done) next.current?.focus({ preventScroll: true }) }, [done, z?.i])
  useEffect(() => { if (body.current) body.current.scrollTop = 0 }, [z?.i])
  if (!z) return <p role="status" className="p-6 text-muted">Making a quiz…</p>
  const n = z.q.length, q: Q | undefined = z.q[z.i], right = done && z.res[z.i]
  return (
    <div className="absolute inset-0 flex flex-col">
      <h1 className="sr-only">Verse quiz</h1>
      <header className="mx-auto flex h-14 w-full max-w-170 flex-none items-center gap-2 pr-5 pl-2 mt-[env(safe-area-inset-top)]"><button type="button" className="icb" aria-label="Close the quiz" onClick={back}><Icon n="close" /></button><span aria-hidden="true" className="h-[7px] flex-1 overflow-hidden rounded bg-chip"><i className="block h-full rounded bg-primary transition-[width] duration-320" style={{ width: `${Math.round(Math.min(n, z.res.length) / n * 100)}%` }} /></span><span className="min-w-11 text-right text-[.875rem] font-semibold text-muted">{q ? `${z.i + 1} of ${n}` : ''}</span></header>
      <div ref={body} className="min-h-0 flex-1 overflow-y-auto"><div className="mx-auto max-w-170 px-5 pt-2.5 pb-5">{q ? <Ask key={z.i} z={z} q={q} done={done} right={right} /> : <Result z={z} l={l} />}</div></div>
      {q ? done && <footer className={foot}><button ref={next} type="button" className="btn min-h-13! flex-1 bg-primary text-on-primary shadow-p" onClick={() => quiz.set({ ...z, i: z.i + 1, pick: null, seq: [] })}>{z.i === n - 1 ? 'See how you did' : 'Next'}</button></footer>
        : <footer className={foot}><Again z={z} l={l} busy={busy} more={async () => { setBusy(true); await build(list()); setBusy(false) }} /><button type="button" className="btn min-h-13! flex-1 bg-primary text-on-primary shadow-p" onClick={back}>Done</button></footer>}
    </div>
  )
}
const foot = 'mx-auto flex w-full max-w-170 flex-none gap-2.5 px-5 pt-2.5 pb-[calc(16px+env(safe-area-inset-bottom))]'
const piece = 'min-h-11 rounded-xl bg-surface px-3 py-2 font-serif leading-snug'

function Ask({ z, q, done, right }: { z: State; q: Q; done: boolean; right: boolean }) {
  return <>
    <p className="mb-2.5 text-[.90625rem] font-semibold text-primary">{ASK[q.k]}</p>
    {q.t && <p className="mb-2 font-serif text-[1.3125rem] leading-relaxed wrap-anywhere">{q.t}</p>}
    {q.k === 'word' && <p className="mb-2 font-serif text-[1.3125rem] leading-relaxed wrap-anywhere">{q.p1}<span className={done ? 'rounded-lg bg-tint px-2 font-semibold' : 'inline-block min-w-21 rounded-lg bg-tint px-2 leading-[1.3] shadow-[inset_0_0_0_1.5px_var(--primary)]'}><span className="sr-only">missing word</span>{done ? q.a : '\u00a0'}</span>{q.p2}</p>}
    {q.k !== 'ref' && <p className="text-[.875rem] font-semibold text-muted">{q.r}</p>}
    {q.o && <div role="group" aria-label="Choices" className="mt-5 flex flex-col gap-2.5">{q.o.map(t => { const me = z.pick === t, ok = done && t === q.a, no = done && me && !ok; return (
      <button key={t} type="button" aria-label={t + (ok ? ', right answer' : no ? ', your answer' : '')} aria-disabled={done || undefined} onClick={() => { if (!done) mark(t === q.a, { pick: t }) }}
        className={`flex min-h-14 w-full items-center justify-between gap-2.5 rounded-2xl px-4 py-2.5 leading-snug font-semibold ${ok ? 'bg-[color-mix(in_srgb,var(--ok)_12%,var(--surface))] shadow-[0_0_0_2px_var(--ok)]' : no ? 'bg-[color-mix(in_srgb,var(--warn)_12%,var(--surface))] shadow-[0_0_0_2px_var(--warn)]' : `bg-surface shadow-[0_0_0_1px_var(--control)] ${done ? 'text-muted' : ''}`}`}><span>{t}</span>{ok && <span className={good}><Tick /></span>}{no && <span className={warn}><Icon n="close" w={2.4} /></span>}</button>) })}</div>}
    {q.ch && <>
      <div role="group" aria-label="Your order" className="mt-3.5 mb-4 flex min-h-29.5 flex-wrap content-start gap-2 rounded-2xl bg-chip p-3">{!z.seq.length && <span className="text-[.9375rem] text-ink2">Tap the pieces in order</span>}{z.seq.map((k, j) => <button key={k} type="button" aria-label={`${q.ch![k]}. Take back`} aria-disabled={done || undefined} onClick={() => { if (!done) quiz.set({ ...z, seq: z.seq.filter(v => v !== k) }) }} className={`${piece} ${done ? right || q.ch![j] === q.ch![k] ? 'shadow-[0_0_0_2px_var(--ok)]' : 'shadow-[0_0_0_2px_var(--warn)]' : 'shadow-[0_0_0_1px_var(--control)]'}`}>{q.ch![k]}</button>)}</div>
      <div role="group" aria-label="Pieces" className="flex flex-wrap gap-2">{q.ord!.filter(k => !z.seq.includes(k)).map(k => <button key={k} type="button" aria-label={`Add: ${q.ch![k]}`} onClick={() => { if (done) return; const m = [...z.seq, k]; if (m.length < q.ch!.length) quiz.set({ ...z, seq: m }); else mark(m.map(v => q.ch![v]).join(' ') === q.a, { seq: m }) }} className={`${piece} shadow-[0_0_0_1px_var(--control)]`}>{q.ch![k]}</button>)}</div></>}
    {done && <p role="status" className={`mt-4 px-0.5 text-[.96875rem] font-semibold ${right ? good : warn}`}>{right ? 'That’s right.' : q.k === 'order' ? 'Not quite. It goes like this:' : 'Not quite. The answer is marked above.'}</p>}
    {done && !right && q.k === 'order' && <p className="mt-1.5 px-0.5 font-serif text-[1.125rem] leading-relaxed">{q.a}{q.cut && '…'}</p>}
  </>
}
const missed = (z: State, l: Verse[]) => [...new Set(z.q.filter((_, i) => !z.res[i]).map(a => a.id))].map(id => l.find(x => x.id === id)).filter(x => !!x)
function Result({ z, l }: { z: State; l: Verse[] }) {
  const m = missed(z, l), any = z.res.includes(false), late = m.filter(x => x.due > iso()).length
  return <>
    <h2 className="mt-1.5 mb-1 font-serif text-[2.125rem] font-semibold">{z.res.filter(Boolean).length} of {z.q.length}</h2>
    <p role="status" className="mb-3.5 text-[.96875rem] leading-relaxed text-ink2">{!any ? 'You know these well.' : !m.length ? '' : late ? `${late === 1 ? 'One verse comes back' : `${late} verses come back`} tomorrow in Memory verses.` : m.length === 1 ? 'That verse is waiting in today’s review.' : 'Those verses are waiting in today’s review.'}</p>
    <ul>{z.q.map((a, i) => <li key={i} className="flex min-h-14 items-center gap-3 py-1.5"><span className={`flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip ${z.res[i] ? good : warn}`}>{z.res[i] ? <Tick /> : <Glyph n="again" size={20} w={2.2} />}<span className="sr-only">{z.res[i] ? 'Right' : 'Missed'}</span></span><span><b className="block text-[.96875rem] leading-snug font-semibold">{a.r}</b><span className="text-[.8125rem] text-muted">{DID[a.k]}</span></span></li>)}</ul>
  </>
}
function Again({ z, l, busy, more }: { z: State; l: Verse[]; busy: boolean; more: () => void }) {
  const m = missed(z, l)
  return m.length
    ? <button type="button" className={`${pill} min-h-13! flex-1`} onClick={() => { begin(m.map(x => x.id), true); history.replaceState(history.state, '', '#memorize/practice'); dispatchEvent(new PopStateEvent('popstate')) }}>{m.length === 1 ? 'Practice it' : 'Practice them'}</button>
    : <button type="button" disabled={busy} className={`${pill} min-h-13! flex-1`} onClick={more}>Another five</button>
}
