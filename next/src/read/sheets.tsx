import { useEffect, useRef, useState } from 'react'
import app from '../gen/app.json'
import type { Go } from '../App'
import { BOOKS, CHAPTERS, LANG, VERSIONS, bookName, quote, readRef, refKey, textFile, verses, xrefFile, type Text, type Xref } from '../lib/bible'
import { useData } from '../lib/data'
import { peek } from '../lib/nav'
import { get, put, saveFailed, useStore, type Prefs, type Theme } from '../lib/store'
import { add, find, remove, useVerses } from '../mem/core'
import type { Note } from '../notes/db'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { copy, toast } from '../ui/toast'
import { FONTS } from './Chapter'

const set = (x: Partial<Prefs>) => put('prefs', { ...get('prefs'), ...x })
const COLORS = ['gold', 'green', 'blue', 'pink', 'purple']

export function VerseBar({ sel, onClose, note }: { note: (x: Partial<Note>) => void; sel: number[]; onClose: () => void }) {
  const [i, ...vs] = sel, { b, c } = CHAPTERS[i], hl = useStore('hl'), { ver } = useStore('prefs')
  const span = vs.map((v, k) => k && vs[k - 1] === v - 1 ? (vs[k + 1] === v + 1 ? '' : `–${v}`) : `${k ? ', ' : ''}${v}`).join(''), ref = `${bookName(b, ver)} ${c}:${span}`
  const mark = (k: string) => { const n = { ...hl }, all = vs.every(v => hl[refKey(b, c, v)] === k); for (const v of vs) if (all) delete n[refKey(b, c, v)]; else n[refKey(b, c, v)] = k; put('hl', n); if (saveFailed()) toast('Not saved: this device has no room left.'); onClose() }
  // a verse, or verses next to each other, as one memory verse
  const one = { b: BOOKS[b][0], c, v: vs[0], v2: vs[vs.length - 1] }, known = find(useVerses(), one, ver)
  const memorize = () => { if (known) remove(known); else if (one.v2 - one.v !== vs.length - 1) return toast('Pick verses that follow each other to memorize them'); else void add(one, ver); onClose() }
  return (
    <div role="toolbar" aria-label={ref} className="absolute inset-x-3 bottom-3 z-20 mx-auto max-w-120 animate-[up_.24s_cubic-bezier(.32,.72,0,1)] rounded-[22px] bg-bar p-2 text-on-bar shadow-2">
      <div className="flex items-center"><p className="flex-1 truncate pl-3 font-semibold">{ref}</p><button type="button" className="min-h-11 rounded-full px-3 font-semibold" onClick={() => { onClose(); peek({ kind: 'study', b, c, v: vs[0] }) }}>Study</button><button type="button" className="icb" aria-label="Write a note" onClick={() => note({ ref: `${BOOKS[b][0]} ${c}:${span}`, book: BOOKS[b][0], kind: 'verse', method: 'Verse note' })}><Icon n="note" /></button><button type="button" className="icb" aria-label="Copy" onClick={() => { copy(`${quote(vs.map(v => verses(ver, b, c)?.[v - 1] ?? '').filter(Boolean).join(' '))}\n${ref} (${ver})`); onClose() }}><Icon n="copy" /></button><button type="button" className="icb" aria-label="Close" onClick={onClose}><Icon n="close" /></button></div>
      <div className="flex flex-wrap justify-between px-1">{COLORS.map(k => { const on = vs.every(v => hl[refKey(b, c, v)] === k); return <button key={k} type="button" className="icb" aria-pressed={on} aria-label={on ? `Remove ${k} highlight` : `Highlight ${k}`} onClick={() => mark(k)}><i className="flex h-8 w-8 items-center justify-center rounded-full text-dot-ink" style={{ background: (app.dots as Record<string, string>)[k] }}>{on && <Icon n="check" size={18} w={2.6} />}</i></button> })}<button type="button" aria-pressed={!!known} className="min-h-11 rounded-full px-2.5 text-[.9375rem] font-semibold" onClick={memorize}>{known ? 'Memorizing' : 'Memorize'}</button></div>
    </div>
  )
}

