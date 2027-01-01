import type { ReactNode } from 'react'
import { MenuButton } from '../../menu/Button'
import { TabsSq } from '../../tabs/Square'

// The top of every Journal page: the menu, or a way back in a folder; the square of the tabs, always last; and the name with its buttons
export const Top = ({ back, go }: { back?: string; go?: () => void }) => <div className="flex items-center justify-between px-[10px] pt-[calc(6px+env(safe-area-inset-top))]">{back ? <button type="button" className="icb active:opacity-70" aria-label={back} onClick={go}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button> : <MenuButton grow />}<TabsSq /></div>
export const Name = ({ t, children }: { t: string; children?: ReactNode }) => <div className="mb-[10px] flex min-h-[48px] items-center pr-[10px] pl-[20px] txl:flex-wrap"><h1 className="min-w-0 flex-1 font-serif text-[calc(30px*var(--tb))] font-semibold [overflow-wrap:anywhere] txl:flex-[1_0_auto]">{t}</h1>{children}</div>
// equal parts in one bar; they scroll when the letters are large
export const SEG = 'flex flex-none gap-[4px] rounded-full bg-chip p-[4px] tm:overflow-x-auto tm:overflow-y-hidden tm:[scrollbar-width:none] tl:overflow-x-auto tl:overflow-y-hidden tl:[scrollbar-width:none] txl:overflow-x-auto txl:overflow-y-hidden txl:[scrollbar-width:none]'
export const SEGB = 'min-h-[44px] flex-1 rounded-full px-[4px] text-center text-[.875rem] font-semibold max-[350px]:text-[.8125rem] active:opacity-70 tm:flex-[1_0_auto] tm:whitespace-nowrap tl:flex-[1_0_auto] tl:whitespace-nowrap txl:flex-[1_0_auto] txl:whitespace-nowrap'
