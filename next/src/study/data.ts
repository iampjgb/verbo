import { useSyncExternalStore } from 'react'
import { BOOKS, bookName } from '../lib/bible'
import { V3, isBad, peek as had, retry as again, useData, want } from '../lib/data'
import { addPeople, fixFamilies, type Extra, type Prof } from './family'
import G from './gen.json'

// ---------- files. JSON goes through lib/data; the compressed ones (.gz) are unpacked here
const got = new Map<string, unknown>(), busy = new Map<string, Promise<void>>(), bad = new Set<string>(), subs = new Set<() => void>()
let tick = 0
const tell = () => { tick++; subs.forEach(f => f()) }
export async function gz<T>(r: Response): Promise<T> {
  const b = new Uint8Array(await r.arrayBuffer())
  if (b[0] !== 31 || b[1] !== 139) return JSON.parse(new TextDecoder().decode(b)) as T // some servers unpack it themselves
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json() as Promise<T>
}
const isGz = (p: string) => p.endsWith('.gz')
const cm: string[] = [] // a commentary on a long book is large: only the last four stay unpacked
export function need(path: string): Promise<void> {
  if (!isGz(path)) return want(path)
  if (path.startsWith('cm/')) { const i = cm.indexOf(path); if (i >= 0) cm.splice(i, 1); cm.unshift(path); while (cm.length > 4) got.delete(cm.pop()!) }
  if (got.has(path)) return Promise.resolve()
  let p = busy.get(path)
  if (!p) {
    p = fetch(V3 + 'data/' + path).then(r => r.ok ? gz(r) : Promise.reject(new Error(String(r.status))))
      .then(j => { got.set(path, j); bad.delete(path) }, () => { bad.add(path) }).finally(() => { busy.delete(path); tell() })
    busy.set(path, p)
  }
  return p
}
export const file = <T,>(path: string) => (isGz(path) ? got.get(path) : had(path)) as T | undefined
export const failed = (path: string | null) => !!path && (isGz(path) ? bad.has(path) : isBad(path))
export function retry(path: string) { if (isGz(path)) { bad.delete(path); void need(path); tell() } else again(path) }
// a file of either kind, or undefined while it loads or when there is none
export function useFile<T>(path: string | null): T | undefined {
  const z = !!path && isGz(path), j = useData<T>(z ? null : path)
  useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => tick)
  if (!z) return j
  if (!got.has(path) && !busy.has(path) && !bad.has(path)) queueMicrotask(() => void need(path))
  return got.get(path) as T | undefined
}

// ---------- people, places and events: fp12, fl40, fe7
type FactRow = [string, string, number, string[], string?, string?, string?]
type Fact = { p: FactRow[]; pl: FactRow[]; ev: [string, string, string[], string][] }
type Who = { p: Record<string, [string, string]>; l: Record<string, [string, string]>; s: Record<string, [string, string[]]> }
type Places = { n: number; x: [string, string, number, string[], string, number, number, number?][]; loc: Record<string, [number, number]>; unc: number[] }
export type Vix = { v: Record<string, Record<string, string>>; ev: [number, string, string][]; pl: [string, string][] }
export type Ent = { id: string; kind: 'person' | 'place' | 'event'; n: number; name: string; alt: string; who: string; ai: boolean; role: string; tribe: string; desc: string; count: number; verses: string[]; type: string; at: [number, number] | null; near: boolean }
export type Ents = { list: Ent[]; get: (id: string) => Ent | undefined; by: Record<string, Ent[]>; rx: RegExp; prof: Prof; sum: Who['s'] }

// everyday words that are also names: never linked in running text
const STOP = new Set('On,So,There,Place,Put,God,South,Media,Field,East,Rock,River,Beer,Forest,Pool,Salt,Tower,Highway,Plain,Rocks,Angle,Sin,Destruction,Er,Ram,Ham,Throne,Skull,Ar,Mortar,Tidal,Sur,Ir,Nun,Pillars,Pavement,Mash,Ain,Ether,Hara,Nod,Judgment,Jose,West,North,Sea,Valley,Mount,Gate,City,House,Well,Hill'.split(','))
export const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
export const bare = (n: string) => n.replace(/\s*\(.*\)\s*$/, '').trim()
let ents: Ents | null = null, eP: Promise<Ents | null> | null = null, eBad = false
const json = async <T,>(p: string): Promise<T> => { const r = await fetch(V3 + 'data/' + p); if (!r.ok) throw new Error(p); return r.json() as Promise<T> }

