import lists from './lists.json'
import type { Note, Prefs, Tpl } from './db'
import { isDev } from './db'
import { doc } from './plain'
import { scan } from './refs'

// Templates, as the live app writes them: a section with a label, the headings and the hints. The rules for changing one are the live app's own (nedApplyTpl, nedTplCarry, nedTplStrip)
export type T = { id: string; ab: string; g: string; name: string; desc: string; html: string; show?: string; mine?: boolean }
export const esc = (t: unknown) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const longDate = (x: number) => { const d = new Date(x); return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` }
export const dateChip = (x: number) => `<span class="ndt nolk" contenteditable="false">${longDate(x)}</span>`

export function own(parts: Tpl['parts']): string {
  const out: string[] = []
  for (const p of parts) {
    if (!p || typeof p !== 'object') continue
    const h = p.sub ? 'h3' : 'h2', head = p.title ? `<${h}>${esc(p.title)}</${h}>` : '', hint = ` data-hint="${esc(p.hint)}"`
    if (p.t === 'h') out.push(`<${h}>${esc(p.title || 'Section')}</${h}><p${hint}><br></p>`)
    else if (p.t === 'field') out.push(`<p><b>${esc(p.title || 'Field')}:</b> </p>`)
    else if (p.t === 'verse') out.push(`<p><b>${esc(p.title || 'Passage')}:</b> {verse}</p>`)
    else if (p.t === 'date') out.push(`<p><b>${esc(p.title || 'Date')}:</b> {date}</p>`)
    else if (p.t === 'ul' || p.t === 'ol' || p.t === 'chk') { const n = Math.max(1, Math.min(10, Number(p.n) || 1)), l = p.t === 'ol' ? 'ol' : 'ul'; out.push(`${head}<${l}${p.t === 'chk' ? ' class="chk"' : ''}>${`<li${p.t === 'chk' ? ' data-done="0"' : ''}${hint}><br></li>`.repeat(n)}</${l}>`) }
    else if (p.t === 'draw') out.push(head + '<figure class="ndraw ndraw-empty" contenteditable="false"><span class="ndraw-tap">Tap to draw</span></figure>')
    else if (p.t === 'hr') out.push('<hr>')
  }
  return out.join('') || '<p><br></p>'
}
export const all = (mine: Tpl[]): T[] => [...lists.tpls as T[], ...mine.map(u => ({ id: u.id, ab: (u.name || 'My').slice(0, 2), g: 'mine', name: u.name || 'Untitled template', desc: u.parts.filter(p => p?.title && !p.sub).map(p => p.title).slice(0, 4).join(' · ') || 'Your template', html: own(u.parts), show: u.show || 'both', mine: true }))]
export type Part = Tpl['parts'][number]
// a template made from another one, or from a note (ntbFromHtml)
export function partsOf(html: string): Part[] {
  const d = doc(html), out: Part[] = [], T = (x: Element) => (x.textContent ?? '').trim(); let last: Part | null = null, listed = false
  for (const c of [...d.children].flatMap(c => c.nodeName === 'SECTION' ? [...c.children].filter(k => !k.classList.contains('ntpl-h')) : [c])) {
    const n = c.nodeName
    if (/^H[1-3]$/.test(n)) { last = { t: 'h', title: T(c), hint: '', sub: n === 'H3' }; listed = false; out.push(last); continue }
    if (n === 'P') {
      const b = c.firstElementChild, w = b?.textContent ?? ''
      if (b?.nodeName === 'B' && c.firstChild === b && /:\s*$/.test(w)) { const k = w.replace(/:\s*$/, ''), v = (c.textContent ?? '').slice(w.length).trim(); out.push({ t: /\{verse\}/.test(v) || (/passage|verse|text|scripture/i.test(k) && v) ? 'verse' : /\{date\}/.test(v) || /^date|started/i.test(k) ? 'date' : 'field', title: k }); last = null }
      else if (last?.t === 'h' && !last.hint) last.hint = c.getAttribute('data-hint') ?? ''
      continue
    }
    if (n === 'UL' || n === 'OL') {
      const p: Part = { t: c.classList.contains('chk') ? 'chk' : n === 'OL' ? 'ol' : 'ul', title: '', hint: c.querySelector('li')?.getAttribute('data-hint') ?? '', n: [...c.children].filter(x => x.nodeName === 'LI').length || 1 }
      if (last?.t === 'h' && !last.hint && !listed) { p.title = last.title; p.sub = last.sub; out.pop() } // the heading of the list is its title
      out.push(p); last = null; continue
    }
    if (n === 'FIGURE' && c.classList.contains('ndraw')) { out.push({ t: 'draw', title: '' }); last = null; continue }
    if (n === 'HR') { out.push({ t: 'hr' }); last = null; continue }
    if (n === 'BLOCKQUOTE' && last?.t === 'h' && !last.hint) last.hint = c.getAttribute('data-hint') ?? ''
  }
  return out
}
// what a new note starts with
export const starts = (p: Prefs | null, work: boolean): string => String((work ? p?.defBook ?? 'b:read' : p?.defBible) ?? 'b:blank')
export const pins = (p: Prefs | null) => p?.pins ?? ['b:soap', 'b:ind']
export const hidden = (p: Prefs | null) => p?.hidden ?? []
// the template a new devotion starts with: the first favorite
export const first = (mine: Tpl[], p: Prefs | null): T => { const l = all(mine); return pins(p).filter(id => !hidden(p).includes(id)).map(id => l.find(t => t.id === id && (!t.mine || t.show !== 'books'))).find(t => !!t) ?? l[0] }

// a reference that comes in with a template is a link from the start
const linked = (t: string) => { let o = '', at = 0; for (const h of scan(t)) if (h.i >= at) { o += esc(t.slice(at, h.i)) + `<span class="ref" data-r="${esc(h.q)}">${esc(h.t)}</span>`; at = h.i + h.t.length } return o + esc(t.slice(at)) }
export function fill(html: string, e: Note, reading: string): string {
  if (e.quote && isDev(e)) html = html.replace(/<p><b>[^<]*:<\/b> \{verse\}<\/p>/g, '').replace(/\{verse\}<\/p>/g, '<br></p>')
  const verse = e.quote ? e.quote + (e.ref ? ` (${e.ref})` : '') : e.ref && e.ref !== 'No passage' ? e.ref : ''
  const v: Record<string, string> = { date: dateChip(e.date || e.createdAt || Date.now()), reading: linked(reading.trim()), verse: linked(verse), book: esc(e.work ? e.book ?? '' : ''), section: esc(e.work ? (e.ref || '').split(' · ').slice(1).join(' · ') : '') }
  return html.replace(/\{(date|reading|verse|book|section)\}/g, (_, k: string) => v[k])
}

const flat = (t: string | null) => (t ?? '').replace(/\s+/g, ' ').trim()
const inner = (s: Element) => { const c = s.cloneNode(true) as Element; c.querySelectorAll('.ntpl-h').forEach(x => x.remove()); return flat(c.textContent) }
const secs = (el: Element) => [...el.querySelectorAll('section.ntpl')]
const touched = (s: Element) => !!s.querySelector('li[data-done="1"],figure:not(.ndraw-empty),img,mark') || (s.getAttribute('data-base') == null ? !!inner(s) : inner(s) !== s.getAttribute('data-base'))
export const has = (html: string) => /<section\b[^>]*\bntpl\b/.test(html)
// nothing written yet: only a template's own words
export function unwritten(html: string): boolean {
  const el = doc(html); if (secs(el).some(touched)) return false
  const c = el.cloneNode(true) as Element; c.querySelectorAll('section.ntpl,nc-card,blockquote').forEach(x => x.remove())
  return !flat(c.textContent) && !el.querySelector('figure:not(.ndraw-empty),li[data-done="1"]')
}

export function apply(html: string, t: T, e: Note, reading: string, list: T[]): { html: string; say: string } {
  const el = doc(html), S = secs(el), old = S.filter(touched); let say = ''
  for (const x of S) if (!old.includes(x)) { const n = x.nextElementSibling; x.remove(); if (n?.nodeName === 'P' && !flat(n.textContent) && !n.querySelector('img,figure,.ndt')) { const m = n.nextElementSibling; if (!m || m.nodeName === 'SECTION') n.remove() } }
  const out = el.cloneNode(true) as Element; secs(out).forEach(x => x.remove())
  const beside = !!flat(out.textContent) || !!out.querySelector('figure,img,hr,li[data-done="1"]')
  if (t.id !== 'b:blank') {
    const s = document.createElement('section'); s.className = 'ntpl'; s.setAttribute('data-tpl', t.id)
    s.innerHTML = `<div class="ntpl-h" contenteditable="false"><span class="ntpl-hn">${esc(t.name)}</span></div>` + fill(t.html, e, reading)
    s.setAttribute('data-base', inner(s))
    const src = old[old.length - 1]
    if (src) { const left = carry(src, s, list.find(x => x.id === src.getAttribute('data-tpl'))); src.replaceWith(s); say = `Your writing moved into ${t.name}.${left.length ? ` Kept at the end: ${left.join(', ')}.` : ''}` }
    else if (beside) { el.append(s); say = `${t.name} added below your text.` } else { el.innerHTML = ''; el.append(s) }
    if (!s.nextElementSibling) { const p = document.createElement('p'); p.innerHTML = '<br>'; el.append(p) }
  } else if (old.length) say = 'Your writing stays. Use the template button to remove the headings.'
  if (!el.firstChild) el.innerHTML = '<p><br></p>'
  el.querySelectorAll('section.ntpl [data-hint]').forEach(h => { if (flat(h.textContent)) h.removeAttribute('data-hint') })
  return { html: el.innerHTML, say }
}

const GR = [['scripture', 'passage', 'text', 'highlight', 'verse'], ['observation', 'light', 'read'], ['interpretation', 'explain', 'meaning', 'reflect'], ['application', 'apply', 'arrow', 'obey'], ['prayer', 'respond', 'response'], ['summary', 'retell', 'the story', 'main event or idea'], ['context', 'setting'], ['cross references', 'key verses', 'scripture links', 'other uses']]
const key = (t: string | null) => (t ?? '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim()
const grp = (k: string) => GR.findIndex(g => g.includes(k)), head = (c: Element) => /^H[1-3]$/.test(c.nodeName)
const label = (c: Element): string | null => { const b = c.firstElementChild; return c.nodeName === 'P' && b?.nodeName === 'B' && c.firstChild === b && /:\s*$/.test(b.textContent ?? '') ? b.textContent!.replace(/:\s*$/, '') : null }
// what was written moves under the heading that means the same; anything without a place stays at the end with its own heading
function carry(src: Element, dst: Element, from?: T): string[] {
  const d = doc(from?.html ?? ''), heads = new Set([...d.querySelectorAll('h1,h2,h3')].map(x => flat(x.textContent))), labels = new Set([...d.querySelectorAll('p')].map(label))
  type Part = { key: string; label: string; head?: Element; nodes: Element[]; parent?: string; field?: boolean; mine?: boolean }
  const parts: Part[] = []; let cur: Part | null = null, h2 = ''
  for (const c of [...src.children]) {
    if (c.classList.contains('ntpl-h')) continue
    if (head(c)) { if (c.nodeName !== 'H3') h2 = key(c.textContent); cur = { key: key(c.textContent), label: flat(c.textContent), head: c, mine: !heads.has(flat(c.textContent)) && !!flat(c.textContent), nodes: [], parent: c.nodeName === 'H3' ? h2 : '' }; parts.push(cur); continue }
    const f = label(c); if (f != null) { if (!labels.has(f) || flat((c.textContent ?? '').slice(c.firstElementChild!.textContent!.length))) parts.push({ key: key(f), label: f, field: true, mine: !labels.has(f), nodes: [c] }); cur = null; continue }
    if (!flat(c.textContent) && !c.matches('hr,figure:not(.ndraw-empty)') && !c.querySelector('img,hr,figure,li[data-done="1"]')) continue
    if (c.matches('.ndraw-empty')) continue
    if (!cur) { cur = { key: '', label: '', nodes: [] }; parts.push(cur) }
    cur.nodes.push(c)
  }
  const to = [...dst.children].flatMap(c => head(c) ? [{ key: key(c.textContent), el: c, field: false }] : label(c) != null ? [{ key: key(label(c)), el: c, field: true }] : []), used = new Set<unknown>(), left: Part[] = []
  for (const p of parts) {
    if (!p.nodes.length && !p.mine) continue
    if (p.mine) { left.push(p); continue } // a heading or a label the person wrote
    const free = to.filter(t => !used.has(t)), g = grp(p.key)
    let t = (p.key && free.find(x => x.key === p.key)) || (g >= 0 && free.find(x => grp(x.key) === g)) || null
    if (t?.field && !p.field && p.nodes.some(n => n.nodeName !== 'P')) t = null // a list or a picture doesn't fit in one line: it stays whole
    if (!t) { left.push(p); continue }
    used.add(t)
    const rest = (n: Element) => { const l = [...n.childNodes]; return p.field ? l.slice(1) : l } // with its links and formatting
    if (t.field) { while (t.el.lastChild && t.el.lastChild !== t.el.firstChild) t.el.lastChild.remove(); if (!p.field) t.el.append(' '); p.nodes.forEach((n, i) => { if (i) t.el.append(' '); t.el.append(...rest(n)) }); continue }
    let n = t.el.nextElementSibling; while (n && !head(n) && label(n) == null && (n.hasAttribute('data-hint') || !flat(n.textContent))) { const x = n.nextElementSibling; n.remove(); n = x }
    let at: Element = t.el
    for (const x of p.field ? [(() => { const q = document.createElement('p'); q.append(...rest(p.nodes[0])); const a = q.firstChild; if (a?.nodeType === 3) a.nodeValue = a.nodeValue!.replace(/^\s+/, ''); return q })()] : p.nodes) { at.after(x); at = x }
  }
  const kept: string[] = []
  for (const p of left) {
    let home: Element | null = null
    if (p.parent) { const g = grp(p.parent), t = to.find(x => !x.field && x.el.nodeName === 'H2' && (x.key === p.parent || (g >= 0 && grp(x.key) === g))); if (t) { home = t.el; for (let n = t.el.nextElementSibling; n && n.nodeName !== 'H2'; n = n.nextElementSibling) home = n } }
    const add = p.field ? p.nodes : [...(p.head ? [p.head] : []), ...p.nodes]
    if (home) for (const x of add) { home.after(x); home = x } else { dst.append(...add); kept.push(p.label || 'your other notes') }
  }
  return kept
}

// takes the template out: its headings only, or all of it
export function strip(html: string, keep: boolean, list: T[]): { html: string; names: string } {
  const el = doc(html), S = secs(el), names = S.map(x => x.querySelector('.ntpl-hn')?.textContent || 'Template').join(', ')
  for (const s of S) {
    if (keep) {
      const def = list.find(x => x.id === s.getAttribute('data-tpl')), d = doc(def?.html ?? ''), heads = [...d.querySelectorAll('h1,h2,h3')].map(x => flat(x.textContent)), labels = [...d.querySelectorAll('p')].filter(x => x.querySelector('b')).map(x => flat(x.textContent).replace(/\s*\{\w+\}$/, ''))
      s.querySelectorAll('.ntpl-h,.ndraw-empty').forEach(x => x.remove())
      s.querySelectorAll('h1,h2,h3').forEach(x => { if (heads.includes(flat(x.textContent)) || !flat(x.textContent)) x.remove() }) // a heading that isn't the template's may be the person's own
      s.querySelectorAll('p,li').forEach(x => { if (!x.querySelector('img,figure') && !(x.getAttribute('data-done') === '1') && (!flat(x.textContent) || labels.includes(flat(x.textContent)))) x.remove() })
      s.querySelectorAll('ul,ol,blockquote').forEach(x => { if (!flat(x.textContent) && !x.querySelector('li,img,figure')) x.remove() })
      s.querySelectorAll('[data-hint]').forEach(x => x.removeAttribute('data-hint'))
      s.before(...s.childNodes)
    }
    s.remove()
  }
  if (!el.firstElementChild || (!flat(el.textContent) && !el.querySelector('ul,ol,hr,img,figure'))) el.innerHTML = '<p><br></p>'
  return { html: el.innerHTML, names }
}
