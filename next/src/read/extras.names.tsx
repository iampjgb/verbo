import { useEffect } from 'react'
import { CHAPTERS, LANG } from '../lib/bible'
import { peek as open } from '../lib/nav'
import { bare, esc, useEnts, useFile, useVix, type Ents, type Vix } from '../study/data'
import type { NamesProps } from './extras'
import X from './extras.json'

// The verse index says who is in a verse, but it follows the wording of the KJV. So a name it leaves out is read from the rest of the chapter, then the book,
// then the whole Bible, and only when one person or place fits. Two people with one name in a verse: no link. The same rules as in the live app.
type Index = { by: Record<string, string[]>; of: Record<string, string[]>; rx: RegExp }
type Find = (name: string, v: number) => string
const L = 'A-Za-zÀ-ɏ', also = X.also as Record<string, string[]>, stops = X.stop as Record<string, number>, local = X.tl as Record<string, number>, own = X.own as Record<string, string[]>, extra = X.add as Record<string, Record<string, string>>, well = X.well as Record<string, string>
const WELL = new RegExp(`\\b(?:${Object.keys(well).sort((a, b) => b.length - a.length).join('|')})\\b`, 'g')
const made = new Map<string, Index>(), books = new Map<string, Record<string, Set<string>>>()

function index(E: Ents, ver: string, T: Record<string, string> | undefined): Index | null {
  const k = LANG[ver] ? ver.toLowerCase() : 'en', was = made.get(k); if (was) return was
  let N: Record<string, string[]> | null = null
  if (k !== 'en') { if (!T?.[k]) return null; N = {}; for (const x of T[k].split(';')) { const i = x.indexOf(' '); N[x.slice(0, i)] = x.slice(i + 1).split(',') } }
  const by: Index['by'] = Object.create(null), of: Index['of'] = {}
  for (const f of E.list) {
    const t = f.id.slice(1); if (f.kind === 'event' || t === 'p995' || t === 'p1217') continue
    const l = N ? N[t] ?? [] : [f.name, ...f.alt ? [f.alt] : [], ...f.kind === 'person' ? also[f.n] ?? [] : []]
    of[t] = [...new Set(l.map(bare))].filter(n => n.length > 2 && (/^[A-ZÀ-Þ]/.test(n) || n === 'queen of Sheba'))
    for (const n of of[t]) (by[n] ??= []).push(t)
  }
  const x = { by, of, rx: new RegExp(`(^|[^${L}-])(${Object.keys(by).sort((a, b) => b.length - a.length).map(esc).join('|')})(?![${L}]|-[${L}])`, 'g') }
  made.set(k, x); return x
}
function finder(I: Index, V: Vix, b: number, c: number, ver: string): Find {
  const tags = (n: number) => { const ch = V.v[`${b}.${n}`] ?? {}, more = extra[`${b}.${n}`] ?? {}, o: Record<string, string[]> = {}; for (const v of Object.keys(ch)) o[v] = `${ch[v]} ${more[v] ?? ''}`.split(' ').filter(t => I.of[t]); return o }
  const names = (o: Record<string, Set<string>>, T: Record<string, string[]>) => { for (const v of Object.keys(T)) for (const t of T[v]) for (const n of I.of[t]) (o[n] ??= new Set()).add(t); return o }
  const T = tags(c), here = names(Object.create(null), T)
  const book = () => { const k = b + (LANG[ver] ? ver : 'e'); let o = books.get(k); if (!o) { o = Object.create(null) as Record<string, Set<string>>; for (let n = 1; V.v[`${b}.${n}`]; n++) names(o, tags(n)); books.set(k, o) } return o }
  const one = (s?: Set<string>) => s && (s.size === 1 ? [...s][0] : null) // undefined: nobody. null: more than one
  return (n, v) => {
    const l = (T[v] ?? []).filter(t => I.of[t].includes(n)), p = l.filter(t => t[0] === 'p')
    if (p.length) return p.length === 1 ? p[0] : ''
    if (l.length) return l[0]
    const st = stops[n] || (LANG[ver] && local[n]) || (own[ver]?.includes(n) ? 1 : 0); if (st === 1) return '' // an everyday word too
    const r = one(here[n]); if (st) return r || ''
    if (r === undefined || (r === null && /^Judah?$/.test(n))) {
      if (/^Judah?$/.test(n)) return 'l668'
      const pl = I.by[n].filter(t => t[0] === 'l'); if (pl.length) return (pl.length === 1 ? pl[0] : one(book()[n])) || ''
      const k = one(book()[n]); return (k === undefined ? I.by[n].length === 1 ? I.by[n][0] : null : k) || ''
    }
    return r || ''
  }
}

