import type { ShareSet } from '../lib/store'

// Draws a verse on a background, the same picture as the live app's (SH_SC, SH_CO, shWrap, shLayout, shDraw). Everything is drawn here, so it works offline
type Circle = ['c', number, number, number, string, number]
type Path = ['p', string, string, number]
type Scene = [name: string, top: string, bottom: string, parts: (Circle | Path)[]]
const stars: Circle[] = ([[20, 22, 1.4], [58, 14, 1], [92, 40, 1.6], [40, 44, 1], [104, 12, 1], [76, 52, 1.2]] as const).map(([x, y, r]) => ['c', x, y, r, '#fff', 1])
export const SCENES: Record<string, Scene> = {
  dawn: ['Dawn', '#F7C9A6', '#C93458', [['c', 70, 62, 16, '#FFE9B8', .95], ['p', 'M0 85 Q30 62 60 80 T120 72 V120 H0Z', '#7a2a44', .75], ['p', 'M0 100 Q40 82 80 98 T120 92 V120 H0Z', '#4a1a30', 1]]],
  sea: ['Sea', '#7CC4D4', '#12344A', [['c', 102, 8, 5, '#E8F6F8', .85], ['p', 'M0 70 Q15 64 30 70 T60 70 T90 70 T120 70 V120 H0Z', '#1d5a74', .8], ['p', 'M0 90 Q15 84 30 90 T60 90 T90 90 T120 90 V120 H0Z', '#0f3a52', 1]]],
  night: ['Night', '#2A2F5C', '#0E1030', [...stars, ['c', 101, 9, 6, '#F6EBC8', 1], ['c', 103.6, 7.4, 5.2, '#1d2150', 1]]],
  hills: ['Hills', '#CFE3B0', '#5F7A3A', [['p', 'M0 78 Q35 50 70 74 T120 66 V120 H0Z', '#7e9a50', 1], ['p', 'M0 100 Q40 80 80 98 T120 90 V120 H0Z', '#3f5524', 1], ['c', 18, 8, 5, '#FFF6D0', 1]]],
  desert: ['Desert', '#F3D9A8', '#B9784A', [['c', 60, 58, 20, '#FFF0C8', .9], ['p', 'M0 84 Q40 66 80 84 T120 80 V120 H0Z', '#a8663c', 1], ['p', 'M0 102 Q50 88 120 104 V120 H0Z', '#7d4527', 1]]],
  mist: ['Mist', '#E6ECEF', '#8FA3AE', [['p', 'M0 70 Q30 56 60 66 T120 60 V120 H0Z', '#9fb2bc', .7], ['p', 'M0 88 Q40 74 80 86 T120 80 V120 H0Z', '#6f8794', .8], ['p', 'M0 104 Q40 94 120 100 V120 H0Z', '#4e6672', 1]]],
  forest: ['Forest', '#2E5D4A', '#0F2A21', [['p', 'M20 100 L34 54 L48 100Z M44 100 L62 40 L80 100Z M76 100 L90 58 L104 100Z', '#0b1f18', .9], ['c', 102, 8, 5, '#E8F2D0', .8]]],
  plum: ['Plum', '#7A4BA8', '#32154F', [['c', 30, 34, 22, '#B58BE0', .25], ['c', 88, 82, 30, '#B58BE0', .18]]],
}
export const PLAIN: Record<string, [name: string, top: string, bottom: string, light: boolean]> = {
  paper: ['Paper', '#FFF8EF', '#F3E3CF', true], rose: ['Rose', '#E04C70', '#B82A4F', false], ink: ['Ink', '#2A2A2A', '#0B0B0B', false], navy: ['Navy', '#2A3F6B', '#121C36', false],
  green: ['Green', '#2F6B52', '#163628', false], sand: ['Sand', '#EFE0BE', '#CDB37F', true], violet: ['Violet', '#7A4BA8', '#32154F', false], slate: ['Slate', '#56626E', '#2B323A', false],
}
export const valid = (bg: unknown): bg is string => typeof bg === 'string' && (bg.startsWith('s:') ? bg.slice(2) in SCENES : bg.startsWith('c:') && bg.slice(2) in PLAIN)
export type Photo = { pic: HTMLCanvasElement; lum: number; small: string; x: number; y: number; z: number; fx: number; fy: number } // x, y: -1 to 1; z: 1 to 4; fx, fy: how much of it lies outside
export type Card = ShareSet & { text: string; ref: string; ver: string; photo: Photo | null; dim: number }
type C = CanvasRenderingContext2D
const serif = (n: number) => `${n}px Literata, Georgia, serif`, sans = (n: number) => `600 ${n}px Inter, system-ui, sans-serif`

