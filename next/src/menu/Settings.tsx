import { useRef, type ReactNode } from 'react'
import { canPhone, dayTheme, SIZES, setDisp, setSize, setTheme } from '../lib/display'
import { menu, menuBack } from '../lib/nav'
import { get, put, useStore, type Prefs, type Theme } from '../lib/store'
import { ALL, isMine, listOf, moveTo, resetTier, setTier, shown, toggle, type Which } from '../lib/stx'
import { FONTS } from '../read/Chapter'
import { hap } from '../ui/hap'
import { Chip, Choice, clock12, Ic, IB, Lbl, Low, PILL, Range, Row, Seg, SwRow, Time } from './frame'
import type { On } from './Menu'

const set = (x: Partial<Prefs>) => put('prefs', { ...get('prefs'), ...x })
const THEMES: [Theme, string, string, string][] = [['eink', 'Paper', '#D3D4CF', '#1C1D1A'], ['paper', 'Cream', '#FFFBF7', '#222222'], ['white', 'White', '#FFFFFF', '#222222'], ['dark', 'Dark', '#121212', '#F2F2F2']]
const NAME = Object.fromEntries(THEMES.map(t => [t[0], t[1]])) as Record<Theme, string>, NAMES = THEMES.map(t => [t[0], t[1]] as [string, string])
export function Themes({ low }: { low?: boolean }) {
  const { theme } = useStore('prefs')
  return <div role="group" aria-label="Theme" className={`flex gap-[8px] txl:flex-wrap ${low ? 'tl:flex-wrap' : ''}`}>{THEMES.map(([k, t, bg, ink]) => <button key={k} type="button" aria-pressed={k === theme} onClick={() => setTheme(k)} className={`flex min-w-0 flex-1 flex-col items-center gap-[6px] text-[max(11px,calc(12.5px*min(var(--ts),1.4)))] font-semibold active:opacity-70 txl:flex-[1_0_40%] ${low ? 'tl:flex-[1_0_40%]' : ''}`}>
    <i aria-hidden="true" style={{ background: bg, color: ink }} className={`flex w-full items-center justify-center rounded-[14px] font-serif font-semibold not-italic ${k === theme ? 'border-[3px] border-primary' : 'border border-control'} ${low ? 'h-[42px] text-[calc(17px*min(var(--ts),1.4))]' : 'h-[52px] text-[calc(20px*min(var(--ts),1.4))]'}`}>Aa</i><span>{k === theme && '\u2713\u00a0'}{t}</span></button>)}</div>
}
const A = 'relative after:absolute after:-inset-[6px] after:content-[""] active:opacity-70'
const Reset = ({ name, go }: { name: string; go: () => void }) => <button type="button" aria-label={name} onClick={go} className={`min-h-[32px] px-[2px] text-[.875rem] font-semibold text-primary ${A}`}>Reset</button>
const Head = ({ t, now, name, go }: { t: string; now: ReactNode; name: string; go: () => void }) => <div className="flex items-center justify-between"><Lbl>{t}</Lbl><span className="flex items-center gap-[6px]"><span className="text-[.875rem] font-semibold text-muted">{now}</span><Reset name={name} go={go} /></span></div>
const Big = ({ name, go, big, app }: { name: string; go: () => void; big?: boolean; app?: boolean }) => <button type="button" aria-label={name} onClick={go} className={`min-h-[44px] min-w-[32px] text-center font-semibold ${A} ${app ? 'font-sans' : 'px-[6px] font-serif'} ${app ? big ? 'text-[26px]' : 'text-[14px]' : big ? 'text-[calc(26px*var(--tb))]' : 'text-[.875rem]'}`}>A</button>

