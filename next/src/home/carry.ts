// Home's things from the live app, by bringing things over or from a backup, and back into a backup for the live app:
// the widgets of Explore (verbo-widgets), the verse of the day's background (verbo-votdbg) and the person's own pictures (verbo-votdpics, each in the files store),
// Edit Home's layout (verbo-home) and the share designer's choices (verbo-share)
import { get, put, type ShareCfg, type VotdPic } from '../lib/store'
import { cleanHome } from './layout'
import { SHAPES, validShareBg } from '../share/draw'
import { step, type Stored } from '../notes/db'
import { clean, FIRST } from './widgets/defs'
import { validBg } from './votd/paint'

const parse = (t: string | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const num = (v: unknown, lo: number, hi: number, d: number) => typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d
function pics(v: unknown): VotdPic[] {
  if (!Array.isArray(v)) return []
  return v.filter((p): p is Record<string, unknown> => !!p && typeof p === 'object' && typeof p.id === 'string' && /^[\w-]{1,64}$/.test(p.id)).map(p => ({
    id: p.id as string, w: num(p.w, 1, 1e5, 1600), h: num(p.h, 1, 1e5, 1600), x: num(p.x, 0, 100, 50), y: num(p.y, 0, 100, 50), sh: num(p.sh, 0, .9, .6),
    th: typeof p.th === 'string' && /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(p.th) ? p.th : '' }))
}

export type HomeIn = { widgets: boolean; bg: boolean; pics: number; left: number; layout?: boolean; share?: boolean }
// free(k, now, first): the trial's own value is still its first one, or the one the last carry put there; set: what this carry puts there
export function homeIn(x: { local: Record<string, string>; files: Map<string, Stored> }, free: (k: string, now: unknown, first: unknown) => boolean, set: Record<string, unknown>): HomeIn {
  const L = x.local, out: HomeIn = { widgets: false, bg: false, pics: 0, left: 0 }
  // the widgets: taken while the trial's list is still as it came
  const w = clean(parse(L['verbo-widgets']))
  if (w) { const now = clean(get('widgets').list) ?? FIRST; if (!same(now, w) && free('widgets', now, FIRST)) { put('widgets', { list: w }); out.widgets = true } set.widgets = w }
  // Edit Home: the order, the parts switched off and the cards of Today, while the trial's are still as they came
  const hr = parse(L['verbo-home'])
  if (hr && typeof hr === 'object' && Array.isArray((hr as { order?: unknown }).order)) {
    const h = cleanHome(hr), mine = rawHome(), now = mine ? cleanHome({ ...mine, v: 3 }) : cleanHome(null)
    if (!same(now, h) && free('home', now, cleanHome(null))) { put('home', { ...h, v: 3 }); out.layout = true }
    set.home = h
  }
  // the share designer's last choices
  const sr = shareCfg(parse(L['verbo-share']))
  if (sr) { const now = get('share'); if (!same(now, sr) && free('share', now, FIRST_SHARE)) { put('share', sr); out.share = true } set.share = sr }
  // the pictures: those whose file came too, joined with the ones here
  const want = pics(parse(L['verbo-votdpics'])), V = get('votd'), mine = new Set((V.pics ?? []).map(p => p.id))
  const come = want.filter(p => !mine.has(p.id) && x.files.get(p.id) instanceof Blob).slice(0, Math.max(0, 7 - mine.size))
  out.left = want.filter(p => !mine.has(p.id)).length - come.length; out.pics = come.length
  // the background: a scene, a colour, or a picture that is here now
  const bg = L['verbo-votdbg'], can = (b: string) => !b.startsWith('p:') || mine.has(b.slice(2)) || come.some(p => p.id === b.slice(2))
  const bgOk = typeof bg === 'string' && validBg(bg) && can(bg) && bg !== V.bg && free('votdbg', V.bg, 's:sea')
  if (bgOk) out.bg = true
  if (typeof bg === 'string' && validBg(bg) && can(bg)) set.votdbg = bg
  if (come.length || bgOk) void keep(come, x.files).then(ok => { const v = get('votd'); put('votd', { ...v, pics: [...ok, ...(v.pics ?? [])], ...(bgOk && can(bg) && (!bg.startsWith('p:') || ok.some(p => p.id === bg.slice(2)) || mine.has(bg.slice(2))) ? { bg } : {}) }) })
  return out
}
const FIRST_SHARE: ShareCfg = { bg: 's:sea', shape: '1:1', txt: 'auto', mark: true }
function rawHome(): unknown { try { return JSON.parse(localStorage.getItem('vnext-home') || 'null') } catch { return null } }
// the live app's verbo-share as it reads it: an unknown background is the sea, an unknown shape square, an unknown colour Auto
function shareCfg(v: unknown): ShareCfg | null {
  if (!v || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  return { bg: validShareBg(o.bg) ? o.bg : 's:sea', shape: typeof o.shape === 'string' && o.shape in SHAPES ? o.shape as ShareCfg['shape'] : '1:1', txt: o.txt === 'light' || o.txt === 'dark' ? o.txt : 'auto', mark: o.mark !== false }
}
// each picture into vnext-lib's files store, unless one with its id is there already
async function keep(l: VotdPic[], files: Map<string, Stored>): Promise<VotdPic[]> {
  const ok: VotdPic[] = []
  for (const p of l) {
    const b = files.get(p.id); if (!(b instanceof Blob)) continue
    try { await step<void>('readwrite', t => { const s = t.objectStore('files'), q = s.getKey(p.id); q.onsuccess = () => { if (q.result === undefined) s.put(b, p.id) } }); ok.push(p) } catch { /* no room: it stays in the live app */ }
  }
  return ok
}

// the trial's in the live app's names, for a backup; the pictures' files are added by backup.ts (picIds)
export function homeOut(): Record<string, string> {
  const o: Record<string, string> = {}, w = clean(get('widgets').list), V = get('votd')
  if (w) o['verbo-widgets'] = JSON.stringify(w)
  if (validBg(V.bg)) o['verbo-votdbg'] = V.bg
  if (V.pics?.length) o['verbo-votdpics'] = JSON.stringify(V.pics)
  const h = rawHome(); if (h) o['verbo-home'] = JSON.stringify({ ...cleanHome({ ...h, v: 3 }), v: 3 })
  try { if (localStorage.getItem('vnext-share')) o['verbo-share'] = JSON.stringify(get('share')) } catch { /* not kept */ }
  return o
}
// the ids of the pictures behind the verse of the day, in the live app's own list (backup.ts reads and writes their files)
export const picIds = (L: Record<string, string>): string[] => pics(parse(L['verbo-votdpics'])).map(p => p.id)
