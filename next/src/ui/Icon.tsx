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
  note: 'M12 20h9M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z', trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  tick: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8.500 12l2.500 2.500 4.500-5', bullets: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',
  numbers: 'M10 6h10M10 12h10M10 18h10M4 4.500 5.500 4v5M4 14.500c.5-1 2.500-1 2.500.5 0 1-2.500 2-2.500 3h2.800', quote: 'M9 7c-3 1-4 3-4 6v4h5v-5H7.500M19 7c-3 1-4 3-4 6v4h5v-5h-2.500',
  undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', redo: 'm15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  study: 'M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 21H20',
  minus: 'M5 12h14', plus: 'M12 5v14M5 12h14',
}
export type IconName = keyof typeof P
export function Icon({ n, size = 22, w = 1.8 }: { n: IconName; size?: number; w?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={P[n]} /></svg>
}
