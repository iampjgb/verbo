import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The offline worker gets the list of files of this build and a version made from their contents, so an old and a new build never mix.
function worker(): Plugin {
  return {
    name: 'trial-worker', apply: 'build', enforce: 'post',
    generateBundle(_, out) {
      const files = [...Object.keys(out).filter(f => !f.endsWith('.map')), ...readdirSync('public')].sort()
      const h = createHash('sha256')
      for (const f of Object.keys(out).sort()) { const o = out[f]; h.update(f); h.update(o.type === 'chunk' ? o.code : o.source) }
      for (const f of readdirSync('public').sort()) h.update(readFileSync('public/' + f))
      const src = readFileSync('src/sw.js', 'utf8')
      h.update(src)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: src.replace('__VERSION__', h.digest('hex').slice(0, 12)).replace('__BUILD__', build).replace('"__FILES__"', JSON.stringify(files)).replace('"__WARM__"', JSON.stringify(warm.list)).replace('"__FONTS__"', JSON.stringify(warm.fonts)) })
    },
  }
}
const build = JSON.parse(readFileSync('public/whatsnew.json', 'utf8')).versions[0].v as string, warm = JSON.parse(readFileSync('src/menu/live/warm.json', 'utf8')) as { list: string[]; fonts: string[] }
export default defineConfig({
  define: { __BUILD__: JSON.stringify(build) },
  base: './',
  plugins: [react(), tailwind(), worker()],
  build: { target: 'safari16', rollupOptions: { input: 'trial.html' } },
})
