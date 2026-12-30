import { useEffect, useState } from 'react'
import { peek, push } from '../lib/nav'
import { small } from '../lib/store'
import { failed, loadEnts, need, retry, retryEnts, useEnts, useFile, type Ent, type Ents } from '../study/data'
import { fonts, placesOf, type AtMap, type Files, type Pl, type Step, type Stop, type Tile, type Way } from './engine'

// ---------- the Atlas: maps, and journeys (jy) in groups (jg)
type Jy = { id: string; t: string; r: string; y: string; s: string; e: 'ot' | 'nt'; j: string; a: string; k: number; g: number[]; ch: number[][]; steps: Step[]; note?: string }
export type Atlas = { sec: [string, string][]; era: Record<string, string>; maps: AtMap[]; jg: [string, string, string][]; jy: Jy[] }
export const ATLAS = 'map/atlas2.json', PAUL = ['paul1', 'paul2', 'paul3', 'rome']
export const useAtlas = () => useFile<Atlas>(ATLAS)
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const thumb = (id: string) => `map/thumbs/${id}-3.jpg`
export const nameOf = (E: Ents | null, s: Stop) => s.n || (s.k != null ? E?.get('fl' + s.k)?.name ?? '' : '')

// a map, or a journey dressed as a map: the whole way, or one step of it (from 0)
export function mapOf(A: Atlas | undefined, id: string, step?: number | null): AtMap | null {
  const m = A?.maps.find(x => x.id === id), j = A?.jy.find(x => x.id === id)
  if (m || !j) return m ?? null
  const n = step ?? -1, S = j.steps, last = S[S.length - 1], st = (g: number[], nm: string, k: number | null, r: string): Stop => ({ g, n: cap(nm), k, r })
  const lines: Way[] = S.flatMap((x, i) => x.p.map(([w, p]) => { const sea = w === 'sea'; return { k: n < 0 || i === n ? sea ? 'nows' : 'now' : i < n ? sea ? 'dones' : 'done' : 'next', p } }))
  const from = (i: number) => i ? st(S[i - 1].g, S[i - 1].b, S[i - 1].k, S[i].r) : st(j.g, j.a, j.k, S[0].r)
  if (n < 0) {
    const stops = S.map((_, i) => from(i)), e = st(last.g, last.b, last.k, last.r)
    if (!stops.some(x => x.g[0] === e.g[0] && x.g[1] === e.g[1])) stops.push({ ...e, end: true })
    return { ...j, v: j.g, jid: id, lines, stops, nonum: 0 }
  }
  const stops = [from(n), st(S[n].g, S[n].b, S[n].k, S[n].r)], on = (l: Way) => l.k.startsWith('now'), fit = { stops, lines: lines.filter(on) }
  return { ...j, id: `${id}@${n}`, v: j.g, jid: id, lines: lines.sort((a, b) => +on(a) - +on(b)), stops, nonum: 1, fit }
}
// the journeys that pass through a chapter, and the map for it: the one with a route first
export const journeysOf = (A: Atlas | undefined, b: number, c: number) => A ? A.jy.filter(j => j.ch.some(x => x[0] === b && x[1] === c)) : []
export function mapFor(A: Atlas | undefined, b: number, c: number): AtMap | null {
  if (!A) return null
  const hits = A.maps.filter(m => m.ch?.some(x => x[0] === b && c >= x[1] && c <= x[2])), js = journeysOf(A, b, c), way = hits.find(m => m.lines?.length)
  const one = js.find(j => !j.id.startsWith('j-')) ?? (way ? undefined : js[0])
  return (one && mapOf(A, one.id)) || way || hits[0] || null
}

