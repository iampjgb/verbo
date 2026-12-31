import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Plan2, RowT, Saved } from '../backup'
import { keepSeal, makeSeal, newRecovery, phrase, readSeal, sealText, type Seal } from '../backup/seal'
import { useBooks } from '../books/db'
import { menu, menuBack } from '../lib/nav'
import { save as download } from '../lib/save'
import { get, small, useStore } from '../lib/store'
import * as lock from '../lock'
import { Locked, type Found } from '../notes/backup'
import { useNotes } from '../notes/db'
import { CLASSICS, SETS, askKeep, check, missing, removeSet, retry, saveAll, saveClassic, saveSets, scan, total, useOffline, type Set1 } from '../offline'
import { toast } from '../ui/toast'
import { Ic, Lbl, Low, Page, Pill, Swipe } from './frame'
import type { On } from './Menu'
import { SWITCHED } from '../switch/where'

const many = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`, mb = (n: number) => n >= 10 ? `${Math.round(n)} MB` : `${Math.round(n * 10) / 10} MB`
const day = (t: string | null) => { const d = new Date(t || NaN); return isNaN(+d) ? null : d }, long = (d: Date) => `${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), tab = ios && (navigator as { standalone?: boolean }).standalone !== true && !matchMedia('(display-mode: standalone)').matches
const message = (e: unknown) => (e as Error)?.message || 'This is not a Verbo backup file'

// ---------- what goes on between the page and its drawers
type Result = { title: string; rows: RowT[]; pri?: string; sec: string; onPri?: () => void; onSec?: () => void }
let result: Result | null = null, found: { f: File; l: string } | null = null, fresh: { rec: string; seal: Seal } | null = null, wait: ((a: '' | 'all' | 'light') => void) | null = null
const showResult = (r: Result) => { result = r; if (location.hash === '#menu/offline/result') { menu.swap('offline/result'); dispatchEvent(new Event('vnext-result')) } else if (location.hash.startsWith('#menu/offline/')) menu.swap('offline/result'); else menu('offline/result') }
const closed = () => { const f = wait; wait = null; f?.('') }

