import { useState } from 'react'
import { LANG } from '../lib/bible'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { NARS, accent, hear, pick, vName, voices } from './engine'
import { S, nar, rec, useAudio, voice } from './start'

export function VoiceSheet({ onClose }: { onClose: () => void }) {
  const ver = useAudio(s => s.ver), [all, setAll] = useState(false); useAudio(s => s.n + s.alt)
  const r = rec(), cur = voice(), every = voices(true), best = voices(false).slice(0, 6), list = all ? every : best
  if (!all && cur && !r && !list.some(v => v.name === cur.name)) list.unshift(cur)
  const H = ({ t, s }: { t: string; s: string }) => <div className="mt-3.5 mb-2 flex items-baseline justify-between gap-2.5 first:mt-0.5"><h3 className="text-[.875rem] font-semibold text-muted">{t}</h3><span className="text-right text-[.75rem] text-muted">{s}</span></div>
  return (
    <Sheet title="Voice" onClose={onClose}>
      {ver === 'BSB' && <><H t="BSB recordings" s="Need internet or a saved chapter" />
        <div role="radiogroup" aria-label="BSB recordings" className="flex gap-2">{NARS.map(([k, n]) => { const on = r && nar() === k; return <button key={k} type="button" role="radio" aria-checked={on} aria-label={`${n}, BSB recording`} onClick={() => { pick({ nar: k }); onClose() }} className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-[.875rem] font-semibold ${on ? 'bg-tint text-primary' : 'bg-chip'}`}>{on && <Icon n="check" size={16} w={2.6} />}{n}</button> })}</div></>}
      <H t="Phone voices" s="Work offline" />
      {list.length ? <div role="radiogroup" aria-label="Phone voices">{list.map(v => { const on = !r && cur?.name === v.name; return (
        <div key={v.name} role="presentation" className="flex min-h-12 items-center gap-2">
          <button type="button" role="radio" aria-checked={on} onClick={() => { const quiet = !S.playing; pick({ tts: v.name }); if (quiet) hear(v); onClose() }} className={`flex min-h-12 min-w-0 flex-1 items-center gap-1.5 px-1 ${on ? 'text-primary' : ''}`}>{on && <Icon n="check" size={16} w={2.6} />}<span className="truncate text-[.9375rem] font-semibold">{vName(v.name)}</span><span className="flex-none text-[.8125rem] text-muted">· {accent(v.lang)}{v.localService ? '' : ' · needs internet'}</span></button>
          <button type="button" className="icb" aria-label={`Hear ${v.name}`} onClick={() => hear(v)}><span className="flex h-9 w-9 items-center justify-center rounded-full bg-chip"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span></button>
        </div>) })}</div> : <p className="text-[.8125rem] text-muted">No phone voices for this language were found.</p>}
      {(every.length > list.length || all) && <button type="button" className="min-h-11 w-full px-1 text-[.875rem] font-semibold text-primary" onClick={() => setAll(!all)}>{all ? 'Show fewer voices' : `Show all ${every.length} voices`}</button>}
      <p className="mt-3 text-[.8125rem] leading-snug text-muted">{ver === 'BSB' ? 'BSB audio recordings are public domain, read by Bob Souer, Jordan Gilbert and Barry Hays. ' : `This version has no recording, so your phone reads it aloud${LANG[ver] ? ' with a Filipino voice, if it has one' : ''}. `}Phone voices work for every version, offline too.</p>
    </Sheet>
  )
}
