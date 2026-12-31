import type { ReactNode } from 'react'
import { Low } from './Low'

// A drawer from the bottom with its name, Close and a padded body: the shared drawer (Low.tsx) in its usual dress
// sub: a line under its name. foot: stays at the bottom while the rest scrolls. back: a Back arrow before the title, for a page inside the drawer
// done: a Done button in place of the cross (Edit Home). label: its name, when that isn't the title
export const Sheet = ({ title, label, pin, foot, ...p }: { title: string; sub?: string; onClose: () => void; children: ReactNode; pin?: ReactNode; foot?: ReactNode; back?: () => void; done?: boolean; label?: string }) =>
  <Low name={label ?? title} title={title} {...p} pin={pin && <div className="flex-none px-[20px] pt-[4px] pb-[12px] leading-[1.5]">{pin}</div>}
    foot={foot && <div className="flex-none px-[20px] pt-[10px] pb-[calc(14px+env(safe-area-inset-bottom))] leading-[1.5]">{foot}</div>}
    body={`leading-[1.5] px-[20px] ${foot ? 'pb-[16px]' : 'pb-[calc(24px+env(safe-area-inset-bottom))]'}`} />
