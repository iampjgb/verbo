import { useMemo, useRef, useState } from 'react'
import { bookName } from '../lib/bible'
import { peek } from '../lib/nav'
import { useStore } from '../lib/store'
import { named, useEnts, useFile, useVix } from '../study/data'
import { tellNext } from '../study/parts'
import type { Index } from '../study/topics'
import { Sheet } from '../ui/Sheet'
import { Ic, Square, Title, type Ico, type Tone } from './bits'

type Item = { k: string; name: string; face?: boolean; go: () => void }
type Group = { id: string; label: string; tone: Tone; hue: string; ic: Ico; items: Item[] }
const many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`
const Chip = ({ x, hue }: { x: Item; hue: string }) => (
  <button type="button" onClick={x.go} className="inline-flex min-h-[44px] min-w-[44px] items-center gap-[6px] rounded-full px-[12px] text-[.875rem] font-semibold active:opacity-70" style={{ color: `color-mix(in srgb, ${hue} 72%, var(--ink))`, background: `color-mix(in srgb, ${hue} 13%, var(--surface))` }}>
    {x.face && <span aria-hidden="true" className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-[max(11px,.6875rem)] font-bold text-surface" style={{ background: hue }}>{x.name[0]}</span>}{x.name}
  </button>
)

// The people, places and topics of the chapter that is open in the reader, one kind at a time: tabs, arrows, or a swipe
export default function InChapter() {
  const { b, c } = useStore('place'), { ver } = useStore('prefs'), V = useVix(), { E, bad } = useEnts(), TV = useFile<Record<string, number[]>>(`topics/v/${b}.json`), I = useFile<Index>('topics/index.json'), [tab, setTab] = useState('p'), [all, setAll] = useState(''), from = useRef<[number, number] | null>(null)
  const G = useMemo(() => {
    const out: Group[] = []; if (!V || !E) return null
    const T = named(V, b, c), of = (k: string) => [...T].filter(x => x[0][0] === k && x[0] !== 'p995').sort((x, y) => x[1][0] - y[1][0]).flatMap(x => { const f = E.get('f' + x[0]); return f ? [{ k: f.id, name: f.name, face: k === 'p', go: () => peek({ kind: k === 'p' ? 'person' : 'place', id: f.id }) }] : [] })
    const p = of('p'), l = of('l')
    if (p.length) out.push({ id: 'p', label: many(p.length, 'Person', 'People'), tone: 'blue', hue: 'var(--link)', ic: 'users', items: p })
    if (l.length) out.push({ id: 'l', label: many(l.length, 'Place', 'Places'), tone: 'teal', hue: 'var(--ent)', ic: 'map', items: l })
    if (TV && I) {
      // a topic opens the verses of this chapter it names, as in the live app (tpDr)
      const n = new Map<number, number>(), vs = new Map<number, Set<number>>()
      for (const [k, ids] of Object.entries(TV)) if (k === String(c) || k.startsWith(c + ':')) for (const t of ids) { n.set(t, (n.get(t) ?? 0) + 1); const v = +(k.split(':')[1] ?? 0); if (v) vs.set(t, (vs.get(t) ?? new Set()).add(v)) }
      const t = [...n].sort((x, y) => y[1] - x[1] || (I[x[0]][0] < I[y[0]][0] ? -1 : 1)).map(([t]) => ({ k: 't' + t, name: I[t][0], go: () => peek(tellNext({ kind: 'topic', id: String(t) }, { only: [b, c, ...[...(vs.get(t) ?? [])].sort((x, y) => x - y)] })) }))
      if (t.length) out.push({ id: 't', label: many(t.length, 'Topic', 'Topics'), tone: 'rose', hue: 'var(--primary)', ic: 'word', items: t })
    }
    return out
  }, [V, E, TV, I, b, c])
  const i = Math.max(0, G?.findIndex(g => g.id === tab) ?? 0), g = G?.[i], name = `${bookName(b, ver)} ${c}`, step = (d: number) => { const x = G?.[i + d]; if (x) setTab(x.id) }, big = G?.find(x => x.id === all)
  if (bad) return null
  return (
    <div className="flex flex-col gap-[8px]">
      <Title>In {name}</Title>
      <section aria-label={`In ${name}`} className="card touch-pan-y overflow-hidden leading-[normal]" onTouchStart={e => { from.current = [e.touches[0].clientX, e.touches[0].clientY] }}
        onTouchEnd={e => { const a = from.current; from.current = null; if (!a) return; const x = e.changedTouches[0].clientX - a[0], y = e.changedTouches[0].clientY - a[1]; if (Math.abs(x) >= 50 && Math.abs(x) >= 1.5 * Math.abs(y)) step(x < 0 ? 1 : -1) }}>
        {!G ? <p className="px-[16px] py-[10px] text-[.875rem] text-muted">Getting the people, places and topics…</p> : !g ? <p className="px-[16px] py-[10px] text-[.875rem] text-muted">No people, places or topics are marked in this chapter.</p> : <>
          <div role="tablist" aria-label="In this chapter" className="flex">{G.map(x => <button key={x.id} type="button" role="tab" aria-selected={x === g} onClick={() => setTab(x.id)} className="flex min-h-[84px] min-w-0 flex-1 flex-col items-center gap-[8px] px-[4px] pt-[12px] pb-[13px]" style={{ background: x === g ? `color-mix(in srgb, ${x.hue} 8%, var(--surface))` : undefined }}>
            <Square n={x.ic} tone={x.tone} small /><span className="text-[.8125rem] font-bold" style={{ color: x === g ? `color-mix(in srgb, ${x.hue} 72%, var(--ink))` : undefined }}>{x.label}</span></button>)}</div>
          <div role="tabpanel" aria-label={g.label} className="flex flex-wrap gap-[8px] px-[14px] py-[12px]">{g.items.slice(0, 6).map(x => <Chip key={x.k} x={x} hue={g.hue} />)}
            {g.items.length > 6 && <button type="button" onClick={() => setAll(g.id)} aria-label={`Show all: ${g.label}`} className="min-h-[44px] rounded-full px-[12px] text-[.875rem] font-semibold text-primary active:opacity-70">+{g.items.length - 6} more</button>}</div>
          {G.length > 1 && <div className="flex items-center justify-between px-[10px] pb-[10px]">
            <button type="button" aria-label="Previous tab" disabled={!i} onClick={() => step(-1)} className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-chip active:opacity-70 disabled:opacity-30"><Ic n="back" size={20} /></button>
            <div aria-hidden="true" className="flex gap-[6px]">{G.map(x => <i key={x.id} className={`h-[6px] w-[6px] rounded-full ${x === g ? 'bg-primary' : 'bg-line'}`} />)}</div>
            <button type="button" aria-label="Next tab" disabled={i >= G.length - 1} onClick={() => step(1)} className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-chip active:opacity-70 disabled:opacity-30"><Ic n="next" size={20} /></button></div>}
        </>}
      </section>
      {big && <Sheet title={`${big.label} in ${name}`} onClose={() => setAll('')}><div className="flex flex-wrap gap-[8px] pt-[4px]">{big.items.map(x => <Chip key={x.k} x={x} hue={big.hue} />)}</div></Sheet>}
    </div>
  )
}
