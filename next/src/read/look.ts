import { useCallback } from 'react'
import app from '../gen/app.json'
import { BOOKS, CHAPTERS, RED, refKey } from '../lib/bible'
import { useStore } from '../lib/store'

// How a verse looks: its highlight, the words of Jesus, and whether it is picked. A highlight stays as it is when its verse is picked
export type Look = (n: number) => { bg: string | undefined; color: string | undefined; quiet: boolean; on: boolean }
export function useLook(i: number, sel: number[] | null): Look {
  const { b, c } = CHAPTERS[i], hl = useStore('hl'), { theme, red } = useStore('prefs')
  return useCallback(n => {
    const pal = app.hl[theme === 'dark' ? 'dark' : 'light'] as Record<string, string>, h = pal[hl[refKey(b, c, n)]], on = !!sel?.includes(n, 1), r = red && !!RED[`${BOOKS[b][0]} ${c}`]?.includes(n)
    return { on, bg: h ?? (on ? 'color-mix(in srgb, var(--primary) 16%, transparent)' : undefined), color: r ? h ? 'var(--redhl)' : 'var(--red)' : undefined, quiet: !!h || on || r }
  }, [b, c, hl, theme, red, sel])
}