function back(x: C, W: number, H: number, bg: string): boolean { // true when it is light
  const s = bg[0] === 's' ? SCENES[bg.slice(2)] : null, p = s ? null : PLAIN[bg.slice(2)], d = (s ?? p)!, g = x.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, d[1]); g.addColorStop(1, d[2]); x.fillStyle = g; x.fillRect(0, 0, W, H)
  if (s) {
    const k = Math.max(W, H) / 120; x.save(); x.translate((W - 120 * k) * .75, (H - 120 * k) / 2); x.scale(k, k)
    for (const it of s[3]) if (it[0] === 'c') { x.globalAlpha = it[5]; x.fillStyle = it[4]; x.beginPath(); x.arc(it[1], it[2], it[3], 0, 6.2832); x.fill() } else { x.globalAlpha = it[3]; x.fillStyle = it[2]; x.fill(new Path2D(it[1])) }
    x.restore()
  }
  x.globalAlpha = 1; return !!p?.[3]
}
const tiles = new Map<string, string>()
export function tile(bg: string): string {
  const had = tiles.get(bg); if (had) return had
  const c = document.createElement('canvas'); c.width = c.height = 180; back(c.getContext('2d')!, 180, 180, bg); const u = c.toDataURL('image/png'); tiles.set(bg, u); return u
}

type Bit = { t: string; x: number; n?: boolean }
// the lines of the text. ⟦16⟧ before a verse is its number
function wrap(x: C, text: string, fs: number, max: number): Bit[][] {
  const out: Bit[][] = []; x.font = serif(fs); const sp = x.measureText(' ').width
  const wide = (n: string) => { x.font = sans(fs * .58); const w = x.measureText(n).width + fs * .1; x.font = serif(fs); return w }
  for (const par of text.split(/\n+/)) {
    let line: Bit[] = [], w = 0, num = ''
    for (const t of par.split(/\s+/).filter(Boolean)) {
      const m = /^⟦(\d+)⟧$/.exec(t); if (m) { num = m[1]; continue }
      const a = x.measureText(t).width, n = num ? wide(num) : 0
      if (line.length && w + sp + n + a > max) { out.push(line); line = []; w = 0 }
      const at = w + (line.length ? sp : 0); if (num) line.push({ t: num, x: at, n: true }); line.push({ t, x: at + n }); w = at + n + a; num = ''
    }
    if (line.length) out.push(line)
  }
  return out
}
function layout(x: C, W: number, H: number, k: Card) {
  const pad = W * .1, room = H - 2 * pad - (k.mark ? W * .05 : 0), max = W - 2 * pad; let fs = W * .07, lines: Bit[][] = [], ok = false
  for (; fs >= W * .034; fs -= W * .002) { lines = wrap(x, k.text, fs, max); if (lines.length * fs * 1.5 + fs * .7 + fs * .72 * 1.2 <= room) { ok = true; break } }
  if (!ok) { fs = W * .034; lines = wrap(x, k.text, fs, max) }
  return { pad, fs, lines, ok, room }
}
let gauge: C | null = null
export const tooLong = (k: Card) => { const [a, b] = SHAPES[k.shape]; return !layout(gauge ??= document.createElement('canvas').getContext('2d')!, 300, Math.round(300 * b / a), k).ok }
export const SHAPES = { '1:1': [1, 1], '4:5': [4, 5], '9:16': [9, 16] } as const
export const size = (shape: ShareSet['shape'], max: number): [number, number] => { const [a, b] = SHAPES[shape], r = a / b; return r >= 1 ? [max, Math.round(max / r)] : [Math.round(max * r), max] }

