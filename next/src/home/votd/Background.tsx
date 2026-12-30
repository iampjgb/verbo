// The drawer "Background" of the verse of the day: your own pictures, scenes and colours (the live app's overlay 'votdbg')
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { put, useStore, type VotdPic } from '../../lib/store'
import { Icon } from '../../ui/Icon'
import { Sheet } from '../../ui/Sheet'
import { COLORS, SCENES, thumb } from './paint'
import { addPic, movePic, removePic } from './pics'
import { useTile } from './tile'

const tileCls = 'pic flex aspect-square items-end justify-center rounded-[14px] bg-cover bg-center pb-[6px] text-[max(11px,.75rem)] leading-[normal] font-semibold aria-pressed:shadow-[0_0_0_3px_var(--surface),0_0_0_5px_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary'
const onDark = 'text-white [text-shadow:0_1px_3px_rgba(0,0,0,.6)]', onLight = 'text-paper-ink'
const Label = ({ t }: { t: string }) => <h3 className="m-0 text-[.875rem] leading-[normal] font-semibold text-muted">{t}</h3>

function pick() {
  const i = document.createElement('input')
  i.type = 'file'; i.accept = 'image/*'; i.style.cssText = 'position:fixed;left:-9999px;top:0'
  document.body.appendChild(i)
  i.addEventListener('change', () => { const f = i.files?.[0]; i.remove(); if (f) void addPic(f) }, { once: true })
  i.addEventListener('cancel', () => i.remove(), { once: true })
  i.click()
}

// the card with the picture behind the verse: drag it with a finger, or move it 5% with the arrow keys
function Place({ pic, url, quote, refText }: { pic: VotdPic; url: string; quote: string; refText: string }) {
  const q = useRef<{ x: number; y: number; px: number; py: number; o: [number, number]; at: [number, number] } | null>(null)
  const over = (el: HTMLElement): [number, number] => { const w = el.clientWidth, h = el.clientHeight, k = Math.max(w / pic.w, h / pic.h); return [pic.w * k - w, pic.h * k - h] }
  const cl = (n: number) => Math.round(Math.max(0, Math.min(100, n)) * 10) / 10
  const down = (e: PointerEvent<HTMLDivElement>) => {
    q.current = { x: e.clientX, y: e.clientY, px: pic.x, py: pic.y, o: over(e.currentTarget), at: [pic.x, pic.y] }
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* fine without */ }
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = q.current; if (!d) return
    const x = cl(d.o[0] > 1 ? d.px - (e.clientX - d.x) / d.o[0] * 100 : d.px), y = cl(d.o[1] > 1 ? d.py - (e.clientY - d.y) / d.o[1] * 100 : d.py)
    d.at = [x, y]; e.currentTarget.style.backgroundPosition = `${x}% ${y}%`
  }
  const up = () => { const d = q.current; q.current = null; if (d && (d.at[0] !== pic.x || d.at[1] !== pic.y)) movePic(pic.id, d.at[0], d.at[1]) }
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = ({ ArrowUp: [0, -5], ArrowDown: [0, 5], ArrowLeft: [-5, 0], ArrowRight: [5, 0] } as Record<string, [number, number]>)[e.key]
    if (!d) return
    e.preventDefault(); movePic(pic.id, pic.x + d[0], pic.y + d[1])
  }
  const sh = `rgba(0,0,0,${pic.sh})`
  return (
    <div role="img" tabIndex={0} aria-label="Your picture behind the verse. Use the arrow keys to move it."
      className="relative flex min-h-[168px] cursor-grab touch-none flex-col gap-[6px] rounded-[16px] bg-cover px-[16px] py-[14px] text-white select-none [-webkit-touch-callout:none] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent"
      style={{ backgroundImage: `linear-gradient(${sh},${sh})${url ? `,url(${url})` : ''}`, backgroundPosition: `${pic.x}% ${pic.y}%` }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
      <b className="font-sans text-[.8125rem] font-semibold">Verse of the day</b>
      <span className="font-serif text-[1.03125rem] leading-[1.5]">{quote}</span>
      <small className="mt-auto font-sans text-[.84375rem] font-semibold">{refText}</small>
    </div>
  )
}

export function BackgroundSheet({ onClose, quote, refText }: { onClose: () => void; quote: string; refText: string }) {
  const v = useStore('votd'), bg = v.bg || 's:sea', pics = Array.isArray(v.pics) ? v.pics : [], tile = useTile(bg)
  const set = (b: string) => put('votd', { ...v, bg: b })
  // the drawer lies over the message at the bottom of the page, so its Undo is here too, for as long as that message shows
  const [undo, setUndo] = useState<(() => void) | null>(null)
  useEffect(() => { if (!undo) return; const t = setTimeout(() => setUndo(null), 8000); return () => clearTimeout(t) }, [undo])
  return (
    <Sheet title="Background" onClose={onClose}>
      <div className="flex flex-col gap-[12px] pt-[4px]">
        <Label t="Your pictures" />
        {undo && <p role="status" className="flex min-h-11 items-center justify-between gap-2.5 rounded-[14px] bg-chip pl-3.5 text-[.875rem]"><span>Picture removed</span><button type="button" className="min-h-11 px-3.5 font-semibold text-primary" onClick={() => { undo(); setUndo(null) }}>Undo</button></p>}
        {tile.pic && <>
          <Place pic={tile.pic} url={tile.url} quote={quote} refText={refText} />
          <div className="mt-[8px] mb-[12px] flex items-center justify-between gap-[10px] text-[.875rem]">
            <span className="text-muted">Drag the picture to place it</span>
            <button type="button" className="inline-flex min-h-[44px] items-center justify-center gap-[8px] rounded-full border border-line bg-surface px-[18px] text-[.9375rem] font-semibold text-ink shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70" onClick={() => { const u = removePic(tile.pic!.id); setUndo(() => u) }}>Remove</button>
          </div>
        </>}
        <div className="mb-[8px] grid grid-cols-4 gap-[10px]">
          <button type="button" className="flex aspect-square flex-col items-center justify-center gap-[4px] rounded-[14px] bg-chip text-[.8125rem] leading-[normal] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary" onClick={pick}><Icon n="plus" size={24} />Add</button>
          {pics.map((p, i) => <button key={p.id} type="button" className={tileCls} aria-label={`Your picture ${i + 1}`} aria-pressed={bg === 'p:' + p.id} onClick={() => set('p:' + p.id)} style={{ backgroundImage: `url(${p.th})` }} />)}
        </div>
        <Label t="Scenes" />
        <div className="mb-[8px] grid grid-cols-4 gap-[10px]">
          {Object.entries(SCENES).map(([k, d]) => <button key={k} type="button" className={`${tileCls} ${onDark}`} aria-pressed={bg === 's:' + k} onClick={() => set('s:' + k)} style={{ backgroundImage: `url(${thumb('s:' + k)})` }}>{d[0]}</button>)}
        </div>
        <Label t="Colors" />
        <div className="mb-[8px] grid grid-cols-4 gap-[10px]">
          {Object.entries(COLORS).map(([k, d]) => <button key={k} type="button" className={`${tileCls} ${d[3] ? onLight : onDark}`} aria-pressed={bg === 'c:' + k} onClick={() => set('c:' + k)} style={{ backgroundImage: `url(${thumb('c:' + k)})` }}>{d[0]}</button>)}
        </div>
      </div>
    </Sheet>
  )
}
