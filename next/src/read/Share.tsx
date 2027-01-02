import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { BOOKS, verses } from '../lib/bible'
import { get, put, useStore, type ShareSet } from '../lib/store'
import { hap } from '../ui/hap'
import { copy, toast } from '../ui/toast'
import { Low } from './low'
import { blob, draw, fonts, photo as open, PLAIN, SCENES, size, tile, tooLong, valid, type Card, type Photo } from './sharepic'
import { Pic } from './VerseBar'
import { PILL, PRI } from './VerseTools'

// Share verse: a picture of the verse with a background of your choice, or its text (overlay share in the live app)
let photo: Photo | null = null, mine = false, dim = 42 // your last photo, until Verbo is closed
const set = (x: Partial<ShareSet>) => put('share', { ...get('share'), ...x })
const Z = 'tl:[zoom:1.15] txl:[zoom:1.3]'
const Line = ({ name, children }: { name: string; children: ReactNode }) => <div className="flex items-center gap-[10px] tl:flex-col tl:items-stretch tl:gap-[8px] txl:flex-col txl:items-stretch txl:gap-[8px]"><span className="w-[56px] text-[.875rem] font-semibold text-muted">{name}</span>{children}</div>
function Seg<T extends string>({ name, list, now, pick, tabs, low = 40 }: { name: string; list: [T, string, string?][]; now: T; pick: (k: T) => void; tabs?: boolean; low?: number }) {
  return <div role={tabs ? 'tablist' : 'group'} aria-label={name} className={`flex gap-[4px] rounded-full bg-chip p-[4px] tm:overflow-x-auto tm:overflow-y-hidden tl:overflow-x-auto tl:overflow-y-hidden txl:overflow-x-auto txl:overflow-y-hidden [scrollbar-width:none] ${tabs ? 'flex-none' : 'min-w-0 flex-1'}`}>{list.map(([k, t, s]) => <button key={k} type="button" {...(tabs ? { role: 'tab', 'aria-selected': k === now } : { 'aria-pressed': k === now })} onClick={() => { hap(); pick(k) }} style={{ minHeight: low }} className={`relative flex-1 rounded-full px-[6px] text-center text-[.8125rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] active:opacity-70 tm:flex-[1_0_auto] tm:whitespace-nowrap tl:flex-[1_0_auto] tl:whitespace-nowrap txl:flex-[1_0_auto] txl:whitespace-nowrap ${s ? 'leading-[1.15]' : ''} ${k === now ? 'bg-surface text-ink shadow-1' : 'text-muted'}`}>{t}{s && <span className="block text-[max(11px,.6875rem)] font-medium text-muted">{s}</span>}</button>)}</div>
}
const NOTE = 'text-center text-[max(11px,.78125rem)] leading-[1.4] text-muted'

