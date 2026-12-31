import { useEffect, useRef } from 'react'
import { Sheet } from '../ui/Sheet'
import { inkStyles } from '../ink/pal'
import { doc } from './plain'
import './words.css'

// Words for handwriting (the live app's hwFigs, hwVals, hwDraw and hwPic): a person types what a piece of handwriting or a drawing says,
// and Search finds it. The words are kept on the piece itself, as data-say on its figure in the note's HTML, so they go where the piece goes.

// a piece that can have words: handwriting with something written, or a drawing (not an empty place to write)
export const PIECE = /^<figure\b[^>]*\bclass="[^"]*\bndraw\b/
export const hasInk = (h: string) => PIECE.test(h) && !/^<figure\b[^>]*\bclass="[^"]*\b(nink-t|ndraw-empty)\b/.test(h) && /<(path|image)\b/.test(h)
const attr = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// the figure with these words, changing only its first tag
export function withSay(h: string, say: string): string {
  const end = h.indexOf('>'), tag = h.slice(0, end).replace(/\sdata-say="[^"]*"/, ''), t = say.replace(/\s+/g, ' ').trim()
  return tag + (t ? ` data-say="${attr(t)}"` : '') + h.slice(end)
}
export const sayOf = (h: string) => { const m = /^<figure\b[^>]*\sdata-say="([^"]*)"/.exec(h); return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : '' }

// the picture of a piece, cut to what is written on it
export function cut(el: HTMLElement, svg: SVGSVGElement | null) {
  el.textContent = ''; if (!svg) return
  const s = svg.cloneNode(true) as SVGSVGElement
  s.querySelectorAll('.nk-on').forEach(g => g.removeAttribute('class')); s.setAttribute('aria-hidden', 'true'); s.setAttribute('preserveAspectRatio', 'xMinYMid meet'); s.removeAttribute('style')
  el.append(s)
  try { const b = s.getBBox(); if (b.width && b.height) s.setAttribute('viewBox', [b.x - 6, b.y - 6, b.width + 12, b.height + 12].join(' ')) } catch { /* shown whole */ }
}
// the picture of the piece of a note that has these words (Search)
export function Pic({ html, say, small }: { html: string; say?: string; small?: boolean }) {
  const r = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    inkStyles()
    const el = r.current; if (!el) return
    const F = [...doc(html).querySelectorAll('figure[data-say]')], f = F.find(x => (x.getAttribute('data-say') ?? '').trim() === say) ?? F[0]
    cut(el, f?.querySelector('svg') ?? null)
  }, [html, say])
  return <span ref={r} aria-hidden="true" className={`hwp block overflow-hidden bg-chip ${small ? 's mt-2 self-stretch rounded-[12px] px-[12px] py-[8px]' : 'rounded-[14px] px-[14px] py-[10px]'}`} />
}

export type Piece = { at: number; h: string }
export function WordsSheet({ list, set, onClose }: { list: Piece[]; set: (at: number, h: string) => void; onClose: () => void }) {
  return (
    <Sheet title="Words for handwriting" onClose={onClose}>
      <div className="flex flex-col gap-3.5">
        <p className="text-[.875rem] leading-normal text-muted">Type what a piece says, or a few words from it. Then Search finds it.</p>
        {list.map((p, i) => <One key={p.at + ':' + i} p={p} i={i} set={set} />)}
        <button type="button" className="btn bg-primary text-on-primary" onClick={onClose}>Done</button>
      </div>
    </Sheet>
  )
}
function One({ p, i, set }: { p: Piece; i: number; set: (at: number, h: string) => void }) {
  const pic = useRef<HTMLDivElement>(null), h = useRef(p.h)
  useEffect(() => { const el = pic.current; if (el) cut(el, doc(p.h).querySelector('svg')) }, [p.h])
  return (
    <div className="mb-[6px] flex flex-col gap-[10px]">
      <div ref={pic} aria-hidden="true" className="hwp overflow-hidden rounded-[14px] bg-chip px-[14px] py-[10px]" />
      <textarea rows={2} maxLength={1000} autoCapitalize="sentences" aria-label={`What piece ${i + 1} says`} placeholder="What does it say?" defaultValue={sayOf(p.h)}
        onChange={e => { h.current = withSay(h.current, e.target.value); set(p.at, h.current) }}
        className="min-h-[76px] w-full resize-none rounded-[12px] border border-control bg-surface px-[14px] py-[12px] text-[max(16px,1rem)] leading-[1.4]" />
    </div>
  )
}
