// The share designer's picture, drawn as the live app draws it (app.js shWrap, shLayout, shDraw, shDims, shBlob): the words on a scene,
// a colour or the person's photo, the reference under them, and the Verbo mark in the corner. The values are the live app's, so a picture
// made here matches one made there. Colours on the canvas are picture data, not the app's look, so they are written here.
import { quote } from '../lib/bible'
import { COLORS, paintBg, SCENES } from '../home/votd/paint'

export const SHAPES = { '1:1': [1, 1], '4:5': [4, 5], '9:16': [9, 16] } as const
export type Shape = keyof typeof SHAPES
export type Txt = 'auto' | 'light' | 'dark'
// a photo made ready once: at most 2000 px, how bright it is (0 to 1), and a small square of it for the Background drawer
export type Photo = { im: HTMLCanvasElement; lum: number; thumb: string }
// where the photo sits: px and py from -1 to 1 across the room it has to move, z its zoom from 1 to 4
export type View = { px: number; py: number; z: number }
export type Look = { bg: string; txt: Txt; mark: boolean; text: string; ref: string; noVer: boolean; ver: string; dim: number; photo: Photo | null; view: View }

const SERIF = 'Literata, Georgia, serif', SANS = 'Inter, system-ui, sans-serif'
type Bit = { n?: string; t?: string; x: number }

// words broken into lines that fit; ⟦3⟧ before a word is the number of the verse it starts, drawn small
export function wrap(ctx: CanvasRenderingContext2D, text: string, fs: number, maxW: number): Bit[][] {
  const out: Bit[][] = [], F = fs + 'px ' + SERIF
  ctx.font = F; const sp = ctx.measureText(' ').width
  const nwid = (n: string) => { ctx.font = '600 ' + (fs * 0.58) + 'px ' + SANS; const w = ctx.measureText(n).width + fs * 0.1; ctx.font = F; return w }
  for (const par of String(text || '').split(/\n+/)) {
    let line: Bit[] = [], lw = 0, pend: string | null = null
    for (const tk of par.split(/\s+/).filter(Boolean)) {
      const m = /^⟦(\d+)⟧$/.exec(tk); if (m) { pend = m[1]; continue }
      const ww = ctx.measureText(tk).width, nw = pend ? nwid(pend) : 0, gap = line.length ? sp : 0
      if (line.length && lw + gap + nw + ww > maxW) { out.push(line); line = []; lw = 0 }
      const x0 = lw + (line.length ? sp : 0); if (pend) line.push({ n: pend, x: x0 }); line.push({ t: tk, x: x0 + nw }); lw = x0 + nw + ww; pend = null
    }
    if (line.length) out.push(line)
  }
  return out
}

// the largest size from 7% of the width down to 3.4% at which it all fits; tooLong when even the smallest doesn't
export function layout(ctx: CanvasRenderingContext2D, W: number, H: number, text: string, mark: boolean) {
  const pad = W * 0.1, mk = mark ? W * 0.05 : 0, avail = H - 2 * pad - mk, maxW = W - 2 * pad
  let fs = W * 0.07, lines: Bit[][] = [], ok = false
  for (; fs >= W * 0.034; fs -= W * 0.002) { lines = wrap(ctx, text, fs, maxW); const tot = lines.length * fs * 1.5 + fs * 0.7 + fs * 0.72 * 1.2; if (tot <= avail) { ok = true; break } }
  if (!ok) { fs = W * 0.034; lines = wrap(ctx, text, fs, maxW) }
  return { pad, fs, lines, tooLong: !ok, avail }
}
const measurer = (() => { let c: CanvasRenderingContext2D | null = null; return () => (c ??= document.createElement('canvas').getContext('2d')) })()
// too long for one picture, at the size of the preview
export function tooLong(text: string, shape: Shape, mark: boolean) {
  try { const x = measurer(); if (!x) return false; const a = SHAPES[shape]; return layout(x, 300, Math.round(300 * a[1] / a[0]), text, mark).tooLong } catch { return false }
}
const known = (bg: string) => (bg.startsWith('s:') && Object.prototype.hasOwnProperty.call(SCENES, bg.slice(2))) || (bg.startsWith('c:') && Object.prototype.hasOwnProperty.call(COLORS, bg.slice(2)))
export const validShareBg = (bg: unknown): bg is string => typeof bg === 'string' && known(bg)