// drag: a photo can be moved and made larger, with fingers, the wheel or the keys
function Picture({ k, name, drag }: { k: Card; name: string; drag?: boolean }) {
  const c = useRef<HTMLCanvasElement>(null), [w, h] = size(k.shape, 300), K = useRef(k); K.current = k
  const paint = () => { const e = c.current; if (!e) return; const d = Math.min(2, devicePixelRatio || 1), W = Math.round(w * d), H = Math.round(h * d); if (e.width !== W) e.width = W; if (e.height !== H) e.height = H; draw(e.getContext('2d')!, W, H, K.current) }
  useLayoutEffect(paint); useEffect(() => { let on = true; void fonts().then(() => { if (on) paint() }); return () => { on = false } }, [])
  useEffect(() => {
    const e = c.current, p = K.current.photo; if (!drag || !e || !p) return
    const at = new Map<number, [number, number]>(), to = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v)), far = () => { const [a, b] = [...at.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) }; let was = 0
    const down = (x: PointerEvent) => { at.set(x.pointerId, [x.clientX, x.clientY]); e.setPointerCapture(x.pointerId); if (at.size === 2) was = far() }, up = (x: PointerEvent) => { at.delete(x.pointerId); was = 0 }
    const move = (x: PointerEvent) => {
      const q = at.get(x.pointerId); if (!q) return; const d = e.width / e.clientWidth
      if (at.size === 1) { if (p.fx > 1) p.x = to(p.x - (x.clientX - q[0]) * d / (p.fx / 2), -1, 1); if (p.fy > 1) p.y = to(p.y - (x.clientY - q[1]) * d / (p.fy / 2), -1, 1) }
      at.set(x.pointerId, [x.clientX, x.clientY]); if (at.size === 2) { const n = far(); if (was > 0) p.z = to(p.z * n / was, 1, 4); was = n } paint()
    }
    const wheel = (x: WheelEvent) => { x.preventDefault(); p.z = to(p.z * Math.exp(-x.deltaY * .002), 1, 4); paint() }
    const key = (x: KeyboardEvent) => { const m = ({ ArrowLeft: ['x', -.1], ArrowRight: ['x', .1], ArrowUp: ['y', -.1], ArrowDown: ['y', .1] } as Record<string, ['x' | 'y', number]>)[x.key]; if (m) p[m[0]] = to(p[m[0]] + m[1], -1, 1); else if (x.key === '+' || x.key === '=') p.z = to(p.z * 1.1, 1, 4); else if (x.key === '-') p.z = to(p.z / 1.1, 1, 4); else return; x.preventDefault(); paint() }
    e.addEventListener('pointerdown', down); e.addEventListener('pointermove', move); e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('wheel', wheel, { passive: false }); e.addEventListener('keydown', key)
    return () => { e.removeEventListener('pointerdown', down); e.removeEventListener('pointermove', move); e.removeEventListener('pointerup', up); e.removeEventListener('pointercancel', up); e.removeEventListener('wheel', wheel); e.removeEventListener('keydown', key) }
  }, [drag, k.photo, w, h])
  return <div className={`flex justify-center ${drag ? 'relative' : 'pt-[2px]'}`}><canvas ref={c} role="img" aria-label={name} tabIndex={drag ? 0 : undefined} style={{ width: w, height: h }} className={`max-w-full rounded-[14px] shadow-1 ${drag ? 'touch-none' : ''}`} /></div>
}

