// What the verse card shows behind the words, as the live app's votdTile and the darkening it lays over it (extraHome)
import { useMemo } from 'react'
import { useStore, type VotdPic } from '../../lib/store'
import { paintBg, validBg } from './paint'
import { usePicUrl } from './pics'

// a scene or a colour as a 720 px picture, made once
const big = new Map<string, { url: string; light: boolean }>()
function painted(bg: string) {
  const had = big.get(bg); if (had) return had
  let t = { url: '', light: false }
  try { const c = document.createElement('canvas'); c.width = c.height = 720; const x = c.getContext('2d'); if (x) { const light = paintBg(x, 720, 720, bg); t = { url: c.toDataURL('image/jpeg', .86), light } } } catch { /* no canvas */ }
  if (t.url) big.set(bg, t)
  return t
}

export type Tile = { url: string; light: boolean; pic: VotdPic | null; pos: string; overlay: string }
const dim = (a: number | string, b: number | string = a) => `linear-gradient(rgba(0,0,0,${a}),rgba(0,0,0,${b})),`

// overlay is put in front of url(...) in background-image: 'linear-gradient(...),' or ''
export function useTile(bg: string): Tile {
  const { pics } = useStore('votd')
  const pic = bg?.startsWith('p:') && Array.isArray(pics) ? pics.find(p => p.id === bg.slice(2)) ?? null : null
  const purl = usePicUrl(pic?.id ?? '')
  return useMemo(() => {
    if (pic) return { url: purl, light: false, pic, pos: `${pic.x}% ${pic.y}%`, overlay: dim(pic.sh) }
    const b = validBg(bg) && !bg.startsWith('p:') ? bg : 's:sea', t = painted(b)
    return { url: t.url, light: t.light, pic: null, pos: 'center', overlay: t.light ? '' : b.startsWith('s:') ? dim('.42', '.52') : dim('.14', '.2') }
  }, [bg, pic, purl])
}
