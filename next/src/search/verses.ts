import { BOOKS, LANG, textFile, type Text } from '../lib/bible'
import { X, failed, peek } from './files'
import { esc } from './text'

// The Bible text itself. One version is read first (the one being read), the others when its last book is in, so the first results don't share the connection
const ALL = BOOKS.map((_, b) => b)
export const first3 = (ver: string) => ['BSB', 'KJV', 'ADB', ...(ver === 'BSB' || ver === 'KJV' || ver === 'ADB' ? [] : [ver])]
const book = (ver: string, b: number) => peek<Text>(textFile(ver, b))
export const textOf = (ver: string, b: number, c: number, v: number) => book(ver, b)?.[c]?.[v - 1] ?? ''
export function want(vers: string[]): { have: number; bad: boolean; of: number } {
  let have = 0, bad = false, hold = false
  for (const v of vers) {
    if (hold) continue
    let wait = false
    for (const b of ALL) { if (X<Text>(textFile(v, b))) have++; else if (failed(textFile(v, b))) bad = true; else wait = true }
    hold = wait
  }
  return { have, bad, of: vers.length * 66 }
}

export type Hit = [score: number, b: number, c: number, v: number]
type Scan = { hits: Hit[]; books: number }
const NL = '(?![a-z\u00C0-\u024F])'
let memo = new Map<string, Scan>(), memoKey = ''
export const tick = () => new Promise<void>(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r() }; c.port2.postMessage(0) })

// every verse with all the words: whole words, or the start of a word when it has four letters or more. null: a newer search came in
export async function scan(ver: string, q: string, exact: boolean, whole: boolean, old: () => boolean): Promise<Hit[] | null> {
  if (q.length < 3) return []
  const key = `${exact}|${whole}|${q}`
  if (memoKey !== key) { memo = new Map(); memoKey = key }
  const T = ALL.map(b => book(ver, b)), books = T.filter(Boolean).length, had = memo.get(ver)
  if (had?.books === books) return had.hits
  const terms = exact ? [q] : q.split(/\s+/).filter(Boolean), many = terms.length > 1
  const rx = terms.map(t => new RegExp((exact ? '' : '\\b') + esc(t) + (whole || (!exact && t.length <= 3) ? NL : ''), 'i')), full = terms.map(t => new RegExp('\\b' + esc(t) + '\\b', 'i')), near = many ? new RegExp(terms.map(esc).join('\\W+(?:\\w+\\W+){0,2}'), 'i') : null
  const hits: Hit[] = []
  let t0 = performance.now()
  for (const b of ALL) {
    const t = T[b]; if (!t) continue
    for (const c in t) t[c].forEach((s, i) => {
      if (!s) return
      for (const r of rx) if (!r.test(s)) return
      let sc = 0
      if (near) sc = s.toLowerCase().includes(q) ? 100 : near.test(s) ? 50 : 0
      for (const r of full) if (r.test(s)) sc += 10
      hits.push([sc, b, +c, i + 1])
    })
    if (performance.now() - t0 > 12) { await tick(); if (old()) return null; t0 = performance.now() }
  }
  if (memoKey === key) memo.set(ver, { hits, books })
  return hits
}

const STOP = new Set('the and that for with his her him she they them you your this from was were are have has had not but who whom which what when then than there will shall all into upon one out like man men lord god said'.split(' '))
let df: { k: number; n: Map<string, number>; of: number } | null = null
const wordsOf = (t: string) => new Set(t.toLowerCase().match(/[a-z]+/g) ?? [])
// English words for a search in a Philippine language: those the BSB uses most in the same verses, far more than usual (asawa: wife, husband)
export function bridge(ver: string, hits: Hit[]): [string, number][] {
  if (!LANG[ver] || !hits.length) return []
  const T = ALL.map(b => book('BSB', b)), k = T.filter(Boolean).length; if (!k) return []
  if (df?.k !== k) { const n = new Map<string, number>(); let of = 0; for (const t of T) for (const c in t) for (const s of t[c]) { of++; for (const w of wordsOf(s)) n.set(w, (n.get(w) ?? 0) + 1) } df = { k, n, of } }
  const cc = new Map<string, number>()
  for (const h of hits) for (const w of wordsOf(T[h[1]]?.[h[2]]?.[h[3] - 1] ?? '')) cc.set(w, (cc.get(w) ?? 0) + 1)
  const D = df!, n = hits.length
  return [...cc].filter(([w, x]) => w.length >= 3 && !STOP.has(w) && x >= Math.max(2, n * .06) && (x / n) / ((D.n.get(w) || 1) / D.of) >= 4).sort((a, b) => b[1] - a[1]).slice(0, 3)
}
