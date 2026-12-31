// A tall picture of the verse for the Lock Screen, 1080 × 1920: the verse on its background, darkened like the card.
// It stands in for the live app's share designer opened at 9:16, which the trial doesn't have yet.
import { get } from '../../lib/store'
import { file } from '../../notes/db'
import { toast } from '../../ui/toast'
import { INK_DARK, INK_LIGHT, paintBg, validBg } from './paint'

const W = 1080, H = 1920

async function drawPic(ctx: CanvasRenderingContext2D, bg: string): Promise<boolean> {
  const p = get('votd').pics?.find(x => 'p:' + x.id === bg); if (!p) return false
  const b = await file(p.id).catch(() => undefined); if (!(b instanceof Blob)) return false
  let im: ImageBitmap
  try { im = await createImageBitmap(b) } catch { return false }
  const k = Math.max(W / im.width, H / im.height), dw = im.width * k, dh = im.height * k
  ctx.drawImage(im, -(dw - W) * p.x / 100, -(dh - H) * p.y / 100, dw, dh); im.close()
  ctx.fillStyle = `rgba(0,0,0,${p.sh})`; ctx.fillRect(0, 0, W, H)
  return true
}

// words broken into lines that fit the width
function wrap(ctx: CanvasRenderingContext2D, t: string, max: number): string[] {
  const out: string[] = []; let ln = ''
  for (const w of t.split(/\s+/).filter(Boolean)) {
    const n = ln ? ln + ' ' + w : w
    if (ln && ctx.measureText(n).width > max) { out.push(ln); ln = w } else ln = n
  }
  if (ln) out.push(ln)
  return out
}

async function make(o: { text: string; ref: string; bg: string }): Promise<Blob | null> {
  try { await Promise.all([document.fonts?.load('60px Literata'), document.fonts?.load('600 40px Inter')]) } catch { /* the fallback fonts */ }
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d'); if (!ctx) return null
  let light = false
  if (!(o.bg.startsWith('p:') && await drawPic(ctx, o.bg))) {
    const b = validBg(o.bg) && !o.bg.startsWith('p:') ? o.bg : 's:sea'
    light = paintBg(ctx, W, H, b)
    if (!light) { // as on the card: scenes darker, dark colours a little
      const [a, z] = b.startsWith('s:') ? [.42, .52] : [.14, .2], g = ctx.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, `rgba(0,0,0,${z})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    }
  }
  const text = o.text.replace(/⟦\d+⟧ ?/g, '').trim(), pad = W * .1, max = W - 2 * pad
  // the largest size from 72 px down at which the verse fits the middle of the screen, below where the clock is
  let fs = 72, lines: string[] = []
  for (; fs >= 30; fs -= 2) { ctx.font = `${fs}px Literata, Georgia, serif`; lines = wrap(ctx, text, max); if (lines.length * fs * 1.5 <= H * .5) break }
  const lh = fs * 1.5, refFs = Math.round(fs * .72), block = lines.length * lh + fs * .7 + refFs * 1.2
  let y = H * .56 - block / 2 + fs * 1.1
  ctx.fillStyle = light ? INK_DARK : INK_LIGHT; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'
  ctx.font = `${fs}px Literata, Georgia, serif`
  for (const l of lines) { ctx.fillText(l, W / 2, y); y += lh }
  y += fs * .2; ctx.globalAlpha = .92; ctx.font = `600 ${refFs}px Inter, system-ui, sans-serif`; ctx.fillText(o.ref, W / 2, y, max)
  ctx.globalAlpha = .7; ctx.font = `600 ${Math.round(W * .024)}px Inter, system-ui, sans-serif`; ctx.fillText('Verbo', W / 2, H - pad * .9)
  ctx.globalAlpha = 1
  return new Promise(ok => c.toBlob(ok, 'image/png'))
}

export async function lockPicture(o: { text: string; ref: string; bg: string }): Promise<void> {
  const b = await make(o).catch(() => null)
  if (!b) { toast('Couldn’t make the picture. Try again.'); return }
  const name = (o.ref || 'Verse').replace(/[\\/:*?"<>|]+/g, '-').trim() + '.png', f = new File([b], name, { type: 'image/png' })
  if (navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); toast('Picture ready'); return } catch (e) { if ((e as Error).name === 'AbortError') return }
  }
  const u = URL.createObjectURL(b), a = document.createElement('a')
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 30000)
  toast('Picture saved')
}
