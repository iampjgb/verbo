import { V3 } from '../../lib/data'
import type { Geo } from './geo'

// The drawing of the notebook, as the live app draws it (app.js: nbkDraw, nbkPic, nbkCovC): the cover with its grain and stitches,
// the pages under the open one, ruled or dotted lines that bend into the fold, the margin line, the shadow of the fold and the ribbon.
// The colours are the drawing's own, the same as the live app's, and its grain pictures are the live app's (icons/nbk-*.webp).
export type Cover = 'b' | 'k' | 'g'
export type Paper = 'l' | 'd' | 'b'
export const COVERS: [Cover, string][] = [['b', 'Brown leather'], ['k', 'Black leather'], ['g', 'Green linen']]
export const PAPERS: [Paper, string][] = [['l', 'Lined'], ['d', 'Dotted'], ['b', 'Blank']]
type Cv = { l: string; s?: string; n?: 1; r?: 1 }
export const covC = (k: Cover, dk: boolean): Cv => ({
  b: dk ? { l: '#4a2d1b', s: '#8c7350' } : { l: '#9a6038', s: '#dcbd8d' },
  k: dk ? { l: '#202023', s: '#6d6d73' } : { l: '#303034', s: '#8d8d92' },
  g: dk ? { l: '#2b4a39', n: 1, r: 1 } : { l: '#4f8066', n: 1, r: 1 },
} as Record<Cover, Cv>)[k]
const img = (n: string) => `${V3}icons/nbk-${n}2.webp`

// a small picture of a cover or a paper, for Cover and paper and the shelf
export function pic(k: string, paper: boolean, dk: boolean, id = 'nkq'): string {
  if (paper) {
    let h = ''
    if (k === 'l') { for (let y = 14; y < 72; y += 11) h += `<path d="M0 ${y}h92" stroke="#86a3ba"/>`; h += '<path d="M14 0v72" stroke="#cf7d7d"/>' }
    if (k === 'd') for (let y = 9; y < 72; y += 11) for (let x = 8; x < 92; x += 11) h += `<circle cx="${x}" cy="${y}" r="1.1" fill="${dk ? '#9aa7b3' : '#6f8191'}"/>`
    return `<svg width="92" height="72" viewBox="0 0 92 72" style="border-radius:8px;background:${dk ? '#26241f' : '#f8f3e4'};box-shadow:inset 0 0 0 1px ${dk ? 'rgba(255,255,255,.25)' : 'rgba(90,69,39,.3)'}">${h}</svg>`
  }
  const C = covC(k as Cover, false), q = id + k
  return `<svg width="92" height="122" viewBox="0 0 92 122" style="filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))"><defs><clipPath id="${q}c"><rect x="2" y="2" width="86" height="114" rx="6"/></clipPath><pattern id="${q}" width="128" height="128" patternUnits="userSpaceOnUse"><image href="${img(C.n ? 'linen' : 'leather')}" width="128" height="128"/></pattern></defs>`
    + `<rect x="5" y="5" width="85" height="114" rx="6" fill="#efe7d1" stroke="#b9ad8e"/><g clip-path="url(#${q}c)"><rect width="92" height="122" fill="${C.l}"/><rect width="92" height="122" fill="url(#${q})" style="mix-blend-mode:multiply"/><rect width="11" height="122" fill="#000" opacity=".2"/><path d="M11.5 0v122" stroke="#fff" stroke-opacity=".14"/></g>`
    + (C.s ? `<rect x="15" y="6" width="69" height="106" rx="4" fill="none" stroke="${C.s}" stroke-width="1.1" stroke-dasharray="4 2.6" opacity=".85"/>` : '') + `<path d="M66 116v5l3-2 3 2v-5z" fill="${C.r ? '#c9a553' : '#b93538'}"/></svg>`
}

