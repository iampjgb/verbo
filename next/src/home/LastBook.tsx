import { push } from '../lib/nav'
import { useRead } from '../library/last'
import { Ic } from './bits'

// the book that was read last, under Continue reading
export default function LastBook({ className }: { className: string }) {
  const r = useRead()[0]
  return r ? <button type="button" aria-label={`Continue ${r.title}`} onClick={() => push(r.to)} className={className}><Ic n="book" className="text-ok" /><span className="min-w-0 flex-1"><b className="font-semibold">{r.title}</b>{r.sub && <><br /><span className="text-[.8125rem] text-muted">{r.sub}</span></>}</span><Ic n="next" size={16} className="text-muted" /></button> : null
}
