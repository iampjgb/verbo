import type { ReactNode } from 'react'
import { Low } from './Low'

// A drawer from the bottom with its name, Close and a padded body: the shared drawer (Low.tsx) in its usual dress
// sub: a line under its name. foot: stays at the bottom while the rest scrolls. back: a Back arrow before the title, for a page inside the drawer (backName: what it says)
// done: a Done button in place of the cross (Edit Home). label: its name, when that isn't the title. stay: only its own buttons close it (a recording is running)
// tall: as high as the screen allows. end: a few words before the cross (2 of 5). high: a fixed height (72%). over: what it is, small and in color above its name
// live: nothing is added around its parts, which bring the live app's own measures (a string: classes for the part that scrolls); with a way back there is no cross. acts: buttons before the cross
export const Sheet = ({ title, label, pin, foot, end, acts, live = false, ...p }: { title: string; sub?: ReactNode; onClose: () => void; children: ReactNode; pin?: ReactNode; foot?: ReactNode; back?: () => void; done?: boolean; label?: string; stay?: boolean; tall?: boolean; end?: string; high?: string; over?: string; live?: boolean | string; acts?: ReactNode; backName?: string }) =>
  <Low name={label ?? title} title={title} {...p} closeable={live === false || !p.back} right={end || acts ? <>{end && <span className="mr-[4px] text-[.875rem] text-muted">{end}</span>}{acts}</> : undefined}
    pin={pin && (live !== false ? pin : <div className="flex-none px-[20px] pt-[4px] pb-[12px] leading-[1.5]">{pin}</div>)}
    foot={foot && (live !== false ? foot : <div className="flex-none px-[20px] pt-[10px] pb-[calc(14px+env(safe-area-inset-bottom))] leading-[1.5]">{foot}</div>)}
    body={live !== false ? typeof live === 'string' ? live : 'pb-[calc(20px+env(safe-area-inset-bottom))]' : `leading-[1.5] px-[20px] ${foot ? 'pb-[16px]' : 'pb-[calc(24px+env(safe-area-inset-bottom))]'}`} />
