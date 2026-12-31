import { DEF, SAME, SMALL } from '../backup/index'
import { get, put, small, type Disp, type Me, type Prefs, type Remind, type Stx } from '../lib/store'
import { setView } from '../read/view'

// The live app's settings that settle() (notes/carry.ts) doesn't bring, read the way a full backup's are read (backup/index.ts restore):
// a setting comes over only while it is still the app's first value here, so a choice made here stays, and running it twice changes nothing more.
// L: the live app's saved settings, by their verbo- names. Returns how many settings came over.
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const parse = (t: string | undefined): unknown => { try { return JSON.parse(t ?? 'null') } catch { return null } }
const fresh = (k: string) => small(k) === null
// the live app's own names, kept here as the same text under the same name (vnext-…), and the ones that are named otherwise here
const SAMEK = [...SMALL, 'gs', 'jnseen', 'units', 'ark', 'dpens', 'nkt', 'lastbackup', 'lastbackup-part', 'bkfiles']
const OTHER: [string, string][] = [['cm', 'comm'], ['terrain', 'relief']]
const ONE: Record<string, unknown[]> = { sp: ['compact', 'comfortable', 'airy'], orig: ['original', 'translit', 'both'] } // the only values these take
export function extraIn(L: Record<string, string>): number {
  let n = 0
  // the reading choices a backup also carries: spacing, cross-reference letters, pictures, the Margin Bible's pen, name and parallel links, Greek and Hebrew
  const rd = parse(L['verbo-read']), R = obj(rd) ? rd : {}, P = get('prefs'), np = { ...P } as Record<string, unknown>
  for (const [a, k] of Object.entries(SAME)) if (k !== 'fs' && k !== 'font' && k !== 'red' && k !== 'nums' && typeof R[a] === typeof np[k] && np[k] === DEF[k] && R[a] !== np[k] && (ONE[k] ?? [R[a]]).includes(R[a])) { np[k] = R[a]; n++ }
  if (n) put('prefs', np as Prefs)
  // brightness and the theme by time of day (the size of the letters came with settle)
  const D = parse(L['verbo-disp']); if (obj(D) && fresh('disp')) { const { ts: _ts, ...y } = D; put('disp', { ...get('disp'), ...y } as Disp); n++ }
  const M = parse(L['verbo-me']); if (obj(M) && !get('me').name && !get('me').verse) { put('me', M as Me); n++ }
  const Z = parse(L['verbo-remind']); if (obj(Z) && !get('remind').time) { put('remind', Z as Remind); n++ }
  const S = parse(L['verbo-stx']); if (obj(S) && fresh('stx')) { put('stx', { ...get('stx'), ...S } as Stx); n++ }
  const Q = parse(L['verbo-days']); if (Array.isArray(Q) && !get('days').list.length) { const l = Q.filter((q): q is string => typeof q === 'string' && /^\d{4}-\d\d-\d\d$/.test(q)); if (l.length) { put('days', { list: l }); n++ } }
  for (const k of SAMEK) { const v = L['verbo-' + k]; if (typeof v === 'string' && fresh(k)) { small(k, v); n++ } }
  for (const [a, b] of OTHER) { const v = L['verbo-' + a]; if (typeof v === 'string' && fresh(b)) { small(b, v); n++ } }
  // the narrator and focus mode: the live app keeps them apart (verbo-audio, verbo-focus), here they are one choice
  if (fresh('audio') && (L['verbo-audio'] || L['verbo-focus'])) {
    const a = parse(L['verbo-audio']), f = parse(L['verbo-focus']), o: Record<string, unknown> = {}
    if (obj(a) && /^[HSG]$/.test(String(a.nar))) o.nar = a.nar
    if (obj(a) && typeof a.tts === 'string') o.tts = a.tts
    if (obj(f) && typeof f.focus === 'boolean') o.focus = f.focus
    if (Object.keys(o).length) { small('audio', JSON.stringify(o)); n++ }
  }
  // two columns, the lines of word by word, and the width of the split view
  if (fresh('view')) {
    const c = parse(L['verbo-col2']), i = parse(L['verbo-ilx']), w = +(L['verbo-spx'] ?? NaN)
    if (obj(c)) { setView({ col2: c.on === true, ...(typeof c.fs === 'number' ? { c2fs: c.fs } : {}), ...(typeof c.font === 'string' ? { c2font: c.font } : {}) }); n++ }
    if (obj(i)) { setView({ il: { tr: i.t !== false, me: i.m !== false, gr: i.g === true, side: i.side === true } }); n++ }
    if (w >= 28 && w <= 72) { setView({ w: w / 100 }); n++ }
  }
  return n
}