let busy = false
export async function saveBackup() {
  if (busy) return; busy = true
  try {
    const { save, record } = await import('../backup'); let seal: Seal | null
    try { seal = await readSeal() } catch { return toast('Couldn’t read your backup lock. Nothing was saved. Try again.') }
    if (!seal && small('locked') === '1') { toast('Your backup lock is missing. Set it up again, then save.'); return menu('offline/lock') }
    let x: Saved
    try { x = await save(() => toast('Making your backup. Keep Verbo open.')) } catch (e) { const B = await import('../backup'); return toast(e instanceof B.TooBig ? 'This backup would be over 4 GB. Nothing was saved. Remove some videos, then try again.' : `${seal ? 'Couldn’t lock the backup.' : 'Couldn’t make the backup.'} Nothing was saved.`) }
    const last = () => { const d = day(small('lastbackup')); return d ? d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : '' }, one = x.miss.length === 1, items = many(x.miss.length, 'item'), { list } = await import('../offline')
    const why = () => { const l = last(), names = list([...new Set(x.miss)]), end = l ? `Your last full backup is still from ${l}.` : 'You don’t have a full backup yet.'; return x.note ? `${names} ${one ? 'isn’t' : 'aren’t'} on this phone, so ${one ? 'it isn’t' : 'they aren’t'} in this backup. Open the note to remove ${one ? 'it' : 'them'} or add ${one ? 'it' : 'them'} again.${l ? ` ${end}` : ''}` : `${names} ${one ? 'isn’t' : 'aren’t'} in this backup. ${end}` }
    const done = (shared: boolean) => {
      record(x); dispatchEvent(new Event('vnext-backup'))
      if (!x.miss.length) return shared ? showResult({ title: 'Backup sent', rows: [{ k: 'ok', t: 'Saved or shared', s: 'Check that it is where you chose, for example in Files.' }], pri: 'Done', sec: 'Save another copy', onSec: () => void send() }) : toast(`Saved ${x.file.name} (${x.what})`)
      showResult({ title: `Backup is missing ${items}`, rows: [{ k: 'ok', t: `${shared ? 'Sent' : 'Saved'}: ${x.what}`, s: `${shared ? '' : 'In '}${x.file.name}.` }, { k: 'bad', t: `Couldn’t read ${items}`, s: why() }], pri: x.note ? 'Open note' : 'Try again', onPri: () => { if (x.note) location.hash = `#note-${x.note}`; else setTimeout(() => void saveBackup(), 50) }, sec: 'Keep as partial' })
    }
    const send = async () => { try { await navigator.share({ files: [x.file] }); done(true) } catch (e) { if ((e as Error).name === 'AbortError') return showResult({ title: 'Not saved yet', rows: [{ k: 'bad', t: 'You closed the share menu', s: 'Your notes are unchanged. Try again when ready.' }], pri: 'Save or share', onPri: () => void send(), sec: 'Close' }); download(x.file.name, x.file); done(false) } }
    // on an iPhone a download only opens a preview, so the share sheet is offered. It needs a tap of its own
    if (ios && navigator.canShare?.({ files: [x.file] })) return showResult({ title: 'Your backup is ready', rows: [{ k: 'ok', t: x.what + (x.locked ? ' · locked' : ''), s: `${x.file.name}. It is not saved yet.` }, ...(x.miss.length ? [{ k: 'bad' as const, t: `Couldn’t read ${items}`, s: why() }] : [])], pri: 'Save or share', onPri: () => void send(), sec: 'Cancel' })
    download(x.file.name, x.file); done(false)
  } finally { busy = false }
}
async function restoreFrom(f: File, secret?: { v: string; rec: boolean }) {
  const B = await import('../backup'); let x: Found
  try { x = await B.look(f, secret) } catch (e) { if (e instanceof Locked) { found = { f, l: f.name || 'This backup' }; return menu('offline/open') } if (secret) throw e; return toast(message(e)) }
  if (secret) await new Promise<void>(ok => menuBack(1, ok))
  try {
    const p: Plan2 = await B.plan(x); let light = false
    if (p.rows.length) {
      const all = { pri: 'Restore everything', sec: 'Notes only' }, a = await new Promise<'' | 'all' | 'light'>(ok => { wait = ok; const pick = (v: 'all' | 'light') => () => { wait = null; ok(v) }; showResult({ title: 'Restore this backup?', rows: p.rows, ...(p.low ? { pri: all.sec, sec: all.pri } : all), onPri: pick(p.low ? 'light' : 'all'), onSec: pick(p.low ? 'all' : 'light') }) })
      if (!a) return; light = a === 'light'; toast('Restoring. Keep Verbo open.')
    } else if (!confirm(p.ask)) return
    const run = async (l: boolean) => { const r = await B.restore(x, l); try { sessionStorage.setItem('vnext-bkres', JSON.stringify(r)) } catch { /* the toast says it too */ } toast(`${r.title}. Reloading`); setTimeout(() => location.reload(), 900) }
    try { await run(light) } catch (e) {
      const room = B.isFull(e), rows: RowT[] = [{ k: 'ok', t: 'Nothing was changed', s: 'Your notes, highlights and books are as they were.' }, { k: 'bad', t: room ? 'This phone is out of space' : 'The phone wouldn’t save it', s: room ? 'Free up some space, then restore this backup again.' : 'Close Verbo, open it again, then restore this backup again.' }], less = room && !light && !!p.left
      showResult({ title: 'Backup not restored', rows: less ? [...rows, { k: 'keep', t: 'Restore without photos, videos and books', s: 'Your notes, highlights and bookmarks come back now. Add the rest later from the same backup.' }] : rows, ...(less ? { pri: 'Restore without them', onPri: () => void run(true) } : {}), sec: 'Done' })
    }
  } catch (e) { toast(message(e)) }
}

