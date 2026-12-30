// What the lists need to know about a note's HTML, without the editor
export function doc(html: string): HTMLElement { const d = new DOMParser().parseFromString('<body></body>', 'text/html'); d.body.innerHTML = html; return d.body }

// The live app's own cleaning (nedClean): nothing in a note may run
export function clean(html: string): string {
  const b = doc(html)
  b.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,input,textarea,select,frame,frameset,noscript,template,animate,set,animateMotion,animateTransform,foreignObject,math').forEach(x => x.remove())
  b.querySelectorAll('*').forEach(x => {
    for (const a of [...x.attributes]) {
      const n = a.name.toLowerCase(), v = a.value.toLowerCase().replace(/[\u0000-\u0020]/g, '')
      if (n.startsWith('on') || n === 'srcdoc' || n === 'srcset' || (/^(href|src|xlink:href|action|formaction)$/.test(n) && /^(javascript|vbscript|data:(?!image\/(png|jpe?g|gif|webp)))/.test(v))) x.removeAttribute(a.name)
    }
    if (x.tagName === 'IMG' && /^(https?:|\/\/)/i.test((x.getAttribute('src') || '').trim())) x.remove()
  })
  return b.innerHTML
}

// the plain words of a note, one line for each block, as the live app keeps them for its lists and Search (nedText)
export function text(html: string): string {
  const out: string[] = []
  doc(html).querySelectorAll('h1,h2,h3,p,li,blockquote,div').forEach(b => {
    if (b.closest('.ntpl-h')) return
    const s = b.cloneNode(true) as Element
    if (b.nodeName === 'LI') s.querySelectorAll('ul,ol').forEach(x => x.remove())
    if (s.querySelector('p,li,h1,h2,h3,blockquote,div')) return
    s.querySelectorAll('br').forEach(x => x.replaceWith(' '))
    const t = (s.textContent || '').trim(); if (t) out.push(t)
  })
  return out.join('\n')
}
