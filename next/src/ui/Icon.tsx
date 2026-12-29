const P: Record<string, string> = {
  home: 'M3 11 12 4l9 7M5 10v10h14V10',
  read: 'M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2M19 19v2H6',
  library: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  search: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.5-3.5',
  journal: 'M19 11V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M3 8h4M3 12h4M3 16h4M11 8h4M14 20.5l.6-2.7 5-5a1.45 1.45 0 0 1 2.1 2.1l-5 5z',
  devotion: 'M12 21c-2-1.7-4.8-2.3-9-2.3V9.5c1.7 0 3.2.1 4.5.4M12 21c2-1.7 4.8-2.3 9-2.3V9.5c-1.7 0-3.2.1-4.5.4M12 21v-5.5M12 12.3S7.900 9.800 7.900 6.700A2.300 2.300 0 0 1 12 5.300a2.300 2.300 0 0 1 4.100 1.400c0 3.100-4.100 5.600-4.100 5.600z',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  plan: 'M5.500 5h13a2 2 0 0 1 2 2v11.500a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3.500 10h17M8 3v4M16 3v4',
  next: 'm9 6 6 6-6 6', back: 'm15 6-6 6 6 6', close: 'M18 6 6 18M6 6l12 12', check: 'm5 12 5 5 9-10',
  copy: 'M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2',
  share: 'M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6',
  options: 'M4 7h10M18 7h2M4 17h4M12 17h8M18 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM12 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  minus: 'M5 12h14', plus: 'M12 5v14M5 12h14',
}
export type IconName = keyof typeof P
export function Icon({ n, size = 22, w = 1.8 }: { n: IconName; size?: number; w?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={P[n]} /></svg>
}
