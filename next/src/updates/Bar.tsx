import { useMenu } from '../lib/nav'
import { apply, later, useUpdate } from './index'

// The notice: above the row of tabs, or lower while a page or drawer covers the tabs. It rises in; after Update it stays readable and turns a small ring until the new version opens
const B = 'inline-flex min-h-[40px] items-center justify-center rounded-full border px-[18px] text-[.9375rem] leading-[normal] font-semibold active:opacity-70'
export function UpdateBar({ covered }: { covered: boolean }) {
  const s = useUpdate(), path = useMenu(), next = s.list.find(x => x.v !== s.run && s.list[0] === x)
  if (!s.ready || (s.hide && !s.working) || path === 'menu/about') return null
  return <div role="status" data-update className={`fixed right-[12px] left-[12px] z-88 flex items-center gap-[8px] rounded-[16px] bg-bar py-[10px] pr-[10px] pl-[16px] text-on-bar shadow-2 transition-[bottom] duration-240 motion-safe:animate-[lift_.24s_cubic-bezier(.32,.72,0,1)] lg:bottom-[20px] lg:left-[104px] ls:right-[calc(12px+env(safe-area-inset-right))] ls:left-[calc(80px+env(safe-area-inset-left))] ${covered ? 'bottom-[calc(16px+env(safe-area-inset-bottom))] ls:bottom-[10px]' : 'bottom-[calc(80px+max(4px,env(safe-area-inset-bottom)))]'}`}>
    <span className="min-w-0 flex-1 text-[.875rem] leading-[1.35]">A new version is ready.{next && <span className="block text-[.8125rem] opacity-85">{next.title}</span>}</span>
    <button type="button" onClick={later} className={`${B} border-transparent text-on-bar`}>Later</button>
    <button type="button" onClick={apply} disabled={s.working} aria-busy={s.working} className={`${B} gap-[8px] border-on-bar bg-on-bar text-bar`}>{s.working && <span aria-hidden="true" className="h-[14px] w-[14px] flex-none rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" />}{s.working ? 'Updating…' : 'Update'}</button>
  </div>
}
