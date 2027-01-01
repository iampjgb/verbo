import { ask } from '../lib/ask'
import { setTheme } from '../lib/display'
import { menu, peek, push, wish } from '../lib/nav'
import { get, type Theme } from '../lib/store'
import { goTo, newNote } from '../menu/go'
import { setView } from '../read/view'
import { showAll } from '../tabs/tabs'
import { toast } from '../ui/toast'

// what a tap on a row of Menus and tools does (tools.ts says which)
export function doTool(act: string) {
  const [k, v = ''] = act.split(/:(.*)/s), read = () => { const p = get('place'); goTo({ b: p.b, c: p.c, v: p.v }, false) }
  if (k === 'theme') { setTheme(v as Theme); toast(v === 'dark' ? 'Dark theme on' : v === 'white' ? 'White theme on' : 'Paper theme on') }
  else if (k === 'menu') menu(v)
  else if (k === 'low') menu(v, true)
  else if (k === 'tour') menu.only('tour')
  else if (k === 'read') { read(); ask(v === 'version' ? 'version' : 'display') }
  else if (k === 'view') { read(); setView(v === 'col2' ? { layout: 'single', col2: true } : v === 'grk' ? { layout: 'compare', ver2: 'GRK' } : v === 'guide' ? { layout: 'split', res: 'guide' } : v === 'comm' ? { layout: 'split', res: 'comm' } : { layout: v as 'single' | 'compare' | 'split' }) }
  else if (k === 'margin') push('margin')
  else if (k === 'player') push('player')
  else if (k === 'tabs') showAll()
  else if (k === 'study' || k === 'chap') { const p = get('place'); read(); peek(k === 'study' ? { kind: 'study', b: p.b, c: p.c, v: p.v || 1, tab: v } : { kind: 'study', b: p.b, c: p.c, tab: v }) }
  else if (k === 'go') push(v)
  else if (k === 'home') { push(''); ask(v === 'bg' ? 'homeBg' : 'homeEdit') }
  else if (k === 'note') { if (v === 'dev') { wish.devotion = 'new'; push('journal') } else newNote() }
}