// the whole book, the size of the screen
export function draw(g: Geo, dk: boolean, cover: Cover, pp: Paper): string {
  const CV = covC(cover, dk), L = g.lh, W = g.w, H = g.h, T = g.pt, B = H - g.pt, st0 = g.ph ? 2.5 : 4.5, bx = g.bx, o: string[] = [], A = (x: string) => o.push(x), f = (v: number) => v.toFixed(1)
  const C = dk ? { p: '#26241f', e: ['#37342c', '#2c2a23'], r: '#8a97a6', ro: .3, m: '#b06a6a', dc: '#9aa7b3' } : { p: '#f8f3e4', e: ['#efe7d1', '#e0d5b8'], r: '#86a3ba', ro: .55, m: '#cf7d7d', dc: '#6f8191' }
  const cv = (d: number) => 15 * Math.exp(-d / 9), D: number[] = []; for (let i = 0; i < 60; i += 3) D.push(i)
  A(`<rect width="${W}" height="${H}" fill="${CV.l}"/><rect width="${W}" height="${H}" fill="url(#nkl)" style="mix-blend-mode:multiply"/>`)
  const sx = bx + st0, ex = bx + g.bw - st0, sy = st0
  if (CV.s) A(`<path d="${g.two ? `M${sx} ${sy}H${ex}V${H - st0}H${sx}Z` : `M${bx} ${sy}H${ex}V${H - st0}H${bx}`}" fill="none" stroke="${CV.s}" stroke-opacity=".8" stroke-width="1.5" stroke-dasharray="7 4.5"/>`)
  const S: [number, number, number][] = g.two ? [[-1, bx + g.W, g.W - g.e], [1, bx + g.W, g.W - g.e]] : [[1, bx, g.W - g.e]]
  const pg = (s: number, x: number, w: number, u: number) => { const a = D.concat([w + u]), p = a.map(d => f(x + s * d) + ' ' + f(T + cv(d))), q = a.map(d => f(x + s * d) + ' ' + f(B + u * .7 + cv(d))); return 'M' + p.concat(q.reverse()).join('L') + 'Z' }
  S.forEach(([s, x, w], j) => {
    for (let i = g.ph ? 4 : 7; i; i--) A(`<path d="${pg(s, x, w, i)}" fill="${C.e[i % 2]}" stroke="#000" stroke-opacity=".22" stroke-width=".5"/>`)
    const p = pg(s, x, w, 0)
    A(`<clipPath id="nkc${j}"><path d="${p}"/></clipPath><path d="${p}" fill="${C.p}"/><path d="${p}" fill="url(#nkp)" opacity="${dk ? .5 : .75}" style="mix-blend-mode:multiply"/><g clip-path="url(#nkc${j})">`)
    for (let i = 0; i < g.n && pp !== 'b'; i++) {
      const y = g.y + i * L + L / 2 + (g.ph ? L * .615 : 18 * g.z) * .62
      if (pp === 'd') { let q = ''; for (let d = 16; d < w - 8; d += L * 2 / 3) q += `M${f(x + s * d)} ${f(y + cv(d))}h.01`; A(`<path d="${q}" stroke="${C.dc}" stroke-opacity=".65" stroke-width="${f(2.2 * Math.sqrt(g.z))}" stroke-linecap="round"/>`); continue }
      A(`<path d="M${D.concat([w]).map(d => f(x + s * d) + ' ' + f(y + cv(d))).join('L')}" fill="none" stroke="${C.r}" stroke-opacity="${C.ro}"/>`)
    }
    const m = (s < 0 ? bx : x) + g.a - (g.ph ? 9 : 17 * g.z)
    A((pp === 'l' ? `<path d="M${f(m)} 0V${H}" stroke="${C.m}" stroke-opacity=".6" stroke-width="1.2"/>` : '') + `<rect x="${s < 0 ? x - w : x}" width="${w}" height="${H}" fill="url(#nkg${s < 0 ? 'l' : 'r'})"/></g>`)
  })
  const fx = g.two ? bx + g.W : bx
  if (g.two) A(`<path d="M${fx} ${T + 14}V${B + 14}" stroke="#20160c" stroke-opacity=".7" stroke-width="1.6"/>`)
  const q = fx + 3
  A(`<path d="M${q + 3} 0C${q + 8} ${H * .3} ${q - 2} ${H * .63} ${q + 5} ${H}l5-6 5 6C${q + 9} ${H * .65} ${q + 19} ${H * .3} ${q + 14} 0z" fill="#000" opacity=".22"/><path d="M${q} 0C${q + 5} ${H * .3} ${q - 5} ${H * .63} ${q + 2} ${H - 1}l5-6 5 7C${q + 5} ${H * .65} ${q + 15} ${H * .3} ${q + 10} 0z" fill="url(#nkr)"/>`)
  const K = dk ? 1.25 : 1
  const st = (id: string, rev?: boolean) => `<linearGradient id="nkg${id}"${rev ? ' x1="1" x2="0"' : ''}>` + ([[0, '#2b1d0e', .62 * K], [.02, '#3f2f1a', .32 * K], [.06, '#5a4527', .15 * K], [.12, '#5a4527', .06 * K], [.22, '#5a4527', .015], [.35, '#5a4527', 0], [1, '#5a4527', .07]] as const).map(z => `<stop offset="${z[0]}" stop-color="${z[1]}" stop-opacity="${z[2]}"/>`).join('') + '</linearGradient>'
  const pt = (id: string, n: string, s: number) => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><image href="${img(n)}" width="${s}" height="${s}"/></pattern>`
  const rib = (CV.r ? ['#8a6a2c', '#c9a553', '#d9b968', '#94722f'] : ['#5e1518', '#a3292d', '#b93538', '#6d181b']).map((c, i) => `<stop offset="${[0, .35, .6, 1][i]}" stop-color="${c}"/>`).join('')
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${CV.n ? pt('nkl', 'linen', 240) : pt('nkl', 'leather', 256)}${pt('nkp', 'paper', 512)}${st('l', true)}${st('r')}<linearGradient id="nkr">${rib}</linearGradient></defs>${o.join('')}</svg>`
}
