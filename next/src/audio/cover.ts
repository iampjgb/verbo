// The square picture on the lock screen: a copy of the player's page, with the verse being read near the top
export async function cover(vs: string[], v: number, dark: boolean, fs: number): Promise<{ src: string; n: number } | null> {
  if (!vs.length) return null
  try { await Promise.all([document.fonts.load(`400 ${fs}px Literata`), document.fonts.load('700 12px Inter')]) } catch { /* drawn with the phone's own letters */ }
  const st = getComputedStyle(document.documentElement), col = (k: string) => st.getPropertyValue(k).trim(), bg = dark ? '#121212' : col('--bg'), soft = dark ? 'rgba(242,242,242,.5)' : col('--muted'), ink = dark ? '#F5F5F5' : col('--ink'), pri = !dark ? col('--primary') : document.documentElement.dataset.theme === 'eink' ? ink : '#FF7A90'
  const W = 390, k = Math.max(2, Math.min(3, Math.round(devicePixelRatio || 2))), n = W * k, c = document.createElement('canvas'); c.width = c.height = n
  const g = c.getContext('2d'); if (!g) return null
  g.scale(k, k); g.textBaseline = 'middle'
  const px = 26, lh = fs * 1.5, serif = `${fs}px Literata, Georgia, serif`, small = '700 12px Inter, system-ui, sans-serif'
  const lay = (i: number) => {
    g.font = small; const sw = g.measureText(String(i)).width + 6; g.font = serif
    const lines: string[] = []; let cur = ''
    for (const w of vs[i - 1].replace(/\s+/g, ' ').trim().split(' ')) { const t = cur ? cur + ' ' + w : w; if (cur && g.measureText(t).width > W - px * 2 - (lines.length ? 0 : sw)) { lines.push(cur); cur = w } else cur = t }
    if (cur) lines.push(cur)
    return { sw, lines, h: lines.length ? lines.length * lh + 20 : 0 }
  }
  const draw = (i: number, y: number, on: boolean) => {
    const L = lay(i)
    L.lines.forEach((t, j) => { const m = y + 10 + j * lh + lh / 2; if (!j) { g.font = small; g.fillStyle = on ? pri : soft; g.fillText(String(i), px, m - fs * .32) } g.font = serif; g.fillStyle = on ? ink : soft; g.fillText(t, px + (j ? 0 : L.sw), m) })
    return L.h
  }
  const y0 = v <= 1 ? 29 : 18; let y = y0 + draw(v, y0, true)
  for (let i = v + 1; i <= vs.length && y < W; i++) y += draw(i, y, false)
  let up = y0; for (let i = v - 1; i >= 1 && up > 0; i--) { up -= lay(i).h; draw(i, up, false) }
  g.globalCompositeOperation = 'destination-out'; const f = g.createLinearGradient(0, W * .75, 0, W); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = f; g.fillRect(0, W * .75, W, W * .25)
  g.globalCompositeOperation = 'destination-over'; g.fillStyle = bg; g.fillRect(0, 0, W, W)
  return { src: c.toDataURL('image/png'), n }
}