export function PassageSheet({ at, go, onClose }: { at: { b: number; c: number }; go: Go; onClose: () => void }) {
  const { ver } = useStore('prefs'), [q, setQ] = useState(''), [book, setBook] = useState(at.b), here = useRef<HTMLDivElement>(null)
  useEffect(() => { here.current?.parentElement?.parentElement && (here.current.closest('.overflow-y-auto')!.scrollTop = here.current.offsetTop - 160) }, [])
  const ref = q.trim() ? readRef(q) : null, k = q.trim().toLowerCase(), open = (b: number, c: number, v = 1, f = false) => { onClose(); go({ b, c, v }, f) }
  const list = BOOKS.map((x, i) => ({ i, t: x[2], n: bookName(i, ver), en: x[0] })).filter(x => !k || x.i === ref?.b || x.n.toLowerCase().includes(k) || x.en.toLowerCase().includes(k))
  return (
    <Sheet title="Go to passage" onClose={onClose} pin={
      <form onSubmit={e => { e.preventDefault(); if (ref) open(ref.b, ref.c, ref.v, !!ref.v) }}>
        <input value={q} onChange={e => setQ(e.target.value)} type="search" enterKeyHint="go" autoComplete="off" autoCorrect="off" aria-label="Book, chapter or verse" placeholder="John 3:16" className="h-12 w-full rounded-full border-2 border-control bg-surface px-5 text-[max(16px,1rem)]" />
      </form>}>
      {ref && <button type="button" className="btn mb-3 w-full bg-primary text-on-primary" onClick={() => open(ref.b, ref.c, ref.v, !!ref.v)}>Open {bookName(ref.b, ver)} {ref.c}{ref.v ? `:${ref.v}` : ''}</button>}
      {!list.length && <p className="py-4 text-muted">No book matches “{q.trim()}”.</p>}
      {(['ot', 'nt'] as const).map(t => { const l = list.filter(x => x.t === t); return !!l.length && (
        <section key={t} className="mb-4"><h3 className="mb-2 font-serif text-[1.0625rem] font-semibold">{t === 'ot' ? 'Old Testament' : 'New Testament'}</h3>
          <div className="grid grid-cols-2 gap-2">{l.map(x => { const on = x.i === book; return (
            <div key={x.i} ref={x.i === at.b ? here : undefined} className={on ? 'col-span-2' : ''}>
              <button type="button" aria-expanded={on} onClick={() => setBook(on ? -1 : x.i)} className={`min-h-12 w-full rounded-xl px-3.5 text-[.9375rem] font-semibold ${on ? 'bg-primary text-on-primary' : 'bg-surface shadow-1'}`}>{x.n}</button>
              {on && <div className="mt-2 mb-1 grid grid-cols-5 gap-2 sm:grid-cols-8">{Array.from({ length: BOOKS[x.i][1] }, (_, n) => { const now = x.i === at.b && n + 1 === at.c; return <button key={n} type="button" aria-label={`${x.n} ${n + 1}`} aria-current={now || undefined} onClick={() => open(x.i, n + 1)} className={`min-h-11 rounded-xl text-center font-semibold ${now ? 'bg-ink text-bg' : 'bg-chip'}`}>{n + 1}</button> })}</div>}
            </div>) })}</div></section>) })}
    </Sheet>
  )
}

export function VersionSheet({ onClose }: { onClose: () => void }) {
  const { ver } = useStore('prefs')
  return <Sheet title="Bible version" onClose={onClose}><div className="flex flex-col gap-1">{VERSIONS.map(([k, n, m]) => (
    <button key={k} type="button" aria-pressed={k === ver} onClick={() => { set({ ver: k }); onClose() }} className={`flex min-h-14 items-center gap-3 rounded-2xl px-3 ${k === ver ? 'bg-chip' : ''}`}><b className="w-11 text-[.875rem]">{k}</b><span className="min-w-0 flex-1"><span className="block font-semibold">{n}</span><span className="block text-[.8125rem] text-muted">{m}</span></span>{k === ver && <Icon n="check" size={20} w={2.2} />}</button>))}</div></Sheet>
}

