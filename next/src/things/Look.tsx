import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { back, peek } from '../lib/nav'
import { swap } from '../library/way'
import { Note, Page, Wait, useKept } from '../library/parts'
import { retryEnts } from '../study/data'
import { Fail } from '../study/parts'
import { IB, Ic, Pill } from '../menu/frame'
import { copy, toast } from '../ui/toast'
import { FILES, by, said, show, useAll, where, type Cat, type Item } from './data'
import { openThing } from './open'

// One picture, large: library/media/<its number>. Swipe, the two buttons or the arrow keys go through the pictures that the filter left
const to = (x: Item) => x.id ? { p: 'Open person', e: 'Open event', l: 'Open place', t: '' }[x.c] : x.thing ? 'Open this thing' : ''
async function give(x: Item) { // the picture itself where the phone can share one, else its credit
  const words = `${x.t}${x.r ? ` (${where(x)})` : ''}. Picture: ${x.by}${x.lic ? `, ${x.lic}` : ''}${x.pg ? ` ${x.pg}` : ''}`
  try {
    const b = await (await fetch(x.src)).blob(), f = new File([b], x.t.replace(/[^A-Za-z0-9]+/g, ' ').trim().slice(0, 40) + (/png/.test(b.type) ? '.png' : /jpe?g/.test(b.type) ? '.jpg' : '.webp'), { type: b.type })
    if (navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f], text: words })
    if (navigator.share) return await navigator.share({ text: words })
    await copy(words, 'Copied the credit')
  } catch (e) { if ((e as Error)?.name !== 'AbortError') toast('Could not share this picture.') }
}
export function Look({ i, go }: { i: number; go: Go }) {
  const { all, bad } = useAll(), [c] = useKept<Cat | 'all'>('md:c', 'all'), [q] = useKept('md:q', ''), up = () => back('library/media')
  const list = useMemo(() => { if (!all) return []; const l = show(all, c, q.trim().toLowerCase()); return l.some(x => x.i === i) ? l : all }, [all, c, q, i]), k = list.findIndex(x => x.i === i), x = list[k]
  const step = useCallback((d: number) => { const n = list[k + d]; if (n) swap(`library/media/${n.i}`) }, [list, k])
  useEffect(() => { const f = (e: KeyboardEvent) => { if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [step])
  return (
    <Page id="look" title="Picture" back={up} gap="gap-[14px]">
      {bad ? <Fail what="The pictures" go={retryEnts} /> : !all ? <Wait files={FILES} what="The list of pictures" /> : !x ? <Note>Verbo has no picture with this address.</Note> : <>
        <Stage list={list} k={k} step={step} />
        <div className="flex items-center justify-between"><button type="button" className={`${IB} disabled:opacity-35`} aria-label="Previous picture" disabled={k <= 0} onClick={() => step(-1)}><Ic n="back" size={24} zoom /></button><span role="status" className="text-[.84375rem] text-muted">{(k + 1).toLocaleString('en-US')} of {list.length.toLocaleString('en-US')}</span><button type="button" className={`${IB} disabled:opacity-35`} aria-label="Next picture" disabled={k >= list.length - 1} onClick={() => step(1)}><Ic n="next" size={24} zoom /></button></div>
        <h2 className="font-serif text-[calc(21px*var(--tb))] leading-[1.3] font-semibold">{x.t}</h2>
        {said(x) && <p className="text-[.9375rem] leading-[1.55] text-ink2">{said(x)}</p>}
        <div className="flex flex-wrap gap-[8px]">
          {x.r && <Pill pri go={() => go({ b: x.r![0], c: x.r![1], v: x.r![2] }, true)}>Read {where(x)}</Pill>}
          {to(x) && <Pill go={() => { if (x.thing) openThing(x.thing); else peek({ kind: x.c === 'p' ? 'person' : x.c === 'l' ? 'place' : 'event', id: x.id }) }}>{to(x)}</Pill>}
          <Pill go={() => void give(x)}>Share</Pill>
        </div>
        <p className="text-[.8125rem] leading-[1.5] text-muted">{by(x)}{x.pg && <>{' '}<a className="underline" href={x.pg} target="_blank" rel="noopener noreferrer">Source</a></>}</p>
      </>}
    </Page>
  )
}
// the picture with its neighbours beside it, so a swipe shows the next one at once
function Stage({ list, k, step }: { list: Item[]; k: number; step: (d: number) => void }) {
  const [dx, setDx] = useState<number | null>(null), [r, setR] = useState<Record<number, [w: number, h: number]>>({}), had = useRef<[number, number]>([640, 533]), at = useRef<{ x: number; y: number; id: number; on: boolean; t: number } | null>(null), box = useRef<HTMLDivElement>(null)
  const end = (e: React.PointerEvent) => { const a = at.current; at.current = null; setDx(null); if (!a?.on || e.type === 'pointercancel') return; const d = e.clientX - a.x, w = box.current!.clientWidth; if (Math.abs(d) > w * .28 || (Math.abs(d) > 30 && Math.abs(d) / (performance.now() - a.t) > .35)) step(d < 0 ? 1 : -1) }
  const size = useCallback((i: number, w: number, h: number) => { if (w && h) setR(r => ({ ...r, [i]: [w, h] })) }, []), form = r[list[k].i] ?? had.current // the picture's own size: it is never made larger than it is
  useEffect(() => { had.current = form }, [form])
  return (
    <div ref={box} style={{ height: `min(58dvh, ${form[1]}px, (100vw - 40px) * ${form[1] / form[0]})` }} className="relative min-h-0 flex-[0_1_auto]! touch-pan-y overflow-hidden rounded-[18px] bg-chip transition-[height] duration-240 ease-out select-none"
      onPointerDown={e => { if (e.isPrimary && e.button === 0) at.current = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false, t: performance.now() } }}
      onPointerMove={e => { const a = at.current; if (!a || a.id !== e.pointerId) return; const d = e.clientX - a.x; if (!a.on) { if (Math.abs(d) < 8 || Math.abs(d) < Math.abs(e.clientY - a.y)) return; a.on = true; e.currentTarget.setPointerCapture(e.pointerId) } setDx(list[k + (d < 0 ? 1 : -1)] ? d : d / 4) }}
      onPointerUp={end} onPointerCancel={end}>
      {[k - 1, k, k + 1].map(j => list[j] && <Shot key={list[j].i} x={list[j]} size={size} on={j === k} style={{ transform: `translateX(calc(${(j - k) * 104}% + ${dx ?? 0}px))`, transition: dx === null ? 'transform .24s cubic-bezier(.32,.72,0,1)' : 'none' }} />)}
    </div>
  )
}
function Shot({ x, on, size, style }: { x: Item; on: boolean; size: (i: number, w: number, h: number) => void; style: React.CSSProperties }) {
  const [bad, setBad] = useState(false)
  useEffect(() => { const f = () => setBad(false); addEventListener('online', f); return () => removeEventListener('online', f) }, [])
  return <div aria-hidden={!on} className="absolute inset-0 flex items-center justify-center" style={style}>{bad ? <p className="p-6 text-center text-[.9375rem] text-muted">This picture needs internet.</p> : <img src={x.src} alt={x.t} draggable={false} decoding="async" onLoad={e => size(x.i, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)} onError={() => setBad(true)} className="pic max-h-full max-w-full object-contain" />}</div>
}
