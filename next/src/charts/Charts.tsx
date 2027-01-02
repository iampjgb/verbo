import type { Go } from '../App'
import { Page } from '../library/parts'
import { back as home, push } from '../lib/nav'
import type { PageProps } from '../library/more'
import { bookAt } from './harmony'
import Event from './Event'
import { MoneyPage, TermPage } from './Money'
import Parallel from './Parallel'

// library/charts, charts/parallel[/ot], charts/event/<id>[/<book>/<chapter>/<verse>], charts/money[/<c|w|l|v>[:<coin or measure>]]
export const reader = (go: Go) => (b: string, c: number, v: number) => go({ b: bookAt(b), c, v }, true)
export default function Charts({ path, go, back }: PageProps) {
  const [a, b, ...r] = path.split('/'), up = (to: string) => () => home('library/' + to)
  if (a === 'parallel') return <Parallel ot={b === 'ot'} go={go} back={up('charts')} />
  if (a === 'event' && /^o?\d{1,3}$/.test(b ?? '')) { const n = r.map(Number); return <Event key={b} id={b} at={n.length === 3 && n.every(x => Number.isInteger(x) && x >= 0) && n[0] < 66 ? { b: n[0], c: n[1], v: n[2] } : null} go={go} back={up('charts/parallel' + (b[0] === 'o' ? '/ot' : ''))} /> }
  if (a === 'money') return /^[cwlv]:\w+$/.test(b ?? '') ? <TermPage key={b} id={b} back={up('charts/money')} /> : <MoneyPage kind={/^[cwlv]$/.test(b ?? '') ? b : ''} back={up('charts')} />
  const card = (t: string, s: string, to: string) => <button type="button" className="flex w-full flex-col gap-[8px] rounded-[14px] border border-line bg-surface px-[14px] py-[12px] active:opacity-70" onClick={() => push('library/charts/' + to)}><span className="text-[.9375rem] font-semibold">{t}</span><span className="text-[.875rem] leading-[1.45] text-muted">{s}</span></button>
  return (
    <Page id="charts" title="Study charts" back={back} gap="gap-[16px]">
      {card('Parallel stories', 'The life of Jesus in all four Gospels, and Old Testament stories told more than once, seen together.', 'parallel')}
      {card('Money and measures', 'Bible money and weights in pesos or your own money, and cubits, ephahs and more in metres and litres, with every verse that names them.', 'money')}
    </Page>
  )
}