export function draw(x: C, W: number, H: number, k: Card) {
  let light: boolean, veil = 0, white: boolean
  const p = k.bg === 'p' ? k.photo : null
  if (p) {
    const s = Math.max(W / p.pic.width, H / p.pic.height) * Math.max(1, Math.min(4, p.z)), w = p.pic.width * s, h = p.pic.height * s; p.fx = Math.max(0, w - W); p.fy = Math.max(0, h - H)
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.drawImage(p.pic, -(p.fx / 2) * (1 + p.x), -(p.fy / 2) * (1 + p.y), w, h)
    veil = k.dim / 100; light = k.txt === 'auto' ? (p.lum || .4) * (1 - veil) < .5 : k.txt === 'light'; white = !light
  } else {
    const bg = valid(k.bg) ? k.bg : 's:sea', bright = back(x, W, H, bg); light = k.txt === 'auto' ? !bright : k.txt === 'light'; white = !light
    if (bg[0] === 's') veil = .3; else if ((k.txt === 'dark' && !bright) || (k.txt === 'light' && bright)) veil = .12
  }
  if (veil > 0) { x.fillStyle = white ? `rgba(255,255,255,${veil * 1.15})` : `rgba(0,0,0,${veil})`; x.fillRect(0, 0, W, H) }
  const L = layout(x, W, H, k), lh = L.fs * 1.5, rf = L.fs * .72, block = L.lines.length * lh + L.fs * .7 + rf * 1.2; let y = L.pad + Math.max(0, (L.room - block) / 2) + L.fs * 1.1
  x.fillStyle = light ? '#FFFFFF' : '#22201d'; x.textBaseline = 'alphabetic'; x.textAlign = 'left'
  for (const line of L.lines) { for (const b of line) if (b.n) { x.font = sans(L.fs * .58); x.globalAlpha = .85; x.fillText(b.t, L.pad + b.x, y - L.fs * .36); x.globalAlpha = 1 } else { x.font = serif(L.fs); x.fillText(b.t, L.pad + b.x, y) } y += lh }
  y += L.fs * .2; x.globalAlpha = .92; x.font = sans(rf); let r = `${k.ref} · ${k.ver}`; const max = W - 2 * L.pad
  if (x.measureText(r).width > max) { while (r.length > 4 && x.measureText(r + '…').width > max) r = r.slice(0, -1); r = r.trim() + '…' }
  x.fillText(r, L.pad, y); x.globalAlpha = 1
  if (k.mark) { x.globalAlpha = .7; x.textAlign = 'right'; x.font = sans(W * .024); if ('letterSpacing' in x) x.letterSpacing = `${W * .004}px`; x.fillText('Verbo'.toUpperCase(), W - L.pad, H - L.pad * .6); if ('letterSpacing' in x) x.letterSpacing = '0px'; x.globalAlpha = 1; x.textAlign = 'left' }
}
export const fonts = () => Promise.all([document.fonts?.load('18px Literata'), document.fonts?.load('600 14px Inter')]).then(() => {}, () => {})
export async function blob(k: Card): Promise<Blob | null> {
  const [a, b] = SHAPES[k.shape], c = document.createElement('canvas'); c.width = 1080; c.height = Math.round(1080 * b / a); await fonts(); draw(c.getContext('2d')!, c.width, c.height, k)
  return new Promise(ok => c.toBlob(ok, k.bg === 'p' ? 'image/jpeg' : 'image/png', .92))
}
// a picture from the phone. It stays in memory only, and is never sent anywhere
export async function photo(f: File): Promise<Photo | null> {
  let im: ImageBitmap | HTMLImageElement | null = await createImageBitmap(f, { imageOrientation: 'from-image' }).catch(() => null)
  im ??= await new Promise(ok => { const u = URL.createObjectURL(f), g = new Image(); g.onload = () => { ok(g); setTimeout(() => URL.revokeObjectURL(u), 4000) }; g.onerror = () => { URL.revokeObjectURL(u); ok(null) }; g.src = u })
  if (!im?.width || !im.height) return null
  const w = im.width, h = im.height, k = Math.min(1, 2000 / Math.max(w, h)), make = (a: number, b: number) => { const c = document.createElement('canvas'); c.width = a; c.height = b; return c }
  const pic = make(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))); pic.getContext('2d')!.drawImage(im, 0, 0, pic.width, pic.height)
  const t = make(16, 16).getContext('2d', { willReadFrequently: true })!; t.drawImage(pic, 0, 0, 16, 16); const d = t.getImageData(0, 0, 16, 16).data; let sum = 0; for (let i = 0; i < d.length; i += 4) sum += (.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]) / 255
  const s = make(180, 180), z = Math.max(180 / pic.width, 180 / pic.height); s.getContext('2d')!.drawImage(pic, (180 - pic.width * z) / 2, (180 - pic.height * z) / 2, pic.width * z, pic.height * z)
  return { pic, lum: sum / 256, small: s.toDataURL('image/jpeg', .7), x: 0, y: 0, z: 1, fx: 0, fy: 0 }
}
