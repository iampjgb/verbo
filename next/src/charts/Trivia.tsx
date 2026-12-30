import { useEffect, useRef, useState } from 'react'
import type { PageProps } from '../library/more'
import { Choose, Credit, Lab, Page, Said, Seg, Shown, Tile, Wait, useKept } from '../library/parts'
import { Pill } from '../menu/frame'
import { BOOKS } from '../lib/bible'
import { useData } from '../lib/data'
import { back as home, push } from '../lib/nav'
import { toast } from '../ui/toast'
import { save, saved, useSaved } from './keep'
import { Words, see } from './parts'
import { FACTS, SUBJECTS, answer, dayKey, idOf, mix, ofDay, pick, refOf, score, start, type Game, type Trivia as Data, type What } from './triv'

// The round being played, until the app is closed. The question of the day is kept with the score, so it stands as it was answered all day
let game: Game | null = null
const FILE = 'trivia.json', up = () => home('library/trivia')
const begin = (T: Data, w: What, t: string) => { const ids = pick(T, w); if (!ids.length) return; game = start(T, ids, t, w); push('library/trivia/round') }
const verse = (q: Data['q'][number]) => ({ b: q[6], c: q[7], v: q[8], z: Math.max(q[8], q[9]) })
const Tint = ({ children, center }: { children: React.ReactNode; center?: boolean }) => <section className={`rounded-[20px] bg-tint p-[16px] [&_:is(small,h2)]:text-[.84375rem] [&_:is(small,h2)]:leading-[1.4] [&_:is(small,h2)]:text-ink2 ${center ? 'text-center' : ''}`}>{children}</section>

