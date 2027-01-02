import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, renameSync } from 'node:fs'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The offline worker gets the list of files of this build and a version made from their contents, so an old and a new build never mix.
function worker(): Plugin {
  return {
    name: 'trial-worker', apply: 'build', enforce: 'post',
    generateBundle(_, out) {
      const files = [...Object.keys(out).filter(f => !f.endsWith('.map')).map(f => SWITCH && f === 'trial.html' ? 'index.html' : f), ...readdirSync('public')].sort()
      const h = createHash('sha256')
      for (const f of Object.keys(out).sort()) { const o = out[f]; h.update(f); h.update(o.type === 'chunk' ? o.code : o.source) }
      for (const f of readdirSync('public').sort()) h.update(readFileSync('public/' + f))
      const src = readFileSync('src/sw.js', 'utf8')
      h.update(src)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: src.replace('__VERSION__', h.digest('hex').slice(0, 12)).replace('__BUILD__', build).replace('__SWITCH__', SWITCH ? 'on' : 'off').replace('"__FILES__"', JSON.stringify(files)).replace('"__WARM__"', JSON.stringify(warm.list)).replace('"__FONTS__"', JSON.stringify(warm.fonts)) })
    },
  }
}
// VERBO_SWITCH=1 builds the app for /v3/, where it takes the place of the live app: index.html instead of trial.html, with the live app's name, its
// manifests (manifest.webmanifest and manifest-tablet.webmanifest stay the live app's own files in that folder, so a Home Screen app keeps the same id,
// start and storage) and its icons. tools/switch/assemble.sh puts the folder together. Without it, the trial is built for /next/ as before.
const SWITCH = process.env.VERBO_SWITCH === '1'
const SPLASH = '<link rel="apple-touch-startup-image" href="icons/splash-1290x2796.png" media="(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1179x2556.png" media="(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1284x2778.png" media="(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1170x2532.png" media="(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1125x2436.png" media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1242x2688.png" media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-828x1792.png" media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1242x2208.png" media="(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-750x1334.png" media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1206x2622.png" media="(device-width: 402px) and (device-height: 874px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1320x2868.png" media="(device-width: 440px) and (device-height: 956px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">\n<link rel="apple-touch-startup-image" href="icons/splash-1260x2736.png" media="(device-width: 420px) and (device-height: 912px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)">'
function asV3(): Plugin {
  const swap = (h: string, a: string, b: string) => { if (!h.includes(a)) throw new Error('trial.html changed: ' + a); return h.replace(a, b) }
  return {
    name: 'as-v3', apply: 'build',
    transformIndexHtml(h) {
      for (const [a, b] of [['<meta name="robots" content="noindex,nofollow">\n', ''], ['<title>Verbo Trial</title>', '<title>Verbo</title>'], ['content="Verbo Trial"', 'content="Verbo v3"'], ['href="./trial.webmanifest"', 'href="./manifest.webmanifest"'], ['<link rel="apple-touch-icon" href="./apple-touch-icon.png">', '<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png">\n' + SPLASH]]) h = swap(h, a, b)
      return h
    },
    // the page is written as trial.html and renamed once written (the offline worker's list already names it index.html)
    writeBundle(o) { const d = o.dir ?? 'dist'; if (!existsSync(d + '/trial.html')) throw new Error('no trial.html'); renameSync(d + '/trial.html', d + '/index.html') },
  }
}
const build = JSON.parse(readFileSync('public/whatsnew.json', 'utf8')).versions[0].v as string, warm = JSON.parse(readFileSync('src/gen/warm.json', 'utf8')) as { list: string[]; fonts: string[] }
export default defineConfig({
  define: { __BUILD__: JSON.stringify(build), __SWITCH__: JSON.stringify(SWITCH) },
  base: './',
  plugins: [react(), tailwind(), ...(SWITCH ? [asV3()] : []), worker()],
  build: { target: 'safari16', rollupOptions: { input: 'trial.html' } },
})
