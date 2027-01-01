import { canPhone, dayTheme, SIZES, setDisp, setSize } from '../lib/display'
import { useStore, type Theme } from '../lib/store'
import { Choice, clock12, Ic, Lbl, Range, Seg, SwRow, Time } from './frame'

// The theme that changes by itself, brightness and the phone's own text size: the same in Settings and in Text and display of the reader.
// Lists and time wheels open inside the nearest <Box>
export const THEMES: [Theme, string, string, string][] = [['eink', 'Paper', '#D3D4CF', '#1C1D1A'], ['paper', 'Cream', '#FFFBF7', '#222222'], ['white', 'White', '#FFFFFF', '#222222'], ['dark', 'Dark', '#121212', '#F2F2F2']]
const NAME = Object.fromEntries(THEMES.map(t => [t[0], t[1]])) as Record<Theme, string>, NAMES = THEMES.map(t => [t[0], t[1]] as [string, string])
export function AutoTheme() {
  const d = useStore('disp'), phone = d.by === 'phone', day = dayTheme(); useStore('prefs')
  const inp = 'box-border h-[44px] rounded-[12px] border border-control bg-surface px-[10px] text-[max(16px,1rem)] text-ink'
  return <>
        <SwRow bare name="Change theme by itself" on={d.auto} flip={() => setDisp({ auto: !d.auto, by: d.by ?? 'phone', day })} note={d.auto ? phone ? `${NAME[day]} when your phone is light, ${NAME[d.night]} when it’s dark` : `${NAME[day]} by day, ${NAME[d.night]} from ${clock12(d.from)}` : 'Follows your phone’s light or dark setting, or the time'} />
        {d.auto && <><Seg name="Change theme" className="mt-[2px] mb-[10px]" now={phone ? 'phone' : 'clock'} on={by => setDisp({ by })} list={[['phone', 'With my phone'], ['clock', 'By time']]} />
          <div className="mt-[2px] mb-[6px] grid gap-[8px]">{([['Light', 'Day', day, 'to'], ['Dark', 'Night', d.night, 'from']] as const).map(([a, b, t, k]) => <div key={a} className="flex items-center gap-[8px]"><b className="w-[46px] text-[.875rem] font-semibold">{phone ? a : b}</b><Choice label={`${b} theme`} list={NAMES} value={t} on={x => setDisp(k === 'to' ? { day: x as Theme } : { night: x as Theme })} className={inp} />{!phone && <Time label={`${b} starts at`} value={d[k]} on={x => setDisp({ [k]: x })} className={inp} />}</div>)}</div></>}
  </>
}
export function Brightness() {
  const d = useStore('disp')
  return (
      <section className="px-[20px] pt-[14px]"><Lbl className="mb-[8px]">Brightness</Lbl>
        <div className="flex min-h-[44px] items-center gap-[12px]"><Ic n="sun" size={18} /><Range name="Brightness" min={30} max={100} step={5} now={d.b} on={b => setDisp({ b })} /><Ic n="sun" size={23} /></div>
        <SwRow bare name="Dim a little at night" note={`From ${clock12(d.from)} to ${clock12(d.to)}`} on={d.dim} flip={() => setDisp({ dim: !d.dim })} />
      </section>
  )
}
export function PhoneSize() {
  const p = useStore('prefs'), d = useStore('disp'), ph = !!d.tsPh && canPhone(), i = SIZES.reduce((a, x, k) => Math.abs(x - p.ts) < Math.abs(SIZES[a] - p.ts) ? k : a, 0)
  return canPhone() ? <SwRow bare name="Use my iPhone’s text size" note="Follows the size you set in iPhone Settings" on={ph} flip={() => { if (ph) setSize(SIZES[i]); else setDisp({ tsPh: true }) }} /> : null
}
export const Greek = ({ now, on }: { now: 'original' | 'translit' | 'both'; on: (k: 'original' | 'translit' | 'both') => void }) => <section className="flex flex-col gap-[10px] px-[20px] pt-[16px]"><Lbl>Greek in word study</Lbl><Seg name="Greek display" now={now} on={on} list={[['original', 'Original'], ['translit', 'Transliteration'], ['both', 'Both']]} /></section>
