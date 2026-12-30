import { useEffect, useState } from 'react'
import type { Go } from '../App'
import { LANG, VERSIONS, verName } from '../lib/bible'
import { push } from '../lib/nav'
import { iso } from '../lib/today'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { NEXT, at, dueToday, inBible, inDays, list, name, rated, remove, save, stepText, useVerses, when, type Mark, type Verse } from './core'
import { Glyph, Page, Solid, Steps, pill } from './parts'
import { RECORDED } from './recording'
import { NONE, begin, fresh, session, type Session } from './session'
import { opts, play, playing, recorded, setOpts, setPlay, stop, useVoices, voice, voiceLabel, voiceName, voices } from './sound'
import { drop, end, listen, mine, record } from './voice'
import { hide } from './words'

const STEPS = ['Read', 'Blanks', 'First letters', 'By heart']
const HINT = ['Read it out loud a few times.', 'Say it out loud. Tap a blank to see the word.', 'Say it from the first letters. Tap one to see the word.', 'Say the whole verse, then check. Tap a blank if you are stuck.']
const clock = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`
const set = (o: Partial<Session>) => { const s = session.get(); if (s) session.set({ ...s, ...o }) }
const quiet = () => { stop(); drop() }
// true, with words, while the microphone is on
const held = () => { if (!mine.get()?.on) return false; toast('Stop your recording first'); return true }

export function Practice({ go, back }: { go: Go; back: () => void }) {
  const s = session.use(), l = useVerses(), A = playing.use(), my = mine.use(), [sheet, setSheet] = useState<'ver' | 'voice' | null>(null); useStore('memset'); useVoices()
  // opened by its address: today's verses. Leaving stops the sound and drops the recording
  useEffect(() => { if (!session.get()) begin(dueToday(list()).map(x => x.id), false); return quiet }, [])
  if (!s) return null
  const n = s.ids.length, x = l.find(y => y.id === s.ids[s.i])
  if (!x) {
    const c = new Set(s.ids).size, d = dueToday(l).length, over = n > 0 && s.i >= n
    return <Page title="Memory verses" back={back}>{over
      ? <section className="px-2.5 py-14 text-center"><h2 className="font-serif text-[1.625rem] font-semibold">Well done</h2><p role="status" className="mt-2 mb-6 text-muted">You practised {c} {c === 1 ? 'verse' : 'verses'}. {d ? `${d} more to review today.` : 'That is all for today.'}</p><button type="button" className="btn bg-primary px-8! text-on-primary" onClick={back}>Done</button></section>
      : <p className="text-muted">{n ? 'This verse is not in your list any more.' : 'Nothing to review today.'}</p>}</Page>
  }
  const { st, lv, ck } = s, V = my?.id === x.id ? my : null, P = opts().au, on = A?.id === x.id ? A : null, tl = LANG[x.ver] ?? 'en', step = (a: number, b = 1) => set({ st: a, lv: b, shown: NONE })
  const W = hide(x.tx, ck ? 0 : st, lv, ck ? NONE : s.shown), due = dueToday(l).length, known = l.filter(y => y.s >= 6 && y.due > iso()).length, early = x.due > iso()
  const doing = !on ? '' : on.load ? 'Loading…' : P.n === 1 ? 'Playing' : P.n ? `Time ${on.n} of ${P.n}` : 'Repeating'
  const rec = () => { set({ ck: false, st: st || 3, shown: NONE }); void record(x.id, () => { if (session.get()?.ids[session.get()!.i] === x.id) set({ ck: true }) }) }
  const rate = (k: Mark) => { quiet(); const q = k ? s.ids : [...s.ids, x.id], L = list().map(y => y.id === x.id ? rated(y, k) : y); if (save(L)) set({ ids: q, i: s.i + 1, ...fresh(L.find(y => y.id === q[s.i + 1])) }) }
  return (
    <Page title={name(x)} back={back} top={`${s.i}${ck}`} tool={<>
      {!ck && <button type="button" className="mr-1.5 h-11 min-w-11 rounded-full border border-control bg-surface px-2.5 text-center text-[.8125rem] font-bold" aria-label={`${x.ver}, ${verName(x.ver)}. Change Bible version`} onClick={() => { if (!held()) { stop(); setSheet('ver') } }}>{x.ver}</button>}
      {n > 1 && <span className="flex-none text-[.875rem] font-semibold text-muted">{s.i + 1} of {n}</span>}</>}>
      <div aria-hidden="true" className="mb-3.5 h-[5px] flex-none overflow-hidden rounded-full bg-chip"><i className="block h-full rounded-full bg-primary" style={{ width: `${Math.round((s.i + (ck ? .8 : .3)) / n * 100)}%` }} /></div>
      {!ck && <div role="group" aria-label="How to practise" className="flex flex-none flex-wrap rounded-[26px] bg-chip p-1">{STEPS.map((t, k) => <button key={t} type="button" aria-pressed={st === k} onClick={() => step(k)} className={`min-h-11 flex-auto rounded-full px-1 text-center text-[.8125rem] font-semibold whitespace-nowrap ${st === k ? 'bg-(--raised) text-ink shadow-1' : 'text-ink2'}`}>{t}</button>)}</div>}
      {V && !V.on && <div className="card mt-3 flex flex-none flex-wrap items-center gap-2.5 px-2.5 py-2"><Round n={V.play ? 'stop' : 'play'} label={V.play ? 'Stop your recording' : 'Play your recording'} on={listen} /><span className="min-w-0 flex-1"><b className="block text-[.9375rem] font-semibold">Your voice</b><span className="text-[.8125rem] text-muted">{clock(V.s)}</span></span><button type="button" className={tag} onClick={rec}>Record again</button></div>}
      <div className="card mt-3 flex flex-none flex-wrap items-center gap-2 px-2.5 py-2">
        <Round n={on ? 'stop' : 'play'} label={on ? 'Stop' : `Listen to ${name(x)}`} on={() => { if (held()) return; if (V?.play) listen(); play(x) }} />
        <button type="button" className="flex min-h-11 min-w-0 flex-1 basis-28 items-center gap-1.5" onClick={() => { if (!held()) { stop(); setSheet('voice') } }}><span className="min-w-0"><b className="block text-[.9375rem] font-semibold">Listen</b><span className="block truncate text-[.8125rem] text-muted">{doing || voiceLabel(x.ver)}</span></span><span className="text-muted"><Glyph n="down" size={16} w={2.2} /><span className="sr-only">Change voice</span></span></button><span role="status" className="sr-only">{doing}</span>
        <button type="button" className={tag} aria-label={`Play ${P.n === 1 ? 'once' : P.n ? '3 times' : 'on repeat'}, change`} onClick={() => setPlay({ n: P.n === 1 ? 3 : P.n ? 0 : 1 })}>{P.n === 1 ? 'Once' : P.n ? '3 times' : 'Repeat'}</button>
        <button type="button" className={tag} aria-label={`Speed ${P.r}×, change`} onClick={() => setPlay({ r: P.r === 1 ? .8 : P.r === .8 ? .6 : 1 })}>{P.r}×</button>
      </div>
      <p lang={tl} className="mx-0.5 mt-6 mb-3.5 font-serif text-[1.5rem] leading-[1.8] wrap-anywhere">{W.map((w, i) => w.hidden
        ? <span key={i}>{w.a}<button type="button" onClick={() => set({ shown: new Set([...s.shown, i]) })} aria-label={st === 2 ? `Word starting with ${w.k[0]}, show it` : 'Hidden word, show it'} style={st === 2 ? undefined : { width: `${Math.max(1.4, w.k.length * .5).toFixed(2)}em` }} className={st === 2 ? 'inline-block min-w-[1em] border-b-2 border-muted px-[.12em] text-center leading-[1.15]' : 'inline-block h-[1.28em] max-w-full rounded-[7px] bg-chip align-[-.22em]'}>{st === 2 ? w.k[0] : null}</button>{w.z} </span>
        : <span key={i} className={w.shown ? 'rounded-md bg-tint' : undefined}>{w.t} </span>)}</p>
      {!ck ? <>
        <p className="mb-4 px-1 text-center text-[.90625rem] text-muted">{HINT[st]}</p>
        {st === 0 && <div className="mb-4.5 flex flex-wrap justify-center gap-2"><button type="button" className={pill} onClick={() => go({ b: at(x.b), c: x.c, v: x.v }, true)}>Read in the Bible</button><button type="button" className={pill} onClick={() => { back(); remove(x) }}>Remove</button></div>}
        {st > 0 && !V?.on && <div className="mb-4.5 flex justify-center"><button type="button" className={pill} onClick={rec}><Glyph n="mic" size={20} />Record my voice</button></div>}
        {V?.on && <div className="mb-4.5 flex justify-center"><button type="button" className={pill} onClick={end}><i aria-hidden="true" className="h-[11px] w-[11px] rounded-full bg-(--danger)" />Stop and check · {clock(V.s)}</button></div>}
        <button type="button" className="card mb-3.5 flex w-full items-center gap-2.5 px-3.5 py-3" onClick={() => { if (held()) return; quiet(); if (s.listed) back(); else push('memorize') }}><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-x-3 gap-y-1.5"><b className="text-[.9375rem] leading-snug font-semibold">{stepText(x)}</b><Steps x={x} /></span><span className="mt-1 block text-[.8125rem] text-muted">See all {l.length > 1 ? `${l.length} ` : ''}memory verses{due ? ` · ${due} today` : ''}{known ? ` · ${known} known` : ''}</span></span><Icon n="next" size={18} w={2} /></button>
        <div className="mt-auto flex gap-2.5 pt-2">{st < 3 && <button type="button" className={`${pill} flex-1`} onClick={() => st === 1 && lv < 3 ? step(1, lv + 1) : step(st + 1)}>{['Hide some words', lv < 3 ? 'Hide more' : 'First letters', 'By heart'][st]}</button>}<button type="button" className="btn flex-1 bg-primary text-on-primary shadow-p" onClick={() => { if (V?.on) end(); else set({ ck: true }) }}>Check myself</button></div>
      </> : <>
        <h2 className="mt-3.5 mb-3 text-center text-[.96875rem] font-semibold">How well did you remember it?</h2>
        <div className="mb-3 flex gap-2">{([['Forgot', 'Again today'], ['Almost', 'Tomorrow'], ['Got it', when(early ? inDays(x.due) : NEXT[Math.min(x.s || 0, 5)])]] as const).map(([t, w], k) => <button key={t} type="button" className="min-h-16 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-1 py-2 text-center shadow-1" onClick={() => rate(k as Mark)}><b className="block text-[.96875rem] font-semibold">{t}</b><span className="mt-0.5 block text-[.8125rem] text-muted">{w}</span></button>)}</div>
        <p className="px-1 text-center text-[.90625rem] text-muted">{V ? 'Your recording is not saved. It goes when you choose.' : 'You choose. Verbo sets the next day.'}</p>
      </>}
      {sheet === 'ver' && <VersionSheet x={x} onClose={() => setSheet(null)} />}
      {sheet === 'voice' && <VoiceSheet x={x} onClose={() => setSheet(null)} />}
    </Page>
  )
}
const tag = 'min-h-11 min-w-12 flex-none rounded-full bg-chip px-3 text-center text-[.875rem] font-semibold'
export const Round = ({ n, label, on, big }: { n: 'play' | 'stop' | 'pause'; label: string; on: () => void; big?: boolean }) => <button type="button" aria-label={label} onClick={on} className={`flex flex-none items-center justify-center rounded-full bg-primary text-on-primary ${big ? 'h-17 w-17' : 'h-11.5 w-11.5'}`}><Solid n={n} size={big ? 30 : 24} /></button>

function VersionSheet({ x, onClose }: { x: Verse; onClose: () => void }) {
  return <Sheet title="Bible version" onClose={onClose}><div className="flex flex-col gap-1">{VERSIONS.map(([k, n, m]) => (
    <button key={k} type="button" aria-pressed={k === x.ver} onClick={() => { onClose(); drop(); void inBible(x, k).then(ok => { if (ok) set({ shown: NONE }) }) }} className={`flex min-h-14 items-center gap-3 rounded-2xl px-3 ${k === x.ver ? 'bg-chip' : ''}`}><b className="w-11 text-[.875rem]">{k}</b><span className="min-w-0 flex-1"><span className="block font-semibold">{n}</span><span className="block text-[.8125rem] text-muted">{m}</span></span>{k === x.ver && <Icon n="check" size={20} w={2.2} />}</button>))}</div></Sheet>
}
const land = (v: SpeechSynthesisVoice) => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of((v.lang.replace('_', '-').split('-')[1] ?? '').toUpperCase()) ?? '' } catch { return '' } }
function VoiceSheet({ x, onClose }: { x: Verse; onClose: () => void }) {
  useVoices(); const [all, setAll] = useState(false), tl = x.ver in LANG, rec = recorded(x.ver), now = rec ? null : voice(x.ver), every = voices(x.ver, true), L = all ? [...every] : voices(x.ver, false).slice(0, 6)
  if (now && !L.includes(now)) L.unshift(now)
  const pick = (n: string) => { setOpts({ vo: { ...opts().vo, [x.ver]: n } }); stop(); play(x, 1) }
  const row = (k: string, t: string, s: string, on: boolean) => <button key={k} type="button" aria-pressed={on} onClick={() => pick(k)} className={`flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 py-2 ${on ? 'bg-chip' : ''}`}><span className="min-w-0 flex-1"><b className="block text-[.96875rem] leading-snug font-semibold">{t}</b><span className="text-[.84375rem] text-muted">{s}</span></span><Glyph n="play" size={20} />{on && <Icon n="check" size={20} w={2.4} />}</button>
  return (
    <Sheet title="Voice" onClose={() => { stop(); onClose() }}>
      <p className="text-[.875rem] leading-relaxed text-muted">{name(x)}, {verName(x.ver)}. Tap a voice to hear and choose it. Each Bible keeps its own.</p>
      {RECORDED && x.ver === 'BSB' && <><h3 className={head}>Recorded Bible</h3><div className="-mx-3">{row('rec', 'Hays', 'A real reader', rec)}</div></>}
      {L.length > 0 ? <><h3 className={head}>Voices on this phone</h3><div className="-mx-3">{L.map(v => row(v.name, voiceName(v.name), (tl ? 'Filipino' : `English${land(v) ? ', ' + land(v) : ''}`) + (/(premium|enhanced|natural|neural)/i.test(v.name) ? ' · clearer' : ''), v === now))}</div></>
        : <p className="my-4 text-[.9375rem] leading-relaxed text-muted">{tl ? 'This phone has no Filipino voice yet. On an iPhone, look in Settings, Accessibility, Spoken Content, Voices, and add a Filipino one. Then come back here.' : 'No voices found on this phone yet.'}</p>}
      {!all && every.length > L.length && <button type="button" className={`${pill} mt-3`} onClick={() => setAll(true)}>Show all voices</button>}
    </Sheet>
  )
}
const head = 'mt-4.5 mb-1.5 text-[.875rem] font-semibold text-muted'
