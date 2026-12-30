import type { Pic } from './db'
import { Bad, breathe, path, type Zip } from './zip'
import { drawing, img, shrink } from './make'

// the pictures of one EPUB or Word file, each read once
export type Shots = { z: Zip; pics: Pic[]; had: Map<string, { n: number; at: string } | null>; bad: number }
export const shots = (z: Zip): Shots => ({ z, pics: [], had: new Map(), bad: 0 })
export async function shot(c: Shots, base: string, href: string | null) {
  if (!href) return null
  const p = path(base, href), had = c.had.get(p)
  if (had !== undefined) return had
  c.had.set(p, null)
  try {
    const b = await c.z.get(p)
    if (!b) return null
    const type = /\.png$/i.test(p) ? 'image/png' : /\.gif$/i.test(p) ? 'image/gif' : /\.svg$/i.test(p) ? 'image/svg+xml' : /\.webp$/i.test(p) ? 'image/webp' : 'image/jpeg'
    let at = ''
    if (type === 'image/svg+xml') c.pics.push(drawing(new TextDecoder().decode(b)))
    else { const s = await shrink(b, type); c.pics.push(s.b); at = ` width="${s.w}" height="${s.h}"` }
    const x = { n: c.pics.length - 1, at }
    c.had.set(p, x); await breathe(); return x
  } catch (e) { if (e instanceof Bad) { if (e.why === 'big') throw e; c.bad++ } return null }
}
export async function picture(c: Shots, base: string, href: string | null, alt: string | null) { const x = await shot(c, base, href); return x ? img(x.n, x.at, alt ?? '') : '' }