export function draw(ctx: CanvasRenderingContext2D, W: number, H: number, L: Look): boolean {
  const v = L.view, mode = L.txt
  let lightText = true, ov = 0, ovLight = false
  if (L.bg === 'p' && L.photo) {
    const im = L.photo.im, iw = im.width, ih = im.height, z = Math.max(1, Math.min(4, v.z)), sc = Math.max(W / iw, H / ih) * z, dw = iw * sc, dh = ih * sc, fx = Math.max(0, dw - W), fy = Math.max(0, dh - H)
    const px = Math.max(-1, Math.min(1, v.px)), py = Math.max(-1, Math.min(1, v.py))
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.drawImage(im, -(fx / 2) * (1 + px), -(fy / 2) * (1 + py), dw, dh)
    const dim = L.dim / 100; lightText = mode === 'auto' ? (L.photo.lum || 0.4) * (1 - dim) < 0.5 : mode === 'light'; ov = dim; ovLight = !lightText
  } else {
    const b = known(L.bg) ? L.bg : 's:sea', scene = b.startsWith('s:'), bright = paintBg(ctx, W, H, b)
    lightText = mode === 'auto' ? !bright : mode === 'light'
    if (scene) { ov = 0.3; ovLight = !lightText }
    if (!scene && ((mode === 'dark' && !bright) || (mode === 'light' && bright))) { ov = 0.12; ovLight = !lightText }
  }
  if (ov > 0) { ctx.fillStyle = ovLight ? 'rgba(255,255,255,' + ov * 1.15 + ')' : 'rgba(0,0,0,' + ov + ')'; ctx.fillRect(0, 0, W, H) }
  const Y = layout(ctx, W, H, L.text, L.mark), ink = lightText ? '#FFFFFF' : '#22201d', lh = Y.fs * 1.5, refFs = Y.fs * 0.72, block = Y.lines.length * lh + Y.fs * 0.7 + refFs * 1.2
  let y = Y.pad + Math.max(0, (Y.avail - block) / 2) + Y.fs * 1.1
  ctx.fillStyle = ink; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = Y.fs + 'px ' + SERIF
  for (const ln of Y.lines) {
    for (const it of ln) {
      if (it.n) { ctx.font = '600 ' + (Y.fs * 0.58) + 'px ' + SANS; ctx.globalAlpha = 0.85; ctx.fillText(it.n, Y.pad + it.x, y - Y.fs * 0.36); ctx.globalAlpha = 1 }
      else { ctx.font = Y.fs + 'px ' + SERIF; ctx.fillText(it.t!, Y.pad + it.x, y) }
    }
    y += lh
  }
  y += Y.fs * 0.2; ctx.globalAlpha = 0.92; ctx.font = '600 ' + refFs + 'px ' + SANS
  let rt = (L.ref || '') + (L.noVer ? '' : ' · ' + (L.ver || ''))
  if (ctx.measureText(rt).width > W - 2 * Y.pad) { while (rt.length > 4 && ctx.measureText(rt + '…').width > W - 2 * Y.pad) rt = rt.slice(0, -1); rt = rt.trim() + '…' }
  ctx.fillText(rt, Y.pad, y); ctx.globalAlpha = 1
  if (L.mark) {
    // the live app writes the mark in capitals; the owner's rule is proper case, so it reads Verbo here
    const c = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
    ctx.globalAlpha = 0.7; ctx.textAlign = 'right'; ctx.font = '600 ' + (W * 0.024) + 'px ' + SANS; try { c.letterSpacing = (W * 0.004) + 'px' } catch { /* older Safari */ }
    ctx.fillText('Verbo', W - Y.pad, H - Y.pad * 0.6); try { c.letterSpacing = '0px' } catch { /* as above */ } ctx.globalAlpha = 1; ctx.textAlign = 'left'
  }
  return Y.tooLong
}

