import { useMemo } from 'react'
import { BOOKS, VERSIONS, gap, headFile, joined, label, textFile, verName, type Heads, type Text } from '../lib/bible'
import { isBad, useFile } from '../lib/files'
import { COMMS, commFile, type Comm } from '../library/Commentary'
import { useNotes } from '../notes/db'
import { accounts, parFile, spanName } from './par'

// What the lower pane of the split view shows for a chapter: spBlocks, spTitle, spSub and spEmpty of the live app
export type Block = { v: number; k: 'verse' | 'text' | 'rich' | 'note' | 'head'; n: string; t?: string; ps?: string[]; html?: string; note?: string }
export type Below = { title: string; sub: string; blocks: Block[]; empty: string; bad: string[]; lang?: string } // bad: files that can't be loaded
type Section = [number, number, string[] | string, string?]
type Embed = { L: { mh: Record<string, Section[]> } }
const ORIGINAL = 'GRK', offline = () => typeof navigator !== 'undefined' && navigator.onLine === false

export const commOf = (res: string): Comm | undefined => res === 'comm' ? COMMS.find(x => x.id === 'mh') : res.startsWith('comm:') ? COMMS.find(x => x.id === res.slice(5)) : undefined
export const JOHN = 42

export function useBelow(res: string, b: number, c: number, ver: string): Below {
  const book = BOOKS[b][0], key = `${book} ${c}`, C = commOf(res), low = res.startsWith('ver:') ? res.slice(4) : '', par = res.startsWith('par:'), guide = res === 'guide', notes = !C && !low && !par && !guide
  const off = !!C && !C.bk.includes(b), cf = !C || off ? null : C.id === 'mh' && b === JOHN ? 'embed.json' : commFile(C, b), M = useFile<unknown>(cf) // Matthew Henry on John is cut by passage in a file of its own
  const vf = low && low !== ORIGINAL ? textFile(low, b) : low && b === JOHN && c === 3 ? `ilx/${b}.json` : null, VT = useFile<unknown>(vf)
  const pf = par ? parFile(res) : null, PF = useFile<unknown>(pf), pver = ver === 'KJV' ? 'KJV' : 'BSB', acc = useMemo(() => par ? accounts(res, PF) : null, [par, res, PF]), list = acc?.list ?? []
  const p0 = useFile<Text>(list[0] ? textFile(pver, list[0].b) : null), p1 = useFile<Text>(list[1] ? textFile(pver, list[1].b) : null), p2 = useFile<Text>(list[2] ? textFile(pver, list[2].b) : null), p3 = useFile<Text>(list[3] ? textFile(pver, list[3].b) : null)
  const own = guide ? headFile(ver) : null, lost = !!own && own !== 'heads.json' && isBad(own), hf = lost ? 'heads.json' : own, H = useFile<Heads>(hf), tf = guide ? textFile(ver, b) : null, T = useFile<Text>(tf), { rows } = useNotes()
  const bad = [cf, vf, pf, hf, tf, ...list.map(a => textFile(pver, a.b))].filter((f): f is string => !!f && isBad(f)), broke = bad.join()

  return useMemo((): Below => {
    const o: Below = { title: '', sub: '', blocks: [], empty: '', bad: broke ? broke.split(',') : [] }
    if (low) {
      const name = low === ORIGINAL ? 'Hebrew, Aramaic and Greek' : verName(low), ab = low === ORIGINAL ? 'Orig' : low
      o.title = name; o.sub = `Bible · ${ab}`
      if (low === ORIGINAL) {
        const W = VT as Record<string, string[][]> | undefined; o.lang = 'el'
        if (!vf) o.empty = `The ${name} text in Verbo covers John 3 only.`
        else if (W) for (let v = 1; W[`${c}:${v}`]; v++) o.blocks.push({ v, k: 'verse', n: String(v), t: W[`${c}:${v}`].map(w => w[0]).join(' ') })
      } else {
        const A = (VT as Text | undefined)?.[c]
        A?.forEach((t, i) => { if (!joined(low, A, i)) o.blocks.push({ v: i + 1, k: 'verse', n: label(low, A, i), t: t || gap(low, A, i) }) })
      }
      if (!o.blocks.length && !o.empty) o.empty = o.bad.length || offline() ? `${ab} for ${key} isn’t on this phone yet. Connect to the internet once to get it.` : `Getting ${ab} for ${key}…`
    } else if (par) {
      const texts = [p0, p1, p2, p3], many = list.length > 1, one = list[0]
      o.title = !acc ? 'Parallel account' : one && !many && one.s.length === 1 ? spanName(one.b, one.s[0]) : acc.name || 'Parallel account'; o.sub = `Parallel account${many ? 's' : ''} · ${pver}`
      list.forEach((a, i) => a.s.forEach(s => {
        const [c1, v1, c2, v2] = s, B = texts[i]; if (!B) return
        if (many || a.s.length > 1) o.blocks.push({ v: v1, k: 'head', n: spanName(a.b, s) })
        for (let q = c1; q <= c2; q++) { const A = B[q] ?? []; for (let v = q === c1 ? v1 : 1; v <= Math.min(q === c2 ? v2 : A.length, A.length); v++) o.blocks.push({ v, k: 'verse', n: q === c1 ? String(v) : `${q}:${v}`, t: A[v - 1] }) }
      }))
      if (!o.blocks.length) o.empty = o.bad.length ? 'This passage isn’t on this phone yet. Connect to the internet once to get it.' : acc && !one ? 'This passage has no parallel account.' : one ? `Getting ${BOOKS[one.b][0]}…` : 'Getting the parallel accounts…'
    } else if (C) {
      o.title = C.name; o.sub = `${C.full} · ${key}`
      const L = !M ? null : cf === 'embed.json' ? (M as Embed).L.mh[c] ?? [] : C.dir ? (M as Record<string, Section[]>)[c] ?? [] : (M as Record<string, { s?: Section[] }>)[c]?.s ?? []
      const span = (x: Section) => x[1] > x[0] ? `Verses ${x[0]}–${x[1]}` : `Verse ${x[0]}`
      o.blocks = (L ?? []).map(x => C.dir ? { v: Math.max(1, x[0]), k: 'rich', n: x[0] > 0 ? span(x) : x[0] < 0 ? 'Introduction' : `About ${key}`, t: x[3] || '', html: x[2] as string } : { v: x[0], k: 'text', n: span(x), t: C.id === 'mh' ? '' : x[3] || '', ps: x[2] as string[] })
      if (!o.blocks.length) o.empty = off ? `${C.name}${C.only ? ` covers ${C.only} only.` : ` has nothing on ${book}.`} Pick another commentary for ${book}.` : o.bad.length ? `${C.name} on ${book} isn’t on this phone yet. Connect to the internet once to get it.` : !L ? `Getting ${C.name} on ${key}…` : C.id === 'sco' ? `Scofield has no notes on ${key}.` : `${C.name} wrote no comment on ${key}.`
    } else if (guide) {
      o.title = 'Chapter guide'; o.sub = `Sections in ${key}`
      const m = new Map((H?.[book]?.[c] ?? []).filter(h => !h[2]).map(h => [h[0], h[1]])), vs = [...m.keys()].sort((x, y) => x - y), A = T?.[c]
      o.blocks = A ? vs.map((v, i) => ({ v, k: 'text', n: `Verses ${v}–${vs[i + 1] ? vs[i + 1] - 1 : A.length}`, t: m.get(v), ps: [A[v - 1] ?? ''] })) : []
      if (!o.blocks.length) o.empty = o.bad.length ? 'The sections aren’t on this phone yet. Connect to the internet once to get them.' : (own && !H) || !A ? `Getting the sections of ${key}…` : 'No sections for this chapter.'
    } else {
      o.title = 'My notes'; o.sub = `Your notes on ${key}`
      o.blocks = (rows ?? []).filter(r => !r.gone && r.n.ref?.startsWith(key + ':')).map((r): Block => ({ v: parseInt(r.n.ref!.split(':')[1], 10) || 1, k: 'note', n: r.n.ref!, t: r.n.title, ps: [r.n.body], note: r.id })).sort((x, y) => x.v - y.v)
      if (!o.blocks.length) o.empty = rows ? `No notes on ${key} yet. Tap a verse above, then Note.` : 'Getting your notes…'
    }
    return o
  }, [res, b, c, ver, M, VT, acc, p0, p1, p2, p3, H, T, notes ? rows : null, broke, cf])
}