// ---------- the page
const Tick = ({ size = 18 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-ok"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
const Down = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-muted"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" /></svg>
const Wait = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="flex-none text-muted"><circle cx="12" cy="12" r="8" opacity=".35" /></svg>
const CARD = 'rounded-[16px] bg-surface shadow-1', ACT = 'relative min-h-[44px] pl-[6px] text-[.875rem] font-semibold text-primary after:absolute after:-inset-x-[5px] after:-inset-y-[2px] after:content-[""] active:opacity-70', NAME = 'text-[.9375rem] font-semibold', SUB = 'mt-[2px] text-[.8125rem] leading-[1.4]'
type RowX = { id: string; name: string; tick?: boolean; wait?: boolean; sub?: string; warn?: boolean; pct?: number; size?: string; rm?: () => void; save?: () => void; again?: boolean; swipe?: () => void }
const Line = ({ r, first }: { r: RowX; first: boolean }) => {
  const line = <div className={`flex items-center gap-[10px] bg-surface px-[14px] pb-[2px] txl:flex-wrap ${first ? 'min-h-[50px] pt-[2px]' : 'min-h-[51px] pt-[3px] line-t'}`}>{r.wait ? <Wait /> : r.tick ? <Tick /> : <Down />}<div className="min-w-0 flex-1 txl:flex-[1_1_75%]"><p className="text-[.9375rem] leading-[1.3] font-medium">{r.name}</p>{r.sub && <p className={`${SUB} ${r.warn ? 'text-warn' : 'text-muted'}`}>{r.sub}</p>}{r.pct !== undefined && <span className="mt-[6px] block h-[4px] overflow-hidden rounded-[2px] bg-chip"><i className="block h-[4px] bg-primary" style={{ width: `${r.pct}%` }} /></span>}</div><span className="flex-none text-[.8125rem] text-muted txl:mr-auto txl:ml-[34px]">{r.size}</span>{r.rm && <button type="button" aria-label={`Remove ${r.name} from this phone`} onClick={r.rm} className={ACT}>Remove</button>}{r.save && <button type="button" aria-label={`Save ${r.name}`} onClick={r.save} className={ACT}>{r.again ? 'Try again' : 'Save'}</button>}</div>
  return r.swipe ? <Swipe name="Remove" go={r.swipe} flat>{line}</Swipe> : line
}

export default function Offline() {
  const s = useOffline(), [mg, setMg] = useState(false), { rows: nr } = useNotes(), hl = useStore('hl'), bms = Object.keys(useStore('marks').bm).length, [seal, setSeal] = useState<boolean | null>(null), [al, setAl] = useState({ can: false, on: lock.isOn() }), [, again] = useState(0), inp = useRef<HTMLInputElement>(null), [how, setHow] = useState(false)
  useEffect(() => {
    check(3000); void scan(); void askKeep(false); const see = () => { void readSeal().then(l => setSeal(!!l), () => setSeal(false)); again(n => n + 1) }, on = () => { see(); setAl({ can: true, on: lock.isOn() }) }; see(); void lock.can().then(can => setAl({ can: can || lock.isOn(), on: lock.isOn() }))
    addEventListener('vnext-backup', on); return () => removeEventListener('vnext-backup', on)
  }, [])
  useEffect(() => { const t = sessionStorage.getItem('vnext-bkres'); if (!t) return; sessionStorage.removeItem('vnext-bkres'); try { const r = JSON.parse(t) as { title: string; rows: RowT[] }; const w = setTimeout(() => showResult({ ...r, sec: 'Done' }), 700); return () => clearTimeout(w) } catch { /* unreadable */ } }, [])
  const chk = !s.have, G = s.get, pct = G ? G.total ? Math.round(G.done / G.total * 100) : 0 : 0, part = !s.ready && s.stuck && total(s.miss) > 0, mn = total(s.miss)
  const row = (o: Set1): RowX => {
    const h = s.have?.[o.id] ?? 0, full = !chk && h >= o.files.length, on = !!G?.ids.includes(o.id), fail = !!o.dir && !!s.miss?.[o.dir] && !s.ready && !on, half = !chk && !full && !on && h > 0, rm = full && !o.keep && !on && !G
    return { id: o.id, name: o.name, wait: chk, tick: full && !on, warn: fail, sub: fail ? `${h} of ${o.files.length} saved · couldn’t download` : on ? `Saving… ${pct}%` : half ? o.dir ? `${h} of ${o.files.length} saved` : 'Partly saved' : undefined, pct: on ? pct : undefined, size: chk || on || (mg && rm) ? '' : mb(o.mb), rm: rm && mg ? () => void removeSet(o.id) : undefined, swipe: rm ? () => void removeSet(o.id) : undefined, save: !chk && !full && !on && !G ? () => void saveSets([o.id]) : undefined, again: fail }
  }
  const classics = CLASSICS.filter(b => b.dl || s.cls.includes(b.id)), groups = [...['Bibles', 'Commentaries', 'Dictionaries', 'Tools'].map(g => ({ g, rows: SETS.filter(o => o.g === g).map(row) })), { g: 'Classics', rows: classics.map((b): RowX => { const on = s.clsG === b.id, has = s.cls.includes(b.id); return { id: b.id, name: b.title, tick: has, sub: on ? 'Saving…' : undefined, pct: on ? 0 : undefined, size: on || !b.mb ? '' : mb(b.mb), save: !has && !s.clsG && !G ? () => void saveClassic(b.id) : undefined } }) }]
  const left = chk ? [] : SETS.filter(o => (s.have![o.id] ?? 0) < o.files.length), leftC = CLASSICS.filter(b => b.dl && !s.cls.includes(b.id)), leftMb = [...left, ...leftC].reduce((a, o) => a + (o.mb ?? 0), 0)
  const use = s.use ? `${mb(s.use / 1048576)} on this phone` : '', sum = s.ready ? use ? `${use}. Greek and Hebrew words are kept for the books you read.` : 'Verbo opens and reads without internet' : (part ? `${s.miss!.bsb || s.miss!.app ? '' : 'The Bible opens and reads without internet. '}${many(mn, 'file')} couldn’t be downloaded: ${missing(s.miss)}.` : 'Keep Verbo open with internet for a minute to finish.') + (use ? ` Using ${use}.` : '')
  // photos, videos and voice notes that are in notes
  const notes = (nr ?? []).filter(r => !r.gone).map(r => r.n), mv = { img: 0, vid: 0, aud: 0, size: 0, notes: 0, ids: [] as string[] }
  for (const n of notes) { let any = false; for (const [t] of (n.html ?? '').matchAll(/<figure\b[^>]*>/g)) { const k = /data-kind="(img|vid|aud)"/.exec(t)?.[1] as 'img' | 'vid' | 'aud' | undefined, id = /data-file="([^"]+)"/.exec(t)?.[1]; if (!k || !id) continue; mv[k]++; any = true; mv.size += +(/data-size="(\d+)"/.exec(t)?.[1] ?? 0); mv.ids.push(id) } if (any) mv.notes++ }
  const mvN = mv.img + mv.vid + mv.aud; let inBk: string[] = []; try { inBk = JSON.parse(small('bkfiles') || '[]') } catch { /* none */ } const un = mv.ids.filter(id => !inBk.includes(id)).length, lbd = day(small('lastbackup')), lpd = day(small('lastbackup-part'))
  const Box = ({ ok, t, s: d, children }: { ok?: boolean; t: string; s: string; children?: ReactNode }) => <div className={`mt-[12px] flex items-start gap-[12px] rounded-[14px] px-[14px] py-[12px] ${ok ? 'bg-ok-tint' : 'bg-chip'}`}><span aria-hidden="true" className={`flex h-[28px] w-[28px] flex-none items-center justify-center rounded-[14px] text-[15px] font-bold ${ok ? 'bg-ok text-white' : 'bg-surface text-warn'}`}>{ok ? <Ic n="check" size={16} /> : '!'}</span><div className="min-w-0 flex-1"><p className="text-[.9375rem] font-semibold">{t}</p><p className="mt-[2px] text-[.875rem] leading-[1.4] text-muted">{d}</p>{children}</div></div>
  const keep = async () => { if (await askKeep(true)) toast('Your photos and videos are kept safe on this phone'); else toast(tab ? 'Safari said no for now. Add Verbo to your Home Screen, or save a backup to keep a copy.' : 'Your phone said no for now. Save a backup to keep a copy.', { label: 'Save a backup', go: () => void saveBackup() }) }
  const alTap = async () => { if (lock.isOn()) { if (confirm('Turn off the app lock? Verbo will open without asking.')) { lock.turnOff(); setAl({ ...al, on: false }); toast('App lock is off') } return } if (!seal) { toast('Set a passphrase first, as your way back in. Then tap Turn on again.'); return menu('offline/lock') } try { await lock.turnOn(); setAl({ ...al, on: true }); toast('App lock is on') } catch { toast('App lock was not turned on.') } }
  const Big = ({ t, d, a, go, first }: { t: string; d: string; a: string; go: () => void; first?: boolean }) => <button type="button" onClick={go} className={`flex min-h-[48px] w-full items-center gap-[10px] pt-[11px] line-t active:opacity-70 ${first ? 'mt-[12px]' : 'mt-[10px]'}`}><span className="flex-1"><b className="block text-[.9375rem] font-bold">{t}</b><span className="text-[.8125rem] text-muted">{d}</span></span><span className="text-[.875rem] font-semibold text-primary">{a}</span></button>
  return <Page title="Offline and backup">
    <section className={`${CARD} flex flex-none flex-col gap-[12px] px-[14px] py-[12px]`}>
      <div className="flex items-center gap-[12px]"><span aria-hidden="true" className={`flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[22px] ${part ? 'bg-chip text-warn' : 'bg-ok-tint text-ok'}`}><Ic n={s.ready ? 'check' : 'info'} zoom /></span><div className="min-w-0 flex-1"><p className={`text-[1.0625rem] font-semibold ${part ? 'text-warn' : ''}`}>{s.ready ? 'Ready offline' : part ? 'Partly ready offline' : 'Getting ready for offline'}</p><p data-own className="mt-[2px] text-[.875rem] leading-[1.45] text-muted">{sum}</p></div>{!chk && !G && groups.some(g => g.rows.some(r => r.swipe)) && <button type="button" aria-pressed={mg} onClick={() => setMg(!mg)} className="min-h-[44px] px-[2px] text-[.875rem] font-semibold active:opacity-70">{mg ? 'Done' : 'Manage'}</button>}</div>
      {!part && !chk && !G && !s.clsG && left.length + leftC.length > 0 && <Pill pri go={() => void saveAll(left.map(o => o.id), leftC.map(b => b.id))} className="w-full">Save everything · about {Math.max(1, Math.round(leftMb))} MB</Pill>}
      {part && <Pill pri go={retry} className="w-full">Try the {mn} missing {mn === 1 ? 'file' : 'files'} again</Pill>}
      {G && <p role="status" className="text-[.875rem] font-semibold">Saving… {pct}%</p>}
    </section>
    {groups.map(({ g, rows }) => <section key={g} className="flex-none"><h3 className="mx-[2px] mb-[7px] flex text-[.875rem] font-semibold text-muted"><span className="flex-1">{g}</span>{!chk && `${rows.filter(r => r.tick).length} of ${rows.length} saved`}</h3><div className={`${CARD} overflow-hidden`}>{rows.map((r, i) => <Line key={r.id} r={r} first={!i} />)}</div></section>)}
    <section className="flex-none">
      <input ref={inp} data-restore type="file" accept=".json,.zip,application/json,application/zip,application/x-zip-compressed" aria-hidden="true" tabIndex={-1} className="pointer-events-none absolute h-px w-px opacity-0" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void restoreFrom(f) }} />
      {mvN > 0 && <><Lbl className="mb-[8px]">Your photos and videos</Lbl><div className={`${CARD} mb-[22px] p-[16px]`}>
        <div className="flex items-center gap-[12px]"><span aria-hidden="true" className="flex h-[40px] w-[40px] flex-none items-center justify-center rounded-[12px] bg-chip text-primary"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><circle cx="8.5" cy="10" r="1.6" /><path d="m4 17 5-4.5 3.5 3 3-2.5 5 4" /></svg></span><div className="min-w-0 flex-1"><p className={NAME}>{[mv.img && many(mv.img, 'photo'), mv.vid && many(mv.vid, 'video'), mv.aud && many(mv.aud, 'voice note')].filter(Boolean).join(', ')}</p><p className={`${SUB} text-muted`}>{mv.size >= 1048576 ? `${(mv.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(mv.size / 1024))} KB`} in {many(mv.notes, 'note')}</p></div></div>
        {s.kept === true ? <Box ok t="Kept safe on this phone" s="They open with no internet." /> : tab ? <Box t="Add Verbo to your Home Screen" s="Safari can clear what a website saved when you haven’t opened it for about a week. On your Home Screen, Verbo keeps your photos and videos safer.">{how ? <ol className="mt-[10px] list-decimal pl-[20px] text-[.875rem] leading-[1.6]"><li>Tap the Share button in Safari.</li><li>Tap Add to Home Screen.</li><li>Tap Add, then open Verbo from your Home Screen.</li></ol> : <Pill pri go={() => setHow(true)} className="mt-[10px] min-h-[40px]! text-[.875rem]!">Show me how</Pill>}</Box>
          : s.kept === false && <Box t="Your phone may clear these" s="Verbo isn’t allowed to keep its storage yet, so your phone can remove photos and videos when space runs low."><Pill pri go={() => void keep()} className="mt-[10px] min-h-[40px]! text-[.875rem]!">Keep them safe</Pill></Box>}
        {un > 0 && <p className="mx-[2px] mt-[10px] flex items-center gap-[10px] text-[.875rem] text-muted"><i aria-hidden="true" className="h-[8px] w-[8px] flex-none rounded-[4px] bg-warn" />{un === mvN ? mvN === 1 ? 'It isn’t in a backup yet' : 'None of them are in a backup yet' : `${un} of them ${un === 1 ? 'isn’t' : 'aren’t'} in a backup yet`}</p>}
      </div></>}
      <Lbl className="mb-[8px]">Your notes, highlights and bookmarks</Lbl>
      <div className={`${CARD} p-[16px]`}>
        <p className={NAME}>{many(notes.length, 'note')} · {many(Object.keys(hl).length, 'highlight')} · {many(bms, 'bookmark')}{mvN ? ` · ${mvN} ${mvN === 1 ? 'photo or video' : 'photos and videos'}` : ''}</p>
        <p className={`${SUB} mb-[12px] text-muted`}>{lbd ? `Last full backup: ${long(lbd)}.` : 'No full backup yet. Save one now and then, so you can move them to a new phone.'}{lpd && (!lbd || lpd > lbd) ? ` A partial backup was saved ${long(lpd)}.` : ''}</p>
        <div className="flex gap-[8px]"><Pill pri go={() => void saveBackup()}>Save a backup</Pill><Pill go={() => inp.current?.click()}>Restore</Pill></div>
        <Big first t={seal ? 'Backups are locked' : 'Backups are not locked'} d={seal ? 'Opened with your passphrase or recovery key' : 'Anyone with the file can read your notes'} a={seal ? 'Change' : 'Lock them'} go={() => menu('offline/lock')} />
        {al.can && <Big t={`Unlock with ${lock.bio}${al.on ? ' is on' : ''}`} d="Ask when Verbo opens, and after 5 minutes away" a={al.on ? 'Turn off' : 'Turn on'} go={() => void alTap()} />}
      </div>
    </section>
    {SWITCHED && <Earlier />}
    <section className="flex-none"><Lbl className="mb-[8px]">Start over</Lbl><button type="button" onClick={() => menu('offline/erase')} className={`${CARD} flex min-h-[56px] w-full items-center gap-[12px] px-[16px] py-[14px] active:opacity-70`}><span className="min-w-0 flex-1"><b className="block text-[.9375rem] font-semibold">Erase Verbo from this phone</b><span className="block text-[.8125rem] leading-[1.45] text-muted">Your notes, books, settings and saved Bibles</span></span><Ic n="next" size={18} className="text-muted" /></button></section>
  </Page>
}

