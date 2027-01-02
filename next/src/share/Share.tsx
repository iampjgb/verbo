// The share designer (the live app's overlay 'share'): a picture of the verse with a background, a shape, the colour of the words and the
// Verbo mark, then Copy text, Save image and Share. Its pages: the picture, Background (scenes, colours, your photo) and Your photo
// (drag, pinch, darken). The choices are kept as vnext-share, in the live app's shape; the photo stays on the phone and only in memory.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { bookName, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { get, put, useStore, type VotdPic } from '../lib/store'
import { file } from '../notes/db'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { COLORS, SCENES, thumb } from '../home/votd/paint'
import { WIcon } from '../home/widgets/icons'
import { blob, dims, draw, fileName, fontsReady, plain, readPhoto, tooLong, validShareBg, type Look, type Photo, type Shape, type Txt, type View } from './draw'
import { closeShare, type ShareReq } from './open'

// what lasts while the app is open, as in the live app: the photo, where it sits, how dark, and the background in use
const S: { photo: Photo | null; view: View; dim: number; bg: string | null } = { photo: null, view: { px: 0, py: 0, z: 1 }, dim: 42, bg: null }
type Page = 'main' | 'pick' | 'photo'
type Tab = 'scenes' | 'colours' | 'photo'

function choose(go: (f: File) => void) {
  const i = document.createElement('input')
  i.type = 'file'; i.accept = 'image/*'; i.style.cssText = 'position:fixed;left:-9999px;top:0'
  document.body.appendChild(i)
  i.addEventListener('change', () => { const f = i.files?.[0]; i.remove(); if (f) go(f) }, { once: true })
  i.addEventListener('cancel', () => i.remove(), { once: true })
  i.click()
}

// a row of choices on a rounded strip (.seg); the chosen one stands out on the surface
function Seg<T extends string>({ label, items, now, pick, tall, tabs }: { label: string; items: [T, string, string?][]; now: T; pick: (k: T) => void; tall?: boolean; tabs?: boolean }) {
  return (
    <div role={tabs ? 'tablist' : 'group'} aria-label={label} className="flex min-w-0 flex-1 gap-1 rounded-full bg-chip p-1 txl:flex-none txl:overflow-x-auto txl:overflow-y-hidden txl:[&>button]:flex-[1_0_auto] txl:[&>button]:px-[12px] [scrollbar-width:none]">
      {items.map(([k, name, sub]) => { const on = k === now; return (
        <button key={k} type="button" role={tabs ? 'tab' : undefined} aria-selected={tabs ? on : undefined} aria-pressed={on} onClick={() => pick(k)}
          className={`flex-1 rounded-full text-[.8125rem] leading-[1.15] font-semibold ${tall ? 'min-h-11' : 'min-h-10'} ${on ? 'bg-surface text-ink shadow-1' : 'text-muted'}`}>
          {name}{sub && <span className="block text-[max(11px,.6875rem)] font-medium text-muted">{sub}</span>}
        </button>) })}
    </div>
  )
}
const Lbl = ({ children }: { children: ReactNode }) => <span className="w-14 flex-none text-[.875rem] font-semibold text-muted">{children}</span>
const PILL = 'btn border border-control bg-surface text-ink active:opacity-70'

