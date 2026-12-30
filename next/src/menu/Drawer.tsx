import { menu } from '../lib/nav'
import { Ic, IB, Lbl, Row } from './frame'
import type { On } from './Menu'
import { Themes } from './Settings'

export function Drawer({ close }: On) {
  return (
    <nav aria-label="Menu" data-drawer className="pointer-events-auto absolute inset-y-0 left-0 z-60 flex w-[300px] animate-[left_.32s_cubic-bezier(.32,.72,0,1)] flex-col rounded-r-[24px] bg-surface shadow-2 tl:w-[min(350px,92%)] txl:w-[min(350px,92%)]">
      <div className="flex items-center gap-[12px] pt-[18px] pr-[12px] pb-[14px] pl-[20px]">
        <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-primary font-serif text-[calc(22px*var(--tb))] font-semibold text-on-primary">V</span>
        <span className="flex-1"><span className="block font-serif text-[1.25rem] font-semibold">Verbo</span><span className="text-[.8125rem] text-muted">Works offline</span></span>
        <button type="button" aria-label="Close menu" onClick={close} className={IB}><Ic n="close" /></button>
      </div>
      <div className="flex-1 overflow-y-auto py-[8px]">
        <Row ic="plans" text="Reading plans" go={() => menu('plans')} />
        <Row ic="calendar" text="Calendar" go={() => menu('calendar')} />
        <Row ic="cloud" text="Offline and backup" go={() => menu('offline')} />
        <div className="h-[12px]" aria-hidden="true" />
        <Row ic="gear" text="Settings" go={() => menu('settings', true)} />
        <Row ic="compass" text="Quick tour" go={() => menu.only('tour')} arrow={null} />
        <Row ic="info" text="About and sources" go={() => menu('about')} />
        <Row ic="user" text="Your details" go={() => menu('details', true)} />
        <Row ic="bulb" text="Daily reminder" go={() => menu('remind', true)} />
        <Row ic="share" text="Share Verbo" go={() => menu('share')} />
      </div>
      <div className="px-[20px] pt-[10px] pb-[4px]"><Lbl className="mb-[8px]">Theme</Lbl><Themes low /></div>
      <p className="px-[20px] pt-[14px] pb-[22px] text-[max(11px,.75rem)] text-muted">Berean Standard Bible · all data on this phone</p>
    </nav>
  )
}