// ---------- the drawers
const IN = 'mt-[4px] mb-[12px] box-border min-h-[48px] w-full rounded-[12px] border border-control bg-surface px-[14px] text-[max(16px,1rem)]', TEXTBTN = 'block min-h-[44px] w-full text-center text-[.875rem] leading-[44px] font-semibold text-primary active:opacity-70', BODY = 'px-[20px] pb-[calc(24px+env(safe-area-inset-bottom))]'
const typed = { type: 'text', autoComplete: 'off', autoCapitalize: 'off', autoCorrect: 'off', spellCheck: false } as const
const Tickbox = ({ on, children }: { on: (v: boolean) => void; children: ReactNode }) => <label className="mb-[8px] flex min-h-[48px] items-center gap-[10px]"><input type="checkbox" onChange={e => on(e.target.checked)} className="mt-[3px] mr-[3px] mb-[3px] ml-[4px] h-[22px] w-[22px] flex-none" />{children}</label>
const Field = ({ id, t, children }: { id: string; t: string; children: ReactNode }) => <div><label htmlFor={id} className="text-[.875rem] font-semibold text-muted">{t}</label>{children}</div>
const Err = ({ t }: { t: string }) => t ? <p role="alert" className="mt-[10px] text-[.875rem] text-danger">{t}</p> : null
const Head = ({ children }: { children: ReactNode }) => <p className="mb-[12px] leading-[1.45] text-muted">{children}</p>
export function OfflineLow({ rest, close }: On) { const k = rest[0]; return k === 'erase' ? <Erase two={rest[1] === '2'} close={close} /> : k === 'lock' ? <LockSet close={close} /> : k === 'key' ? <LockKey close={close} /> : k === 'open' ? <Open close={close} /> : <Done close={close} /> }