export function Settings({ close, sub }: On) {
  const p = useStore('prefs'), d = useStore('disp'), stx = useStore('stx'), ph = !!d.tsPh && canPhone(), phone = d.by === 'phone', day = dayTheme(), i = SIZES.reduce((a, x, k) => Math.abs(x - p.ts) < Math.abs(SIZES[a] - p.ts) ? k : a, 0)
  const size = (k: number) => { const x = SIZES[Math.max(0, Math.min(SIZES.length - 1, k))]; if (x === p.ts && !ph) return; setSize(x); hap() }, fs = (n: number) => set({ fs: Math.max(14, Math.min(28, n)) })
  const inp = 'box-border h-[44px] rounded-[12px] border border-control bg-surface px-[10px] text-[max(16px,1rem)] text-ink'
  return (
    <Low name="Settings" close={close} sub={sub}>
      <button type="button" onClick={() => menu('study')} className="flex min-h-[60px] w-full items-center gap-[12px] line-t [--lc:color-mix(in_srgb,var(--ink)_8%,transparent)] px-[20px] pt-[9px] pb-[8px] active:opacity-70"><span className="flex w-[28px] justify-center"><Ic n="sliders" /></span><span className="flex flex-1 flex-col"><span className="text-[.9375rem] font-semibold">Basic or Pro</span><span className="text-[max(11px,.78125rem)] text-muted">Now: {(stx.t === 'pro' ? 'Pro' : 'Basic') + (isMine(stx, p) ? ', customized' : '')}. Choose what Verbo shows</span></span><Ic n="next" size={18} zoom /></button>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Theme</Lbl><Themes />
        <SwRow bare name="Change theme by itself" on={d.auto} flip={() => setDisp({ auto: !d.auto, by: d.by ?? 'phone', day })} note={d.auto ? phone ? `${NAME[day]} when your phone is light, ${NAME[d.night]} when it’s dark` : `${NAME[day]} by day, ${NAME[d.night]} from ${clock12(d.from)}` : 'Follows your phone’s light or dark setting, or the time'} />
        {d.auto && <><Seg name="Change theme" className="mt-[2px] mb-[10px]" now={phone ? 'phone' : 'clock'} on={by => setDisp({ by })} list={[['phone', 'With my phone'], ['clock', 'By time']]} />
          <div className="mt-[2px] mb-[6px] grid gap-[8px]">{([['Light', 'Day', day, 'to'], ['Dark', 'Night', d.night, 'from']] as const).map(([a, b, t, k]) => <div key={a} className="flex items-center gap-[8px]"><b className="w-[46px] text-[.875rem] font-semibold">{phone ? a : b}</b><Choice label={`${b} theme`} list={NAMES} value={t} on={x => setDisp(k === 'to' ? { day: x as Theme } : { night: x as Theme })} className={inp} />{!phone && <Time label={`${b} starts at`} value={d[k]} on={x => setDisp({ [k]: x })} className={inp} />}</div>)}</div></>}
      </section>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Brightness</Lbl>
        <div className="flex min-h-[44px] items-center gap-[12px]"><Ic n="sun" size={18} /><Range name="Brightness" min={30} max={100} step={5} now={d.b} on={b => setDisp({ b })} /><Ic n="sun" size={23} /></div>
        <SwRow bare name="Dim a little at night" note={`From ${clock12(d.from)} to ${clock12(d.to)}`} on={d.dim} flip={() => setDisp({ dim: !d.dim })} />
      </section>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]"><Head t="App text" now={`${Math.round(p.ts * 100)}%`} name="Reset app text to 100%" go={() => size(1)} />
        <div className="flex items-center gap-[12px]"><Big app name="Smaller app text" go={() => size(i - 1)} /><Range name="App text size" min={0} max={6} now={i} say={`${Math.round(p.ts * 100)}%`} on={size} /><Big app big name="Larger app text" go={() => size(i + 1)} /></div>
        <p className="text-[.8125rem] leading-[1.45] text-muted">Menus, lists, cards, dictionaries and commentaries.</p>
        {canPhone() && <SwRow bare name="Use my iPhone’s text size" note="Follows the size you set in iPhone Settings" on={ph} flip={() => { if (ph) setSize(SIZES[i]); else setDisp({ tsPh: true }) }} />}
      </section>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]"><Head t="Bible text" now={p.fs} name="Reset text size to 18" go={() => fs(18)} />
        <div style={{ fontFamily: FONTS[p.font] ?? FONTS.Literata, fontSize: p.fs }} className="rounded-[14px] bg-chip px-[14px] py-[12px] leading-[1.55]">In the beginning was the Word, and the Word was with God.</div>
        <div className="flex items-center gap-[12px]"><Big name="Smaller text" go={() => fs(p.fs - 1)} /><Range name="Text size" min={14} max={28} now={p.fs} on={fs} /><Big big name="Larger text" go={() => fs(p.fs + 1)} /></div>
      </section>
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Font</Lbl><div role="group" aria-label="Font" className="grid grid-cols-4 gap-[8px] tm:grid-cols-3 tl:grid-cols-3 txl:grid-cols-2">{Object.entries(FONTS).map(([k, f]) => <button key={k} type="button" aria-pressed={k === p.font} onClick={() => set({ font: k })} className={`flex min-w-0 flex-col items-center gap-[3px] rounded-[14px] px-[2px] py-[8px] text-[max(11px,calc(11.5px*min(var(--ts),1.4)))] font-semibold active:opacity-70 ${k === p.font ? 'bg-primary text-on-primary' : 'bg-chip'}`}><em aria-hidden="true" style={{ fontFamily: f }} className="text-[calc(23px*min(var(--tb),1.1))] leading-[30px] font-normal not-italic">Ag</em><span>{k}</span></button>)}</div></section>
      <section className="flex flex-col gap-[10px] pt-[16px]"><Lbl className="px-[20px]">Line spacing</Lbl><div role="group" aria-label="Line spacing" className="flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] py-[2px] [scrollbar-width:none]">{([['compact', 'Compact'], ['comfortable', 'Comfortable'], ['airy', 'Airy']] as const).map(([k, t]) => <Chip key={k} on={p.sp === k} go={() => set({ sp: k })}>{t}</Chip>)}</div></section>
      <section className="pt-[12px]">
        <SwRow name="Verse numbers" on={p.nums} flip={() => set({ nums: !p.nums })} />
        <div className="ink:hidden"><SwRow name="Words of Jesus in red" on={p.red} flip={() => set({ red: !p.red })} /></div>
        <SwRow name="Cross-reference markers" on={p.letters} flip={() => set({ letters: !p.letters })} />
        <SwRow name="Pictures while reading" on={p.pics} flip={() => set({ pics: !p.pics })} />
        <SwRow name="Margin pencils" on={p.pen} flip={() => set({ pen: !p.pen })} />
      </section>
      <section className="flex flex-col gap-[10px] px-[20px] pt-[4px]"><Lbl>Greek in word study</Lbl><Seg name="Greek display" now={p.orig} on={orig => set({ orig })} list={[['original', 'Original'], ['translit', 'Transliteration'], ['both', 'Both']]} /></section>
      <section className="pt-[20px]"><Lbl className="px-[20px] pb-[4px]">Your data</Lbl>{([['cloud', 'Offline and backup', 'offline', 1], ['compass', 'Quick tour', 'tour', 1], ['info', 'About and sources', 'about', 1], ['user', 'Your details', 'details', 0], ['bulb', 'Daily reminder', 'remind', 0], ['share', 'Share Verbo', 'share', 1]] as const).map(([ic, t, to, a]) => <Row key={to} zoom ic={ic} text={t} go={() => to === 'tour' ? menu.only(to) : to === 'details' || to === 'remind' ? menu.swap(to) : menu(to)} arrow={a ? <Ic n="next" size={18} zoom /> : null} />)}</section>
    </Low>
  )
}