const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
export default function Share({ at: { b, c, v, end }, onClose, onEsc, version }: { at: { b: number; c: number; v: number; end: number }; onClose: () => void; onEsc: () => void; version?: string }) {
  const S = useStore('share'), { ver: readerVer } = useStore('prefs'), ver = version ?? readerVer, A = verses(ver, b, c) ?? [], [z, setZ] = useState(end), [page, setPage] = useState<'main' | 'pick' | 'photo'>('main'), [tab, setTab] = useState<'scenes' | 'colors' | 'photo'>('scenes'), [own, keepOwn] = useState(mine), [shade, setShade] = useState(dim), inp = useRef<HTMLInputElement>(null), busy = useRef(false), done = useRef<() => void>(null)
  const setOwn = (on: boolean) => { mine = on; keepOwn(on) }
  const ref = `${BOOKS[b][0]} ${c}:${v}${z > v ? `–${z}` : ''}`, text = Array.from({ length: z - v + 1 }, (_, i) => (z > v ? `⟦${v + i}⟧ ` : '') + (A[v + i - 1] ?? '')).join(' ')
  const bg = own && photo ? 'p' : valid(S.bg) ? S.bg : 's:sea', k: Card = { ...S, bg, text, ref, ver, photo, dim: shade }, long = tooLong(k), last = Math.max(v, Math.min(A.length, v + 7))
  const step = (d: number) => setZ(Math.max(v, Math.min(last, z + d))), less = z <= v, most = z - v >= 7 || z >= A.length
  const plain = `${text.replace(/⟦(\d+)⟧ ?/g, (_, n: string) => n.replace(/\d/g, x => UP[+x]) + ' ')}\n${ref} (${ver})`
  const copyIt = () => { void copy(plain, `Copied ${ref}`); done.current?.() }
  const make = async (): Promise<File | null> => { const f = await blob(k).catch(() => null); return f && new File([f], `verbo-${ref.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')}.${f.type === 'image/png' ? 'png' : 'jpg'}`, { type: f.type }) }
  const down = (f: File) => { const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Image saved to your downloads') }
  const once = (f: () => Promise<void>) => async () => { if (busy.current) return; busy.current = true; try { await f() } finally { busy.current = false } }
  const save = once(async () => {
    if (long) return toast('Too long for one picture. Pick fewer verses.')
    const f = await make(); if (!f) return toast('Could not make the image')
    if (navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(e => { if ((e as Error)?.name !== 'AbortError') down(f) })
    down(f)
  })
  const words = async () => { if (!navigator.share) return copyIt(); await navigator.share({ text: plain }).catch(() => {}) }
  const send = once(async () => {
    const f = long ? null : await make(); if (f && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f], text: plain }).catch(async e => { if ((e as Error)?.name !== 'AbortError') await words() })
    await words()
  })
  const take = async (l: FileList | null) => { const f = l?.[0]; if (inp.current) inp.current.value = ''; if (!f) return; const p = await open(f).catch(() => null); if (!p) return toast('That file is not a picture I can open'); photo = p; setOwn(true); setTab('photo'); setPage('photo') }
  const pickBg = (x: string) => { hap(); set({ bg: x }); setOwn(false); setPage('main') }
  const name = own && photo ? 'Your photo' : `${(bg[0] === 'c' ? PLAIN : SCENES)[bg.slice(2)][0]}, from ${bg[0] === 'c' ? 'Colours' : 'Scenes'}`
  const color = <Line name="Text"><Seg name="Text colour" list={[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]} now={S.txt} pick={txt => set({ txt })} /></Line>, TILE = 'text-center text-ink active:opacity-70'
  return (
    <Low name="Share verse" title={page === 'main' ? 'Share verse' : page === 'pick' ? 'Background' : 'Your photo'} back={page === 'main' ? undefined : () => setPage(page === 'pick' ? 'main' : 'pick')} max={92} body={`flex flex-col px-[20px] pb-[22px] ${page === 'pick' ? 'gap-[14px]' : 'gap-[12px]'}`} onClose={onClose} onEsc={onEsc} shutRef={done}>
      <input ref={inp} type="file" accept="image/*" hidden aria-hidden="true" tabIndex={-1} onChange={e => void take(e.target.files)} />
      {page === 'main' && <>
        <Picture k={k} name={`Preview of the verse picture: ${ref}`} />
        {long && <p className="text-center text-[.8125rem] text-muted">This passage is too long for one picture. Copy the text or pick fewer verses.</p>}
        <button type="button" onClick={() => setPage('pick')} className="flex min-h-[68px] w-full tl:flex-none txl:flex-none items-center gap-[12px] rounded-[14px] border border-line bg-surface p-[8px] text-left active:opacity-70"><img alt="" src={own && photo ? photo.small : tile(bg)} width="52" height="52" className="h-[52px] w-[52px] flex-none rounded-[10px] object-cover" /><span className="flex-1"><span className="block text-[.9375rem] font-semibold">Background</span><span className="block text-[.8125rem] text-muted">{name}</span><span className="sr-only">, change background</span></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mr-[6px] flex-none text-muted ${Z}`}><path d="m9 18 6-6-6-6" /></svg></button>
        <div className="flex items-center gap-[10px] max-[359px]:flex-col max-[359px]:items-stretch max-[359px]:gap-[8px] txl:flex-col txl:items-stretch txl:gap-[8px]"><span className="w-[56px] text-[.875rem] font-semibold text-muted">Verses</span><div className="flex flex-1 items-center gap-[8px] txl:flex-wrap"><button type="button" aria-label="Remove the last verse" aria-disabled={less} onClick={() => step(-1)} className={`${PILL} min-h-[44px] flex-1 px-[8px]! whitespace-nowrap ${less ? 'opacity-40' : ''}`}>− Verse</button><span aria-live="polite" className="min-w-[84px] text-center text-[.875rem] font-semibold">{z > v ? `${v}–${z}` : `Verse ${v}`}</span><button type="button" aria-label="Add the next verse" aria-disabled={most} onClick={() => step(1)} className={`${PILL} min-h-[44px] flex-1 px-[8px]! whitespace-nowrap ${most ? 'opacity-40' : ''}`}>+ Verse</button></div></div>
        <Line name="Shape"><Seg name="Shape" low={44} list={[['1:1', 'Square', '1:1'], ['4:5', 'Portrait', '4:5'], ['9:16', 'Story', '9:16']]} now={S.shape} pick={shape => set({ shape })} /></Line>
        {color}
        <div className="flex min-h-[44px] items-center"><span className="flex-1 text-[.9375rem]">Verbo mark</span><button type="button" role="switch" aria-label="Verbo mark" aria-checked={S.mark} onClick={() => { hap(); set({ mark: !S.mark }) }} className="flex h-[44px] w-[48px] items-center justify-end active:opacity-70"><span className={`relative box-content block h-[28px] w-[46px] rounded-[14px] border border-line ${S.mark ? 'bg-primary' : 'bg-chip'}`}><i className={`absolute top-[2px] h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] ${S.mark ? 'right-[3px]' : 'left-[3px]'}`} /></span></button></div>
        <div className="flex gap-[8px]"><button type="button" onClick={copyIt} className={`${PILL} min-h-[44px] flex-1`}><Pic n="copy" size={18} className={Z} />Copy text</button><button type="button" onClick={() => void save()} className={`${PILL} min-h-[44px] flex-1 ${long ? 'opacity-45' : ''}`}>Save image</button></div>
        <button type="button" onClick={() => void send()} className={`${PRI} min-h-[44px] flex-none`}><Pic n="share" size={18} className={Z} />Share…</button>
      </>}
      {page === 'pick' && <>
        <Seg tabs name="Background type" list={[['scenes', 'Scenes'], ['colors', 'Colors'], ['photo', 'Your photo']]} now={tab} pick={setTab} />
        {tab !== 'photo' ? <><div className="grid grid-cols-3 gap-x-[12px] gap-y-[14px]">{Object.entries(tab === 'scenes' ? SCENES : PLAIN).map(([q, x]) => { const id = (tab === 'scenes' ? 's:' : 'c:') + q, on = bg === id; return (
          <button key={id} type="button" aria-pressed={on} aria-label={x[0]} onClick={() => pickBg(id)} className={TILE}><span className={`relative block aspect-square overflow-hidden rounded-[14px] ${on ? 'shadow-[0_0_0_2px_var(--surface),0_0_0_4px_var(--primary)]' : 'border border-line'}`}><img alt="" src={tile(id)} className="block h-full w-full object-cover" />{on && <span className="absolute top-[6px] right-[6px] flex h-[22px] w-[22px] items-center justify-center rounded-[11px] bg-primary text-on-primary"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={Z}><path d="m5 12 5 5 9-10" /></svg></span>}</span><span className={`mt-[6px] block text-[.8125rem] ${on ? 'font-semibold' : 'text-muted'}`}>{x[0]}</span></button>) })}</div>
          <p className={NOTE}>Drawn in the app. Works offline.</p></>
          : <><div className="grid grid-cols-3 gap-x-[12px] gap-y-[14px]"><button type="button" onClick={() => inp.current?.click()} className={`${TILE} text-ink2!`}><span className="flex aspect-square flex-col items-center justify-center gap-[6px] rounded-[14px] border-[1.5px] border-dashed border-muted"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={Z}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.6" /><path d="M4 18l5-5 4 4 3-3 4 4" /></svg><span className="text-[.8125rem] font-semibold">Choose photo</span></span><span className="mt-[6px] block text-[.8125rem] text-muted">From this phone</span></button>
            {photo && <button type="button" aria-label="Use the photo you chose" onClick={() => { setOwn(true); setPage('photo') }} className={TILE}><span className="block aspect-square overflow-hidden rounded-[14px]"><img alt="" src={photo.small} className="block h-full w-full object-cover" /></span><span className="mt-[6px] block text-[.8125rem] text-muted">Your last photo</span></button>}</div>
          <p className={NOTE}>The photo stays on this phone. It is never uploaded.</p></>}
      </>}
      {page === 'photo' && <>
        <Picture k={k} drag name="Photo preview. Drag to move, pinch or scroll to zoom. Arrow keys move, plus and minus zoom." />
        <p className="-mt-[4px] text-center text-[max(11px,.78125rem)] text-muted">Drag to move · pinch to zoom</p>
        <section><div className="flex justify-between text-[.875rem]"><span>Darken for readability</span><span className="text-muted">{shade}%</span></div><input type="range" min={0} max={80} step={1} value={shade} aria-label="Darken for readability" onChange={e => { dim = +e.target.value; setShade(dim) }} className="slide block w-full" style={{ '--p': `${Math.round(shade / 80 * 100)}%` } as CSSProperties} /></section>
        {color}
        <div className="flex gap-[8px]"><button type="button" onClick={() => inp.current?.click()} className={`${PILL} min-h-[44px] flex-1`}>Replace photo</button><button type="button" onClick={() => setPage('main')} className={`${PRI} min-h-[44px] flex-1`}>Use this</button></div>
        <p className={NOTE}>The photo stays on this phone. It is never uploaded.</p>
      </>}
    </Low>
  )
}