function LockSet({ close }: { close: () => void }) {
  const a = useRef<HTMLInputElement>(null), b = useRef<HTMLInputElement>(null), [err, setErr] = useState(''), [work, setWork] = useState(false), [has, setHas] = useState(false); useEffect(() => { void readSeal().then(l => setHas(!!l), () => {}) }, [])
  const next = async () => {
    if (work) return; const x = phrase(a.current!.value), y = phrase(b.current!.value); if (x.length < 12) return setErr('Use at least 12 characters. Three or four words work well.'); if (x !== y) return setErr('The two passphrases don’t match.'); if (!window.crypto?.subtle) return setErr('This browser can’t lock files.')
    setWork(true); setErr(''); try { const rec = newRecovery(); fresh = { rec, seal: await makeSeal(x, rec) }; menu.swap('offline/key') } catch { setWork(false); setErr('Couldn’t set up the lock. Try again.') }
  }
  const off = async () => { if (!confirm(`Stop locking new backups? Files you already saved stay locked.${lock.isOn() ? ' This also turns off the app lock.' : ''}`)) return; try { await keepSeal(null); small('locked', '') } catch { return setErr('Couldn’t turn it off. Try again.') } lock.turnOff(); dispatchEvent(new Event('vnext-backup')); close(); toast('New backups won’t be locked') }
  return <Low name="Protect your backups" close={close} body={BODY} max><Head>New backup files will be locked. Use three or four words you can remember, at least 12 characters.</Head>
    <Field id="lock1" t="Passphrase"><input ref={a} id="lock1" {...typed} className={IN} /></Field><Field id="lock2" t="Type it again"><input ref={b} id="lock2" {...typed} className={IN} /></Field>
    <Tickbox on={v => { for (const e of [a, b]) lock.mask(e.current!, v) }}>Hide what I type</Tickbox><p className="mb-[12px] text-[.8125rem] text-muted">Verbo cannot reset this for you.</p>
    <Pill pri go={() => void next()} className="min-h-[48px]! w-full">{work ? 'Working…' : 'Continue'}</Pill>{has && <button type="button" onClick={() => void off()} className={TEXTBTN}>Stop locking backups</button>}<Err t={err} /></Low>
}
function LockKey({ close }: { close: () => void }) {
  const [ok, setOk] = useState(false), [err, setErr] = useState(''), k = useRef(fresh); const shut = () => { fresh = null; close() }; useEffect(() => { if (!k.current) menuBack() }, []); if (!k.current) return null
  const { rec, seal } = k.current
  const finish = async () => { if (!ok) return; try { await keepSeal(seal); await sealText((await readSeal())!, 'check'); small('locked', '1') } catch { await keepSeal(null).catch(() => {}); small('locked', ''); return setErr('This phone couldn’t keep the lock. Backups are not locked.') } dispatchEvent(new Event('vnext-backup')); shut(); toast('Backups are now locked') }
  return <Low name="Save your recovery key" close={shut} body={BODY} max><Head>It opens your backups if you forget the passphrase. Keep it somewhere other than this phone. It is shown only once.</Head>
    <div className="rounded-[14px] bg-tint p-[18px] text-center font-[ui-monospace,monospace] text-[1.0625rem] leading-[1.7] font-semibold tracking-[1px] select-text">{rec}</div><button type="button" onClick={() => navigator.clipboard.writeText(rec).then(() => toast('Recovery key copied'), () => toast('Could not copy'))} className={TEXTBTN}>Copy key</button>
    <Tickbox on={setOk}>I have saved this key</Tickbox><Pill pri go={() => void finish()} className="min-h-[48px]! w-full" aria-disabled={!ok}>Turn on protection</Pill><Err t={err} /></Low>
}
function Open({ close }: { close: () => void }) {
  const [rec, setRec] = useState(false), [err, setErr] = useState(''), [work, setWork] = useState(false), inp = useRef<HTMLInputElement>(null), x = useRef(found); useEffect(() => { if (!x.current) menuBack() }, []); useEffect(() => { if (inp.current) lock.mask(inp.current, !rec) }, [rec]); if (!x.current) return null; const { f, l } = x.current
  const go = async () => { if (work) return; const v = inp.current!.value; if (!phrase(v)) return setErr(rec ? 'Type your recovery key.' : 'Type your passphrase.'); setWork(true); setErr(''); try { await restoreFrom(f, { v, rec }) } catch (e) { setWork(false); setErr(message(e)) } }
  return <Low name="This backup is locked" close={close} body={BODY} max><Head><span className="[overflow-wrap:anywhere]">{l}</span></Head><Field id="lockopen" t={rec ? 'Recovery key' : 'Passphrase'}><input ref={inp} id="lockopen" {...typed} className={IN} onKeyDown={e => { if (e.key === 'Enter') void go() }} /></Field>
    <Pill pri go={() => void go()} className="min-h-[48px]! w-full">{work ? 'Opening…' : 'Open backup'}</Pill><button type="button" onClick={() => { inp.current!.value = ''; setErr(''); setRec(!rec) }} className={TEXTBTN}>{rec ? 'Use passphrase instead' : 'Use recovery key instead'}</button><Err t={err} /></Low>
}
function Done({ close }: { close: () => void }) {
  const [r, setR] = useState(result); useEffect(() => { const f = () => setR(result); addEventListener('vnext-result', f); if (!result) menuBack(); return () => { removeEventListener('vnext-result', f); closed() } }, []); if (!r) return null
  const tap = (f?: () => void) => { const share = r.pri === 'Save or share' && f === r.onPri || r.sec === 'Save another copy' && f === r.onSec; if (share) return f?.(); close(); if (f) f() }
  const ic = { ok: ['✓', 'bg-ok-tint text-ok'], in: ['+', 'bg-chip text-link'], keep: ['⇄', 'bg-chip text-link'], bad: ['!', 'bg-chip text-warn'] } as const
  return <Low name={r.title} close={close} body={BODY}>{r.rows.map((x, i) => <div key={i} className="flex gap-[12px] py-[12px]"><span aria-hidden="true" className={`flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[15px] text-[.9375rem] font-bold ${ic[x.k][1]}`}>{ic[x.k][0]}</span><div className="min-w-0 flex-1"><p className="text-[.96875rem] font-semibold">{x.t}</p><p className="mt-[2px] text-[.875rem] leading-[1.45] text-muted">{x.s}</p></div></div>)}
    <div className="mt-[18px] flex gap-[10px]">{r.pri && <Pill pri go={() => tap(r.onPri)} className="flex-1">{r.pri}</Pill>}<Pill go={() => tap(r.onSec)} className={r.pri ? 'flex-none' : 'flex-1'}>{r.sec}</Pill></div></Low>
}
function Erase({ two, close }: { two: boolean; close: () => void }) {
  const { rows } = useNotes(), { books } = useBooks(), hl = useStore('hl'), bms = Object.keys(useStore('marks').bm).length, [t, setT] = useState(''), notes = (rows ?? []).filter(r => !r.gone), last = day(small('lastbackup')), media = notes.reduce((a, r) => a + [...(r.n.html ?? '').matchAll(/data-kind="(?:img|vid|aud)"/g)].length, 0), shut = () => two ? menuBack(2) : close()
  const L = ([['Notes and devotions', notes.length], ['Highlights and bookmarks', Object.keys(hl).length + bms], ['Photos, videos and voice notes', media], ['Your own books', books?.length ?? 0], ['Memory verses', get('mem').list.length]] as const).filter(x => x[1]), late = last ? notes.filter(r => (r.n.updatedAt ?? 0) > +last).length : 0, ok = t.trim().toLowerCase() === 'erase', go = () => { if (ok) void import('./erase').then(m => m.erase()) }
  const P = 'text-[.9375rem] leading-[1.5]', B = `flex flex-col gap-[12px] ${BODY} *:flex-none`, T = ({ children }: { children: ReactNode }) => <h2 className="mt-[4px] font-serif text-[calc(21px*var(--tb))] font-semibold">{children}</h2>
  return <Low name="Erase Verbo from this phone" close={shut} body={B} head={<></>} max key={two ? 2 : 1}>
    {!two ? <><T>Erase Verbo from this phone?</T>
      {L.length ? <><p className={P}>This can’t be undone. These are only on this phone:</p><div className="flex flex-col gap-[8px] rounded-[16px] bg-chip px-[16px] py-[14px] text-[.9375rem] leading-[1.45]">{L.map(([n, c]) => <div key={n} className="flex justify-between gap-[12px]"><span>{n}</span><span className="text-muted">{c}</span></div>)}</div><p className="text-[.8125rem] leading-[1.5] text-muted">{last ? `Last full backup: ${long(last)}.${late ? ` ${many(late, 'note')} changed since then.` : ''}` : 'You have no full backup yet.'}</p><Pill pri go={() => { close(); void saveBackup() }}>Save a backup first</Pill><Pill go={() => menu('offline/erase/2')}>Erase without a new backup</Pill></>
        : <><p className={P}>You have no notes or highlights yet. Your settings and saved Bibles will go.</p><Pill go={() => menu('offline/erase/2')}>Go on</Pill></>}
      <Pill go={shut} className="bg-transparent!">Cancel</Pill></>
      : <><T>Last check</T><p className={P}>{notes.length ? `${many(notes.length, 'note')} and everything else in Verbo will be erased from this phone.` : 'Everything in Verbo will be erased from this phone.'} Backup files you saved elsewhere stay.{navigator.onLine ? '' : ' You are offline: you can only start again when you have internet.'}</p>
        <label className={`flex flex-col gap-[8px] ${P}`}>Type erase to go on<input {...typed} enterKeyHint="done" value={t} onChange={e => setT(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); go() } }} className="box-border min-h-[48px] w-full rounded-[12px] border border-control bg-surface px-[14px] text-[max(16px,1rem)]" /></label>
        <Pill go={go} off={!ok} className={ok ? 'bg-danger! text-on-danger!' : 'bg-chip! text-muted! opacity-100!'}>Erase everything</Pill><Pill go={shut}>Cancel</Pill></>}
  </Low>
}