const Pick = <T extends string | number>({ name, list, now, on }: { name: string; list: [T, string][]; now: T; on: (x: T) => void }) => (
  <section><h3 className="mb-2 text-[.875rem] font-semibold text-muted">{name}</h3><div className="flex flex-wrap gap-2">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={k === now} onClick={() => on(k)} className={`btn px-4! ${k === now ? 'bg-primary text-on-primary' : 'bg-chip'}`}>{t}</button>)}</div></section>
)
export function OptionsSheet({ onClose }: { onClose: () => void }) {
  const p = useStore('prefs')
  return (
    <Sheet title="Reading options" onClose={onClose}>
      <div className="flex flex-col gap-5">
        <section><h3 className="mb-2 text-[.875rem] font-semibold text-muted">Bible text size</h3><div className="flex items-center gap-3"><button type="button" className="icb bg-chip" aria-label="Smaller text" disabled={p.fs <= 14} onClick={() => set({ fs: p.fs - 1 })}><Icon n="minus" /></button><output className="flex-1 text-center font-semibold">{p.fs}</output><button type="button" className="icb bg-chip" aria-label="Larger text" disabled={p.fs >= 34} onClick={() => set({ fs: p.fs + 1 })}><Icon n="plus" /></button></div></section>
        <Pick name="Theme" now={p.theme} on={(theme: Theme) => set({ theme })} list={[['eink', 'Paper'], ['paper', 'Cream'], ['white', 'White'], ['dark', 'Dark']]} />
        <Pick name="Font" now={p.font} on={font => set({ font })} list={Object.keys(FONTS).map(k => [k, k] as [string, string])} />
        <Pick name="App text size" now={p.ts} on={ts => set({ ts })} list={[[.9, 'Small'], [1, 'Standard'], [1.2, 'Large'], [1.4, 'Very large']]} />
        <section className="flex flex-col">{([['nums', 'Verse numbers'], ['letters', 'Cross-reference letters']] as const).map(([k, t]) => <button key={k} type="button" role="switch" aria-checked={p[k]} onClick={() => set({ [k]: !p[k] })} className="flex min-h-13 items-center justify-between font-medium">{t}<span className={`flex h-7 w-12 items-center rounded-full border p-0.5 ${p[k] ? 'justify-end border-primary bg-primary' : 'border-control bg-surface'}`}><i className={`h-5 w-5 rounded-full ${p[k] ? 'bg-on-primary' : 'bg-muted'}`} /></span></button>)}</section>
      </div>
    </Sheet>
  )
}

export function LinksSheet({ at, v, go, onClose }: { at: number; v: number; go: Go; onClose: () => void }) {
  const { b, c } = CHAPTERS[at], { ver } = useStore('prefs'), X = useData<Xref>(xrefFile(b))?.[`${c}:${v}`] ?? []
  return <Sheet title={`Cross-references · ${bookName(b, ver)} ${c}:${v}`} onClose={onClose}><div className="flex flex-col gap-2">{X.map((x, k) => <Link key={k} x={x} open={() => { onClose(); go({ b: x[0], c: x[1], v: x[2] }, true) }} />)}</div></Sheet>
}
function Link({ x, open }: { x: number[]; open: () => void }) { // [book, chapter, verse] and, for a range, [end chapter, end verse]
  const { ver } = useStore('prefs'), [b, c, v, c2, v2] = x, T = useData<Text>(textFile(ver, b)), end = c2 === undefined ? '' : c2 === c ? `–${v2}` : `–${c2}:${v2}`
  const t = T?.[c]?.slice(v - 1, c2 === c && v2 ? v2 : v).filter(Boolean).join(' ')
  return <button type="button" onClick={open} className="card p-4"><span className="block text-[.9375rem] font-semibold">{bookName(b, ver)} {c}:{v}{end}</span><span lang={LANG[ver] ?? 'en'} className="mt-1 line-clamp-4 font-serif text-[1rem] leading-[1.55]">{t ?? 'Loading…'}</span></button>
}
