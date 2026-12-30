import type { Pic } from './db'

// Everything in a person's own book passes through here on its way to the page, however it got on the phone (wkHtml in app.js):
// only the tags and attributes a book needs, no code, nothing from other sites. What comes out is put in the page as it is and never read as text again.
const TAG = /^(?:a|abbr|b|bdi|bdo|big|blockquote|br|button|caption|center|cite|code|col|colgroup|dd|del|dfn|div|dl|dt|em|figcaption|figure|font|h[1-6]|hr|i|img|ins|kbd|li|mark|nav|ol|p|pre|q|rb|rp|rt|rtc|ruby|s|samp|section|small|span|strike|strong|sub|sup|table|tbody|td|tfoot|th|thead|time|tr|tt|u|ul|var|wbr)$/
const MATH = /^(?:math|semantics|mrow|mi|mn|mo|ms|mtext|mspace|mfrac|msqrt|mroot|mstyle|merror|mpadded|mphantom|menclose|mfenced|msub|msup|msubsup|munder|mover|munderover|mmultiscripts|mprescripts|none|mtable|mtr|mtd|mlabeledtr)$/
const AT = /^(?:id|class|lang|dir|title|alt|width|height|start|value|reversed|type|colspan|rowspan|scope|datetime|href|data-(?:h|sec|id|full|pic))$/, MAT = /^(?:display|mathvariant|stretchy|open|close|separators|linethickness|columnalign|rowspan|columnspan|accent|displaystyle|notation|width)$/
const CLASS = /^(?:uctr|urgt|usc|udraw|uico|utbl|utw|utb|ufn|upg|gone)$/
const ok = (n: string, v: string) => AT.test(n) && (n !== 'href' || /^https?:\/\//i.test(v)) && (n !== 'type' || /^(?:button|[1aAiI])$/.test(v)) && (n !== 'class' || CLASS.test(v)) && (!/^data-(?:sec|pic)$/.test(n) || /^\d{1,6}$/.test(v))
const DROP = 'script,style,iframe,object,embed,link,meta,base,form,input,textarea,select,option,frame,frameset,noscript,noembed,noframes,template,title,xmp,plaintext,listing,audio,video,source,track,canvas,svg,annotation,annotation-xml,mglyph,malignmark'
// a style sheet can't tell type="i" from type="I", so the kind of numbering is set on the list itself
const NUMS: Record<string, string> = { 1: 'decimal', a: 'lower-alpha', A: 'upper-alpha', i: 'lower-roman', I: 'upper-roman' }
const HTML = 'http://www.w3.org/1999/xhtml', MML = 'http://www.w3.org/1998/Math/MathML'

export function cleaner(pics: (string | undefined)[]) {
  return (html: string): HTMLElement => {
    const b = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html').body
    b.querySelectorAll(DROP).forEach(x => x.remove())
    b.querySelectorAll('*').forEach(x => {
      const m = x.namespaceURI === MML
      if (!m && x.namespaceURI !== HTML) return x.remove()
      if (!(m ? MATH : TAG).test(x.localName)) return x.replaceWith(...x.childNodes)
      for (const a of [...x.attributes]) if (!(m ? MAT.test(a.name) : ok(a.name, a.value))) x.removeAttribute(a.name)
      if (x.localName === 'ol') { const n = NUMS[x.getAttribute('type') ?? '']; if (n) (x as HTMLElement).style.listStyleType = n }
      if (x.localName === 'img') { const u = pics[+(x.getAttribute('data-pic') ?? -1)]; if (u) (x as HTMLImageElement).src = u; else x.remove() }
    })
    return b
  }
}
// the pictures of the open book as addresses, and a way to let go of them again
export function addresses(pics: Pic[]) {
  const made: string[] = []
  const urls = pics.map(p => { if (typeof p === 'string') return /^data:image\/svg\+xml,/.test(p) ? p : undefined; if (!/^image\/(?:png|jpeg)$/.test(p.type)) return undefined; const u = URL.createObjectURL(p); made.push(u); return u })
  return { urls, free: () => made.forEach(u => URL.revokeObjectURL(u)) }
}