// the size of the preview, with its longer side at max
export function dims(shape: Shape, max: number): [number, number] { const a = SHAPES[shape], r = a[0] / a[1]; return r >= 1 ? [max, Math.round(max / r)] : [Math.round(max * r), max] }
const fonts = () => Promise.all([document.fonts?.load?.('18px Literata'), document.fonts?.load?.('600 14px Inter')]).catch(() => [])
export const fontsReady = fonts

// the picture itself, 1080 wide: a PNG on a scene or colour, a JPEG on a photo
export async function blob(L: Look, shape: Shape): Promise<Blob | null> {
  const a = SHAPES[shape], W = 1080, H = Math.round(W * a[1] / a[0]), cv = document.createElement('canvas'); cv.width = W; cv.height = H
  await fonts()
  const ctx = cv.getContext('2d'); if (!ctx) return null
  draw(ctx, W, H, L); const png = L.bg !== 'p'
  return new Promise(r => cv.toBlob(r, png ? 'image/png' : 'image/jpeg', 0.92))
}
// the live app's name for the file, verbo-John-3-16.png; written in two parts, because a name in quotes that starts verbo- is kept for the carry
export const fileName = (ref: string, ext: string) => 'verbo' + '-' + String(ref || 'verse').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.' + ext
// the words as text: verse numbers raised, then the reference and version; a quote gets quotation marks and a dash
export function plain(L: Pick<Look, 'text' | 'ref' | 'noVer' | 'ver'>): string {
  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', p = String(L.text || '').replace(/⟦(\d+)⟧ ?/g, (_m, n: string) => n.replace(/\d/g, d => sup[+d]) + ' ')
  return L.noVer ? quote(p) + '\n— ' + (L.ref || '') : p + '\n' + (L.ref || '') + ' (' + (L.ver || '') + ')'
}

// a photo from the phone made ready: turned the right way, at most 2000 px, its brightness, and a small square
export async function readPhoto(f: Blob): Promise<Photo | null> {
  let im: CanvasImageSource & { width: number; height: number }, done = () => {}
  try { const b = await createImageBitmap(f, { imageOrientation: 'from-image' }); im = b; done = () => b.close() } catch {
    const u = URL.createObjectURL(f), g = new Image()
    const ok = await new Promise<boolean>(r => { g.onload = () => r(true); g.onerror = () => r(false); g.src = u })
    URL.revokeObjectURL(u); if (!ok) return null
    im = Object.assign(g, { width: g.naturalWidth, height: g.naturalHeight })
  }
  const iw = im.width, ih = im.height; if (!iw || !ih) { done(); return null }
  const k = Math.min(1, 2000 / Math.max(iw, ih)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(iw * k)); c.height = Math.max(1, Math.round(ih * k))
  c.getContext('2d')?.drawImage(im, 0, 0, c.width, c.height); done()
  let lum = 0.4
  try { const t = document.createElement('canvas'); t.width = t.height = 16; const tc = t.getContext('2d')!; tc.drawImage(c, 0, 0, 16, 16); const dt = tc.getImageData(0, 0, 16, 16).data; let sum = 0; for (let i = 0; i < dt.length; i += 4) sum += (0.2126 * dt[i] + 0.7152 * dt[i + 1] + 0.0722 * dt[i + 2]) / 255; lum = sum / 256 } catch { /* keep .4 */ }
  let thumb = ''
  try { const t2 = document.createElement('canvas'); t2.width = t2.height = 180; const x2 = t2.getContext('2d')!, sc = Math.max(180 / c.width, 180 / c.height); x2.drawImage(c, (180 - c.width * sc) / 2, (180 - c.height * sc) / 2, c.width * sc, c.height * sc); thumb = t2.toDataURL('image/jpeg', 0.7) } catch { /* no small copy */ }
  return { im: c, lum, thumb }
}
