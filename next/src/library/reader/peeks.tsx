import { useEffect, useMemo, useState } from 'react'
import { BOOKS, textFile, verses } from '../../lib/bible'
import { useFile } from '../../lib/files'
import { want } from '../../lib/data'
import { peek, peekClose, push, type At } from '../../lib/nav'
import { get } from '../../lib/store'
import { whoOf } from '../../search/people'
import { mem } from '../../search/client'
import { useEnts } from '../../study/data'
import { Body, Head } from '../../study/parts'
import type { Index } from '../../study/topics'
import { useThings } from '../../things/data'
import { Rich } from '../../read/split-text'
import { useWords, wordsIn } from '../../read/split-words'
import { num } from '../../study/words'
import { ours } from './text'

// A footnote of a book, and a word that is held in one: people, places, events, things and topics by that name, then the first verses that use it (lkView and lookView in app.js)
export const Foot = ({ at }: { at: Extract<At, { kind: 'fn' }> }) => <><Head title={`Note ${at.id}`} /><Body flush><Rich html={`<p>${at.h}</p>`} b={at.b ?? -1} c={at.c ?? 0} open={() => {}} /></Body></>

const low = (t: string) => t.toLowerCase(), one = (t: string) => t.replace(/ies$/, 'y').replace(/([^s])s$/, '$1'), NAME: Record<string, string> = { person: 'Person', place: 'Place', event: 'Event' }
const Row = ({ t, s, go, verse }: { t: string; s: string; go: () => void; verse?: boolean }) => <button type="button" onClick={go} className="block min-h-[44px] w-full py-[10px] text-left active:opacity-70"><b className={`block text-[.96875rem] font-semibold ${verse ? 'text-ref' : ''}`}>{t}</b><span className="mt-[2px] line-clamp-3 text-[.875rem] leading-[1.45] text-muted">{s}</span></button>
export function Look({ q }: { q: string }) {
  const { E } = useEnts(), T = useThings(), I = useFile<Index>('topics/index.json'), k = low(q), sg = one(k), V = get('prefs').ver === 'KJV' ? 'KJV' : 'BSB'
  const same = (t: string) => { const x = low(t).replace(/\s*\(.*$/, '').trim(); return x === k || x === sg || one(x) === sg }
  const say = (b: number, c: number, v: number) => verses('BSB', b, c)?.[v - 1] ?? ''
  const rows = [
    ...(E ? E.list.filter(f => same(f.name) || (f.alt && same(f.alt))).sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 5).map(f => { const w = whoOf(f, say); return { t: f.name, s: NAME[f.kind] + (w ? ` · ${w}` : ''), go: () => peek({ kind: f.kind, id: f.id }) } }) : []),
    ...(T ?? []).filter(x => same(x.t.split(/[,(]/)[0])).slice(0, 4).map(x => ({ t: x.t, s: x.c + (x.l ? ` · ${x.l}` : ''), go: () => peek({ kind: 'thing', id: x.key }) })),
  ]
  const ti = I ? I.findIndex(t => same(t[0])) : -1; if (I && ti >= 0) rows.push({ t: I[ti][0], s: `Topic · ${I[ti][2].toLocaleString('en-US')} references`, go: () => peek({ kind: 'topic', id: String(ti) }) })
  // a Greek or Hebrew word, in its own letters or in ours
  const X = useWords(q), gk = useMemo(() => [...(X ? wordsIn(X, q) : []), ...ours(q, true)].sort((a, b) => a.i - b.i)[0]?.to, [X, q]), sid = gk?.kind === 'word' ? num(gk.id) : '', [own, setOwn] = useState<string[]>()
  useEffect(() => { if (!sid) return; let on = true; void import('../../study/strong.json').then(m => { if (on) setOwn((m.default as unknown as Record<string, string[]>)[sid] ?? [q]) }, () => {}); return () => { on = false } }, [sid, q])
  if (gk && own) rows.push({ t: own[0], s: `${sid[0] === 'H' ? 'Hebrew' : 'Greek'} word${own[3] ? ` · ${own[3]}` : ''}`, go: () => peek(gk) })
  // the Bible is read from its first book on, until five verses are found
  const [vs, setVs] = useState<{ r: string; t: string; b: number; c: number; v: number }[]>([]), [over, setOver] = useState(false)
  useEffect(() => {
    let live = true; setVs([]); setOver(false)
    void (async () => {
      const rx = new RegExp(`(^|[^a-z])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z])`, 'i'), out: typeof vs = []
      if (k.length > 2) for (let b = 0; b < 66 && out.length < 5 && live; b++) {
        await want(textFile(V, b)); for (let c = 1; c <= BOOKS[b][1] && out.length < 5; c++) (verses(V, b, c) ?? []).forEach((t, i) => { if (out.length < 5 && t && rx.test(t)) out.push({ r: `${BOOKS[b][0]} ${c}:${i + 1}`, t, b, c, v: i + 1 }) })
        if (live) setVs([...out])
      }
      if (live) setOver(true)
    })(); return () => { live = false }
  }, [q, V])
  const wait = !E || !I
  return <><Head title={q} sub="Look up" /><Body flush>
    {rows.map((r, i) => <Row key={i} {...r} />)}
    {vs.length > 0 && <><h3 className="pt-[14px] pb-[4px] text-[.875rem] font-semibold text-muted">In the Bible</h3>{vs.map(v => <Row key={v.r} verse t={v.r} s={v.t} go={() => peek({ kind: 'verse', b: v.b, c: v.c, v: v.v })} />)}</>}
    {wait && <p role="status" className="my-[8px] text-muted">Looking…</p>}
    {!wait && over && !rows.length && !vs.length && <p className="my-[8px] text-muted">Nothing by that name in the Bible or the dictionary.</p>}
    <button type="button" onClick={() => { peekClose(); mem.q = q; mem.scope = 'all'; push('search') }} className="mt-[14px] inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-control bg-surface px-[18px] text-[.9375rem] font-semibold shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70">Search everything</button>
  </Body></>
}
