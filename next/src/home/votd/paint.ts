// The backgrounds of the verse of the day, painted on a canvas: the live app's SH_SC (scenes) and SH_CO (colours), with the same values.
// These colours are picture data, drawn on a canvas, so they live here and not in styles.css.

// a shape on a 120 × 120 field: ['c', x, y, r, fill, alpha] is a circle, ['p', path, fill, alpha] a path
export type Shape = readonly ['c', number, number, number, string, number] | readonly ['p', string, string, number]
type Scene = [name: string, top: string, bottom: string, shapes: Shape[]]
type Colour = [name: string, top: string, bottom: string, light: boolean]

export const SCENES: Record<string, Scene> = {
  dawn: ['Dawn', '#F7C9A6', '#C93458', [['c', 70, 62, 16, '#FFE9B8', .95], ['p', 'M0 85 Q30 62 60 80 T120 72 V120 H0Z', '#7a2a44', .75], ['p', 'M0 100 Q40 82 80 98 T120 92 V120 H0Z', '#4a1a30', 1]]],
  sea: ['Sea', '#7CC4D4', '#12344A', [['c', 102, 8, 5, '#E8F6F8', .85], ['p', 'M0 70 Q15 64 30 70 T60 70 T90 70 T120 70 V120 H0Z', '#1d5a74', .8], ['p', 'M0 90 Q15 84 30 90 T60 90 T90 90 T120 90 V120 H0Z', '#0f3a52', 1]]],
  night: ['Night', '#2A2F5C', '#0E1030', [['c', 20, 22, 1.4, '#fff', 1], ['c', 58, 14, 1, '#fff', 1], ['c', 92, 40, 1.6, '#fff', 1], ['c', 40, 44, 1, '#fff', 1], ['c', 104, 12, 1, '#fff', 1], ['c', 76, 52, 1.2, '#fff', 1], ['c', 101, 9, 6, '#F6EBC8', 1], ['c', 103.6, 7.4, 5.2, '#1d2150', 1]]],
  hills: ['Hills', '#CFE3B0', '#5F7A3A', [['p', 'M0 78 Q35 50 70 74 T120 66 V120 H0Z', '#7e9a50', 1], ['p', 'M0 100 Q40 80 80 98 T120 90 V120 H0Z', '#3f5524', 1], ['c', 18, 8, 5, '#FFF6D0', 1]]],
  desert: ['Desert', '#F3D9A8', '#B9784A', [['c', 60, 58, 20, '#FFF0C8', .9], ['p', 'M0 84 Q40 66 80 84 T120 80 V120 H0Z', '#a8663c', 1], ['p', 'M0 102 Q50 88 120 104 V120 H0Z', '#7d4527', 1]]],
  mist: ['Mist', '#E6ECEF', '#8FA3AE', [['p', 'M0 70 Q30 56 60 66 T120 60 V120 H0Z', '#9fb2bc', .7], ['p', 'M0 88 Q40 74 80 86 T120 80 V120 H0Z', '#6f8794', .8], ['p', 'M0 104 Q40 94 120 100 V120 H0Z', '#4e6672', 1]]],
  forest: ['Forest', '#2E5D4A', '#0F2A21', [['p', 'M20 100 L34 54 L48 100Z M44 100 L62 40 L80 100Z M76 100 L90 58 L104 100Z', '#0b1f18', .9], ['c', 102, 8, 5, '#E8F2D0', .8]]],
  plum: ['Plum', '#7A4BA8', '#32154F', [['c', 30, 34, 22, '#B58BE0', .25], ['c', 88, 82, 30, '#B58BE0', .18]]],
}
export const COLORS: Record<string, Colour> = {
  paper: ['Paper', '#FFF8EF', '#F3E3CF', true], rose: ['Rose', '#E04C70', '#B82A4F', false], ink: ['Ink', '#2A2A2A', '#0B0B0B', false], navy: ['Navy', '#2A3F6B', '#121C36', false],
  green: ['Green', '#2F6B52', '#163628', false], sand: ['Sand', '#EFE0BE', '#CDB37F', true], violet: ['Violet', '#7A4BA8', '#32154F', false], slate: ['Slate', '#56626E', '#2B323A', false],
}
// the ink of words on a light colour in a picture made from the card (the share designer's dark text), and the white on the rest
export const INK_DARK = '#22201d', INK_LIGHT = '#FFFFFF'

const own = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k)

// a scene or a colour, 's:sea' or 'c:paper'; anything else is painted as the sea. Says whether it is a light colour (dark words on it)
export function paintBg(ctx: CanvasRenderingContext2D, W: number, H: number, bg: string): boolean {
  const key = bg.slice(2), col = bg.startsWith('c:') && own(COLORS, key) ? COLORS[key] : null
  const sc = col ? null : bg.startsWith('s:') && own(SCENES, key) ? SCENES[key] : SCENES.sea
  const d = col ?? sc!, g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, d[1]); g.addColorStop(1, d[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  if (sc) {
    const k = Math.max(W, H) / 120, tx = (W - 120 * k) * 0.75, ty = (H - 120 * k) / 2
    ctx.save(); ctx.translate(tx, ty); ctx.scale(k, k)
    for (const it of sc[3]) {
      if (it[0] === 'c') { ctx.globalAlpha = it[5]; ctx.fillStyle = it[4]; ctx.beginPath(); ctx.arc(it[1], it[2], it[3], 0, 6.2832); ctx.fill() }
      else { ctx.globalAlpha = it[3]; ctx.fillStyle = it[2]; ctx.fill(new Path2D(it[1])) }
    }
    ctx.restore()
  }
  ctx.globalAlpha = 1
  return !!col && col[3]
}

// a small square of it for the tiles of the Background drawer, 180 px, made once
const thumbs = new Map<string, string>()
export function thumb(bg: string): string {
  const had = thumbs.get(bg); if (had !== undefined) return had
  let u = ''
  try { const c = document.createElement('canvas'); c.width = c.height = 180; const x = c.getContext('2d'); if (x) { paintBg(x, 180, 180, bg); u = c.toDataURL('image/png') } } catch { /* no canvas: a plain tile */ }
  if (u) thumbs.set(bg, u)
  return u
}

// a background that can be saved: a known scene or colour, or one of the person's own pictures
export const validBg = (bg: unknown): bg is string => typeof bg === 'string' && (
  (bg.startsWith('s:') && own(SCENES, bg.slice(2))) || (bg.startsWith('c:') && own(COLORS, bg.slice(2))) || /^p:[\w-]{1,64}$/.test(bg))
