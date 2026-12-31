import { BOOKS, refKey, textFile, verses } from '../lib/bible'
import { want } from '../lib/data'
import { fresh, readLib, type Note } from '../notes/db'
import { withTpl } from '../notes/parts'
import { first } from '../notes/tpl'

// A new devotion on the picked verse: the first favorite template, straight to writing (dvToday in app.js). More than ten verses begin with the first one, as in the live app
export async function devotionOn(b: number, c: number, v: number, end: number, ver: string): Promise<Note> {
  await want(textFile(ver, b)); const { tpls, prefs } = await readLib(), t = first(tpls, prefs), z = end - v <= 9 ? end : v
  const n = fresh({ id: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind: 'dev', ref: refKey(b, c, v) + (z > v ? `-${z}` : ''), book: BOOKS[b][0], quote: (verses(ver, b, c) ?? []).slice(v - 1, z).filter(Boolean).join(' '), method: t.name, createdAt: Date.now() })
  n.html = withTpl('', t, n, tpls).html; return n
}