// At /v3/: the earlier Verbo's copy of the person's things, kept after they came over, until the person removes it here (notes/live.ts retire)
function Earlier() {
  const [on, setOn] = useState(false), [busy, setBusy] = useState(false)
  useEffect(() => { void import('../switch/retire').then(L => L.hasEarlier()).then(setOn).catch(() => {}) }, [])
  if (!on) return null
  const go = async () => {
    if (busy || !confirm('Remove the earlier copy from this phone? Your notes, highlights and settings stay here in Verbo.')) return
    setBusy(true)
    try { const r = await (await import('../switch/retire')).removeEarlier(); if (r === 'moved') toast('A few newer notes came over first. Look them over, then remove the earlier copy.'); else { setOn(false); toast('The earlier copy is removed') } }
    catch { toast('It couldn’t be removed. Close any other Verbo window, then try again.') }
    setBusy(false)
  }
  return <section className="flex-none"><Lbl className="mb-[8px]">The earlier Verbo</Lbl><div className={`${CARD} p-[16px]`}>
    <p className={NAME}>Your notes came over to this Verbo</p>
    <p className={`${SUB} mb-[12px] text-muted`}>The earlier copy is still on this phone, as a spare. When everything looks right here, you can remove it to free space.</p>
    <Pill go={() => void go()}>{busy ? 'Removing…' : 'Remove the earlier copy'}</Pill>
  </div></section>
}