export default function Share({ req }: { req: ShareReq }) {
  const cfg = useStore('share'), ver = req.ver ?? get('prefs').ver
  const [page, setPage] = useState<Page>('main'), [tab, setTab] = useState<Tab>('scenes'), [, redraw] = useState(0)
  const [shape, setShapeS] = useState<Shape>(req.shape ?? cfg.shape ?? '1:1')
  const [bg, setBgS] = useState<string>(() => { const b = req.bg && !req.bg.startsWith('p:') ? req.bg : S.bg ?? cfg.bg; return b === 'p' ? (S.photo ? 'p' : 's:sea') : validShareBg(b) ? b : 's:sea' })
  const [dim, setDim] = useState(S.dim), [v2, setV2] = useState(req.v2 ?? req.v1 ?? 1)
  const txt: Txt = cfg.txt ?? 'auto', mark = cfg.mark !== false
  // the choices are kept, as the live app's shSet: a photo is kept as the sea, because the photo itself isn't
  const keep = (p: Partial<{ bg: string; shape: Shape; txt: Txt; mark: boolean }>) => { const n = { bg, shape, txt, mark, ...p }; put('share', { bg: n.bg === 'p' ? 's:sea' : n.bg, shape: n.shape, txt: n.txt, mark: n.mark }) }
  const setBg = (b: string) => { S.bg = b; setBgS(b) }
  const setShape = (s: Shape) => { setShapeS(s); keep({ shape: s }) }
  useEffect(() => { S.dim = dim }, [dim])

  // the verse of the day on the person's own picture: the picture comes in as the photo, placed as on the card
  useEffect(() => {
    if (!req.bg?.startsWith('p:')) return
    const p: VotdPic | undefined = get('votd').pics?.find(x => 'p:' + x.id === req.bg)
    if (!p) return
    let live = true
    void file(p.id).then(b => b instanceof Blob ? readPhoto(b) : null).then(ph => { if (!live || !ph) return; S.photo = ph; S.view = { px: p.x / 50 - 1, py: p.y / 50 - 1, z: 1 }; setBg('p') })
    return () => { live = false }
  }, [req.bg])

  // the verses: + Verse and − Verse add or take away one, eight at most; the numbers go in front of each when there are more than one
  const T = useData<Text>(req.b != null ? textFile(ver, req.b) : null), all = req.b != null && req.c != null ? T?.[req.c] : undefined
  const v1 = req.v1 ?? 1, key = req.b != null && req.c != null ? `${bookName(req.b, ver)} ${req.c}` : ''
  const changed = !!all && v2 !== (req.v2 ?? v1)
  const text = changed ? Array.from({ length: v2 - v1 + 1 }, (_, i) => (v2 > v1 ? `⟦${v1 + i}⟧ ` : '') + (all![v1 + i - 1] ?? '')).join(' ') : req.text
  const ref = changed ? `${key}:${v1}${v2 > v1 ? '–' + v2 : ''}` : req.ref
  const total = all?.length ?? v1, lessNo = req.b != null && v2 <= v1, moreNo = req.b != null && (v2 - v1 >= 7 || !all || v2 >= total)
  const step = (d: number) => { if (!all) return; const n = Math.max(v1, Math.min(total, v1 + 7, v2 + d)); if (n !== v2) setV2(n) }

  const look: Look = { bg, txt, mark, text, ref, noVer: !!req.noVer || req.b == null, ver, dim, photo: S.photo, view: S.view }
  const long = tooLong(text, shape, mark)
  const name = bg === 'p' ? 'Your photo' : (SCENES[bg.slice(2)]?.[0] ?? COLORS[bg.slice(2)]?.[0] ?? 'Sea') + ', from ' + (bg.startsWith('c:') ? 'Colours' : 'Scenes')
  const bgThumb = bg === 'p' ? S.photo?.thumb ?? '' : thumb(validShareBg(bg) ? bg : 's:sea')

  const photo = (f: File, to: Page = 'photo') => void readPhoto(f).then(ph => { if (!ph) { toast('That file is not a picture I can open'); return } S.photo = ph; S.view = { px: 0, py: 0, z: 1 }; setBg('p'); setTab('photo'); setPage(to) })
  const busy = useRef(false)
  const copyText = async () => {
    const t = plain(look)
    try { await navigator.clipboard.writeText(t); closeShare(); toast('Copied ' + (ref || '')) } catch { toast('Couldn’t copy. Select the text and copy it yourself.') }
  }
  const download = (b: Blob) => {
    try { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = fileName(ref, b.type === 'image/png' ? 'png' : 'jpg'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Image saved to your downloads') } catch { toast('Couldn’t save the image') }
  }
  const asFile = (b: Blob) => { try { return new File([b], fileName(ref, b.type === 'image/png' ? 'png' : 'jpg'), { type: b.type }) } catch { return null } }
  const save = async () => {
    if (long) { toast('Too long for one picture. Pick fewer verses.'); return }
    if (busy.current) return; busy.current = true
    try {
      const b = await blob(look, shape); if (!b) { toast('Couldn’t make the image'); return }
      const f = asFile(b)
      if (f && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }).catch(e => { if ((e as Error)?.name !== 'AbortError') download(b) }); return }
      download(b)
    } catch { toast('Couldn’t make the image') } finally { busy.current = false }
  }
  const shareOut = async () => {
    if (busy.current) return
    const t = plain(look), textOnly = async () => { if (navigator.share) { await navigator.share({ text: t }).catch(() => {}); return } await copyText() }
    if (long) return textOnly()
    busy.current = true
    try {
      const b = await blob(look, shape), f = b ? asFile(b) : null
      if (f && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], text: t }).catch(e => { if ((e as Error)?.name !== 'AbortError') void textOnly() }); return }
      await textOnly()
    } catch { await textOnly() } finally { busy.current = false }
  }

  const title = page === 'pick' ? 'Background' : page === 'photo' ? 'Your photo' : req.b != null ? 'Share verse' : 'Share quote'
  const back = page === 'pick' ? () => setPage('main') : page === 'photo' ? () => setPage('pick') : undefined
  return (
    <Sheet title={title} label="Share verse" onClose={closeShare} back={back}>
      {page === 'main' && <div data-share-page="main" className="flex flex-col gap-3 pb-[22px]">
        <div className="flex justify-center pt-0.5"><Canvas look={look} shape={shape} alt={'Preview of the verse picture: ' + (ref || '')} /></div>
        {long && <p className="text-center text-[.8125rem] text-muted">This passage is too long for one picture. Copy the text or pick fewer verses.</p>}
        <button type="button" onClick={() => setPage('pick')} className="flex min-h-[68px] w-full items-center gap-3 rounded-[14px] border border-line bg-surface p-2 text-left text-ink">
          <img alt="" src={bgThumb || undefined} width={52} height={52} className="h-[52px] w-[52px] flex-none rounded-[10px] object-cover" />
          <span className="flex-1"><span className="block text-[.9375rem] font-semibold">Background</span><span className="block text-[.8125rem] text-muted">{name}</span><span className="sr-only">, change background</span></span>
          <span className="mr-1.5 text-muted"><Icon n="next" size={20} /></span>
        </button>
        {req.b != null && <div className="flex items-center gap-2.5 txl:flex-col txl:items-stretch txl:gap-2"><Lbl>Verses</Lbl><div className="flex flex-1 items-center gap-2 txl:flex-wrap">
          <button type="button" className={`${PILL} flex-1 px-2 whitespace-nowrap ${lessNo ? 'opacity-40' : ''}`} aria-label="Remove the last verse" aria-disabled={lessNo} onClick={() => step(-1)}>− Verse</button>
          <span className="min-w-21 text-center text-[.875rem] font-semibold" aria-live="polite">{v2 > v1 ? `${v1}–${v2}` : `Verse ${v1}`}</span>
          <button type="button" className={`${PILL} flex-1 px-2 whitespace-nowrap ${moreNo ? 'opacity-40' : ''}`} aria-label="Add the next verse" aria-disabled={moreNo} onClick={() => step(1)}>+ Verse</button>
        </div></div>}
        <div className="flex items-center gap-2.5 txl:flex-col txl:items-stretch txl:gap-2"><Lbl>Shape</Lbl><Seg label="Shape" tall items={[['1:1', 'Square', '1:1'], ['4:5', 'Portrait', '4:5'], ['9:16', 'Story', '9:16']]} now={shape} pick={setShape} /></div>
        <div className="flex items-center gap-2.5 txl:flex-col txl:items-stretch txl:gap-2"><Lbl>Text</Lbl><Seg label="Text colour" items={[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]} now={txt} pick={t => keep({ txt: t })} /></div>
        <div className="flex min-h-11 items-center"><span className="flex-1 text-[.9375rem]">Verbo mark</span>
          <button type="button" role="switch" aria-checked={mark} aria-label="Verbo mark" onClick={() => keep({ mark: !mark })} className="flex h-11 w-12 items-center justify-end">
            <span className={`relative block h-7 w-[46px] rounded-[14px] border border-line ${mark ? 'bg-primary' : 'bg-chip'}`}><i className={`absolute top-0.5 h-[22px] w-[22px] rounded-[11px] bg-white shadow-[0_1px_3px_rgba(0,0,0,.3)] ${mark ? 'right-[3px]' : 'left-[3px]'}`} /></span>
          </button>
        </div>
        <div className="flex gap-2">
          <button type="button" className={`${PILL} flex-1`} onClick={() => void copyText()}><Icon n="copy" size={18} />Copy text</button>
          <button type="button" className={`${PILL} flex-1 ${long ? 'opacity-45' : ''}`} onClick={() => void save()}>Save image</button>
        </div>
        <button type="button" className="btn bg-primary text-on-primary shadow-p" onClick={() => void shareOut()}><Icon n="share" size={18} />Share…</button>
      </div>}

      {page === 'pick' && <div data-share-page="pick" className="flex flex-col gap-3.5 pb-[22px]">
        <Seg label="Background type" tabs items={[['scenes', 'Scenes'], ['colours', 'Colors'], ['photo', 'Your photo']]} now={tab} pick={setTab} />
        {tab !== 'photo' ? <>
          <div className="grid grid-cols-3 gap-x-3 gap-y-3.5">{(tab === 'colours' ? Object.entries(COLORS).map(([k, d]) => ['c:' + k, d[0]]) : Object.entries(SCENES).map(([k, d]) => ['s:' + k, d[0]])).map(([k, n]) => { const sel = bg === k; return (
            <button key={k} type="button" aria-pressed={sel} aria-label={n} onClick={() => { setBg(k); keep({ bg: k }); setPage('main') }} className="text-center text-ink">
              <span className={`relative block aspect-square overflow-hidden rounded-[14px] ${sel ? 'shadow-[0_0_0_2px_var(--surface),0_0_0_4px_var(--primary)]' : 'border border-line'}`}>
                <img alt="" src={thumb(k)} className="block h-full w-full object-cover" />
                {sel && <span className="absolute top-1.5 right-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-[11px] bg-primary text-on-primary"><Icon n="check" size={14} w={3} /></span>}
              </span>
              <span className={`mt-1.5 block text-[.8125rem] ${sel ? 'font-semibold' : 'text-muted'}`}>{n}</span>
            </button>) })}</div>
          <p className="text-center text-[max(11px,.78125rem)] leading-[1.4] text-muted">Drawn in the app. Works offline.</p>
        </> : <>
          <div className="grid grid-cols-3 gap-x-3 gap-y-3.5">
            <button type="button" onClick={() => choose(f => photo(f))} className="text-center text-ink2">
              <span className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-dashed border-muted"><WIcon n="image" size={26} /><span className="text-[.8125rem] font-semibold">Choose photo</span></span>
              <span className="mt-1.5 block text-[.8125rem] text-muted">From this phone</span>
            </button>
            {S.photo && <button type="button" aria-label="Use the photo you chose" onClick={() => { setBg('p'); setPage('photo') }} className="text-center text-ink">
              <span className="block aspect-square overflow-hidden rounded-[14px]"><img alt="" src={S.photo.thumb || undefined} className="block h-full w-full object-cover" /></span>
              <span className="mt-1.5 block text-[.8125rem] text-muted">Your last photo</span>
            </button>}
          </div>
          <p className="text-center text-[max(11px,.78125rem)] leading-[1.4] text-muted">The photo stays on this phone. It is never uploaded.</p>
        </>}
      </div>}

      {page === 'photo' && <div data-share-page="photo" className="flex flex-col gap-3 pb-[22px]">
        <div className="relative flex justify-center"><Canvas look={look} shape={shape} move={() => redraw(n => n + 1)} alt="Photo preview. Drag to move, pinch or scroll to zoom. Arrow keys move, plus and minus zoom." /></div>
        <p className="-mt-1 text-center text-[max(11px,.78125rem)] text-muted">Drag to move · pinch to zoom</p>
        <section><div className="flex justify-between text-[.875rem]"><span>Darken for readability</span><span className="text-muted">{dim}%</span></div>
          <input className="slide" type="range" min={0} max={80} step={1} value={dim} aria-label="Darken for readability" onChange={e => setDim(Math.max(0, Math.min(80, +e.target.value || 0)))} style={{ ['--p' as string]: Math.round(dim / 80 * 100) + '%' }} /></section>
        <div className="flex items-center gap-2.5 txl:flex-col txl:items-stretch txl:gap-2"><Lbl>Text</Lbl><Seg label="Text colour" items={[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]} now={txt} pick={t => keep({ txt: t })} /></div>
        <div className="flex gap-2">
          <button type="button" className={`${PILL} flex-1`} onClick={() => choose(f => photo(f))}>Replace photo</button>
          <button type="button" className="btn flex-1 bg-primary text-on-primary shadow-p" onClick={() => setPage('main')}>Use this</button>
        </div>
        <p className="text-center text-[max(11px,.78125rem)] leading-[1.4] text-muted">The photo stays on this phone. It is never uploaded.</p>
      </div>}
    </Sheet>
  )
}

