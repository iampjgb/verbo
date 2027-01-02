import { scan } from './refs'

// Tidy gives a note its shape (title, headings, bullets, numbers, checkboxes, quotes) from the marks and the spacing that were typed. Rules only, no internet.
// The rules are the live app's own (tdyPlan, tdyBuild, tdySafe), and tests/tidy.py compares both on thousands of notes.
// plan() reads the note into lines, build() makes the note again. The words never change: safe() compares every letter, link, picture and mark, and stops the change when anything differs
export type Kind = 'h1' | 'h2' | 'h3' | 'p' | 'ul' | 'ol' | 'chk' | 'q' | 'sm' | 'more' | 'blank' | 'keep' | 'open' | 'close'
type Sign = { k: Kind; n: number; raw: string; done?: boolean; ch?: string; tight?: boolean; md?: boolean; t?: string; v?: number; p?: string; up?: boolean; r?: number; a?: number }
export type Line = { k: Kind; sec: boolean; box?: HTMLElement; full?: HTMLElement; node?: HTMLElement; t: string; ind: number; lead: string; m?: Sign | null; ok?: boolean; pre?: string; shown?: string; cap?: boolean; lvl?: number; set?: Kind }
export const NAMES: [Kind, string][] = [['h1', 'Title'], ['h2', 'Heading'], ['p', 'Text'], ['ul', 'Bullet'], ['ol', 'Number'], ['chk', 'Checkbox'], ['q', 'Quote']]
export const kindOf = (x: Line) => x.set ?? x.k

