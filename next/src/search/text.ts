// Small text tools the reference reader and the search worker share. Each works exactly as in the live app (named there xEdit, xTrKey, xTrLoose, HEB_SK, xGFold, xSegs, gsLine)
export const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
export const num = (n: number) => n.toLocaleString('en-US')

// how many letters differ (two letters that changed places count as one); 9 when it's more than two for sure
export function edit(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 9
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
  }
  return d[a.length][b.length]
}

// the spelling of a Greek or Hebrew word in English letters: ezer, 'ezer, ēzer and e.zer all read as ezer
export const trKey = (t: string) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '')
// looser: kh, ch and x, ph and f, tz and ts, w and v, y and u, and double letters read the same
export const trLoose = (t: string) => trKey(t).replace(/kh|ch|x/g, 'h').replace(/ph/g, 'f').replace(/tz/g, 'ts').replace(/w/g, 'v').replace(/y/g, 'u').replace(/(.)\1+/g, '$1')
export const hebKey = (t: string) => trLoose(t).replace(/[aeiou']/g, '')

const FIN: Record<string, string> = { '\u05DA': '\u05DB', '\u05DD': '\u05DE', '\u05DF': '\u05E0', '\u05E3': '\u05E4', '\u05E5': '\u05E6', '\u03C2': '\u03C3' }
export const greekKey = (t: string) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05C7]/g, '').toLowerCase().replace(/[\u05DA\u05DD\u05DF\u05E3\u05E5\u03C2]/g, c => FIN[c]).replace(/[^\u0370-\u03ff\u1f00-\u1fff\u05d0-\u05ea]/g, '')

export type Seg = [text: string, hit: 0 | 1]
const NOLET = '(?![a-z\u00C0-\u024F])'
// the words found, cut out of a verse. pre: what was typed may be the start of a word
export function segs(t: string, words: string[], pre: boolean): Seg[] {
  let ws = words.map(w => pre ? esc(w) : w.replace(/[^a-z\u00C0-\u024F]/gi, '')).filter(Boolean)
  if (!ws.length) return [[t, 0]]
  if (ws.length > 1) { const ph = ws.join('\\W+'); if (new RegExp('\\b' + ph, 'i').test(t)) ws = [ph] }
  const rx = new RegExp(pre ? '\\b(?:' + ws.map(w => w.replace(/\\/g, '').length <= 3 ? w + NOLET : w + '[a-z\u00C0-\u024F]*').join('|') + ')' : '\\b(' + ws.join('|') + ')(?:’s|\'s)?\\b', 'gi')
  const out: Seg[] = []
  let at = 0, first = -1, m: RegExpExecArray | null
  while ((m = rx.exec(t))) {
    if (!m[0]) { rx.lastIndex++; continue }
    if (first < 0) first = m.index
    if (m.index > at) out.push([t.slice(at, m.index), 0])
    out.push([m[0], 1]); at = m.index + m[0].length
  }
  if (at < t.length) out.push([t.slice(at), 0])
  if (first > 90 && out.length && !out[0][1]) out[0][0] = '…' + out[0][0].slice(-90)
  return out
}
// one line for a suggestion: it starts at the words searched for; when they stand apart, both show and the middle is skipped
export function line(s: Seg[]): Seg[] {
  const a = s.findIndex(g => g[1]), h1 = s[a][0], low = h1.toLowerCase(), b = s.findIndex((g, i) => i > a && g[1] && g[0].toLowerCase() !== low)
  const join = (x: number, y?: number) => s.slice(x, y).map(g => g[0]).join(''), cut = (t: string, n: number) => t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t
  const pre: Seg[] = a > 0 && join(0, a).trim() ? [['…', 0]] : []
  if (b < 0) return [...pre, [h1, 1], [cut(join(a + 1), 70), 0]]
  const h2 = s[b][0], mid = join(a + 1, b), room = Math.max(6, 29 - h1.length - h2.length)
  return [...pre, [h1, 1], [mid.length <= room ? mid : mid.slice(0, room - 2).replace(/\s+\S*$/, '') + ' … ', 0], [h2, 1], [cut(join(b + 1), 40), 0]]
}

// a year typed as 30 BC, BC 30, 30 BCE, AD 30, A.D. 30 or c. 30 BC; y is counted so that 0 is 1 BC
export function yearOf(q: string): { y: number; label: string } | null {
  const t = q.toLowerCase().replace(/\s+/g, ' ').trim(), era = '(a\\.? ?d\\.?|c\\.? ?e\\.?|b\\.? ?c\\.?(?: ?e\\.?)?)'
  const m = t.match(new RegExp('^(?:(?:c|ca|circa|about|around)\\.? ?)?(?:' + era + ' ?)?(\\d{1,4})(?: ?' + era + ')?$'))
  if (!m || !(m[1] || m[3]) || (m[1] && m[3])) return null
  const n = parseInt(m[2], 10), bc = (m[1] || m[3]).charAt(0) === 'b'
  if (!n || (bc && n > 4100) || (!bc && n > 200)) return null
  return { y: bc ? 1 - n : n, label: bc ? n + ' BC' : 'AD ' + n }
}
