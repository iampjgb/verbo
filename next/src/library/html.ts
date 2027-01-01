import { peek } from '../lib/nav'
import { carry, refName, scan, scanWords, type Hit, type Prev, type Ref, type Where } from './refs'

export const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Every book passes through here on its way to the page: only the tags and attributes a book needs, no code, nothing from other sites (wkHtml in app.js)
const TAG = /^(?:a|abbr|b|bdi|bdo|big|blockquote|br|button|caption|center|cite|code|col|colgroup|dd|del|dfn|div|dl|dt|em|figcaption|figure|font|h[1-6]|hr|i|img|ins|kbd|li|mark|nav|ol|p|pre|q|rb|rp|rt|rtc|ruby|s|samp|section|small|span|strike|strong|sub|sup|table|tbody|td|tfoot|th|thead|time|tr|tt|u|ul|var|wbr)$/
const AT = /^(?:id|class|lang|dir|title|alt|width|height|start|value|reversed|type|colspan|rowspan|scope|datetime|cite|href|src|data-(?:ref|h|sec|id|full))$/
const okAt = (n: string, v: string) => AT.test(n) && (n !== 'href' || /^(?:https?:\/\/|#|$)/i.test(v)) && (n !== 'src' || /^data:image\/(?:png|jpe?g|gif|webp)[;,]/i.test(v)) && (n !== 'type' || /^(?:button|[1aAiI])$/.test(v))
const DROP = 'script,style,iframe,object,embed,link,meta,base,form,input,textarea,select,option,frame,frameset,noscript,noembed,noframes,template,title,xmp,plaintext,listing,audio,video,source,track,canvas,svg,math'
// a page that isn't shown anywhere: nothing in it loads or runs
export function safe(html: string): HTMLElement {
  const b = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html').body
  b.querySelectorAll(DROP).forEach(x => x.remove())
  b.querySelectorAll('*').forEach(x => {
    if (!TAG.test(x.localName)) return x.replaceWith(...x.childNodes)
    for (const a of [...x.attributes]) if (!okAt(a.name, a.value)) x.removeAttribute(a.name)
    if (x.localName === 'img' && !x.getAttribute('src')) x.remove()
  })
  return b
}

const code = (r: Ref) => [r.b, r.c, r.v ?? '', r.z ?? ''].join('.')
function link(a: HTMLElement, r: Ref) {
  a.className = 'uref'; a.dataset.r = code(r); a.removeAttribute('href'); a.removeAttribute('data-ref')
  a.setAttribute('role', 'button'); a.tabIndex = 0
  const n = refName(r), t = a.textContent ?? ''
  if (t !== n) a.setAttribute('aria-label', `${t}, ${n}`); else a.removeAttribute('aria-label')
}
// Links the Bible references of a page, both those the data marks and those only written in the text. pre: put before each id, so two sections on one page don't mix
export function dress(root: HTMLElement, w: Where, pre = ''): HTMLElement {
  if (pre) root.querySelectorAll('[id]').forEach(x => { x.id = pre + x.id })
  let p: Prev = null, last: Element | null = null
  root.querySelectorAll<HTMLElement>('a.uref[data-ref]').forEach(a => {
    const s = a.previousSibling, near = s?.nodeType === 3 && last && s.previousSibling === last
    const r = carry(near ? p : null, s?.nodeType === 3 ? s.nodeValue ?? '' : '', a.textContent ?? '', a.dataset.ref!)
    if (r.r) link(a, r.r); else a.replaceWith(...a.childNodes)
    last = a; p = r.p
  })
  root.querySelectorAll<HTMLElement>('a.ufn').forEach(a => { a.removeAttribute('href'); a.setAttribute('role', 'button'); a.tabIndex = 0; a.setAttribute('aria-label', 'Note ' + a.textContent) })
  root.querySelectorAll<HTMLElement>('a[data-sec]').forEach(a => { a.removeAttribute('href'); a.className = 'ulink'; a.setAttribute('role', 'button'); a.tabIndex = 0 })
  root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a => { if (/^https?:/i.test(a.getAttribute('href')!)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = 'uext' } else a.removeAttribute('href') })
  root.querySelectorAll<HTMLElement>('.utw').forEach(t => { t.tabIndex = 0; t.setAttribute('role', 'region'); t.setAttribute('aria-label', 'Table') })
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes: Text[] = []
  for (let n; (n = walk.nextNode());) if (n.nodeValue!.length > 3 && !n.parentElement?.closest('a,button,sup,.nolk')) nodes.push(n as Text)
  let pos = 0
  for (const n of nodes) {
    const txt = n.nodeValue!, hits: Hit[] = /\d/.test(txt) ? scan(txt) : []
    if (/\d|[Cc]h/.test(txt) && !(/^\s*chapter \d+\.?\s*$/i.test(txt) && n.parentElement?.closest('h1,h2,h3,h4,h5,h6'))) scanWords(txt, hits, w, pos)
    pos += txt.length
    if (!hits.length) continue
    const f = document.createDocumentFragment()
    let at = 0
    for (const h of hits.sort((a, b) => a.i - b.i)) {
      if (h.i > at) f.append(txt.slice(at, h.i))
      const a = document.createElement('a'); a.textContent = h.t; link(a, h); f.append(a)
      at = h.i + h.t.length
    }
    if (at < txt.length) f.append(txt.slice(at))
    n.replaceWith(f)
  }
  return root
}
export const openRef = (r: Ref) => peek({ kind: 'verse', b: r.b, c: r.c, ...(r.v ? { v: r.v, z: r.z } : { v: 1, chap: true }) })
export function openCode(s: string) { const [b, c, v, z] = s.split('.'); openRef({ b: +b, c: +c, v: v ? +v : undefined, z: z ? +z : undefined }) }