// the preview, 300 px on its longer side; with move, the photo under it is dragged, pinched, zoomed with the wheel or moved with the keys
function Canvas({ look, shape, alt, move }: { look: Look; shape: Shape; alt: string; move?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null), [fonts, setFonts] = useState(0)
  const paint = () => {
    const cv = ref.current; if (!cv) return
    const [w, h] = dims(shape, 300), dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.style.width = w + 'px'; cv.style.height = h + 'px'
    const W = Math.round(w * dpr), H = Math.round(h * dpr)
    if (cv.width !== W) cv.width = W; if (cv.height !== H) cv.height = H
    const ctx = cv.getContext('2d'); if (ctx) draw(ctx, W, H, look)
  }
  useEffect(() => { let live = true; void fontsReady().then(() => { if (live) setFonts(1) }); return () => { live = false } }, [])
  useLayoutEffect(paint)
  void fonts
  const ptr = useRef(new Map<number, [number, number]>()), pinch = useRef(0)
  const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x))
  // how far the photo can move, in canvas dots, as draw() works it out
  const room = () => { const cv = ref.current, p = look.photo; if (!cv || !p) return { fx: 0, fy: 0 }; const sc = Math.max(cv.width / p.im.width, cv.height / p.im.height) * cl(look.view.z, 1, 4); return { fx: Math.max(0, p.im.width * sc - cv.width), fy: Math.max(0, p.im.height * sc - cv.height) } }
  const after = () => { paint(); move?.() }
  useEffect(() => {
    const cv = ref.current; if (!cv || !move) return
    const wheel = (e: WheelEvent) => { e.preventDefault(); look.view.z = cl(look.view.z * Math.exp(-e.deltaY * 0.002), 1, 4); after() }
    cv.addEventListener('wheel', wheel, { passive: false }); return () => cv.removeEventListener('wheel', wheel)
  })
  if (!move) return <canvas ref={ref} role="img" aria-label={alt} className="max-w-full rounded-[14px] shadow-1" />
  const down = (e: PointerEvent<HTMLCanvasElement>) => { ptr.current.set(e.pointerId, [e.clientX, e.clientY]); try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* fine */ } const k = [...ptr.current.values()]; if (k.length === 2) pinch.current = Math.hypot(k[0][0] - k[1][0], k[0][1] - k[1][1]) }
  const mv = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = ptr.current.get(e.pointerId); if (!p) return
    const n = ptr.current.size, f = room(), dpr = Math.min(2, window.devicePixelRatio || 1), v = look.view
    if (n === 1) { const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (f.fx > 1) v.px = cl(v.px - dx * dpr / (f.fx / 2), -1, 1); if (f.fy > 1) v.py = cl(v.py - dy * dpr / (f.fy / 2), -1, 1) }
    ptr.current.set(e.pointerId, [e.clientX, e.clientY])
    if (n === 2) { const k = [...ptr.current.values()], d = Math.hypot(k[0][0] - k[1][0], k[0][1] - k[1][1]); if (pinch.current > 0) v.z = cl(v.z * d / pinch.current, 1, 4); pinch.current = d }
    after()
  }
  const up = (e: PointerEvent<HTMLCanvasElement>) => { ptr.current.delete(e.pointerId); pinch.current = 0 }
  const key = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const v = look.view, st = 0.1
    if (e.key === 'ArrowLeft') v.px = cl(v.px - st, -1, 1); else if (e.key === 'ArrowRight') v.px = cl(v.px + st, -1, 1); else if (e.key === 'ArrowUp') v.py = cl(v.py - st, -1, 1); else if (e.key === 'ArrowDown') v.py = cl(v.py + st, -1, 1)
    else if (e.key === '+' || e.key === '=') v.z = cl(v.z * 1.1, 1, 4); else if (e.key === '-') v.z = cl(v.z / 1.1, 1, 4); else return
    e.preventDefault(); after()
  }
  return <canvas ref={ref} tabIndex={0} role="img" aria-label={alt} data-photo className="max-w-full touch-none rounded-[14px] shadow-1 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent" onPointerDown={down} onPointerMove={mv} onPointerUp={up} onPointerCancel={up} onKeyDown={key} />
}