// library/trivia, trivia/day (the question of the day) and trivia/round
export default function Trivia({ path, back }: PageProps) {
  const T = useData<Data>(FILE), [v, setV] = useKept<'p' | 'f' | 's'>('triv', 'p')
  if (path === 'day') return T ? <Play key="day" T={T} day /> : <Page id="trivQ" title="Question of the day" back={up}><Wait files={[FILE]} what="The questions" /></Page>
  if (path === 'round' && T && game) return <Play key="round" T={T} />
  return (
    <Page id={`triv:${v}`} title="Bible trivia" back={back} gap="gap-[16px]">
      <Seg plain name="View" list={[['p', 'Play'], ['f', 'Facts'], ['s', 'My score']]} now={v} on={setV} />
      {v === 'f' ? <ul>{FACTS.map(k => <Said key={k[1] + k[0]} t={k[0]} r={k[1]} go={() => see(k[1])} />)}</ul> : !T ? <Wait files={[FILE]} what="The questions" /> : v === 'p' ? <Front T={T} /> : <Mine T={T} />}
      <Credit>{v === 'f' ? 'Every fact comes from the verse shown with it. Tap to read it.' : v === 's' ? 'Your score stays on this phone. The trial keeps its own, apart from the one in the Verbo you use every day.' : T && `${T.q.length} questions, each checked against its verse. ${T.src}`}</Credit>
    </Page>
  )
}
function Front({ T }: { T: Data }) {
  useSaved('triv')
  const d = score().d, done = d?.k === dayKey() ? d : null, n = new Map<number, number>()
  for (const q of T.q) n.set(q[6], (n.get(q[6]) ?? 0) + 1)
  const books = [...n].filter(x => x[1] >= 5).sort((a, b) => a[0] - b[0])
  return (
    <>
      <Tint><h2 className="font-semibold">Question of the day</h2><p className="mt-[6px] mb-[14px] font-serif text-[1.25rem] leading-[1.4]">{T.q[ofDay(T)][1]}</p><Pill pri className="min-h-[48px]! w-full" go={() => push('library/trivia/day')}>{done ? done.ok ? 'You got it right. See it again' : 'See the answer again' : 'Answer it'}</Pill></Tint>
      <Tile t="Mixed round" s="Ten questions from every subject" go={() => begin(T, { all: true }, 'Mixed round')} />
      <Lab>Choose a subject</Lab>
      <div className="grid grid-cols-2 gap-[8px]">{SUBJECTS.map(([k, t, s]) => <button key={k} type="button" className="min-h-[68px] min-w-0 rounded-[16px] border border-line bg-surface px-[14px] py-[11px] active:opacity-70" onClick={() => begin(T, { s: k }, t)}><b className="block text-[.96875rem] leading-[1.3] font-semibold">{t}</b><small className="mt-[2px] block text-[.8125rem] leading-[1.35] text-muted">{s}</small></button>)}</div>
      <Lab>Or choose a book</Lab>
      <Choose wide name="Choose a book" round="rounded-[20px] min-h-[48px]" list={[['', 'Books with five questions or more'], ...books.map(([b, c]) => [String(b), `${BOOKS[b][0]} (${c})`] as [string, string])]} now="" on={b => { if (b) begin(T, { b: +b }, BOOKS[+b][0]) }} />
    </>
  )
}
function Mine({ T }: { T: Data }) {
  useSaved('triv')
  const G = score(), miss = T.q.filter(q => G.miss.includes(idOf(q))).length
  if (!G.n) return <><p className="mx-[4px] text-[.9375rem] leading-[1.6]">You have not played yet. Your score stays on this phone.</p><Pill pri className="min-h-[48px]!" go={() => begin(T, { all: true }, 'Mixed round')}>Play ten questions</Pill></>
  return (
    <>
      <Tint><h2 className="font-semibold">Right answers</h2><p className="mt-[2px] font-serif text-[calc(30px*var(--tb))] leading-[1.4]">{G.r} of {G.n}</p><small className="block">{Math.round(G.r / Math.max(1, G.n) * 100)}% of all the questions you answered</small></Tint>
      {miss > 0 && <Tile t="Practise the ones you missed" s={`${miss}${miss === 1 ? ' question' : ' questions'}`} go={() => begin(T, { miss: true }, 'Ones you missed')} />}
      <Lab>By subject</Lab>
      <ul>{SUBJECTS.map(([k, t]) => { const u = G.s[k] ?? [0, 0]; return <li key={k} className="flex min-h-[47px] items-center gap-[12px] px-[4px] pt-px text-[.9375rem] line-t"><span className="w-[142px] flex-none">{t}</span><i aria-hidden="true" className="h-[8px] min-w-0 flex-1 overflow-hidden rounded-[4px] bg-chip"><b className="block h-full rounded-[4px] bg-primary" style={{ width: `${u[0] ? Math.round(u[1] / u[0] * 100) : 0}%` }} /></i><em className="min-w-[62px] flex-none text-right text-[.84375rem] font-semibold not-italic">{u[0] ? `${u[1]} of ${u[0]}` : '–'}</em></li> })}</ul>
      <Pill className="self-center text-danger!" go={() => { const was = saved('triv'); if (save('triv', null)) toast('Score cleared', { label: 'Undo', go: () => save('triv', was) }) }}>Clear my score</Pill>
    </>
  )
}
function Play({ T, day }: { T: Data; day?: boolean }) {
  const [z, setZ0] = useState<Game>(() => day ? start(T, [ofDay(T)], 'Question of the day', null, dayKey()) : game!), setZ = (x: Game) => { if (!day) game = x; setZ0(x) }
  const n = z.q.length, q = T.q[z.q[z.i]], done = z.pick !== null, ask = useRef<HTMLHeadingElement>(null), nx = useRef<HTMLDivElement>(null), at = useRef(0), seen = useRef(z.i)
  useEffect(() => { if (seen.current !== z.i) { seen.current = z.i; ask.current?.focus({ preventScroll: true }) } }, [z.i])
  const choose = (a: string) => { if (done) return; at.current = Date.now(); setZ(answer(T, z, a)); setTimeout(() => nx.current?.querySelector('button')?.focus({ preventScroll: true }), 60) }
  const next = () => { if (n === 1) { if (Date.now() - at.current < 500) return; up() } else setZ({ ...z, i: z.i + 1, pick: null }) } // a second tap meant for the answer doesn't close the page
  if (!q) {
    const hit = z.res.filter(Boolean).length, miss = z.q.filter((_, i) => !z.res[i]).map(i => T.q[i])
    return (
      <Page id="trivE" title={z.t} back={up} gap="gap-[16px]">
        <Tint center><h2 ref={ask} tabIndex={-1} className="outline-none"><span className="block font-semibold">You got</span><span className="my-[2px] block font-serif text-[calc(34px*var(--tb))] leading-[1.4] text-ink">{hit} of {n}</span></h2><small className="block">{hit === n ? 'Every one right.' : hit >= n * .7 ? 'Well done.' : 'Read the verses below, then try again.'}</small></Tint>
        {miss.length > 0 && <section aria-label="The ones you missed"><Lab className="mt-[8px] pb-[9px]">The ones you missed</Lab><ul>{miss.map(m => <Said key={idOf(m)} t={m[1]} a={m[2]} r={refOf(m)} go={() => see(verse(m))} />)}</ul></section>}
        <div className="mt-[10px] flex gap-[10px]"><Pill pri className="min-h-[48px]! flex-1" go={() => setZ(start(T, z.w && !('miss' in z.w) ? pick(T, z.w) : mix(z.q), z.t, z.w))}>Play again</Pill><Pill className="min-h-[48px]! flex-1" go={up}>Done</Pill></div>
      </Page>
    )
  }
  return (
    <Page id={`trivQ:${z.i}:${z.res.length && !done ? 'q' : 'a'}`} title={z.t} back={up} gap="gap-[16px]">
      <p className="mx-[4px] text-[.875rem] text-muted">{n > 1 ? `Question ${z.i + 1} of ${n}` : SUBJECTS.find(x => x[0] === q[0])?.[1]}</p>
      <h2 ref={ask} tabIndex={-1} className="mx-[4px] mb-[4px] font-serif text-[calc(22px*var(--tb))] leading-[1.4] outline-none">{q[1]}</h2>
      <div className="flex flex-col gap-[8px]">{z.o[z.i].map(a => { const ok = a === q[2], me = a === z.pick; return <button key={a} type="button" aria-disabled={done} onClick={() => choose(a)} className={`flex min-h-[54px] w-full items-center gap-[12px] rounded-[16px] text-[1.03125rem] leading-[1.35] font-semibold ${!done || (!ok && !me) ? `border border-line bg-surface px-[16px] py-[12px] ${done ? 'opacity-55' : 'active:opacity-70'}` : ok ? 'border-2 border-ok bg-tint px-[15px] py-[11px]' : 'border-2 border-dashed border-danger bg-surface px-[15px] py-[11px]'}`}><span className="min-w-0 flex-1">{a}</span>{done && (ok || me) && <small className={`flex-none text-[.84375rem] leading-[normal] font-semibold ${ok ? 'text-ok' : 'text-danger'}`}>{ok ? me ? 'Correct' : 'The answer' : 'Your answer'}</small>}</button> })}</div>
      <p role="status" className="sr-only">{done ? z.pick === q[2] ? 'Correct.' : `Not quite. The answer is ${q[2]}.` : ''}</p>
      {done && <>
        <Shown r={refOf(q)} go={() => see(verse(q))}><Words at={verse(q)} /></Shown>
        <div ref={nx} className="mt-[10px]" onKeyDownCapture={e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault() }}><Pill pri className="min-h-[48px]! w-full" go={next}>{n === 1 ? 'Done' : z.i === n - 1 ? 'See how you did' : 'Next'}</Pill></div>
      </>}
    </Page>
  )
}
