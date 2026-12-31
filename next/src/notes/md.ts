import type { Note } from './db'
import { doc } from './plain'

const roman = (n: number) => { let o = ''; for (const [v, c] of [[100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']] as const) while (n >= v) { o += c; n -= v } return o }
// A note as Markdown (the live app's nedMd). file: for a file, with the tags and an empty line between parts
export function markdown(n: Note, html: string, file = false): string {
  const inl = (x: Node): string => [...x.childNodes].map(c => { if (c.nodeType === 3) return c.nodeValue ?? ''; if (c.nodeType !== 1) return ''; const t = inl(c), g = c.nodeName; return /^(B|STRONG)$/.test(g) ? `**${t}**` : /^(I|EM)$/.test(g) ? `*${t}*` : /^(S|STRIKE)$/.test(g) ? `~~${t}~~` : g === 'MARK' ? `==${t}==` : g === 'BR' ? c.nextSibling ? ' ' : '' : t }).join('')
  const B = doc(html), out: string[] = [], items = new Set<number>()
  if (n.title) out.push('# ' + n.title, ''); if (n.ref && n.ref !== 'No passage') out.push(`_${n.ref}_`, ''); if (file && n.tags?.length) out.push('Tags: ' + n.tags.join(', '), ''); if (n.quote && !B.querySelector('[data-verse]')) out.push('> ' + n.quote, '')
  const walk = (nodes: Iterable<Node>, depth: number) => { for (const x of nodes) {
    if (x.nodeType !== 1) { const t = (x.nodeValue ?? '').trim(); if (t) out.push(t); continue }
    const b = x as HTMLElement, g = b.nodeName
    if (g === 'FIGURE') { out.push(b.classList.contains('nink') ? '[Handwriting]' : b.classList.contains('ndraw') ? '[Drawing]' : `[${({ img: 'Photo', vid: 'Video', aud: 'Voice note' } as Record<string, string>)[b.dataset.kind ?? ''] ?? 'File'}: ${b.dataset.name ?? ''}]`); continue }
    if (g === 'SECTION') { walk(b.childNodes, depth); continue } if (b.classList.contains('ntpl-h')) continue
    if (g === 'H1') out.push('## ' + inl(b)); else if (g === 'H2') out.push('### ' + inl(b)); else if (g === 'H3') out.push('#### ' + inl(b)); else if (g === 'BLOCKQUOTE') out.push('> ' + inl(b)); else if (g === 'HR') out.push('---')
    else if (g === 'UL' || g === 'OL') {
      let k = +(b.getAttribute('start') || 1); const ty = b.getAttribute('type') || '1', num = (i: number) => ty === '1' ? String(i) : /[aA]/.test(ty) && i > 0 && i < 27 ? String.fromCharCode((ty === 'a' ? 96 : 64) + i) : /[iI]/.test(ty) && i > 0 ? ty === 'i' ? roman(i) : roman(i).toUpperCase() : String(i)
      for (const li of b.childNodes) if (li.nodeName === 'LI') {
        const e = li as HTMLElement; if (e.hasAttribute('value')) k = +e.getAttribute('value')! || k
        const sub = [...e.children].filter(c => /^(UL|OL)$/.test(c.nodeName)), own = e.cloneNode(true) as HTMLElement; own.querySelectorAll('ul,ol').forEach(c => c.remove())
        out.push((file ? '    ' : '  ').repeat(depth) + (b.classList.contains('chk') ? e.dataset.done === '1' ? '- [x] ' : '- [ ] ' : g === 'OL' ? num(k++) + '. ' : '- ') + inl(own).trim()); items.add(out.length - 1); if (sub.length) walk(sub, depth + 1)
      } else if (/^(UL|OL)$/.test(li.nodeName)) walk([li], depth + 1)
    } else { const t = inl(b).trim(); if (t) out.push(t) }
  } }
  walk(B.childNodes, 0)
  return out.map((t, i) => t + (file && i < out.length - 1 && !(items.has(i) && items.has(i + 1)) ? '\n' : '')).join('\n').replace(/\n{3,}/g, '\n\n') + '\n'
}
