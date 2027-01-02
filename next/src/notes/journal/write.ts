import { textFile, verses } from '../../lib/bible'
import { want } from '../../lib/data'
import { get } from '../../lib/store'
import { verseOfDay } from '../../lib/today'
import { at } from '../../mem/core'
import { fresh, type Note, type Tpl } from '../db'
import { withTpl } from '../parts'
import type { T } from '../tpl'
import type { Src } from './NewDev'

// A new devotion, ready to write in: its verse with its words, and the template filled in
export async function devotion(t: T, src: Src, more: Partial<Note>, mine: Tpl[]): Promise<Note> {
  const ver = get('prefs').ver, V = verseOfDay(), g = src === 'today' ? { b: V.b, c: V.c, v: V.v, ref: V.ref, name: V.ref.replace(/ \d+:\d+$/, '') } : src === 'none' ? null : { b: at(src.b), c: src.c, v: src.v, ref: `${src.b} ${src.c}:${src.v}`, name: src.b }
  if (g) await want(textFile(ver, g.b))
  const n = fresh({ id: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind: 'dev', ref: g?.ref ?? '', book: g?.name ?? 'Other', quote: g ? verses(ver, g.b, g.c)?.[g.v - 1] ?? '' : '', method: t.name, createdAt: Date.now(), ...more })
  for (const k of Object.keys(n)) if (n[k] === undefined) delete n[k]
  n.html = withTpl('', t, n, mine).html; return n
}
