import { eraseTrial, leftAfterErase } from '../lib/store'
import { SWITCHED } from '../switch/where'

// The last page after Erase Verbo, with the look and the words of the live app's erase.html. The app is taken off the screen first, so nothing is saved back
export async function erase() {
  const c = getComputedStyle(document.documentElement), v = (k: string) => c.getPropertyValue(k).trim()
  const w = navigator.serviceWorker?.controller; if (w) await new Promise<void>(ok => { const m = new MessageChannel(); m.port1.onmessage = () => ok(); setTimeout(ok, 1500); w.postMessage({ type: 'gone' }, [m.port2]) })
  const m = document.createElement('main'), t = document.createElement('h1'), a = document.createElement('p'), b = document.createElement('p'), go = document.createElement('button')
  m.setAttribute('aria-live', 'polite'); t.tabIndex = -1; go.type = 'button'
  const style = document.createElement('style'); style.textContent = `body{margin:0;height:auto;min-height:100dvh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:calc(24px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom));background:${v('--bg')};color:${v('--ink')};font:400 1rem/1.55 -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif}main{width:100%;max-width:420px}h1{font-size:1.5rem;line-height:1.25;font-weight:700;margin:0 0 10px;outline:0}p{margin:0 0 14px;color:${v('--muted')};overflow-wrap:anywhere}button{display:block;width:100%;min-height:48px;margin:22px 0 0;padding:10px 18px;border:0;border-radius:24px;background:${v('--primary')};color:${v('--on-primary')};font:600 1rem/1.3 inherit;text-align:center}button:focus-visible{outline:3px solid ${v('--ink')};outline-offset:3px}[hidden]{display:none}`
  const say = (x: string, y: string, z = '', g = '', f?: () => void) => { t.textContent = document.title = x; a.textContent = y; b.textContent = z; b.hidden = !z; go.textContent = g; go.hidden = !g; go.onclick = f ?? null; if (g) t.focus() }
  m.append(t, a, b, go); document.head.append(style); document.body.replaceChildren(m); history.replaceState(null, '', location.pathname)
  const run = async () => {
    say('Erasing Verbo', 'Keep this page open for a moment.')
    let bad = true
    try {
      // other open windows hear this, stop saving and leave (lib/gone.ts); at /v3/ the live app's old windows hear theirs (vb-gone)
      localStorage.setItem('vnext-gone', String(Date.now())); if (SWITCHED) localStorage.setItem('vb-gone', String(Date.now())); await new Promise(r => setTimeout(r, 700))
      // a download that was on its way may still put a file down, so it looks again until nothing is there
      for (let i = 0; i < 5 && bad; i++) { await eraseTrial(); for (const k of Object.keys(sessionStorage)) if (k.startsWith('vnext-')) sessionStorage.removeItem(k); await new Promise(r => setTimeout(r, i ? 900 : 500)); bad = (await leftAfterErase()) > 0 }
      localStorage.removeItem('vnext-gone')
    } catch { bad = true }
    if (bad) return say('Not everything was erased', 'Something is still saved on this phone. Close other Verbo windows, then try again.', '', 'Try again', () => void run())
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    say('Verbo is erased', `Your notes, books and settings are gone from ${ios ? 'this app' : 'this phone'}. Backup files you saved elsewhere are still there.${ios ? ' If you also used Verbo in Safari, or added it to your Home Screen, erase it there too.' : ''}`, 'To remove Verbo itself, delete its icon from your Home Screen. To use it again, start again here. That needs internet.', 'Start again', () => location.replace(location.pathname))
  }
  await run()
}