export function loadEnts(): Promise<Ents | null> {
  if (ents) return Promise.resolve(ents)
  return eP ??= (async () => {
    try {
      const [d, prof, m, who, px] = await Promise.all([json<Fact>('fact.json'), json<Prof>('prof.json'), json<Extra>('people2.json'), json<Who>('who.json'), json<Places>('map/places.json')])
      ents = build(d, prof, m, who, px); eBad = false; return ents
    } catch { eBad = true; eP = null; return null } finally { tell() }
  })()
}
function build(d: Fact, prof: Prof, m: Extra, who: Who, px: Places): Ents {
  const P0 = d.p.length, L0 = d.pl.length
  m = { ...m, n: [...m.n, ...G.PP_NEW as unknown as Extra['n']], w: { ...m.w, ...G.PP_WHO as unknown as Extra['w'] } }
  addPeople(prof, m); fixFamilies(prof.p)
  const wp = { ...who.p, ...m.w }, sum = { ...who.s }, tidy = (t: string) => String(t || '').replace(/^(?:'?=|[.;])\s*/, ''), unc = new Set(px.unc)
  for (const [i, c] of Object.entries(m.ev)) { const e = d.ev[+i]; if (e) { if (c.n) e[0] = c.n; if (c.v) e[2] = c.v; if (c.y != null) e[1] = String(c.y) } }
  m.n.forEach((x, k) => { d.p.push([x[0], '', x[3].length, x[3]]); wp[P0 + k] = [x[1], 'v']; sum['fp' + (P0 + k)] = [x[2], []] })
  if (L0 === px.n) {
    for (const [k, g] of Object.entries(px.loc)) { const p = d.pl[+k]; if (p && !p[5]) { p[5] = String(g[0]); p[6] = String(g[1]) } }
    px.x.forEach((x, k) => { if (x[7]) unc.add(L0 + k); d.pl.push([x[0], x[1], x[2], x[3], x[4], String(x[5]), String(x[6])]) })
  }
  const none = { role: '', tribe: '', alt: '', type: '', at: null, near: false }, list: Ent[] = []
  d.p.forEach((x, n) => list.push({ ...none, id: 'fp' + n, kind: 'person', n, name: x[0], alt: m.b[n] ?? '', role: m.r[n] ?? '', tribe: m.t[n] ?? '', who: wp[n]?.[0] ?? '', ai: wp[n]?.[1] === 'v', desc: tidy(x[1]), count: +x[2] || 0, verses: x[3] || [] }))
  d.pl.forEach((x, n) => { const a = parseFloat(x[5] ?? ''), b = parseFloat(x[6] ?? ''); list.push({ ...none, id: 'fl' + n, kind: 'place', n, name: x[0], who: who.l[n]?.[0] ?? '', ai: who.l[n]?.[1] === 'v', desc: G.PL_NOT.includes(n) ? '' : tidy(x[1]), count: +x[2] || 0, verses: x[3] || [], type: x[4] ?? '', at: isNaN(a) || isNaN(b) ? null : [a, b], near: unc.has(n) }) })
  d.ev.forEach((x, n) => list.push({ ...none, id: 'fe' + n, kind: 'event', n, name: x[0], who: '', ai: false, desc: '', count: (x[2] || []).length, verses: x[2] || [] }))
  // names to link in text, the longest first
  const by: Record<string, Ent[]> = Object.create(null), add = (n: string, f: Ent) => { if (!n || STOP.has(n) || n.length < 2) return; const l = by[n] ??= []; if (!l.includes(f)) l.push(f) }
  for (const f of list) {
    if (f.kind === 'place' && f.n >= L0) continue
    if (f.kind === 'event') { if (f.name.includes(' ')) add(f.name, f); continue }
    const b = bare(f.name), w = b.split(' ')
    if (f.kind === 'person' && f.n >= P0 && w.length > 1) continue
    add(b, f); if (f.alt) add(f.alt, f)
    if (f.kind === 'person') { if (w.length > 1 && /^[A-Z]/.test(w[0])) add(w[0], f); if (w.length === 2 && /^[A-Z]/.test(w[1])) add(w[1], f) }
  }
  const names = Object.keys(by).sort((a, b) => b.length - a.length).map(esc), ix = new Map(list.map(f => [f.id, f]))
  return { list, get: id => ix.get(id), by, rx: new RegExp(`(^|[^A-Za-zÀ-ɏ'’-])(${names.join('|')})(?![A-Za-zÀ-ɏ-])`, 'g'), prof, sum }
}
export function useEnts(): { E: Ents | null; bad: boolean } {
  useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => tick)
  if (!ents && !eP && !eBad) queueMicrotask(() => void loadEnts())
  return { E: ents, bad: eBad }
}
export function retryEnts() { eBad = false; void loadEnts(); tell() }

// which people, places and events each verse names
let vix: Vix | null = null
export function useVix(): Vix | undefined {
  const { E } = useEnts(), V = useFile<Vix>('vix.json')
  if (!vix && V && E) { // with the people data/people2.json adds
    vix = V
    for (const f of E.list) if (f.kind === 'person' && f.n >= 3069) for (const v of f.verses) { const [b, c, n] = v.split('.'), o = vix.v[`${b}.${c}`] ??= {}; o[n] = (o[n] ? o[n] + ' ' : '') + 'p' + f.n }
  }
  return vix ?? undefined
}
// the tags of a verse, or of a chapter when v is 0: p57 → the verses that name it. God (p995) is left out
export function named(V: Vix, b: number, c: number, v = 0): Map<string, number[]> {
  const out = new Map<string, number[]>(), ch = V.v[`${b}.${c}`] ?? {}
  for (const k of Object.keys(ch)) if (!v || +k === v) for (const t of ch[k].split(' ')) if (t && t !== 'p995') { const l = out.get(t); if (l) l.push(+k); else out.set(t, [+k]) }
  return out
}

// ---------- the verses of the Bible by number, as the concordance and the profiles count them
let starts: [number, number, number][] | null = null
export function counter(vm: number[][] | undefined) {
  if (!vm) return null
  if (!starts) { let g = 0; starts = []; vm.forEach((cs, b) => cs.forEach((n, c) => { starts!.push([g, b, c + 1]); g += n })) }
  const st = starts
  return (g: number): [number, number, number] => { let lo = 0, hi = st.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (st[m][0] <= g) lo = m; else hi = m - 1 } return [st[lo][1], st[lo][2], g - st[lo][0] + 1] }
}
export const undelta = (a: number[]) => { let p = 0; return a.map(x => p += x) }

