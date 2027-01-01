import { useCallback, useEffect, useRef, useState } from 'react'
import type { Go } from '../App'
import { LANG, bookName, gap, joined, label, textFile, verName, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { get, put, useStore } from '../lib/store'
import { toast } from '../ui/toast'
import { VoiceSheet } from './Voice'
import { clock, line, meta, narName, repeat, save, seek, sleep, speed, step, to, toggle, vName } from './engine'
import { S, listen, nar, rec, saved, set, useAudio, voice } from './start'
import './audio.css'
import { TabsSq } from '../tabs/Square'

// Before anything was started the page shows the chapter that is open in the reader, and the first tap starts it
const live = (f: () => void) => S.on ? f() : listen(S.b, S.c, S.v, S.ver)
const Svg = ({ d, size = 24, fill }: { d: string; size?: number; fill?: boolean }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? undefined : 'currentColor'} strokeWidth={size < 20 ? 2 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>

// The full player: #player
export default function Player({ back }: { go: Go; back: () => void }) {
  useState(() => { if (!S.on) { const p = get('place'); set({ ...p, ver: get('prefs').ver, playing: false, alt: '', have: 0, rate: S.rate }) } })
  useAudio(s => s.n + s.alt + s.ver); useStore('prefs')
  const b = useAudio(s => s.b), c = useAudio(s => s.c), ver = useAudio(s => s.ver), [pick, setPick] = useState(false), dark = saved().focus
  return (
    <section aria-label="Player" className={`aup ${dark ? 'dim' : ''} fixed inset-0 z-40 flex flex-col bg-bg text-ink wl:left-23`}>
      <header className="mx-auto flex w-full flex-none items-center gap-1.5 px-2 wl:max-w-205 pt-[calc(6px+env(safe-area-inset-top))] pb-1">
        <button type="button" className="icb" aria-label="Close the player" onClick={back}><Svg d="m6 9 6 6 6-6" /></button>
        <div className="min-w-0 flex-1 text-center"><h1 className="truncate text-[1.0625rem] font-bold">{bookName(b, ver)} {c} <span className="ml-0.5 text-[.8125rem] font-semibold text-muted">{ver}</span></h1><p className="truncate text-[.8125rem] text-muted">{line()}</p></div>
        <span className="w-11" />
      <TabsSq /></header>
      <Verses key={`${b} ${c} ${ver}`} b={b} c={c} ver={ver} />
      <Controls voice={() => setPick(true)} />
      {pick && <VoiceSheet onClose={() => setPick(false)} />}
    </section>
  )
}

function Verses({ b, c, ver }: { b: number; c: number; ver: string }) {
  const f = textFile(ver, b), A = useData<Text>(f)?.[c], v = useAudio(s => s.v), box = useRef<HTMLDivElement>(null), fs = Math.min(34, Math.max(17, useStore('prefs').fs + 5)), [away, setAway] = useState(false), t = useRef(0), first = useRef(true)
  const see = useCallback(() => {
    const e = box.current, n = e?.querySelector('[aria-current=true]'); if (!e || !n) return
    const r = n.getBoundingClientRect(), y = e.getBoundingClientRect()
    e.scrollTo({ top: Math.max(0, e.scrollTop + r.top - y.top - y.height * .32), behavior: first.current || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); first.current = false
  }, [])
  useEffect(() => { if (!away) see() }, [v, away, A, fs, see])
  const hold = () => { setAway(true); clearTimeout(t.current); t.current = window.setTimeout(() => setAway(false), 4000) }
  useEffect(() => () => clearTimeout(t.current), [])
  return <>
    <div ref={box} lang={LANG[ver] ?? 'en'} onTouchMove={hold} onWheel={hold} onKeyDown={e => { if (/^(Arrow|Page|Home|End)/.test(e.key)) hold() }} className="aut min-h-0 flex-1 overflow-y-auto overscroll-contain px-6.5 pt-[24vh] wl:px-[max(26px,calc(50%-383px))]" style={{ fontSize: fs }}>
      {!A && (isBad(f) ? <div className="font-sans text-[.9375rem]"><p>This chapter’s text couldn’t be loaded. Check your internet, then try again.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => retry(f)}>Try again</button></div> : <p role="status" className="font-sans text-[.9375rem] text-muted">Loading…</p>)}
      {A?.map((x, i) => {
        if (joined(ver, A, i)) return null
        let z = i; while (joined(ver, A, z + 1)) z++
        const on = v > i && v <= z + 1
        return <button key={i} type="button" aria-current={on} aria-label={x ? undefined : `Verse ${i + 1}. ${gap(ver, A, i)}`} onClick={() => S.on ? to(i + 1) : listen(b, c, i + 1, ver)} className={`auv ${on ? 'on' : ''}`}><sup>{label(ver, A, i)}</sup>{x || <i className="text-[.8em]">{gap(ver, A, i)}</i>}</button>
      })}
      <div className="h-[46vh]" />
    </div>
    <div className="relative h-0">{away && <button type="button" className="btn absolute bottom-3 left-1/2 w-max -translate-x-1/2 bg-surface shadow-2" onClick={() => { clearTimeout(t.current); setAway(false) }}>Back to the verse being read</button>}</div>
  </>
}

const Pill = ({ d, on, children, ...p }: { d: string; on?: boolean; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" className={`aul ${on ? 'on' : ''}`} {...p}><Svg d={d} size={15} />{children}</button>
function Controls({ voice: choose }: { voice: () => void }) {
  useAudio(s => s.n + s.alt)
  const playing = useAudio(s => s.playing), load = useAudio(s => s.load), v = useAudio(s => s.v), pos = useAudio(s => s.pos), dur = useAudio(s => s.dur), rate = useAudio(s => s.rate), rep = useAudio(s => s.rep), sl = useAudio(s => s.sleep), have = useAudio(s => s.have), getting = useAudio(s => s.getting), none = useAudio(s => s.novoice), [help, setHelp] = useState(false)
  const b = useAudio(s => s.b), c = useAudio(s => s.c), ver = useAudio(s => s.ver), n = useData<Text>(textFile(ver, b))?.[c]?.length || 1
  const r = rec(), focus = saved().focus, vo = r ? null : voice(), who = r ? narName(nar()) : vo ? vName(vo.name) : 'Phone', title = `${bookName(b, ver)} ${c}`
  const REP = { off: 'Loop off', chapter: 'Loop chapter', verse: 'Loop verse' }[rep]
  return (
    <div className="auc mx-auto w-full flex-none wl:max-w-205">
      <div>
        <input type="range" min={r ? 0 : 1} max={r ? Math.max(1, Math.round(dur)) : n} value={r ? Math.round(pos) : v} onChange={e => { const x = +e.target.value; if (S.on) seek(x) }} aria-label={r ? 'Position in the chapter' : 'Verse'} aria-valuetext={r ? `${clock(pos)} / ${dur ? clock(dur) : '–:––'}` : `Verse ${v} of ${n}`} />
        <div className="flex justify-between text-[.75rem] tabular-nums opacity-80"><span>{r ? clock(pos) : `Verse ${v}`}</span><span role="status">{load && playing ? 'Loading…' : ''}</span><span>{r ? dur ? clock(dur) : '' : `of ${n}`}</span></div>
        <div className="my-1 flex items-center justify-between">
          <button type="button" className="auk text-[.9375rem] font-bold" aria-label={`Speed ${rate} times`} onClick={speed}>{rate}×</button>
          <button type="button" className="auk" aria-label="Previous verse" onClick={() => live(() => step(-1))}><Svg fill d="M18 6 9 12l9 6zM6 6h2v12H6z" /></button>
          <button type="button" className="aug" aria-label={playing ? 'Pause' : 'Play'} onClick={() => live(toggle)}><Svg fill size={28} d={playing ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M7 5v14l12-7z'} /></button>
          <button type="button" className="auk" aria-label="Next verse" onClick={() => live(() => step(1))}><Svg fill d="M6 6l9 6-9 6zM16 6h2v12h-2z" /></button>
          <button type="button" className={`auk ${rep === 'off' ? '' : 'on'}`} aria-label={REP} onClick={repeat}><Svg size={22} d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4" />{rep === 'verse' && <b aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-1/2 text-[.6875rem]">1</b>}</button>
        </div>
        <div role="group" aria-label="Player options" className="aur">
          <Pill d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3" aria-label={`Voice: ${r ? `${who}, BSB recording` : vo ? vo.name : 'phone voice'}. Change`} onClick={choose}><span className="max-w-24 truncate">{who}</span><Svg size={13} d="m6 9 6 6 6-6" /></Pill>
          <Pill d="M21 12.800A9 9 0 1 1 11.200 3 7 7 0 0 0 21 12.800z" on={!!sl} aria-label={sl ? sl < 0 ? 'Sleep timer: stops at the end of the chapter' : `Sleep timer: ${sl} minutes` : 'Sleep timer, off'} onClick={() => live(sleep)}>{sl ? sl < 0 ? 'Chapter end' : `${sl} min` : 'Sleep'}</Pill>
          <Pill d="M12 4v11M7 10l5 5 5-5M5 20h14" on={!!have} aria-busy={getting} aria-label={have ? `Remove the saved audio of ${title}` : `Save ${title} audio for listening offline`} onClick={() => ver === 'BSB' ? void save() : toast('Phone voices need no download. Recordings are for the BSB.')}>{getting ? 'Saving…' : have ? 'Saved' : 'Save'}</Pill>
          <Pill d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" on={focus} aria-pressed={focus} aria-label="Focus: a dark page while it reads" onClick={() => { saved({ focus: !focus }); meta() }}>Focus</Pill>
        </div>
        {none && <div role="note" className="mt-2.5 rounded-[14px] bg-white/10 px-3.5 py-3 text-[.875rem] leading-snug">
          <p>This phone has no Filipino voice, so {verName(ver)} can’t be read aloud in Filipino yet.</p>
          <div className="mt-2.5 flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded-full bg-white px-3.5 font-semibold text-rose-ink" onClick={() => { const was = ver; put('prefs', { ...get('prefs'), ver: 'BSB' }); if (!S.playing) toggle(); toast('Now reading the BSB', { label: 'Back to ' + was, go: () => put('prefs', { ...get('prefs'), ver: was }) }) }}>Listen to the BSB in English</button><button type="button" aria-expanded={help} className="min-h-11 rounded-full border border-white/60 px-3.5 font-semibold" onClick={() => setHelp(!help)}>How to add a voice</button></div>
          {help && <p className="mt-2.5">Open your phone’s Settings and search for Text-to-speech. Add a Filipino voice there if your phone offers one, then come back and press play. Some phones, including iPhone, may not offer a Filipino voice.</p>}
        </div>}
      </div>
    </div>
  )
}
