import { BOOKS, gap, headFile, joined, label, type Heads } from '../lib/bible'
import { isBad, useData } from '../lib/data'

// The section titles of a Bible, by verse: h above it, s under that, like a psalm's title. Offline, a Bible whose own titles were never fetched shows those of the BSB
export type Titles = { h: Record<number, string>; s: Record<number, string> }
export const titleFile = (ver: string) => { const f = headFile(ver); return f && isBad(f) ? 'heads.json' : f }
export function titles(H: Heads | undefined, b: number, c: number): Titles {
  const o: Titles = { h: {}, s: {} }
  for (const [v, t, k] of H?.[BOOKS[b][0]]?.[c] ?? []) if (!k) o.h[v] = t; else if (!o.s[v] || k !== 'qa') o.s[v] = t
  return o
}
export const useTitles = (ver: string) => useData<Heads>(titleFile(ver))

// One piece of a joined row. v: the verses whose place it is; the number that is printed, and its words
export type Piece = { n: number; num: string; t: string; own: boolean; marks: number[] }
export type Row = { n: number; a: string; b: string; ga: string; gb: string; L?: Piece[]; R?: Piece[] }

// Verses stand side by side. Where either Bible joins verses, those verses become one row with two free columns, so each side stands beside the same passage
export function rows(va: string, A: string[], vb: string, B: string[] | undefined): Row[] {
  const out: Row[] = [], miss = (ver: string, T: string[] | undefined, i: number) => T && i < T.length && !T[i] ? gap(ver, T, i) : ''
  for (let i = 0; i < A.length; i++) {
    let z = i
    while (z + 1 < A.length && (joined(va, A, z + 1) || (B && joined(vb, B, z + 1)))) z++
    const row: Row = { n: i + 1, a: A[i] || '', b: B?.[i] || '', ga: miss(va, A, i), gb: miss(vb, B, i) }
    if (z > i) {
      const L: Piece[] = [], R: Piece[] = []
      for (let k = i; k <= z; k++) {
        const n = k + 1, a = A[k] || '', b = B?.[k] || ''
        if (a) L.push({ n, num: label(va, A, k), t: a, own: true, marks: [n] })
        else if (!b) { // joined in both Bibles: its place is the start of the piece, and a mark on it shows on the piece
          const at = L.findLastIndex(p => p.t), e: Piece = { n, num: '', t: '', own: true, marks: [] }
          if (at < 0) L.push({ ...e, marks: [n] }); else { L[at].marks.push(n); L.splice(at, 0, e) }
        }
        if (b) R.push({ n, num: label(vb, B!, k), t: b, own: !a, marks: a ? [] : [n] })
      }
      row.L = L; row.R = R
    }
    out.push(row); i = z
  }
  return out
}
