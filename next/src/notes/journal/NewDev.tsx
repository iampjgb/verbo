import { useEffect, useMemo, useRef, useState } from 'react'
import { textFile, type Text } from '../../lib/bible'
import { useData } from '../../lib/data'
import { verseOfDay } from '../../lib/today'
import { Pill } from '../../menu/frame'
import type { Span } from '../../mem/core'
import { COUNTS, suggest } from '../../mem/refs'
import { hap } from '../../ui/hap'
import { Low } from '../../ui/Low'
import { get } from '../../lib/store'
import { fresh, useLib } from '../db'
import { clean } from '../plain'
import { reading } from '../parts'
import { all, fill, hidden, pins, type T } from '../tpl'
import { setPref } from '../tpledit'
import { G, LBL, toneOf, ZOOM } from './bits'
import { longDay } from './Calendar'

// New devotion: its verse, then a template. A tap starts writing, a longer press shows the template first. The favorites come first and can be put in order; Write starts the first one
// verse: today's, none, or another one
export type Src = 'today' | 'none' | Span
const USUAL = ['b:soap', 'b:ind', 'b:hear', 'b:lectio', 'b:acts', 'b:thanks', 'b:sermon', 'b:blank'], BAD = 'Enter a valid single Bible verse (e.g. John 15:5). If its book is not saved, load it first.'
const BOX = 'flex min-h-[44px] items-center gap-[8px] rounded-[12px] border border-control bg-surface pr-[6px] pl-[12px] focus-within:border-accent focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)]', IN = 'min-h-[44px] min-w-0 flex-1 bg-transparent text-[max(16px,1rem)] text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden'

const plain = (h: string) => h.replace(/<span class="ref"[^>]*>([^<]*)<\/span>/g, '$1') // the live app shows a reference here without its link

