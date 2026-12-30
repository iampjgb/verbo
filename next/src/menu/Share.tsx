import { copy } from '../ui/toast'
import { Ic, Lbl, Page, Pill } from './frame'

const URL = 'https://iampjgb.github.io/verbo/v3/', QR = 'M0 0h7v1h-7zM10 0h2v1h-2zM15 0h5v1h-5zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM11 1h1v1h-1zM17 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h3v1h-3zM14 2h1v1h-1zM16 2h1v1h-1zM18 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h2v1h-2zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM13 4h3v1h-3zM17 4h4v1h-4zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM12 5h5v1h-5zM18 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM10 7h4v1h-4zM16 7h1v1h-1zM20 7h1v1h-1zM0 8h1v1h-1zM2 8h5v1h-5zM11 8h2v1h-2zM14 8h1v1h-1zM17 8h1v1h-1zM20 8h1v1h-1zM22 8h5v1h-5zM1 9h1v1h-1zM4 9h1v1h-1zM7 9h2v1h-2zM12 9h1v1h-1zM17 9h8v1h-8zM28 9h1v1h-1zM1 10h2v1h-2zM4 10h3v1h-3zM10 10h1v1h-1zM12 10h1v1h-1zM15 10h3v1h-3zM21 10h2v1h-2zM24 10h1v1h-1zM0 11h4v1h-4zM8 11h2v1h-2zM11 11h2v1h-2zM14 11h1v1h-1zM21 11h2v1h-2zM24 11h2v1h-2zM27 11h1v1h-1zM1 12h2v1h-2zM4 12h1v1h-1zM6 12h4v1h-4zM15 12h5v1h-5zM23 12h1v1h-1zM25 12h2v1h-2zM0 13h1v1h-1zM2 13h1v1h-1zM13 13h2v1h-2zM17 13h8v1h-8zM28 13h1v1h-1zM0 14h7v1h-7zM8 14h2v1h-2zM11 14h1v1h-1zM13 14h3v1h-3zM17 14h1v1h-1zM23 14h4v1h-4zM0 15h3v1h-3zM9 15h1v1h-1zM11 15h1v1h-1zM13 15h1v1h-1zM16 15h1v1h-1zM20 15h1v1h-1zM22 15h2v1h-2zM27 15h1v1h-1zM1 16h4v1h-4zM6 16h1v1h-1zM8 16h3v1h-3zM14 16h4v1h-4zM20 16h1v1h-1zM25 16h2v1h-2zM0 17h1v1h-1zM4 17h1v1h-1zM8 17h4v1h-4zM16 17h1v1h-1zM19 17h6v1h-6zM26 17h1v1h-1zM28 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM4 18h1v1h-1zM6 18h3v1h-3zM11 18h1v1h-1zM15 18h3v1h-3zM20 18h2v1h-2zM23 18h2v1h-2zM26 18h1v1h-1zM0 19h1v1h-1zM2 19h4v1h-4zM8 19h2v1h-2zM12 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM18 19h1v1h-1zM21 19h2v1h-2zM24 19h1v1h-1zM27 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM5 20h2v1h-2zM9 20h4v1h-4zM17 20h1v1h-1zM19 20h6v1h-6zM26 20h3v1h-3zM8 21h1v1h-1zM11 21h4v1h-4zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM10 22h7v1h-7zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h3v1h-3zM13 23h1v1h-1zM16 23h1v1h-1zM19 23h2v1h-2zM24 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h2v1h-2zM14 24h1v1h-1zM17 24h1v1h-1zM20 24h5v1h-5zM26 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h2v1h-2zM11 25h2v1h-2zM16 25h1v1h-1zM19 25h3v1h-3zM25 25h4v1h-4zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM13 26h1v1h-1zM15 26h1v1h-1zM17 26h3v1h-3zM21 26h7v1h-7zM0 27h1v1h-1zM6 27h1v1h-1zM11 27h3v1h-3zM18 27h1v1h-1zM20 27h1v1h-1zM22 27h4v1h-4zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM15 28h1v1h-1zM17 28h1v1h-1zM19 28h1v1h-1zM21 28h2v1h-2zM26 28h1v1h-1z'
const Steps = ({ list }: { list: string[] }) => <ol className="mt-[6px] list-decimal pl-[22px] text-[.90625rem] leading-[1.55] text-ink2">{list.map(t => <li key={t}>{t}</li>)}</ol>
const When = ({ t }: { t: string }) => <p className="mt-[8px] mb-[2px] text-[.8125rem] font-semibold text-muted">{t}</p>
async function send() {
  const text = 'Verbo, a free Bible study app that works offline. Open this link and add it to your Home Screen:'
  if (!navigator.share) return copy(`${text} ${URL}`, 'Link copied')
  try { await navigator.share({ title: 'Verbo', text, url: URL }) } catch { /* closed again */ }
}
export function Share() {
  return <Page title="Share Verbo">
    <section className="flex flex-col items-center gap-[12px] rounded-[16px] bg-surface p-[20px] text-center shadow-1">
      <p className="text-[1.0625rem] font-semibold">Scan to get Verbo</p>
      <div className="rounded-[16px] bg-white p-[14px] leading-[0]"><svg viewBox="-2 -2 33 33" width="232" height="232" role="img" aria-label="QR code for the Verbo link" shapeRendering="crispEdges" className="block h-auto max-w-[60vw]"><path d={QR} fill="#111" /></svg></div>
      <p className="text-[.9375rem] font-semibold [overflow-wrap:anywhere] text-primary">{URL.slice(8, -1)}</p>
      <div className="flex w-full gap-[10px]"><Pill className="flex-1" go={() => copy(URL, 'Link copied')}><Ic n="copy" size={18} zoom />Copy link</Pill><Pill pri className="flex-1" go={send}><Ic n="share" size={18} zoom />Share</Pill></div>
      <p className="text-[.84375rem] leading-[1.45] text-muted">Free, with no sign-up. It works offline once it is installed.</p>
    </section>
    <section><Lbl className="mb-[8px]">How to install</Lbl><div className="rounded-[16px] bg-surface p-[16px] shadow-1">
      <p className="text-[.9375rem] font-semibold">iPhone or iPad</p>
      <When t="iOS 26 and newer" /><Steps list={['Open the link in Safari.', 'Tap the menu button by the address bar, then Share. If you see Share already, tap it.', 'Tap Add to Home Screen. If it is missing, tap View More.', 'Keep Open as Web App on, then tap Add.']} />
      <When t="iOS 18 and older" /><Steps list={['Open the link in Safari.', 'Tap the Share button.', 'Tap Add to Home Screen, then Add.']} />
      <p className="mt-[4px] text-[max(11px,.78125rem)] text-muted">To check yours: Settings, General, About.</p>
      <p className="mt-[12px] text-[.9375rem] font-semibold">Android</p><Steps list={['Open the link in Chrome.', 'Tap Install app, or the menu, then Add to Home screen.']} />
    </div></section>
  </Page>
}