// The marks are the browser's own highlights: they change no element, so nothing on the page moves and nothing is drawn again
const can = typeof Highlight !== 'undefined' && !!CSS.highlights, plain = can ? new Highlight() : null, quiet = can ? new Highlight() : null
if (can) { CSS.highlights.set('vnext-ent', plain!); CSS.highlights.set('vnext-entx', quiet!) }
type Mark = { r: Range; id: string; q: boolean }

export default function Names(p: NamesProps) { return can ? p.all ? <All {...p} /> : <Few {...p} /> : null }
function Few(p: NamesProps) { useMarks(p, null, null); return null }
function All(p: NamesProps) {
  const { E } = useEnts(), V = useVix(), T = useFile<Record<string, string>>(LANG[p.ver] ? p.ver === 'ADB' || p.ver === 'ASD' ? 'names1.json' : 'names2.json' : null)
  useMarks(p, V && E && index(E, p.ver, T), V)
  return null
}
function useMarks({ box, i, ver, sig }: NamesProps, I: Index | null | undefined, V: Vix | null | undefined) {
  useEffect(() => {
    const e = box.current; if (!e) return
    const { b, c } = CHAPTERS[i], find = I && V ? finder(I, V, b, c, ver) : null, marks: Mark[] = []
    for (const v of e.querySelectorAll<HTMLElement>('[data-v]')) {
      const q = 'quiet' in v.dataset
      for (const n of (v.querySelector('[data-words]') ?? v.querySelector('.t'))?.childNodes ?? []) {
        if (n.nodeType !== 3 || n.nodeValue!.length < 3) continue
        const t = n.nodeValue!, got: [number, number][] = [], add = (from: number, to: number, id: string) => { const r = new Range(); r.setStart(n, from); r.setEnd(n, to); got.push([from, to]); marks.push({ r, id, q }); (q ? quiet : plain)!.add(r) }
        for (const m of t.matchAll(WELL)) add(m.index, m.index + m[0].length, well[m[0]])
        if (find) for (const m of t.matchAll(I!.rx)) { const from = m.index + m[1].length, to = from + m[2].length; if (got.some(g => from < g[1] && to > g[0])) continue; const id = find(m[2], +v.dataset.v!); if (id) add(from, to, 'f' + id) }
      }
    }
    const tap = (ev: MouseEvent) => {
      const at = ev.target as Element; if (!ev.detail || !at.closest('[data-v]') || at.closest('.x')) return
      let n: Node | null = null, o = 0
      if (document.caretPositionFromPoint) { const x = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (x) { n = x.offsetNode; o = x.offset } }
      else { const x = document.caretRangeFromPoint?.(ev.clientX, ev.clientY); if (x) { n = x.startContainer; o = x.startOffset } }
      const m = n && marks.find(m => m.r.startContainer === n && o >= m.r.startOffset && o < m.r.endOffset)
      if (m) { ev.stopPropagation(); ev.preventDefault(); open({ kind: m.id[1] === 'p' ? 'person' : 'place', id: m.id }) }
    }
    e.addEventListener('click', tap, true)
    return () => { e.removeEventListener('click', tap, true); for (const m of marks) (m.q ? quiet : plain)!.delete(m.r) }
  }, [box, i, ver, sig, I, V])
}