// ---------- Basic or Pro: what Study shows, in which order, and what the reading page shows
const Tick = ({ name, on, flip }: { name: string; on: boolean; flip: () => void }) => <button type="button" role="switch" aria-checked={on} aria-label={`Show ${name}`} onClick={flip} className={`relative h-[44px] w-[48px] flex-none self-start rounded-[12px] before:absolute before:top-[9px] before:left-0 before:box-border before:h-[26px] before:w-[48px] before:rounded-full before:border before:content-[''] active:opacity-70 ${on ? 'before:border-primary before:bg-primary' : 'before:border-control before:bg-surface'}`}><i className={`absolute top-[12px] h-[20px] w-[20px] rounded-[12px] transition-[left] duration-160 ${on ? 'left-[24px] bg-on-primary' : 'left-[4px] bg-muted'}`} /></button>
const Words = ({ t, d, off }: { t: string; d: string; off: boolean }) => <><span className={`text-[1rem] font-semibold ${off ? 'text-muted' : ''}`}>{t}</span><span className="mt-[1px] text-[.8125rem] leading-[1.4] text-muted">{d}</span></>
export function StudyEdit({ rest, close }: On) {
  const p = useStore('prefs'), s = useStore('stx'), cm = rest[0] === 'cm', k: Which = cm ? 'cm' : rest[0] === 'c' ? 'c' : 'v', g = listOf(k, s), all = ALL[k], names = shown('cm', s).map(id => ALL.cm.find(x => x[0] === id)?.[3] ?? '').filter(Boolean), list = useRef<HTMLDivElement>(null), name = s.t === 'pro' ? 'Pro' : 'Basic'
  void close // a tap beside it and Done go back to Settings
  // a row is dragged by its handle; the other rows make room as it passes
  const grab = (e: React.PointerEvent, i: number) => {
    if (e.button > 0) return; e.preventDefault(); e.stopPropagation(); const rows = [...list.current!.children] as HTMLElement[], row = rows[i], R = rows.map(r => r.getBoundingClientRect()), y0 = e.clientY, gap = rows.length > 1 ? R[1].top - R[0].bottom : 8, h = R[i].height + gap; let to = i
    row.dataset.lift = ''
    const mv = (ev: PointerEvent) => { const dy = ev.clientY - y0, c = R[i].top + R[i].height / 2 + dy; row.style.transform = `translateY(${dy}px)`; to = R.findIndex(r => c < r.bottom + gap / 2); if (to < 0) to = R.length - 1; rows.forEach((r, j) => { if (j !== i) r.style.transform = j > i && j <= to ? `translateY(${-h}px)` : j < i && j >= to ? `translateY(${h}px)` : '' }) }
    const up = (ev: PointerEvent) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); rows.forEach(r => { r.style.transform = ''; delete r.dataset.lift }); if (ev.type === 'pointerup' && to !== i) { moveTo(k, i, to); hap('snap') } }
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  }
  const step = (i: number, to: number) => { moveTo(k, i, to); requestAnimationFrame(() => list.current?.children[to]?.querySelector('button')?.focus()) }
  const LIST = 'flex flex-col rounded-[16px] bg-surface py-[4px] shadow-1', ROWS = 'grid items-center gap-x-[6px] py-[6px] pr-[10px]'
  return (
    <Low name="Edit Study" close={() => menuBack(cm ? 2 : 1)} body="scroll-pb-[24px] px-[20px] pt-[8px] pb-[calc(24px+env(safe-area-inset-bottom))]" head={<div className="flex min-h-[48px] touch-none items-center gap-[12px] px-[20px] select-none tl:min-h-[60px] tl:flex-none tl:py-[6px] txl:min-h-[60px] txl:flex-none txl:py-[6px]">{cm && <button type="button" aria-label="Back to Edit Study" onClick={() => menuBack()} className={`${IB} -ml-[12px]`}><Ic n="back" /></button>}<h2 className="min-w-0 flex-1 font-serif text-[calc(20px*min(var(--ts),1.45))] font-semibold tl:leading-[1.2] txl:leading-[1.2]">{cm ? 'Commentary' : 'Edit Study'}</h2><button type="button" onClick={() => menuBack(cm ? 2 : 1)} className={`${PILL} border-primary bg-primary text-on-primary shadow-p`}>Done</button></div>}>
      {!cm && <>
        <div role="group" aria-label="Start from" className="mb-[6px] grid grid-cols-2 gap-[10px]">{([['basic', 'Basic', 'Clean page. One short commentary, cross-references, words and notes.'], ['pro', 'Pro', 'Everything: all commentaries, people, maps, topics, pictures and more.']] as const).map(([t, n, d]) => <button key={t} type="button" aria-pressed={s.t === t} onClick={() => setTier(t)} className={`flex flex-col gap-[3px] rounded-[18px] px-[14px] py-[13px] active:opacity-70 ${s.t === t ? 'bg-tint shadow-[inset_0_0_0_2.5px_var(--primary)]' : 'bg-surface shadow-[var(--sh1),inset_0_0_0_1px_var(--line)]'}`}><b className={`font-serif text-[1.0625rem] font-semibold ${s.t === t ? 'text-primary' : ''}`}><span className="text-[.8125rem] leading-[1.4] text-ink2">{n}</span></b><span className="text-[.8125rem] leading-[1.4] text-ink2">{d}</span></button>)}</div>
        <Lbl className="mx-[2px] mt-[18px] mb-[8px]">Study panel</Lbl>
        <div role="group" aria-label="Which list" className="mb-[10px] inline-flex max-w-full gap-[2px] rounded-full bg-chip p-[3px]">{([['v', 'This verse'], ['c', 'Whole chapter']] as const).map(([x, t]) => <button key={x} type="button" aria-pressed={k === x} onClick={() => { if (k !== x) menu.swap('study' + (x === 'c' ? '/c' : '')) }} className={`relative min-h-[36px] flex-none rounded-full px-[14px] text-[.84375rem] font-semibold after:absolute after:inset-x-0 after:-inset-y-[4px] after:content-[''] active:opacity-70 ${k === x ? 'bg-raised text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}</div></>}
      <p className="mb-[12px] text-[.875rem] leading-[1.45] text-muted">{cm ? 'The first one that covers the chapter opens first.' : 'Drag to reorder. Switch off what you don’t need.'}</p>
      <div ref={list} className={LIST}>{g.o.map((id, i) => {
        const x = all.find(q => q[0] === id)!, off = !!g.off[id], more = k === 'v' && id === 'comm', d = more ? names.length > 3 ? `${names.length} commentaries` : names.join(', ') : x[2]
        return <div key={id} data-row className={`${ROWS} grid-cols-[44px_minmax(0,1fr)_auto] transition-transform duration-160 data-lift:relative data-lift:z-2 data-lift:rounded-[14px] data-lift:bg-surface data-lift:shadow-[0_10px_26px_rgba(0,0,0,.18)] data-lift:outline-2 data-lift:outline-primary data-lift:transition-none`}>
          <button type="button" aria-label={`Move ${x[1]}. Use the up and down arrow keys.`} onPointerDown={e => grab(e, i)} onKeyDown={e => { if (e.key === 'ArrowUp' && i) { e.preventDefault(); step(i, i - 1) } else if (e.key === 'ArrowDown' && i < g.o.length - 1) { e.preventDefault(); step(i, i + 1) } }} className="flex min-h-[44px] w-[44px] flex-none cursor-grab touch-none items-center justify-center text-ink"><Ic n="grip" size={20} zoom /></button>
          {more ? <button type="button" aria-label={`Choose commentaries. ${names.join(', ')}`} onClick={() => menu('study/cm')} className="relative flex min-h-[44px] min-w-0 flex-1 flex-col justify-center pr-[28px] active:opacity-70"><Words t={x[1]} d={d} off={off} /><span className="absolute top-1/2 right-[4px] -mt-[9px] text-muted"><Ic n="next" size={18} zoom /></span></button> : <span className="flex min-w-0 flex-1 flex-col"><Words t={x[1]} d={d} off={off} /></span>}
          <Tick name={x[1]} on={!off} flip={() => toggle(k, id)} /></div>
      })}</div>
      {!cm && <><Lbl className="mx-[2px] mt-[18px] mb-[8px]">Reading page</Lbl><div className={LIST}>{([['names', 'Name links', 'People and places you can tap'], ['letters', 'Cross-reference markers', 'Small letters after a verse'], ['pics', 'Pictures', 'Beside the headings'], ['par', 'Parallel passages', 'Also in Mark and Luke']] as const).map(([x, t, d]) => <div key={x} className={`${ROWS} grid-cols-[minmax(0,1fr)_auto] pl-[16px]`}><span className="flex min-w-0 flex-1 flex-col"><Words t={t} d={d} off={!p[x]} /></span><Tick name={t} on={p[x]} flip={() => set({ [x]: !p[x] })} /></div>)}</div>
        {isMine(s, p) && <button type="button" onClick={resetTier} className="mx-auto mt-[10px] block min-h-[44px] text-center text-[.875rem] font-medium text-muted active:opacity-70">Reset {name}</button>}</>}
    </Low>
  )
}