// ---------- distances
export const kmOf = (a: number[], b: number[]) => { const r = (x: number) => x * Math.PI / 180, h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(h)) }
const miles = /^en-(US|GB|LR|MM)$/i.test(navigator.language || '')
export function units(km: number): string { const f = (n: number) => n >= 100 ? Math.round(n).toLocaleString('en-US') : n >= 10 ? n.toFixed(1).replace(/\.0$/, '') : n.toFixed(1), a = [`${f(km)} km`, `${f(km * .621371)} mi`]; return (miles ? a.reverse() : a).join(' · ') }
export function long(km: number, both = false): string { const f = (v: number, u: string) => `${v >= 100 ? (Math.round(v / 10) * 10).toLocaleString('en-US') : v >= 10 ? Math.round(v) : Math.round(v * 10) / 10} ${u}`, a = [f(km, 'km'), f(km * .621371, 'mi')]; if (miles) a.reverse(); return both ? a.join(' · ') : a[0] }
export function walk(km: number): string {
  const h = km / 4.5
  if (h < 1) return `${Math.max(5, Math.round(h * 60 / 5) * 5)} min`
  if (h < 10) { const q = Math.round(h * 4) / 4, w = Math.floor(q); return `${w || ''}${['', '¼', '½', '¾'][(q - w) * 4]} ${q === 1 ? 'hour' : 'hours'}` }
  const d = km / 30; return `about ${d < 1.5 ? 1 : Math.round(d)} ${d < 1.5 ? 'day' : 'days'} on foot`
}
export const days = (km: number) => km / 30 < 1 ? 'under a day’s journey' : `about ${Math.round(km / 30 * 2) / 2} days’ journey`
export const bare = (n: string) => n.replace(/\s*\(.*\)$/, '')
export function nearTo(P: Pl, k: number, n: number): { f: Ent; km: number }[] {
  const g = P.l[k]?.at, seen = new Set([P.l[k]?.name])
  if (!g) return []
  return P.l.flatMap(f => { if (!f.at || f.n === k || f.type === 'Region' || !f.count) return []; const km = kmOf(g, f.at); return km < 40 && km > .3 ? [{ f, km }] : [] })
    .sort((a, b) => a.km - b.km).filter(x => { const b = bare(x.f.name); if (seen.has(b)) return false; seen.add(b); return true }).slice(0, n)
}

// ---------- how much a map shows: v is the middle and the degrees of latitude from top to bottom
export type View = { lat: number; lon: number; span: number }
// fits stops and routes into a box; vis is the part of its height that nothing covers (1: a small map)
export function fit(m: AtMap, W: number, H: number, vis: number): View {
  const { stops, lines } = m.fit ?? m, all = [...stops.map(s => s.g), ...(lines ?? []).flatMap(l => l.p)]
  if (!all.length) return { lat: m.v[0], lon: m.v[1], span: m.v[2] }
  const a = Math.min(...all.map(g => g[0])), b = Math.max(...all.map(g => g[0])), c = Math.min(...all.map(g => g[1])), d = Math.max(...all.map(g => g[1]))
  const lat = (a + b) / 2, lon = (c + d) / 2, K = Math.cos(lat * Math.PI / 180), la = Math.max(b - a, .004), lo = Math.max(d - c, .004), Hv = H * vis, ok = (sx: number) => Math.max(.01, Math.min(60, H / sx))
  if (vis === 1) return { lat, lon, span: ok(Math.min(Hv * .8 / la, W * .86 / (lo * K))) }
  const sx = Math.max(1, Math.min((Hv - 118) / la, (W - 104) / (lo * K)))
  return { lat: lat + 6 / sx, lon: lon + 22 / sx / K, span: ok(sx) }
}
const SPAN: Record<string, number> = { Egypt: 12, Assyria: 9, Babylonia: 8, Chaldea: 8, Shinar: 8, Canaan: 3.6, Syria: 8, Aram: 8, Midian: 6, Persia: 18, Media: 14, Elam: 9, Parthia: 20, Mesopotamia: 10, 'Paddan-aram': 8, Macedonia: 7, Achaia: 6, Greece: 9, Asia: 7, Galatia: 9, Cappadocia: 9, Cilicia: 5, Pontus: 9, Bithynia: 7, Phrygia: 7, Pisidia: 5, Pamphylia: 5, Lycia: 5, Lycaonia: 5, Mysia: 5, Illyricum: 9, Dalmatia: 9, Italy: 12, Spain: 14, Tarshish: 14, Libya: 12, Put: 12, Lydia: 6, Arabia: 14, Sheba: 16, Seba: 14, Dedan: 8, Ophir: 16, Parvaim: 16, Uphaz: 16, Cush: 16, Ethiopia: 16, Pathros: 10, Goshen: 5, Sinai: 5, Horeb: 5, Amalek: 5, Paran: 5, Shur: 5, Lebanon: 3.6, Ararat: 8, Magog: 10, Gomer: 12, Tubal: 10, Meshech: 10, Javan: 10, Scythia: 16, Euphrates: 13, Tigris: 12, River: 12, Nile: 12, 'Great Sea': 18, 'Red Sea': 12, 'Adriatic Sea': 12, Adria: 12, 'Salt Sea': 1.6, 'Sea of Galilee': .6, Jordan: 2, Cyprus: 3.4, Crete: 4.5, Israel: 3.6, Judah: 2.6, Judea: 2.6, Samaria: 2, Galilee: 1.8 }
// a town needs little land around it, a country much more; a place far from Israel has few named neighbours, so its small map shows more
export function spanOf(f: Ent, base: number): number { const g = f.at, far = !!g && (g[0] < 29 || g[0] > 34.6 || g[1] < 33.8 || g[1] > 37.2); return Math.max(base, SPAN[bare(f.name)] ?? (f.type === 'Region' ? 2.6 : f.type === 'Island' ? 2 : 0), far && base ? 7 : 0) }

