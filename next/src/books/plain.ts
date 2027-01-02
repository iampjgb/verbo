import { esc } from '../library/html'
import { bind, pieces, table, type Made, type Par } from './make'
import { Bad, breathe } from './zip'

// Plain text and Markdown become readable books, by the live app's rules (convertText in app.js)
const inline = (t: string) => esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
export async function plainText(text: string, md: boolean, title: string): Promise<Made> {
  const inl = md ? inline : esc, ps: Par[] = []; let buf: string[] = [], list: { t: 'ul' | 'ol'; s: number; li: string[] } | null = null, tbl: string[] = [], heads = false
  const flush = () => {
    if (buf.length) { const t = buf.join(' ').trim(); if (t) ps.push({ html: `<p>${inl(t)}</p>` }); buf = [] }
    if (list) { ps.push({ html: `<${list.t}${list.s > 1 ? ` start="${list.s}"` : ''}>${list.li.map(x => `<li>${inl(x)}</li>`).join('')}</${list.t}>` }); list = null }
    if (tbl.length) { const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(x => ({ h: inl(x.trim().replace(/\\\|/g, '|')) })); ps.push({ html: tbl.length > 1 && /^\s*\|?\s*:?-{2,}/.test(tbl[1]) ? table([cells(tbl[0]), ...tbl.slice(2).map(cells)], 1) : `<p>${tbl.map(inl).join('<br>')}</p>` }); tbl = [] }
  }
  let k = 0
  for (const l of text.replace(/\r\n?/g, '\n').split('\n')) {
    if (!(++k % 200)) await breathe()
    const open = list as { t: 'ul' | 'ol'; s: number; li: string[] } | null; let q: RegExpExecArray | null
    if (!l.trim()) { flush(); continue }
    if (md) {
      if ((q = /^(#{1,6})\s+(.+?)\s*#*$/.exec(l))) { flush(); ps.push({ h: true, l: q[1].length, t: q[2].replace(/[*`]/g, ''), html: inl(q[2]) }); heads = true; continue }
      if (/^\s*\|.*\|\s*$/.test(l)) { if (buf.length || open) flush(); tbl.push(l); continue }
      if ((q = /^\s*(?:([-*+])|(\d{1,4})[.)])\s+(.*)$/.exec(l))) { const t = q[1] ? 'ul' : 'ol'; if (buf.length || tbl.length || (open && open.t !== t)) flush(); list ??= { t, s: q[2] ? +q[2] : 1, li: [] }; list.li.push(q[3]); continue }
      if ((q = /^\s*>\s?(.*)$/.exec(l))) { flush(); if (q[1].trim()) ps.push({ html: `<blockquote><p>${inl(q[1])}</p></blockquote>` }); continue }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { flush(); ps.push({ html: '<hr>' }); continue }
    }
    if (open && /^\s+/.test(l)) { open.li[open.li.length - 1] += ' ' + l.trim(); continue }
    if (open || tbl.length) flush()
    buf.push(l.trim())
  }
  flush()
  const secs = pieces(ps)
  if (!secs.length) throw new Bad('empty')
  const w = bind(title, '', secs)
  if (!heads && w.secs.length === 1) w.secs[0].t = w.toc[0].t = title
  return w
}
