import { useSyncExternalStore } from 'react'
import { menu } from '../lib/nav'
import { toast } from '../ui/toast'
import { templates, tplPrefs, type Prefs, type Tpl } from './db'
import { partsOf, pins, type Part, type T } from './tpl'

// The template that is being made or changed. The page and its Add part drawer both work on it; nothing is kept before Save
export type Ed = { id: string | null; name: string; show: string; parts: Part[]; sel: number; fresh: boolean }
let ed: Ed | null = null
const subs = new Set<() => void>(), tell = () => subs.forEach(f => f())
export const useEd = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => ed)
export const now = () => ed
export const put = (o: Partial<Ed>) => { if (ed) { ed = { ...ed, ...o }; tell() } }
export const drop = () => { ed = null; tell() }
const page = (x: Ed) => { ed = x; tell(); menu('template') }
export const change = (u: Tpl) => page({ id: u.id, name: u.name, show: u.show || 'both', parts: structuredClone(u.parts), sel: -1, fresh: false })
export const copyOf = (t: T) => page({ id: null, name: t.name + ' (my version)', show: t.g === 'books' ? 'books' : 'both', parts: partsOf(t.html), sel: -1, fresh: true })
export const make = (o: { name?: string; parts?: Part[]; show?: string } = {}) => page({ id: null, name: o.name ?? '', show: o.show ?? 'both', parts: o.parts?.length ? o.parts : [{ t: 'verse', title: 'Passage' }, { t: 'h', title: 'Notes', hint: 'Write what you notice.' }], sel: -1, fresh: true })

export const TYPES = [
  ['h', 'Heading with hint', 'A section with a faded prompt', 'tpl'], ['field', 'Short field', 'One line, like Speaker or Person', 'hr'], ['verse', 'Verse fill-in', 'The verse or book place you started from', 'book'], ['date', 'Date fill-in', 'Today’s date', 'chk'],
  ['ul', 'Bullet list', 'Set how many items to start with', 'ul'], ['ol', 'Numbered list', 'Set how many items to start with', 'ol'], ['chk', 'Checklist', 'Things to do or pray about', 'chk'], ['draw', 'Drawing', 'A space to sketch or write by hand', 'pen'], ['hr', 'Divider', 'A line between parts', 'hr'],
] as const
export const typeOf = (t: string) => TYPES.find(x => x[0] === t) ?? TYPES[0]
export const isList = (t: string) => t === 'ul' || t === 'ol' || t === 'chk'
export function addPart(t: string) {
  if (!ed) return
  const title = t === 'hr' || t === 'draw' ? '' : t === 'verse' ? 'Passage' : t === 'date' ? 'Date' : t === 'h' ? 'New section' : t === 'field' ? 'Name' : typeOf(t)[1]
  put({ parts: [...ed.parts, { t, title, hint: t === 'h' ? 'What should go here?' : '', n: 3 }], sel: ed.parts.length })
}
export const setPart = (i: number, o: Partial<Part>) => { if (ed) put({ parts: ed.parts.map((p, k) => k === i ? { ...p, ...o } : p) }) }
export function movePart(i: number, d: number): boolean {
  if (!ed) return false; const j = i + d, l = [...ed.parts]; if (j < 0 || j >= l.length) return false
  ;[l[i], l[j]] = [l[j], l[i]]; put({ parts: l, sel: ed.sel === i ? j : ed.sel === j ? i : ed.sel }); return true
}
export function dropPart(i: number) {
  if (!ed) return; const l = [...ed.parts], [gone] = l.splice(i, 1); put({ parts: l, sel: -1 })
  toast('Part removed', { label: 'Undo', go: () => { if (!ed) return; const x = [...ed.parts]; x.splice(i, 0, gone); put({ parts: x }) } })
}

const safe = async (f: () => Promise<void>, say = '') => { try { await f(); if (say) toast(say); return true } catch { toast('Not saved. Try again.'); return false } }
export async function keep(): Promise<boolean> {
  if (!ed) return false; const name = ed.name.trim(); if (!name) { toast('Give the template a name'); return false } if (!ed.parts.length) { toast('Add at least one part'); return false }
  const x: Tpl = { id: ed.id ?? 'u:' + Date.now().toString(36), name, show: ed.show || 'both', parts: ed.parts, updated: Date.now() }
  return safe(() => templates(l => l.some(t => t.id === x.id) ? l.map(t => t.id === x.id ? x : t) : [...l, x]), (ed.fresh ? 'Saved ' : 'Updated ') + name)
}
export async function remove(u: Tpl, at: number) {
  if (await safe(() => templates(l => l.filter(t => t.id !== u.id)))) toast('Deleted ' + u.name, { label: 'Undo', go: () => void safe(() => templates(l => { const c = l.filter(t => t.id !== u.id); c.splice(Math.min(at, c.length), 0, u); return c })) })
}
export const pin = (id: string, p: Prefs | null) => void safe(() => tplPrefs({ pins: pins(p).includes(id) ? pins(p).filter(x => x !== id) : [...pins(p), id] }))
export const setPref = (o: Prefs) => void safe(() => tplPrefs(o))

export function shareAll(l: Tpl[]) {
  if (!l.length) return toast('You have no templates of your own yet')
  const text = JSON.stringify({ verbo: 'templates', v: 1, templates: l.map(u => ({ name: u.name, show: u.show, parts: u.parts })) }, null, 1), name = 'Verbo templates.json'
  try { const f = new File([text], name, { type: 'application/json' }); if (navigator.canShare?.({ files: [f] })) return void navigator.share({ files: [f], title: 'Verbo templates' }).catch(() => {}) } catch { /* saved as a file instead */ }
  const u = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Saved ' + name)
}
export async function bringIn(f: File) {
  let l: Tpl[]
  try {
    const j = JSON.parse(await f.text()) as { templates?: unknown }, S = (x: unknown, n: number) => String(x ?? '').slice(0, n)
    l = (Array.isArray(j?.templates) ? j.templates : []).filter(x => x?.name && Array.isArray(x.parts)).map((x, k) => ({ id: 'u:' + Date.now().toString(36) + k, name: S(x.name, 60), show: ['bible', 'books', 'both'].includes(x.show) ? x.show : 'both', updated: Date.now(),
      parts: x.parts.filter((p: Part) => p && typeof p.t === 'string').slice(0, 60).map((p: Part) => ({ t: p.t, title: S(p.title, 80), hint: S(p.hint, 200), n: Number(p.n) || 1, sub: !!p.sub })) }))
  } catch { return toast('That file could not be read') }
  if (!l.length) return toast('No templates found in that file')
  await safe(() => templates(m => [...m, ...l]), `Added ${l.length} ${l.length === 1 ? 'template' : 'templates'}`)
}
