import { useEffect, useMemo, useState } from 'react'
import { all, read } from '../books/db'
import { doc } from '../notes/plain'
import { useFile } from './data'
import { scan, setCounts, type Ref } from './text'

// Where a person's own books cite a verse (libCites, refIndex): every section is read once, a few at a time
type Sec = { t: string; text: string; refs: Ref[] }
type Book = { id: string; title: string; secs: Sec[] }
const kept = new Map<string, Book>(), subs = new Set<() => void>(); let busy: Promise<void> | null = null, tick = 0
const BLOCK = 'p,div,h1,h2,h3,h4,h5,h6,li,blockquote,td,th,figcaption,pre,dt,dd'
function words(html: string): string { // one block to a line, so words of two blocks never read as one
  const d = doc(html); d.querySelectorAll('br').forEach(x => x.replaceWith('\n')); d.querySelectorAll(BLOCK).forEach(x => x.append('\n'))
  return (d.textContent ?? '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim()
}
async function gather() {
  const list = await all(); for (const id of kept.keys()) if (!list.some(b => b.id === id)) kept.delete(id)
  for (const b of list) {
    if (kept.has(b.id)) continue
    const w = await read(b.id); if (!w) continue
    const secs: Sec[] = []; let t0 = performance.now()
    for (const s of w.text.secs) { const text = s.html ? words(s.html) : ''; secs.push({ t: s.t, text, refs: /\d/.test(text) ? scan(text) : [] }); if (performance.now() - t0 > 8) { await new Promise(r => setTimeout(r)); t0 = performance.now() } }
    kept.set(b.id, { id: b.id, title: b.title, secs }); tick++; subs.forEach(f => f())
  }
}
export type Cite = { id: string; src: string; s: number; sec: string; ref: string; snip: string; full: string; hit: string }
export function citesOf(b: number, c: number, v: number): Cite[] {
  const own: Cite[] = [], chap: Cite[] = []
  for (const k of kept.values()) k.secs.forEach((s, i) => { for (const r of s.refs) {
    if (r.b !== b || r.c !== c || (r.v != null && !(v >= r.v && v <= (r.z ?? r.v)))) continue
    const x = s.text, q = r.i + r.t.length, a = Math.max(0, r.i - 70), z = Math.min(x.length, q + 90)
    let p = Math.max(0, r.i - 420), e = Math.min(x.length, q + 520)
    if (p) { const n = x.slice(p, r.i).search(/[.!?]\s+\S/); if (n >= 0) p += n + 2 }
    if (e < x.length) { const n = x.slice(q, e).lastIndexOf('. '); if (n > 80) e = q + n + 1 }
    ;(r.v != null ? own : chap).push({ id: k.id, src: k.title, s: i, sec: s.t || 'Section', ref: r.t, hit: r.t, snip: `${a ? '…' : ''}${x.slice(a, z).replace(/\n/g, ' ')}${z < x.length ? '…' : ''}`, full: x.slice(p, e) })
  } })
  return [...own, ...chap].slice(0, 40)
}
// on: only when there are books. ready says whether all of them were read
export function useCites(on: boolean, b: number, c: number, v: number): Cite[] {
  const [n, set] = useState(tick), VM = useFile<number[][]>(on ? 'conc/vmap.json' : null)
  useEffect(() => { if (!on || !VM) return; setCounts(VM); const f = () => set(tick); subs.add(f); busy ??= gather().catch(() => {}).finally(() => { busy = null }); return () => { subs.delete(f) } }, [on, VM])
  return useMemo(() => on ? citesOf(b, c, v) : [], [on, b, c, v, n])
}
