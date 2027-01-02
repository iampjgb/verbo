import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BOOKS, LANG, bookName, textFile, type Text } from '../lib/bible'
import { isBad, peek, useData, want } from '../lib/data'
import { iso, votdAt } from '../lib/today'
import { get, useStore } from '../lib/store'
import { at, spanName, type Span } from '../mem/core'
import { COUNTS, inText, index, prepare, progress, suggest } from '../mem/refs'
import { Sheet } from '../ui/Sheet'

// The verse of a devotion: today's, the one being read, the last three days', or any other by its place or its words (ovDvVs in the live app)
export function VerseSheet({ has, set, onClose }: { has: boolean; set: (g: Span | null) => void; onClose: () => void }) {
  const { ver } = useStore('prefs'), [q, setQ] = useState(''), dq = useDeferredValue(q), tick = progress.use(), C = useData(COUNTS), box = useRef<HTMLInputElement>(null), typed = !!q.trim()
  const G = useMemo(() => suggest(dq, w => inText(ver, w)), [dq, ver, tick, C]), I = index(ver)
  useEffect(() => { if (!G.words || (G.books.length && !G.words.includes(' ')) || G.words.length < 3 || I.done) return; void prepare(ver) }, [G.words, ver])
  const one = (n: number): Span => { const x = votdAt(n); return { b: BOOKS[x.b][0], c: x.c, v: x.v, v2: x.v } }
  const first = useMemo((): [Span, string][] => { const p = get('place'); return [[one(0), 'today’s verse'], [{ b: BOOKS[p.b][0], c: p.c, v: p.v || 1, v2: p.v || 1 }, 'where you are reading'], ...[1, 2, 3].map((k): [Span, string] => [one(k), ''])] }, [iso()])
  const rows = typed ? G.list.map((g): [Span, string] => [g, '']) : first, wait = !!G.words && G.words.length >= 3 && !I.done && !I.bad
  return (
    <Sheet title="Verse for this devotion" onClose={onClose} high="88%" pin={<input ref={box} type="text" aria-label="Find a verse" placeholder="John 3:16, or its words" maxLength={80} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key !== 'Enter') return; const g = suggest(q, w => inText(ver, w)).list[0]; if (g) set(g) }} className="-mb-[6px] box-border min-h-[50px] w-full rounded-[14px] border-[1.5px] border-control bg-surface px-[14px] text-[1.0625rem] leading-[normal] font-medium text-ink" />}>
      {typed && G.books.length > 0 && <div className="mt-[8px] flex flex-wrap gap-[8px]">{G.books.map(b => <button key={b} type="button" onClick={() => { setQ(bookName(at(b), ver) + ' '); box.current?.focus({ preventScroll: true }) }} className="min-h-[44px] rounded-full border border-control bg-surface px-[16px] text-[.875rem] font-medium text-ink2">{bookName(at(b), ver)}</button>)}</div>}
      {typed && q === dq && !rows.length && !G.books.length && <p role="status" className="mx-[2px] my-[14px] text-[.9375rem] text-muted">{G.err || (wait ? 'Looking through the Bible…' : 'No verse found yet. Try John 3:16, or a few words of the verse.')}</p>}
      <div className="mt-[8px] flex flex-col">{rows.map(([g, t], i) => <Row key={i + spanName(g, 'BSB')} g={g} t={t} ver={ver} go={() => set(g)} />)}</div>
      {!typed && has && <button type="button" onClick={() => set(null)} className="btn mt-[16px] border border-control bg-surface leading-[normal] shadow-[0_1px_2px_rgba(0,0,0,.04)]">No verse</button>}
    </Sheet>
  )
}
function Row({ g, t, ver, go }: { g: Span; t: string; ver: string; go: () => void }) {
  const f = textFile(ver, at(g.b)), T = useData<Text>(f)?.[g.c]?.slice(g.v - 1, g.v2).filter(Boolean).join(' ')
  return <button type="button" onClick={go} className="flex min-h-[52px] w-full items-center gap-[12px] px-[2px] py-[9px] text-left not-last:pb-[10px] not-last:line-b focus-visible:rounded-[12px] focus-visible:outline-offset-[-2px]"><span className="flex min-w-0 flex-1 flex-col gap-[2px]"><b className="text-[.96875rem] leading-[1.3] font-semibold">{spanName(g, ver)}{t && ` · ${t}`}</b><small lang={LANG[ver] ?? 'en'} className="line-clamp-2 font-serif text-[.875rem] leading-[1.4] text-muted">{T || (isBad(f) ? 'Couldn’t be loaded' : 'Loading…')}</small></span></button>
}
// the words of the verse in the Bible that is being read, or nothing when they can't be had
export async function wordsFor(g: Span): Promise<string> { const f = textFile(get('prefs').ver, at(g.b)); await want(f); return peek<Text>(f)?.[g.c]?.slice(g.v - 1, g.v2).filter(Boolean).join(' ') ?? '' }