// ---------- years: 0 is 1 BC, -4003 is 4004 BC
export const year = (y: number | string | null | undefined) => { const n = parseInt(String(y ?? ''), 10); return isNaN(n) ? '' : n <= 0 ? `${1 - n} BC` : `AD ${n}` }
export function span(b?: number | null, d?: number | null): string {
  if (b == null && d == null) return ''
  if (b != null && d != null) return b <= 0 && d <= 0 ? `about ${1 - b}–${1 - d} BC` : b > 0 && d > 0 ? `about AD ${b}–${d}` : `about ${1 - b} BC–AD ${d}`
  return b != null ? `born about ${year(b)}` : `died about ${year(d)}`
}
export const refOf = (v: string) => { const [b, c, n] = v.split('.').map(Number); return { b, c, v: n, t: `${BOOKS[b][0]} ${c}:${n}` } }
export function rangeOf(L: string[]): string { // the first to the last verse of an event
  if (!L.length) return ''
  const a = L[0].split('.').map(Number), z = L[L.length - 1].split('.').map(Number), s = `${BOOKS[a[0]][0]} ${a[1]}:${a[2]}`
  return a[0] !== z[0] ? s : s + (a[1] === z[1] ? z[2] !== a[2] ? `–${z[2]}` : '' : `–${z[1]}:${z[2]}`)
}
export const zRef = (r: number[], ver = 'BSB') => `${bookName(r[0], ver)} ${r[1]}${r[2] ? `:${r[2]}${r[3] > r[2] ? `–${r[3]}` : ''}` : ''}`

