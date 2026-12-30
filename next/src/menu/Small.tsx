import { useState } from 'react'
import { VERSIONS, readRef } from '../lib/bible'
import { menu, useMenu } from '../lib/nav'
import { get, put, saveFailed, useStore } from '../lib/store'
import { save } from '../lib/save'
import { toast } from '../ui/toast'
import { Choice, Lbl, Low, Pill, Time } from './frame'
import type { On } from './Menu'

const FIELD = 'mt-[4px] box-border block min-h-[44px] w-full rounded-[12px] bg-chip px-[12px] text-[max(16px,1rem)] font-medium text-ink', LABEL = 'mt-[12px] block text-[.8125rem] font-semibold text-muted'
const NO_ROOM = 'Could not save. Try again.'

export function Details({ close, sub }: On) {
  const me = useStore('me'), p = get('prefs'), [name, setName] = useState(me.name ?? ''), [ver, setVer] = useState(me.ver ?? p.ver), [verse, setVerse] = useState(me.verse ?? '')
  const keep = () => {
    const v = verse.trim(), q = v ? readRef(v) : null; if (v && !q?.v) return toast('Type the verse like John 3:16')
    put('me', { name: name.trim(), verse: v, ver, skip: 1 }); if (saveFailed()) return toast(NO_ROOM)
    if (ver !== p.ver) put('prefs', { ...get('prefs'), ver }); close(); toast('Saved')
  }
  return <Low name="Your details" close={close} sub={sub}><div className="px-[20px] pb-[calc(24px+env(safe-area-inset-bottom))]">
    <label className={LABEL}>Your name<input type="text" autoComplete="off" maxLength={30} value={name} onChange={e => setName(e.target.value)} className={FIELD} /></label>
    <div className={LABEL} id="me-ver">Preferred Bible<Choice aria-labelledby="me-ver" list={VERSIONS.map(([k, n]) => [k, n] as [string, string])} value={ver} on={setVer} className={FIELD} /></div>
    <label className={LABEL}>Life verse (optional)<input type="text" autoComplete="off" maxLength={40} placeholder="John 3:16" value={verse} onChange={e => setVerse(e.target.value)} className={`${FIELD} placeholder:text-ink`} /></label>
    <Pill pri go={keep} className="mt-[16px] w-full">Save</Pill>
    <p className="mt-[4px] text-[.84375rem] leading-[1.45] text-muted">Stays on this phone and goes into your backup.</p>
  </div></Low>
}

const two = (n: number) => String(n).padStart(2, '0')
function ics(r: { time: string; read: boolean; dev: boolean; mem: boolean }) {
  const d = new Date(), l = [r.read && 'reading', r.dev && 'devotion', r.mem && 'memory verses'].filter(Boolean), what = l.length > 2 ? `${l[0]}, ${l[1]} and ${l[2]}` : l.join(' and '), [h, m] = r.time.split(':')
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Verbo//Daily reminder//EN', 'BEGIN:VEVENT', 'UID:verbo-daily-reminder@verbo', `DTSTAMP:${d.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}T${two(+h)}${two(+m)}00`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', `SUMMARY:Verbo: ${what}`, `URL:${location.href.split(/[?#]/)[0]}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:Time for your ${what}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')
}
export function Remind({ close, sub }: On) {
  const old = useStore('remind'), [r, setR] = useState(() => old.time ? { time: old.time, read: !!old.read, dev: !!old.dev, mem: !!old.mem } : { time: '06:00', read: true, dev: true, mem: false })
  const add = () => {
    if (!r.read && !r.dev && !r.mem) return toast('Pick at least one')
    put('remind', r); if (saveFailed()) return toast(NO_ROOM)
    save('verbo-reminder.ics', new Blob([ics(r)], { type: 'text/calendar' })); close(); toast('Open the file and choose Add to Calendar')
  }
  return <Low name="Daily reminder" close={close} sub={sub}><div className="px-[20px] pb-[calc(24px+env(safe-area-inset-bottom))]">
    <p className="mt-[4px] text-[.84375rem] leading-[1.45] text-muted">Adds a repeating event to your phone’s calendar. It can alert you even when Verbo is closed or offline.</p>
    <p className={LABEL}>Remind me to</p>
    <div className="mt-[6px] flex flex-wrap gap-[8px]">{([['read', 'Read'], ['dev', 'Devotion'], ['mem', 'Memory verses']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={r[k]} onClick={() => setR({ ...r, [k]: !r[k] })} className={`min-h-[44px] rounded-[22px] px-[18px] text-center text-[.9375rem] font-semibold active:opacity-70 ${r[k] ? 'bg-tint text-primary' : 'bg-chip'}`}>{r[k] && '✓ '}{t}</button>)}</div>
    <div className={LABEL}>Time<Time label="Time" value={r.time} on={time => setR({ ...r, time })} className={FIELD} /></div>
    <Pill pri go={add} className="mt-[16px] w-full">Add to calendar</Pill>
    <p className="mt-[4px] text-[.84375rem] leading-[1.45] text-muted">To stop it, delete the event in your calendar.</p>
    {old.time && <button type="button" onClick={() => { put('remind', {}); close(); toast('Removed from Home. Delete the calendar event too.') }} className="mx-auto mt-[10px] block min-h-[44px] text-center text-[.875rem] font-medium text-muted active:opacity-70">Stop showing the reminder time on Home</button>}
  </div></Low>
}

const TOUR = [['Tap any verse', 'You get highlight colors, notes, tags and a Study button for that verse.'], ['One study drawer', 'Study opens on the verse. Switch to Whole chapter for the outline, background, people and places.'], ['Search reads references', 'Type jn 3:16 or a word like love. Verbo jumps to the verse or groups the word’s forms.']]
export function Tour({ close }: On) {
  const i = Math.min(TOUR.length - 1, (+useMenu().split('/')[2] || 1) - 1), [t, d] = TOUR[i]
  return <><div className="pointer-events-auto absolute inset-0 z-80 bg-[rgba(0,0,0,.5)] ls:fixed" />
    <div role="dialog" aria-modal="true" aria-label="Quick tour" className="pointer-events-auto absolute inset-x-[16px] bottom-[90px] z-81 ls:left-[calc(84px+env(safe-area-inset-left))] flex animate-[lift_.16s_ease-out] flex-col gap-[10px] rounded-[18px] bg-surface p-[20px] shadow-[0_12px_40px_rgba(0,0,0,.3)]">
      <Lbl>Step {i + 1} of {TOUR.length}</Lbl><p className="font-serif text-[calc(22px*var(--tb))] font-semibold">{t}</p><p className="text-[.9375rem] leading-[1.55] text-ink2">{d}</p>
      <div className="mt-[6px] flex justify-between"><button type="button" onClick={close} className="min-h-[44px] rounded-full px-[18px] text-[.9375rem] font-semibold shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70">Skip</button><Pill pri go={() => i < TOUR.length - 1 ? menu(`tour/${i + 2}`) : close()}>{i < TOUR.length - 1 ? 'Next' : 'Done'}</Pill></div>
    </div></>
}