// ---------- what the full map shows is remembered until the app is closed, so Back finds it as it was. key: its address without the place or step
export type Seen = { v?: View; now: boolean; era: 'ot' | 'nt'; tool: '' | 'rings' | 'measure'; to: number | null; step?: number | null }
export const seen = new Map<string, Seen>(), layers = { areas: true, eraOnly: true, roads: true }
export const relief = (on?: boolean) => on === undefined ? small('relief') !== '0' : small('relief', on ? '1' : '0') !== '0'
// opens the full map somewhere: a place, or only a part of the land
export function openMap(k: number | null, v: View, era: 'ot' | 'nt', now = false) { seen.set('library/map', { v, now, era, tool: '', to: null }); push('library/map' + (k != null ? '/fl' + k : '')) }
export function openPlace(P: Pl, k: number, era: 'ot' | 'nt', now = false) { const f = P.l[k]; if (f?.at) openMap(k, { lat: f.at[0], lon: f.at[1], span: Math.max(.7, spanOf(f, 0) * 2.2) }, era, now) }
export function openAtlas(id: string) { seen.delete('library/maps/' + id); push('library/maps/' + id) }
export const eraOf = (P: Pl, k: number) => P.era(k) === 1 ? 'ot' : 'nt'
export const peekAt = (k: number | null | undefined) => { if (k != null) peek({ kind: 'place', id: 'fl' + k }) }

// ---------- the files a map needs. It is drawn once they are all here; only the land itself and the places can't be missed
type Px = { cap: Record<string, [number, number]> }
const MUST = ['map/base3.json', 'map/places.json'], MORE = ['map/anc.json', 'map/terrain/index2.json'], NOW = 'map/now.json'
export type Ready = { D: Files; P: Pl; E: Ents }
export function useMap(now = false): { R: Ready | null; bad: boolean; again: () => void } {
  const { E, bad } = useEnts(), B = useFile<Files['base']>(MUST[0]), X = useFile<Px>(MUST[1]), anc = useFile<Files['anc']>(MORE[0]), terr = useFile<Tile[]>(MORE[1]), N = useFile<Files['now']>(now ? NOW : null)
  const [type, setType] = useState(false); useEffect(() => { let on = true; void fonts().then(() => { if (on) setType(true) }); return () => { on = false } }, [])
  const no = MUST.filter(failed), miss = no.length > 0 || bad || (now && failed(NOW)), all = E && B && X && type && (anc || failed(MORE[0])) && (terr || failed(MORE[1])) && (!now || N)
  return { R: all ? { D: { base: B, anc, terr, now: N }, P: placesOf(E, X.cap), E } : null, bad: miss, again: () => { [...no, ...(failed(NOW) ? [NOW] : [])].forEach(retry); if (bad) retryEnts() } }
}
// before a map opens, so it is there at once
export const warm = () => { void loadEnts(); for (const f of [...MUST, ...MORE]) void need(f) }