// ---------- pictures, with their credits. In the live app's order: Open Bible Images, Tissot, Sweet Publishing, then older paintings
type Pic = [string, string, string, number, number, string?, string?, number?]
export type Art = { src: string; by: string; lic: string; page: string; ai: boolean; note: string; y?: number; wide: boolean; alt?: string }
const SETS: [string, string, string][] = [['people/pics4.json', 'ow', 'oa'], ['people/pics8.json', 'tx', 'tb'], ['people/pics1b.json', 'w', 'a'], ['people/pics2.json', 'w', 'a'], ['people/pics6.json', 'w', 'a']]
export const ART_FILES = [...SETS.map(s => s[0]), 'scene/scenes5.json', 'place/pics1.json']
const D = V3 + 'data/', JP = 'Jim Padgett / Sweet Publishing', JPP = 'https://commons.wikimedia.org/wiki/Category:Bible_illustrations_by_Jim_Padgett'
const pack = (x: Pic, src: string): Art => ({ src: D + src, by: x[0], lic: x[1], page: x[2], ai: x[5] === 'ai', note: 'resized', y: x[7], wide: x[3] / x[4] >= .9 || x[7] != null, alt: x[6] })
const sweet = (n: number) => G.PPL_PICS.includes(n)
export function personArt(n: number): { big: Art; face: string } | null {
  for (const [i, [f, w, a]] of SETS.entries()) {
    const x = file<Record<string, Pic>>(f)?.[n]
    if (x) return { big: pack(x, `people/${w}/${n}.webp`), face: `${D}people/${a}/${n}.webp` }
    if (i === 1 && sweet(n)) return { big: { src: `${D}people/${n}.jpg`, by: JP, lic: 'CC BY-SA 3.0', page: JPP, ai: false, note: n === 831 ? 'cropped' : 'resized', wide: true }, face: n === 1524 ? '' : `${D}people/h${n}.jpg` }
  }
  return null
}
type Scenes = { e: Record<string, string>; w: Record<string, [string, string]>; s: Record<string, Pic>; v: Record<string, Record<string, [Record<string, string>, unknown]>> }
export function eventArt(n: number): { big: Art; face: string } | null {
  const J = file<Scenes>('scene/scenes5.json'), s = J?.e[n], w = J?.w[n]
  if (s && J!.s[s]) return { big: pack(J!.s[s], `scene/${s}.webp`), face: `${D}scene/t/${s}.webp` }
  return w ? { big: { src: `${D}story/${w[0]}.jpg`, by: JP, lic: 'CC BY-SA 3.0', page: JPP, ai: false, note: 'resized', wide: true }, face: `${D}story/${w[0]}.jpg` } : null
}
// the small picture beside the title of a section, when there is one
export function sectionPic(b: number, c: number, v: number): string { const s = file<Scenes>('scene/scenes5.json')?.v[BOOKS[b][0]]?.[c]?.[0]?.[v]; return s ? `${D}scene/t/${s}.webp` : '' }
export function placeArt(n: number): { big: Art; face: string } | null {
  const J = file<{ p: Record<string, [string, number?]>; i: Record<string, Pic> }>('place/pics1.json'), q = J?.p[n], x = q && J!.i[q[0]]
  return x ? { big: { src: `${D}place/${q[0]}.webp`, by: `${x[5]}${q[1] ? ', a likely site' : ''} · Photo: ${x[0]}`, lic: x[1], page: x[2], ai: false, note: 'resized', y: 50, wide: true, alt: String(x[5]) }, face: `${D}place/t/${q[0]}.webp` } : null
}
export const artOf = (f: Ent) => f.kind === 'person' ? personArt(f.n) : f.kind === 'place' ? placeArt(f.n) : eventArt(f.n)
export function licence(l: string): string {
  if (l === 'Free Art License') return 'https://artlibre.org/licence/lal/en/'
  if (/^Open Gov/.test(l)) return 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/1/'
  const m = /^CC (BY(?:-SA)?) ([\d.]+)( fr)?/.exec(l)
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? 'fr/' : ''}` : l === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/publicdomain/mark/1.0/'
}

// ---------- commentaries
export type Comm = { id: string; dir?: string; name: string; short: string; by: string; full: string; bk: number[]; mx?: Record<string, number>; only?: string }
export const COMMS = G.COMMS as unknown as Comm[]
export const commsFor = (b: number, c: number) => COMMS.filter(x => x.bk.includes(b) && !(x.mx && c > (x.mx[b] ?? 999)))
export const commFile = (id: string, b: number) => { const C = COMMS.find(x => x.id === id); return !C?.bk.includes(b) ? null : C.dir ? `cm/${C.dir}/${b}.gz` : id === 'mh' ? `mh/${b}.json` : `scofield/${b}.json` }
export type Entry = { a: number; z: number; html: string; part: string }
const text = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
// every entry on a chapter. a is 0 for an introduction to the chapter, -1 for one to the book
export function entries(id: string, raw: unknown, c: number): Entry[] {
  const e = (raw as Record<string, unknown> | undefined)?.[c]
  const L = (Array.isArray(e) ? e : (e as { s?: unknown[] } | undefined)?.s ?? []) as [number, number, string | string[], string?][]
  return L.map(x => ({ a: x[0], z: x[1], html: Array.isArray(x[2]) ? x[2].map(t => `<p>${text(t)}</p>`).join('') : x[2], part: (id === 'mh' ? '' : x[3]) ?? '' }))
}
// the entries on one verse; when there is none, the last one before it
export function onVerse(id: string, L: Entry[], v: number): Entry[] {
  const hit = L.filter(x => x.a > 0 && x.a <= v && v <= x.z)
  return hit.length || id === 'sco' || id === 'otn' ? hit : L.filter(x => x.a > 0 && x.z < v).slice(-1)
}
