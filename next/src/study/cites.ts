import { useEffect, useMemo, useState } from 'react'
import { all, read } from '../books/db'
import { doc } from '../notes/plain'
import gen from '../library/gen.json'
import { useFile } from './data'
import { scan, setCounts, type Ref } from './text'

// Where the books of the Library cite a verse (libCites, refIndex): a person's own books and the two classics that come with the app. Every section is read once, a few at a time, after the drawer is up
type Sec = { t: string; text: string; refs: Ref[] }
type Book = { id: string; title: string; secs: Sec[]; to: string }
const WITH = (gen.pre as { id: string; file: string; title: string }[]).slice(0, 2)
const kept = new Map<string, Book>(), subs = new Set<() => void>(); let busy: Promise<void> | null = null, tick = 0
const BLOCK = 'p,div,h1,h2,h3,h4,h5,h6,li,blockquote,td,th,figcaption,pre,dt,dd'
function words(html: string): string { // one block to a line, so words of two blocks never read as one
  const d = doc(html); d.querySelectorAll('br').forEach(x => x.replaceWith('\n')); d.querySelectorAll(BLOCK).forEach(x => x.append('\n'))
  return (d.textContent ?? '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim()
}
const rest = () => new Promise(r => setTimeout(r))
async function take(id: string, title: string, to: string, secs: { t: string; html: string | null }[]) {
  const out: Sec[] = []; let t0 = performance.now()
  for (const s of secs) { const text = s.html ? words(s.html) : ''; out.push({ t: s.t, text, refs: /\d/.test(text) ? scan(text) : [] }); if (performance.now() - t0 > 8) { await rest(); t0 = performance.now() } }
  kept.set(id, { id, title, secs: out, to }); tick++; subs.forEach(f => f())
}
async function gather() {
  const list = await all(); for (const [id, k] of kept) if (k.to.startsWith('library/own/') && !list.some(b => b.id === id)) kept.delete(id)
  for (const b of list) { if (kept.has(b.id)) continue; const w = await read(b.id); if (w) await take(b.id, b.title, 'library/own/' + b.id, w.text.secs) }
  for (const b of WITH) { if (kept.has(b.id)) continue; try { const m = await (await import('../library/epub')).once(b.file); await take(b.id, b.title, 'library/bk/' + b.id, m.secs.map(s => ({ t: s.t, html: s.html?.() ?? null }))) } catch { /* not on this phone yet: next time */ } }
}
export type Cite = { to: string; src: string; sec: string; ref: string; snip: string; full: string; hit: string }
export function citesOf(b: number, c: number, v: number): Cite[] {
  const own: Cite[] = [], chap: Cite[] = []
  for (const k of kept.values()) k.secs.forEach((s, i) => { for (const r of s.refs) {
    if (r.b !== b || r.c !== c || (r.v != null && !(v >= r.v && v <= (r.z ?? r.v)))) continue
    const x = s.text, q = r.i + r.t.length, a = Math.max(0, r.i - 70), z = Math.min(x.length, q + 90)
    let p = Math.max(0, r.i - 420), e = Math.min(x.length, q + 520)
    if (p) { const n = x.slice(p, r.i).search(/[.!?]\s+\S/); if (n >= 0) p += n + 2 }
    if (e < x.length) { const n = x.slice(q, e).lastIndexOf('. '); if (n > 80) e = q + n + 1 }
    ;(r.v != null ? own : chap).push({ to: `${k.to}/${i}`, src: k.title, sec: s.t || 'Section', ref: r.t, hit: r.t, snip: `${a ? '…' : ''}${x.slice(a, z).replace(/\n/g, ' ')}${z < x.length ? '…' : ''}`, full: x.slice(p, e) })
  } })
  return [...own, ...chap].slice(0, 40)
}
export function useCites(b: number, c: number, v: number): Cite[] {
  const [n, set] = useState(tick), VM = useFile<number[][]>('conc/vmap.json')
  useEffect(() => { if (!VM) return; setCounts(VM); const f = () => set(tick), t = setTimeout(() => { busy ??= gather().catch(() => {}).finally(() => { busy = null }) }, 400); subs.add(f); return () => { subs.delete(f); clearTimeout(t) } }, [VM])
  return useMemo(() => citesOf(b, c, v), [b, c, v, n])
}