const INLINE = /^(SPAN|B|I|U|S|MARK|STRONG|EM|A|SUP|SUB|CODE|SMALL|DEL|INS|STRIKE|FONT|BR)$/
const spaces = (t: string | null) => (t ?? '').replace(/[\u00a0\u2000-\u200b\u202f\u2060\u3000\ufeff]/g, ' ')
export const toRoman = (n: number) => { let o = ''; for (const [v, c] of [[100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']] as const) while (n >= v) { o += c; n -= v } return o }
const fromRoman = (s: string) => { const V: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100 }, t = s.toLowerCase(); let n = 0; for (let i = 0; i < t.length; i++) { const a = V[t[i]], b = V[t[i + 1]] || 0; if (!a) return 0; n += a < b ? -a : a } return n && toRoman(n) === t ? n : 0 }
const el = (t: string) => document.createElement(t)
const texts = (box: Node) => { const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), l: Text[] = []; for (let t; (t = w.nextNode() as Text | null);) l.push(t); return l }
const inner = (e: HTMLElement, from: HTMLElement) => { while (from.firstChild) e.appendChild(from.firstChild); return e }
const breakIn = (e: HTMLElement) => { e.appendChild(el('br')); return e }

// the first n letters off a line; whatever wraps the rest stays
function cut(box: HTMLElement, n: number) {
  for (const x of texts(box)) { if (n <= 0) break; const k = Math.min(n, x.length); x.nodeValue = x.nodeValue!.slice(k); n -= k; if (!x.length) { let p = x.parentNode as HTMLElement | null; x.remove(); while (p && p !== box && !p.firstChild) { const q: HTMLElement | null = p.parentElement; p.remove(); p = q } } }
}
// a line in two at a letter
function split(box: HTMLElement, at: number): HTMLElement {
  for (const t of texts(box)) { if (at <= t.length) { const r = document.createRange(); r.setStart(t, at); r.setEnd(box, box.childNodes.length); const b = el('div'); b.appendChild(r.extractContents()); return b } at -= t.length }
  return el('div')
}
// a paragraph with line breaks is one line for each
function linesOf(node: HTMLElement): HTMLElement[] {
  let now = el('div'); const out = [now], next = () => { now = el('div'); out.push(now) }
  for (const c of [...node.childNodes]) {
    if (c.nodeName === 'BR') next()
    else if (c instanceof HTMLElement && c.contentEditable !== 'false' && c.querySelector('br') && !c.querySelector('img,figure')) linesOf(c).forEach((f, i) => { if (i) next(); if (f.childNodes.length) now.appendChild(inner(c.cloneNode(false) as HTMLElement, f)) })
    else if (c.nodeType !== 8) now.appendChild(c.cloneNode(true))
  }
  if (out.length > 1 && !out[out.length - 1].childNodes.length) out.pop()
  return out
}
// the mark a line starts with: a box, a bullet, a number or letter, # or >
function sign(t: string): Sign | null {
  let m: RegExpExecArray | null
  if ((m = /^(?:[-*\u2022]\s*)?(\[\s?\]|\[[xX\u2713\u2714]\]|\u2610|\u2611|\u2612)\s*(?=\S)/.exec(t))) return { k: 'chk', n: m[0].length, raw: m[0], done: /[xX\u2713\u2714\u2611\u2612]/.test(m[1]) }
  if ((m = /^([-\u2013\u2014*\u2022\u00b7\u25aa\u25e6\u2023\u25cb\u25cf\u25ba\u27a2\u2713\u2714\u2192\u2043\u2219\u25a0\u25a1])\s+(?=\S)/.exec(t))) return { k: 'ul', n: m[0].length, raw: m[0], ch: m[1] }
  if ((m = /^([-*\u2022\u25cf\u25aa\u25e6])(?=[A-Za-z\u00c0-\u024f"\u201c(])/.exec(t)) && !(m[1] === '*' && t.indexOf('*', 1) > 0)) return { k: 'ul', n: 1, raw: m[0], ch: m[1], tight: true }
  if ((m = /^\(?(\d{1,3})([.)])(?:\s+(?=\S)|(?=[A-Za-z\u00c0-\u024f"\u201c]))/.exec(t)) && !(t[0] === '(' && m[2] === '.')) return { k: 'ol', t: '1', n: m[0].length, raw: m[0], v: +m[1], p: t[0] === '(' ? '(' : m[2] }
  if ((m = /^\(?([ivxlcIVXLC]{1,7}|[A-Za-z])([.)])\s+(?=\S)/.exec(t)) && !(t[0] === '(' && m[2] === '.')) {
    const s = m[1], up = s === s.toUpperCase(); if (!up && s !== s.toLowerCase()) return null
    const r = fromRoman(s), a = s.length === 1 ? s.toLowerCase().charCodeAt(0) - 96 : 0; if (!r && !a) return null
    return { k: 'ol', t: '?', up, r, a, n: m[0].length, raw: m[0], p: t[0] === '(' ? '(' : m[2] }
  }
  if ((m = /^(#{1,4})\s+(?=\S)/.exec(t))) return { k: m[1].length === 1 ? 'h1' : m[1].length === 2 ? 'h2' : 'h3', n: m[0].length, raw: m[0], md: true }
  if ((m = /^>\s+(?=\S)/.exec(t))) return { k: 'q', n: m[0].length, raw: m[0], md: true }
  return null
}
const MON = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|enero|pebrero|marso|abril|mayo|hunyo|hulyo|agosto|setyembre|oktubre|nobyembre|disyembre)[a-z]*\\.?'
const DATE = new RegExp('^(?:(?:mon|tue|wed|thu|fri|sat|sun|lun|mar|miy|huw|biy|sab|lin)[a-z]*,?\\s+)?(?:' + MON + '\\s*\\d{1,2}(?:\\s*,?\\s*\\d{4})?|\\d{1,2}\\s+' + MON + '(?:\\s*,?\\s*\\d{4})?|\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4})(?!\\d)', 'i')
const endsInRef = (t: string) => { const l = scan(t), h = l[l.length - 1]; return !!h && /\d/.test(h.t) && !t.slice(h.i + h.t.length).replace(/^\s*[,(\[]?\s*(?:[A-Z]{2,5}\d?)?\s*[)\].]*\s*$/, '') }
const isQuote = (t: string) => {
  const m = /^["\u201c][^"\u201c\u201d]{8,}["\u201d]\s*(.*)$/.exec(t); if (!m) return false
  const r = m[1].replace(/^[\s\-\u2013\u2014~(]+/, '')
  if (/^(?:[1-3]\s?)?[A-Z\u00c0-\u00de][A-Za-z\u00c0-\u024f]+\.?(?:\s[A-Z][a-z]+)?\s\d{1,3}:\d{1,3}(?:\s?[-\u2013]\s?\d{1,3})?(?:\s?\(?[A-Z]{2,6}\d*\)?)?[).]*$/.test(r)) return true
  return !!r && r.length < 40 && endsInRef(r) && scan(r)[0].i === 0
}
const capitals = (t: string) => { const l = t.replace(/[^A-Za-z\u00c0-\u024f\u1e00-\u1eff]/g, ''); return l.length >= 4 && t.length <= 70 && !/[,;]$/.test(t) && l.replace(/[^A-Z\u00c0-\u00de]/g, '').length / l.length > .92 }
const label = (t: string) => /:$/.test(t) && t.length <= 48 && t.split(/\s+/).length <= 7 && !/[.!?;]\s/.test(t) && !/\b(said|says|say|saying|asked|asks|wrote|writes|replied|answered|told|cried|prayed|sabi|sinabi|wika|sagot|is|are|was|were|that|ay|na)\s*:$/i.test(t) && !/\d:$/.test(t)
const body = (t: string | null | undefined) => spaces(t ?? '').replace(/\s+/g, '')
const parse = (html: string) => { const b = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html').body; b.querySelectorAll('nc-card,.nc-card').forEach(x => x.remove()); return b }

export function plan(html: string, part = false): Line[] {
  const root = parse(html), L: Line[] = [], add = (k: Kind, sec: boolean, x: Partial<Line> = {}) => L.push({ k, sec, t: '', ind: 0, lead: '', ...x })
  const simple = (n: HTMLElement) => /^(P|DIV)$/.test(n.nodeName) && !n.hasAttribute('style') && !n.hasAttribute('data-hint') && !n.hasAttribute('align') && n.getAttribute('contenteditable') !== 'false' && !n.className.trim() && !n.querySelector('.ndt,figure,img,video,audio,table,hr,[contenteditable="false"]:not(span),p,ul,ol,h1,h2,h3,h4,h5,h6,blockquote,section,pre')
  const line = (box: HTMLElement, sec: boolean) => {
    const raw = spaces(box.textContent), lead = /^\s*/.exec(raw)![0], t = raw.trim(); if (!t) return add('blank', sec)
    const ws = /^[\s\u00a0\u2000-\u200b\u202f\u3000\u2060\ufeff]*/.exec(box.textContent!)![0].length; if (ws) cut(box, ws)
    add('p', sec, { box, t, ind: lead.replace(/\t/g, '    ').length, lead })
  }
  const readIn = (P: HTMLElement, sec: boolean) => {
    let loose: HTMLElement | null = null; const flush = () => { if (loose) { const d = loose; loose = null; linesOf(d).forEach(b => line(b, sec)) } }
    for (const n of [...P.childNodes]) {
      if (n.nodeType === 8) continue
      if (n.nodeType === 3 || INLINE.test(n.nodeName)) { if (n.nodeType === 3 && !loose && !spaces(n.nodeValue).trim()) continue; (loose ??= el('div')).appendChild(n.cloneNode(true)); continue }
      flush(); const e = n as HTMLElement
      if (e.nodeName === 'SECTION' && e.classList.contains('ntpl')) { add('open', sec, { node: e.cloneNode(false) as HTMLElement }); readIn(e, true); add('close', sec); continue }
      if (simple(e)) { linesOf(e).forEach(b => line(b, sec)); continue }
      if (e.nodeName === 'DIV' && !e.attributes.length && e.children.length && [...e.childNodes].every(c => c.nodeType === 1 ? /^(P|DIV|UL|OL|H1|H2|H3|BLOCKQUOTE|FIGURE|HR)$/.test(c.nodeName) : !spaces(c.nodeValue).trim())) { readIn(e, sec); continue }
      add('keep', sec, { node: e.cloneNode(true) as HTMLElement })
    }
    flush()
  }
  readIn(root, false)
  // "1) one 2) two" or "• one • two" on one line
  for (let i = 0; i < L.length; i++) {
    const it = L[i]; if (it.k !== 'p') continue
    const t = spaces(it.box!.textContent); let cuts: number[] = [], m: RegExpExecArray | null
    const B = /(^|\s)[\u2022\u25cf\u25aa]\s*(?=\S)/g; while ((m = B.exec(t))) cuts.push(m.index + m[1].length)
    if (cuts.length < 2) { cuts = []; const N = /(^|\s)\(?(\d{1,2})\)\s+(?=\S)/g; let want = 1; while ((m = N.exec(t))) { if (+m[2] !== want) { cuts = []; break } cuts.push(m.index + m[1].length); want++ } if (cuts.length < 2) cuts = [] }
    if (!cuts.length) continue
    const parts: HTMLElement[] = []; for (let k = cuts.length - 1; k >= 0; k--) if (cuts[k] > 0) parts.unshift(split(it.box!, cuts[k]))
    const more = [it.box!, ...parts].filter(b => spaces(b.textContent).trim()).map((b): Line => ({ k: 'p', box: b, t: spaces(b.textContent).trim(), ind: it.ind, sec: it.sec, lead: '' })); L.splice(i, 1, ...more); i += more.length - 1
  }
  const isP = (x?: Line): x is Line => !!x && x.k === 'p', next = (i: number) => { let j = i + 1; while (L[j]?.k === 'blank') j++; return L[j] as Line | undefined }, prev = (i: number) => { let j = i - 1; while (L[j]?.k === 'blank') j--; return L[j] as Line | undefined }
  for (const x of L) if (isP(x)) x.m = sign(x.t)
  // letters and Roman numerals: "C." after "B." is a letter, "II." after "I." a numeral
  const M = L.filter(x => x.m?.k === 'ol').map(x => x.m!), last: Record<string, { rom: boolean; v: number }> = {}
  M.forEach((m, i) => {
    if (m.t !== '?') return; const key = (m.up ? 'U' : 'l') + m.p, pr = last[key], fol = M.slice(i + 1).find(y => y.t === '?' && y.up === m.up && y.p === m.p); let rom: boolean
    if (pr && !pr.rom && m.a === pr.v + 1) rom = false; else if (pr?.rom && m.r === pr.v + 1) rom = true; else if (m.r === 1) rom = !(fol && fol.a === 10 && fol.r !== 2); else if (m.a === 1) rom = false; else rom = !m.a
    m.t = rom ? m.up ? 'I' : 'i' : m.up ? 'A' : 'a'; m.v = rom ? m.r! : m.a!; last[key] = { rom, v: m.v }
  })
  // numbers and letters are a list when they start at the beginning or have a neighbour in order. One "21. December" or "B. Franklin" stays as text
  const near = (i: number, d: number) => { const a = L[i].m!; for (let j = i + d, k = 0; L[j] && k < 40; j += d, k++) { const b = L[j].m; if (/^(keep|open|close)$/.test(L[j].k)) return false; if (b?.k === 'ol' && b.t === a.t && b.p === a.p) return b.v === a.v! + d || (a.t === '1' && b.v === a.v && a.v === 1) } return false }
  L.forEach((x, i) => {
    const m = x.m; if (!m) return
    if (m.k === 'ol') { const first = m.v === 1 && /^[1Ii]$/.test(m.t!); x.ok = near(i, 1) || near(i, -1) || (first && !(m.t === 'I' && /^[a-z]/.test(x.t.slice(m.n))) && !(m.t === 'I' && /^I\.\s/.test(m.raw) && !x.t.slice(m.n).trim())); if (m.t === '1' && m.v! > 0 && DATE.test(x.t) && !(near(i, 1) || near(i, -1))) x.ok = false }
    else if (m.k === 'ul' && (m.tight || /[\u2013\u2014\u2192\u2713\u2714]/.test(m.ch!))) { const same = (y?: Line) => !!y?.m && /^(ul|ol|chk)$/.test(y.m.k); x.ok = same(L[i - 1]) || same(L[i + 1]) }
    else if (m.k === 'ul' && /^[-+]\s+[\d$\u20b1]/.test(x.t)) { const same = (y?: Line) => y?.m?.k === 'ul'; x.ok = same(L[i - 1]) || same(L[i + 1]) }
    else x.ok = true
  })
  // a mark inside a link ("1. John 3:16" read as First John) only counts in a real row of numbers
  L.forEach((x, i) => {
    if (!x.ok || !x.m || x.m.md) return; const t = texts(x.box!)[0], sp = t?.parentElement?.closest<HTMLElement>('span[class]')
    if (sp && x.box!.contains(sp) && t.length > x.m.n - 1) { if (x.m.k === 'ol' && !near(i, 1) && !near(i, -1)) { x.ok = false; return } if (/\b(ref|ent|amb)\b/.test(sp.className)) sp.replaceWith(...sp.childNodes) }
  })
  const shape = (x?: Line) => !!x && ((!!x.ok && !!x.m) || /^(h1|h2|h3|ul|ol|chk|q)$/.test(x.k))
  L.forEach((x, i) => {
    if (!isP(x)) return; const m = x.ok ? x.m! : null, words = m ? x.t.slice(m.n) : x.t
    if (m) { x.k = m.k === 'ol' && m.t === 'I' && words.length <= 90 && !(/[.!?]$/.test(words) && words.split(/\s+/).length > 10) ? 'h2' : m.k; x.pre = m.raw; x.full = x.box!.cloneNode(true) as HTMLElement; cut(x.box!, m.n); return }
    if (isQuote(x.t)) { x.k = 'q'; return }
    if (x.sec) return; const n = next(i), more = !!n && n.k !== 'close', p = prev(i)
    if (capitals(x.t) && more && !(isP(n) && !n.ok && capitals(n.t) && isP(p) && capitals(p.t))) { x.k = 'h2'; x.cap = true; return }
    if (label(x.t) && more && x.ind < 4) x.k = 'h2'
  })
  if (!part) { // the title: the first line, when the rest of the note has some shape
    const f = L.findIndex(x => x.k !== 'blank'), x = L[f] as Line | undefined
    if (x && !x.sec && (x.k === 'p' || (x.k === 'h2' && x.cap)) && !x.m && x.t.length <= 70 && x.t.split(/\s+/).length <= 11 && !(x.k === 'p' && /[.,;:!?]$/.test(x.t)) && !DATE.test(x.t)) {
      const rest = L.slice(f + 1).filter(y => y.k !== 'blank'), gap = L[f + 1]?.k === 'blank', dated = isP(rest[0]) && DATE.test(rest[0].t), h = scan(x.t)[0], only = !!h && h.t.length >= x.t.length - 1
      if (rest.length > 1 && rest.some(shape) && !only && (x.cap || gap || dated || /^(h1|h2)$/.test(rest[0].k))) x.k = 'h1'
    }
    const top = L.slice(0, 6).filter(y => y.k !== 'blank').slice(0, 3); if (top[0]?.k === 'h1') top.slice(1).forEach(y => { if (isP(y) && DATE.test(y.t) && y.t.length <= 64) y.k = 'sm' })
  }
  // how deep each line of a list sits
  let st: { ind: number; kd: string }[] = [], was: Line | null = null
  L.forEach((x, i) => {
    if (x.k === 'blank') return
    if (!/^(ul|ol|chk)$/.test(x.k)) { if (isP(x) && was && L[i - 1] === was && was.sec === x.sec && x.ind >= 2 && x.ind > was.ind && !x.m) { x.k = 'more'; x.lvl = was.lvl; x.ind = was.ind; was = x; return } st = []; was = null; return }
    const m = x.m!, kd = x.k === 'ol' ? 'ol' + m.t + m.p : x.k === 'chk' ? 'chk' : 'ul' + (/[\u25e6\u25cb\u25a1]/.test(m.ch!) ? 'o' : /[\u25aa\u25a0]/.test(m.ch!) ? 's' : ''), first = x.k !== 'ol' || m.v === 1, here = { ind: x.ind, kd }
    while (st.length && x.ind < st[st.length - 1].ind - 1) st.pop()
    const top = st[st.length - 1]
    if (!top || x.ind > top.ind + 1) st.push(here)
    else if (top.kd !== kd) {
      const j = st.findLastIndex(s => s.kd === kd && Math.abs(s.ind - x.ind) <= 1), dotted = () => { for (let q = i + 1; L[q] && /^(ul|ol|more|blank)$/.test(L[q].k); q++) if (L[q].k === 'ul' && L[q].ind <= x.ind + 1) return true; return false }
      if (j >= 0) st = st.slice(0, j + 1); else if (top.kd === 'chk' || kd === 'chk') st[st.length - 1] = here
      else if (first && (/^ol/.test(top.kd) || kd === 'ulo' || kd === 'uls' || (/^ul/.test(top.kd) && /^ol/.test(kd) && dotted()))) st.push(here); else st[st.length - 1] = here
    }
    if (st.length > 6) st.length = 6; x.lvl = st.length - 1; was = x
  })
  return L
}

// pick: every line gets the number of its place, to choose another style for it
export function build(L: Line[], pick = false): HTMLElement {
  const root = el('div'); let box = root, st: { e: HTMLElement; kd: string; n: number; li?: HTMLElement }[] = [], lastLi: HTMLElement | null = null, lastB: string | null = null, gap = false; const boxes: HTMLElement[] = [], empty = (to: HTMLElement) => to.appendChild(breakIn(el('p')))
  const fill = (e: HTMLElement, x: Line, pre?: string) => { x.shown = pre && x.pre ? x.pre : ''; if (pre && !x.pre) e.appendChild(document.createTextNode(pre)); inner(e, (x.shown ? x.full! : x.box!).cloneNode(true) as HTMLElement); if (!e.firstChild) breakIn(e); return e }
  const end = () => { st = []; lastLi = null }
  L.forEach((x, i) => {
    if (x.k === 'open') { end(); const s = x.node!.cloneNode(false) as HTMLElement; box.appendChild(s); boxes.push(box); box = s; lastB = null; gap = false; return }
    if (x.k === 'close') { end(); box = boxes.pop() ?? root; lastB = null; gap = false; return }
    if (x.k === 'blank') { gap = true; if (x.sec && !lastB) empty(box); return }
    if (x.k === 'keep') { end(); if (gap && lastB === 'p') empty(box); box.appendChild(x.node!.cloneNode(true)); lastB = x.node!.nodeName === 'P' && !x.node!.classList.contains('sm') ? 'p' : 'keep'; gap = false; return }
    const k = kindOf(x)
    if (k === 'more' && lastLi) { x.shown = ''; const sub = [...lastLi.childNodes].find(c => /^(UL|OL)$/.test(c.nodeName)) ?? null, t = document.createDocumentFragment(), b = x.box!.cloneNode(true); t.appendChild(el('br')); while (b.firstChild) t.appendChild(b.firstChild); lastLi.insertBefore(t, sub); gap = false; return }
    if (/^(ul|ol|chk)$/.test(k)) {
      const num = x.m?.k === 'ol' ? x.m : null, lvl = Math.max(0, Math.min(x.lvl ?? 0, st.length)), ty = k === 'ol' ? num?.t ?? '1' : '', kd = k + ty, v = k === 'ol' && num ? num.v! : null; if (st.length > lvl + 1) st.length = lvl + 1
      let top = st[lvl] as typeof st[number] | undefined
      if (!top || top.kd !== kd || (v !== null && top.n && v !== top.n + 1 && v === 1 && gap)) { const e = el(k === 'ol' ? 'ol' : 'ul'); if (k === 'chk') e.className = 'chk'; if (ty && ty !== '1') e.setAttribute('type', ty); if (v !== null && v !== 1) e.setAttribute('start', String(v)); (lvl > 0 && st[lvl - 1]?.li || box).appendChild(e); top = { e, kd, n: v !== null ? v - 1 : 0 }; st.length = lvl; st.push(top) }
      const li = el('li'); if (k === 'chk') li.setAttribute('data-done', x.m?.done ? '1' : '0'); if (v !== null && v !== top.n + 1) li.setAttribute('value', String(v)); top.n = v ?? top.n + 1; if (pick) li.setAttribute('data-ti', String(i))
      fill(li, x, x.m && x.pre && x.k !== k && !/^(ul|chk|ol)$/.test(x.k) && !x.m.md && x.m.k !== 'ol' ? x.pre : ''); top.e.appendChild(li); top.li = lastLi = li; lastB = 'list'; gap = false; return
    }
    end(); const txt = k === 'p' || k === 'sm' || k === 'more'; if (gap && txt && lastB === 'p') empty(box)
    const e = el(k === 'q' ? 'blockquote' : txt ? 'p' : k); if (k === 'sm') e.className = 'sm'
    fill(e, x, x.pre && !(x.m?.md && x.k === k) ? x.pre : k === 'p' && x.lead && x.ind >= 4 && x.k === 'p' && !x.m ? x.lead.replace(/\t/g, '    ').replace(/ /g, '\u00a0') : ''); if (pick) e.setAttribute('data-ti', String(i)); box.appendChild(e); lastB = k === 'sm' ? 'keep' : txt ? 'p' : k; gap = false
  })
  if (gap && lastB !== 'p' && lastB !== 'list' && /^(keep|close)$/.test(L.filter(x => x.k !== 'blank').pop()?.k ?? '')) empty(root)
  if (!root.firstChild) empty(root)
  return root
}
// every letter is accounted for: the lines add up to the note, and the result adds up to the lines, less the marks that became real bullets and numbers
export function safe(L: Line[], was: string, now: HTMLElement): boolean {
  const a = parse(was); let read = '', want = '', hid = 0
  for (const x of L) { const t = x.box ? body(x.box.textContent) : x.k === 'keep' ? body(x.node!.textContent) : ''; read += body(x.pre) + t; want += body(x.shown) + t; if (x.pre && !x.shown) hid += body(x.pre).length }
  if (read !== body(a.textContent) || want !== body(now.textContent)) return false
  const size = (r: HTMLElement, q: string) => body([...r.querySelectorAll(q)].map(x => { const up = x.parentElement?.closest(q); return up && r.contains(up) ? '' : x.textContent }).join('')).length
  return ['figure', 'img', 'hr', 'table', 'section', '.ndt', '.blink', '.word', '.topic', 'a', 'video,audio', '[data-file]', '[data-hint]', '[data-open]'].every(q => a.querySelectorAll(q).length === now.querySelectorAll(q).length) && ['mark', 'b,strong', 'i,em', 'u', 's,strike,del'].every(q => { const n = size(a, q), m = size(now, q); return m <= n && m >= n - hid })
}
export const shaped = (L: Line[]) => L.some(x => x.pre || /^(h1|h2|h3|ul|ol|chk|q|sm|more)$/.test(x.k))
// null: it can't be done safely. '': the note already has its shape
export function tidy(html: string): { L: Line[]; was: string } | null | '' {
  try {
    const L = plan(html), b = build(L); if (!safe(L, html, b)) return null
    const bare = (h: string) => { const d = parse(h); for (const x of [...d.children]) if (x.nodeName === 'P' && !body(x.textContent) && !x.querySelector('img,figure')) x.remove(); return d.innerHTML }
    return bare(build(L).innerHTML) === bare(html) ? '' : { L, was: html }
  } catch { return null }
}
// text that is pasted, as lines of a note with their shape; null when it has none, or when it can't be done safely
export function pasted(text: string, blank: boolean): { html: string; plain: string } | null {
  const rows = text.replace(/\r\n?/g, '\n').replace(/\n+$/, '').split('\n'); if ((rows.length < 2 && !/^\s*([-*\u2022]|1[.)]|\[ ?\])\s+\S/.test(rows[0])) || text.length > 400000) return null
  const E = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), plain = rows.map(l => `<p>${E(l.replace(/\s+$/, '').replace(/\t/g, '    ')).replace(/^ +/, m => '\u00a0'.repeat(m.length)) || '<br>'}</p>`).join('')
  try { const L = plan(plain, !blank), b = build(L); return safe(L, plain, b) ? { html: b.innerHTML, plain: shaped(L) ? plain : '' } : null } catch { return null }
}
