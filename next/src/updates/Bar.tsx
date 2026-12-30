import { useMenu } from '../lib/nav'
import { apply, later, useUpdate } from './index'

// The notice: above the row of tabs, or lower while a page or drawer covers the tabs
const B = 'inline-flex min-h-[40px] items-center justify-center rounded-full border px-[18px] text-[.9375rem] font-semibold active:opacity-70'
export function UpdateBar({ covered }: { covered: boolean }) {
  const s = useUpdate(), path = useMenu(), next = s.list.find(x => x.v !== s.run && s.list[0] === x)
  if (!s.ready || (s.hide && !s.working) || path === 'menu/about') return null
  return <div role="status" data-update className={`fixed right-[12px] left-[12px] z-88 mx-auto flex max-w-[516px] items-center gap-[8px] rounded-[16px] bg-bar py-[10px] pr-[10px] pl-[16px] text-on-bar shadow-2 transition-[bottom] duration-240 ls:bottom-[10px] lg:bottom-[20px] ${covered ? 'bottom-[calc(16px+env(safe-area-inset-bottom))]' : 'bottom-[84px]'}`}>
    <span className="min-w-0 flex-1 text-[.875rem] leading-[1.35]">A new version is ready.{next && <span className="block text-[.8125rem] opacity-85">{next.title}</span>}</span>
    <button type="button" onClick={later} className={`${B} border-transparent text-on-bar`}>Later</button>
    <button type="button" onClick={apply} disabled={s.working} aria-busy={s.working} className={`${B} border-surface bg-surface text-ink disabled:opacity-50`}>{s.working ? 'Updating…' : 'Update'}</button>
  </div>
}
