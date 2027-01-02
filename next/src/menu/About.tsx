import { useState, type ReactNode } from 'react'
import sources from '../gen/sources.json'
import { V3 } from '../lib/data'
import { menu } from '../lib/nav'
import { toast } from '../ui/toast'
import { apply, day, look, named, useUpdate } from '../updates'
import { Lbl, Low, Page, Pill } from './frame'
import type { On } from './Menu'

const CARD = 'flex-none rounded-[16px] bg-surface shadow-1', TX = 'text-[.90625rem] leading-[1.5] text-ink2', LINK = 'inline-flex min-h-[44px] items-center text-[.875rem] leading-[1.3] font-semibold text-primary underline underline-offset-[3px]', BTN = 'min-h-[44px] px-[6px] text-center text-[.9375rem] font-semibold text-primary active:opacity-70'
const List = ({ items }: { items: string[] }) => <ul className="mt-[2px] list-disc pl-[18px] text-[.875rem] leading-[1.45]">{items.map((t, i) => <li key={i} className="my-[2px]">{t}</li>)}</ul>
const Fold = ({ children, head }: { children: ReactNode; head: ReactNode }) => <details className="group"><summary className="flex min-h-[50px] cursor-pointer list-none items-center gap-[8px] py-[3px] [&::-webkit-details-marker]:hidden">{head}<span aria-hidden="true" className="h-[9px] w-[9px] flex-none opacity-45 before:block before:h-[9px] before:w-[9px] before:[transform:rotate(45deg)] before:[border-width:0_2px_2px_0] before:[border-style:solid] before:content-[''] group-open:before:[transform:rotate(225deg)]" /></summary>{children}</details>
type Source = { g: string; name: string; what: string; lic: string; note?: string; text?: string }
const url = (l: string) => { const m = /^CC (BY(?:-SA)?) ([\d.]+)/.exec(l); return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : l === 'ODbL' ? 'https://opendatacommons.org/licenses/odbl/1-0/' : l === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://www.apache.org/licenses/LICENSE-2.0' }
let licence: { t: string; l: string[] } | null = null
async function read(x: Source) {
  const [f, part] = x.text!.split('#')
  try { const r = await fetch(new URL(f, V3)); if (!r.ok) throw 0; let t = await r.text(); if (part) t = (t.split(/^=== /m).find(p => p.startsWith(part + '\n')) ?? '').slice(part.length); licence = { t: part || x.name, l: t.split(/\n\s*\n/).map(p => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean) }; menu('about/licence') } catch { toast('Couldn’t open the licence. Try again with internet.') }
}
export const AboutLow = ({ close }: On) => <Low name={licence?.t ?? 'Licence'} close={close} low body="flex flex-col gap-[12px] px-[20px] pb-[calc(22px+env(safe-area-inset-bottom))]">{(licence?.l ?? []).map((t, i) => <p key={i} className="text-[.9375rem] leading-[1.55] text-ink2">{t}</p>)}</Low>

export default function About() {
  const s = useUpdate(), me = s.list.find(w => w.v === s.run), w = s.list[0]
  return <Page title="About and sources">
    <section className={`${CARD} flex flex-col gap-[12px] p-[16px]`}>
      <div className="flex flex-wrap items-baseline gap-[8px]"><p className="text-[1.125rem] font-bold">Verbo</p><p data-own className="mt-[2px] text-[.875rem] text-muted">{named(s.run)}{me?.date && ` · ${day(me.date)}`}{!s.ready && ' · up to date'}</p></div>
      <p className={TX}>A Bible study app that works without internet.</p>
      {s.ready && <><p className="text-[.875rem] font-semibold text-primary">A new version is ready.</p><Pill pri go={apply} disabled={s.working} aria-busy={s.working} className="self-start">{s.working ? 'Updating…' : 'Update now'}</Pill></>}
      <div className="flex gap-[8px]">{!s.ready && <Pill className="flex-1 px-[8px]! text-[.875rem]! whitespace-nowrap" go={() => void look(true)} disabled={s.busy} aria-busy={s.busy}>{s.busy ? 'Checking…' : 'Check for updates'}</Pill>}<Pill className="flex-1 px-[8px]! text-[.875rem]! whitespace-nowrap" go={() => menu('share')}>Share Verbo</Pill><Pill className="flex-1 px-[8px]! text-[.875rem]! whitespace-nowrap" go={() => menu('privacy')}>Privacy</Pill></div>
    </section>
    {w && <section className={`${CARD} px-[14px]`}><Fold head={<span className="min-w-0 flex-1"><span className="block text-[max(11px,.71875rem)] leading-[1.35] text-muted">What’s new</span><b data-own className="block text-[.875rem] leading-[1.3] font-bold">{w.title}</b></span>}><p data-own className="mb-[10px] text-[.8125rem] text-muted">{[named(w.v), day(w.date)].filter(Boolean).join(' · ')}</p><div className="mb-[10px]"><List items={w.items} /></div></Fold><button type="button" onClick={() => menu('updates')} className={`${BTN} block w-full px-0! text-left!`}>All updates</button></section>}
    <p className="text-[.875rem] leading-[1.45] text-muted">Tap a source to see what Verbo uses and its licence. Verbo’s adapted versions of works under CC BY-SA are shared under the same licence.</p>
    {([['b', 'Bible text and audio'], ['t', 'Study tools'], ['c', 'Commentaries'], ['f', 'Fonts']] as const).map(([g, t]) => <section key={g} className="flex-none"><Lbl className="mb-[8px]">{t}</Lbl><div className={`${CARD} px-[14px]`}>{(sources as Source[]).filter(x => x.g === g).map(x => {
      const l = x.lic.match(/CC BY(?:-SA)? [\d.]+|CC0|ODbL|Apache 2\.0/g) ?? []
      return <Fold key={x.name} head={<><span className="min-w-0 flex-1"><b className="block text-[.875rem] leading-[1.3] font-bold">{x.name}</b>{x.note && <span className="block text-[max(11px,.71875rem)] leading-[1.35] text-muted">{x.note}</span>}</span><span className="flex-none rounded-[8px] bg-ok-tint px-[8px] py-[3px] text-[max(11px,.71875rem)] font-semibold whitespace-nowrap text-ok">{x.lic}</span></>}>
        <p className="mb-[10px] text-[.8125rem] leading-[1.4] text-muted">{x.what}</p>{(l.length > 0 || x.text) && <p className="mt-[-8px] mb-[4px] flex flex-wrap gap-x-[18px]">{l.map(k => <a key={k} href={url(k)} target="_blank" rel="noopener" aria-label={`Read the ${k} licence, opens the web`} className={LINK}>{k} licence</a>)}{x.text && <button type="button" onClick={() => void read(x)} className={LINK}>Read the licence</button>}</p>}</Fold> })}</div></section>)}
  </Page>
}

export function Updates() {
  const s = useUpdate(), [open, setOpen] = useState<Record<string, true>>({})
  return <Page title="All updates">{s.list.map(w => { const all = open[w.v] || w.items.length <= 2, more = w.items.length - 2; return <section key={w.v} className={`${CARD} flex flex-col gap-[2px] px-[16px] py-[14px]`}><p className="text-[.8125rem] text-muted">{[named(w.v), day(w.date)].filter(Boolean).join(' · ')}{w.v === s.run && <span className="ml-[8px] rounded-[8px] bg-tint px-[7px] py-[2px] text-[max(11px,.71875rem)] font-semibold text-primary">This copy</span>}</p><h3 className="mt-[2px] text-[.9375rem] leading-[1.35] font-semibold">{w.title}</h3><List items={all ? w.items : w.items.slice(0, 2)} />{!all && <button type="button" aria-label={`Show ${more} more changes in ${named(w.v)}`} onClick={() => setOpen({ ...open, [w.v]: true })} className={`${BTN} self-start`}>Show {more} more</button>}</section> })}</Page>
}

const PRIVACY: [string, string[]][] = [
  ['In short', ['Verbo has no accounts, no adverts and no tracking. What you write and mark stays on your phone unless you share it or save a backup.']],
  ['What stays on your phone', ['Your notes, devotions, photos, recordings, drawings and Margin Bible marks, and pictures you put behind the verse of the day.', 'Your highlights, bookmarks, memory verses, folders, reading days, last page and recent searches.', 'Books, videos and files you add. They are opened on your phone and are not uploaded.']],
  ['When Verbo uses the internet', ['To get the app, its updates, and Bible texts, commentaries, maps and pictures. These come from GitHub Pages. Like any website, GitHub can see your internet address and which files your phone asks for, such as a Bible book. It does not get your notes or searches.', 'To play the recorded Bible. The sound comes from openbible.com, which can see your internet address and the chapter you play. A chapter you save for offline comes from the Internet Archive (archive.org), which can see the same, or from openbible.com. It then plays without internet.', 'To show and play videos you add by link. YouTube videos, their titles and their pictures come from YouTube, which can see your internet address and what you watch. For other links, that website can see the same. If you add no links, Verbo never contacts YouTube.', 'When you tap a link that leaves Verbo, such as Open in Google Maps or a picture’s source. That website’s own privacy rules then apply.']],
  ['Permissions', ['Microphone: only when you tap to record. A recording in a note stays in that note. A recording of a memory verse is never saved: it is gone when you move on.', 'Photos and files: only the ones you choose.', 'Face ID or fingerprint: your phone does the check and only tells Verbo yes or no. Verbo never sees your face or fingerprint. The app lock hides Verbo’s screen. It doesn’t encrypt the notes kept on this phone, so keep the phone’s own passcode on too.']],
  ['Backups and sharing', ['A backup is one file that you save or send yourself. It holds your notes, your files and your settings. Lock it with a password if other people could open the file. Without one, anyone with the file can read it.', 'Verbo has no copy. If you lose both the password and the recovery key, nobody can open that backup.']],
  ['Deleting your data', ['You can delete any note, highlight, bookmark or file inside Verbo. Deleted notes stay in Recently deleted for 30 days, unless you remove them sooner.', 'To erase everything, open Offline and backup and tap Erase Verbo from this phone. Save a backup first if you want one. What an older Verbo keeps in the same browser is not touched. Then you can delete Verbo from your Home Screen.']],
]
export const Privacy = () => <Page title="Privacy">{PRIVACY.map(([t, l]) => <section key={t} className={`${CARD} flex flex-col gap-[8px] p-[16px]`}><h3 className="text-[1rem] leading-[1.35] font-semibold">{t}</h3>{l.map(x => <p key={x} className={TX}>{x}</p>)}</section>)}<p className="mx-[4px] mb-[24px] text-[.8125rem] text-muted">Updated 28 December 2026. Changes to this page are listed in What’s new.</p></Page>
