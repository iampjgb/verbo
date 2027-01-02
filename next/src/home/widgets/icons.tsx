// The live app's small icons for widgets (index.html: i-w-grid, i-n-grip, i-w-users and the rest), drawn as lines like ui/Icon
const P = {
  grid: 'M6 4h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM15 4h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM6 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM15 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z',
  users: 'M12.500 8a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM2.500 20c1.200-3.400 3.600-5 6.500-5s5.300 1.600 6.500 5M16 4.600a3.500 3.500 0 0 1 0 6.800M18 15.300c1.600.7 2.800 2.200 3.500 4.700',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
  word: 'M5 6h14M5 11h9M5 16h12M5 20h6',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21c1.500-4 4.500-6 8-6s6.500 2 8 6',
  image: 'M6 4h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM10.600 10a1.600 1.600 0 1 1-3.200 0 1.600 1.600 0 0 1 3.200 0zM4 18l5-5 4 4 3-3 4 4',
  bm: 'M7 4h10v16l-5-4-5 4z',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  list: 'M9 6h11M9 12h11M9 18h11M3 6l1.500 1.500L7 5M3 12l1.500 1.500L7 11M3 18l1.500 1.500L7 17',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z',
  cal: 'M6.500 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3.500 10h17M8 3v4M16 3v4',
  share: 'M12 15V4M8 8l4-4 4 4M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6',
  book: 'M4 5.500A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.500zM20 5.500A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.500z',
}
// dots: the grip to drag a row, and More (three dots in a row)
const DOTS = { grip: [[9, 7], [15, 7], [9, 12], [15, 12], [9, 17], [15, 17]], more: [[5, 12], [12, 12], [19, 12]] }
export type WIconName = keyof typeof P | keyof typeof DOTS
export function WIcon({ n, size = 18, w = 1.8 }: { n: WIconName; size?: number; w?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      {n in DOTS ? DOTS[n as keyof typeof DOTS].map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={n === 'grip' ? 1.2 : 1.3} fill="currentColor" />) : <path d={P[n as keyof typeof P]} />}
    </svg>
  )
}
// the small square with a widget's icon, in its colour (.wic): the colour at 14% behind it
const KC = { rose: 'text-primary', green: 'text-ok', blue: 'text-link', violet: 'text-word', teal: 'text-ent', amber: 'text-warn' }
export function Wic({ n, kc, big }: { n: WIconName; kc: keyof typeof KC; big?: boolean }) {
  return <span aria-hidden="true" className={`flex flex-none items-center justify-center rounded-[10px] bg-[color-mix(in_srgb,currentColor_14%,transparent)] ${big ? 'h-9 w-9' : 'h-[34px] w-[34px]'} ${KC[kc]}`}><WIcon n={n} /></span>
}
