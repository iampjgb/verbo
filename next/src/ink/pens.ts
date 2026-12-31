import { useSyncExternalStore } from 'react'
import { small } from '../lib/store'
import { cleanPens, type Pen, type Pens } from './pal'

// The pens of handwriting and Drawing (the live app's verbo-dpens, here vnext-dpens), and the tool in use now.
// er: the eraser; sh: a shape (line, arrow, dbl, box, circle, tri, brack) drawn with the pen in use; hand: the hand, which only scrolls or turns pages.
// sel: a shape or stroke chosen with Shapes, whose color and thickness the bar then changes instead of the pen's.
export type Sel = { k: Pen['k']; c: string; w: number; setC: (c: string) => void; setW: (w: number) => void; live: () => boolean }
type State = { P: Pens; er: boolean; sh: string; hand: boolean; sel: Sel | null; n: number }
let S: State | null = null
const subs = new Set<() => void>()
function read(): State {
  if (!S) { let o = null; try { o = JSON.parse(small('dpens') || 'null') } catch { /* the first pens */ } S = { P: cleanPens(o), er: false, sh: '', hand: false, sel: null, n: 0 } }
  return S
}
const tell = () => { S = { ...read(), n: read().n + 1 }; subs.forEach(f => f()) }
export const tool = () => read()
// change the pens, and keep them
export function setPens(f: (P: Pens) => void) { const s = read(), P = structuredClone(s.P); f(P); S = { ...s, P: cleanPens(P) }; small('dpens', JSON.stringify(S.P)); tell() }
export function setTool(o: Partial<Pick<State, 'er' | 'sh' | 'hand' | 'sel'>>) { S = { ...read(), ...o }; tell() }
// the pen that draws now
export const pen = (): Pen => { const s = read(); return s.P.l[s.P.i] }
// a new mark starts: nothing stays chosen, the eraser and shapes stay as they are
export const unpick = () => { if (read().sel) setTool({ sel: null }) }
export function useTool(): State { return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, read) }
// when the writing starts again, the pens are as saved and the eraser and shapes are off (dpBar: P.er = 0; P.sh = '')
export function fresh() { S = { ...read(), er: false, sh: '', hand: false, sel: null }; tell() }
// I write with my left hand: kept with the Margin Bible's choices (vnext-mb, the live app's verbo-mb lefty), and used by every writing tool
export const lefty = (): boolean => { try { return !!JSON.parse(small('mb') ?? 'null')?.lefty } catch { return false } }