// every choice of the sheet, with the heading in front of the first one of its group
export type Choice = { res: string; name: string; sub: string; group?: string }
const ABOUT: Record<string, string> = {
  BSB: 'Modern English · public domain', KJV: '1611/1769 · public domain', WEB: 'Modern English · public domain · uses God’s name, Yahweh', ADB: 'Tagalog · public domain', ASD: 'Tagalog · Biblica Open 2025, CC BY-SA 4.0',
  CEB: 'Cebuano · Biblica Open 2024, CC BY-SA 4.0', ILO: 'Ilocano · Door43 2019, CC BY-SA 4.0', HIL: 'Hiligaynon · Biblica Open 2022, CC BY-SA 4.0',
}
export function useChoices(b: number, c: number): Choice[] {
  const { rows } = useNotes(), key = `${BOOKS[b][0]} ${c}`, n = (rows ?? []).filter(r => !r.gone && r.n.ref?.startsWith(key + ':')).length
  return [
    ...COMMS.map((C, i) => ({ res: C.id === 'mh' ? 'comm' : `comm:${C.id}`, name: C.name, sub: (C as Comm & { sub: string }).sub, group: C.g === COMMS[i - 1]?.g ? undefined : C.g })),
    { res: 'guide', name: 'Chapter guide', sub: `Sections of ${key}`, group: 'Other' }, { res: 'notes', name: 'My notes', sub: `${n} ${n === 1 ? 'note' : 'notes'} on this chapter` },
    ...VERSIONS.map(([k, name], i) => ({ res: `ver:${k}`, name, sub: ABOUT[k] ?? '', group: i ? undefined : 'Bibles' })),
    { res: `ver:${ORIGINAL}`, name: 'Hebrew, Aramaic and Greek', sub: 'Word by word, whole Bible, in the original languages · STEPBible.org, CC BY 4.0' },
  ]
}
