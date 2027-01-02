import { useEffect, useState } from 'react'

// Which full pages this build has (library/people, library/things, library/charts …). They come with src/library/more.tsx; until then the buttons to them stay away
const files = import.meta.glob<{ MORE?: object }>('../library/more.tsx')
let has: string[] | null = null
export function usePages(): (k: string) => boolean {
  const [, set] = useState(0)
  useEffect(() => { const f = Object.values(files)[0]; if (has || !f) return; let on = true; f().then(m => { has = Object.keys(m.MORE ?? {}); if (on) set(1) }, () => {}); return () => { on = false } }, [])
  return k => !!has?.includes(k)
}