export function NewDevotion({ day, start, onClose }: { day: number | null; start: (t: T, src: Src) => void; onClose: () => void }) {
  const { tpls, prefs } = useLib(), V = verseOfDay(), [how, setHow] = useState<'today' | 'none' | 'own'>('today'), [ref, setRef] = useState(''), [bad, setBad] = useState(''), [q, setQ] = useState(''), [every, setEvery] = useState(false), [seen, setSeen] = useState<T | null>(null)
  useData(COUNTS) // how many verses a chapter has, to tell a verse that isn't there
  const list = all(tpls).filter(t => !t.mine || t.show !== 'books'), shown = list.filter(t => !hidden(prefs).includes(t.id)), k = q.trim().toLowerCase()
  const was = pins(prefs).filter(id => shown.some(t => t.id === id)).join(), [fav, setFav] = useState(() => was ? was.split(',') : []); useEffect(() => setFav(was ? was.split(',') : []), [was])
  const favs = fav.map(id => shown.find(t => t.id === id)).filter(t => !!t), base = k ? shown.filter(t => `${t.name} ${t.desc}`.toLowerCase().includes(k)) : every ? shown : USUAL.map(id => shown.find(t => t.id === id)).filter(t => !!t), more = k ? base : base.filter(t => !fav.includes(t.id))
  const src = (): Src | null => { if (how !== 'own') return how; const g = suggest(ref, () => []).list[0]; return g && g.v2 === g.v && /\d\s*[:.]\s*\d+\s*$|^\s*(obadiah|philemon|2 john|3 john|jude)\s+\d+\s*$/i.test(ref) ? g : null }
  const pick = (t: T, go: boolean) => { const s = src(); if (!s) { setBad(BAD); return } setBad(''); if (go) start(t, s); else setSeen(t) }
  const keep = (l: string[]) => { setFav(l); setPref({ pins: [...l, ...pins(prefs).filter(x => !l.includes(x) && !fav.includes(x))] }) }
  const move = (id: string, to: number, save = true): boolean => { const l = order.current.slice(), i = l.indexOf(id); to = Math.max(0, Math.min(l.length - 1, to)); if (i < 0 || to === i) return false; l.splice(i, 1); l.splice(to, 0, id); order.current = l; hap(); if (save) keep(l); else setFav(l); return true }
  const order = useRef(fav); order.current = fav
  const held = useRef({ t: 0, at: 0 }), up = () => clearTimeout(held.current.t)
  // the grip: the row follows the finger, and the others give way
  const box = useRef<HTMLDivElement>(null)
  const grab = (e: React.PointerEvent, id: string) => {
    if (e.button > 0) return; e.preventDefault()
    const rows = () => [...box.current?.querySelectorAll<HTMLElement>('[data-fv]') ?? []], me = () => rows().find(x => x.dataset.fv === id), mid = (x: HTMLElement) => { const t = x.style.transform; x.style.transform = ''; const r = x.getBoundingClientRect(); x.style.transform = t; return r.top + r.height / 2 }
    const y0 = e.clientY, top = me()!.getBoundingClientRect().top; let y = y0, on = true
    const wipe = (x: HTMLElement) => { x.style.transform = ''; x.removeAttribute('data-drag') }
    const paint = () => { if (!on) return; const m = me(); rows().forEach(x => { if (x !== m) wipe(x) }); if (m) { m.style.transform = ''; const t = m.getBoundingClientRect().top; m.setAttribute('data-drag', ''); m.style.transform = `translateY(${top + y - y0 - t}px)` } requestAnimationFrame(paint) }
    const mv = (v: PointerEvent) => { y = v.clientY; const L = rows(), i = L.indexOf(me()!), h = me()?.offsetHeight ?? 0, c = top + y - y0 + h / 2; if (i < 0) return; if (L[i - 1] && c < mid(L[i - 1])) move(id, i - 1, false); else if (L[i + 1] && c > mid(L[i + 1])) move(id, i + 1, false) }
    const end = () => { on = false; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); rows().forEach(wipe); requestAnimationFrame(() => rows().forEach(wipe)); keep(order.current) }
    paint(); addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end)
  }
  const quote = useData<Text>(textFile(get('prefs').ver, V.b))?.[V.c]?.[V.v - 1] ?? ''
  const html = useMemo(() => { if (!seen) return ''; const s = src(), x = s === 'today' ? { ref: V.ref, quote } : s && s !== 'none' ? { ref: `${s.b} ${s.c}:${s.v}` } : { ref: '' }; return plain(clean(fill(seen.html, fresh(x) /* without its kind the verse shows here; a real devotion has it in its card */, reading()))) }, [seen, quote]) // eslint-disable-line react-hooks/exhaustive-deps
  const row = (t: T, i: number) => { const on = fav.includes(t.id); return (
    <div key={t.id} data-fv={t.id} className="flex flex-none items-center bg-surface pb-px line-b data-drag:relative data-drag:z-3 data-drag:rounded-[14px] data-drag:shadow-2">
      <button type="button" onContextMenu={e => e.preventDefault()} onPointerDown={() => { up(); held.current.t = window.setTimeout(() => { held.current.at = Date.now(); hap('soft'); pick(t, false) }, 480) }} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} onClick={() => { if (held.current.at && Date.now() - held.current.at < 900) { held.current.at = 0; return } pick(t, true) }}
        className="flex min-h-[64px] min-w-0 flex-1 items-center gap-[12px] py-[10px] text-left select-none [-webkit-touch-callout:none] focus-visible:rounded-[10px] active:opacity-70">
        <span aria-hidden="true" className={`flex h-[40px] w-[40px] flex-none items-center justify-center rounded-[12px] bg-[color-mix(in_srgb,currentColor_8%,transparent)] text-[max(11px,.75rem)] font-bold ${toneOf(t.name)}`}>{t.ab}</span>
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]"><span className="text-[.9375rem] font-semibold">{t.name}{i === 0 && favs.length > 1 && <i className="ml-[8px] rounded-[8px] bg-tint px-[7px] py-[2px] text-[max(11px,.75rem)] font-semibold text-primary not-italic">First</i>}</span><span className="text-[.8125rem] leading-[1.45] text-muted">{t.desc}</span></span></button>
      <button type="button" aria-label={(on ? 'Remove from favorites: ' : 'Add to favorites: ') + t.name} aria-pressed={on} onClick={() => keep(on ? fav.filter(x => x !== t.id) : [...fav, t.id])} className={`icb active:opacity-70 ${on ? 'text-primary' : 'text-muted'}`}><G n="star" size={24} fixed fill={on} /></button>
      {i >= 0 && favs.length > 1 && <button type="button" aria-label={`Move ${t.name}. Use the arrow keys`} onPointerDown={e => grab(e, t.id)} onKeyDown={e => { const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (d) { e.preventDefault(); move(t.id, i + d) } }} className="flex h-[44px] w-[36px] flex-none cursor-grab touch-none items-center justify-center rounded-[22px] text-muted"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className={ZOOM}>{[7, 12, 17].flatMap(y => [9, 15].map(x => <circle key={x + '-' + y} cx={x} cy={y} r="1.2" fill="currentColor" stroke="currentColor" strokeWidth="1.8" />))}</svg></button>}
    </div>) }
  const chip = (h: typeof how, t: string) => <button type="button" aria-pressed={how === h} onClick={() => { setHow(h); setBad('') }} className={`min-h-[44px] max-w-full flex-none rounded-full border px-[16px] text-center text-[.875rem] active:opacity-70 ${how === h ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium'}`}>{t}</button>
  if (seen) return (
    <Low key="one" still name="New devotion" inset title={seen.name} high="86%" back={() => setSeen(null)} backName="Back to templates" onEsc={() => setSeen(null)} onClose={onClose} body="px-[20px] py-[12px]" foot={<div className="flex flex-none gap-[8px] p-[12px_20px_calc(16px+env(safe-area-inset-bottom))]"><Pill className="flex-1" go={() => setSeen(null)}>Back</Pill><Pill pri className="flex-1" go={() => pick(seen, true)}>Use template</Pill></div>}>
      <p className="mb-[12px] text-[1rem] text-muted">{seen.desc}</p><div tabIndex={0} role="region" aria-label={`${seen.name}, how a new devotion starts`} className="ned tplv pointer-events-none rounded-[16px] border border-line bg-surface p-[14px]!" dangerouslySetInnerHTML={{ __html: html }} />
    </Low>)
  return (
    <Low key="all" name="New devotion" high="86%" onClose={onClose} body="pb-[20px]" pin={day !== null ? <p className="mx-[20px] -mt-[4px] mb-[8px] flex-none text-[.875rem] font-semibold text-primary">Dated {longDay(day)}</p> : undefined}>
      <div className="flex flex-col gap-[10px] px-[20px]">
        <h3 className={LBL}>Passage</h3><div role="group" aria-label="Passage" className="flex flex-wrap gap-[8px]">{chip('today', 'Today’s verse · ' + V.ref)}{chip('own', 'Choose verse')}{chip('none', 'No verse')}</div>
        {how === 'own' && <><label className={BOX}><input type="text" aria-label="Bible verse reference" placeholder="e.g. John 15:5" value={ref} onChange={e => { setRef(e.target.value); setBad('') }} autoComplete="off" autoCorrect="off" spellCheck={false} className={IN} /></label>{bad && <p role="status" className="rounded-[12px] bg-danger/10 p-[12px] text-[.875rem] leading-[1.45] text-danger">{bad}</p>}</>}
        <p className="mt-[2px] text-[.84375rem] text-muted">Tap a template to start. Hold it to see it first.</p>
        <label className={BOX}><G n="search" size={18} /><input type="search" aria-label="Search templates" placeholder="Search templates" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" className={IN} /></label>
        {!k && favs.length > 0 && <><h3 className={`${LBL} mt-[6px]`}>Your favorites</h3><div ref={box}>{favs.map(row)}</div><h3 className={`${LBL} mt-[6px]`}>More templates</h3></>}
        {more.map(t => row(t, -1))}
        {!!k && !more.length && <p className="text-muted">No matching templates.</p>}
        {!k && !every && shown.length > more.length + favs.length && <button type="button" onClick={() => setEvery(true)} className="min-h-[44px] self-start px-[6px] text-[.9375rem] font-semibold text-primary active:opacity-70">See all {shown.length} templates</button>}
      </div>
    </Low>)
}
