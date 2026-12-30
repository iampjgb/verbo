// Hidden words: longer words go first, always in the same order for the same verse (mmWords in the live app). st: 0 read, 1 blanks, 2 first letters, 3 by heart; lv: how much is blank, 1 to 3
export type Word = { t: string; hidden: boolean; shown: boolean; a: string; k: string; z: string } // a, z: marks before and after the word k; shown: hidden, but tapped
export function hide(tx: string, st: number, lv: number, shown: ReadonlySet<number>): Word[] {
  const W = tx.split(' ').map(t => { const m = /^([^\p{L}\p{N}]*)([\p{L}\p{N}\p{M}'’]+)(.*)$/u.exec(t); return { t, a: m?.[1] ?? '', k: m?.[2] ?? '', z: m?.[3] ?? '' } })
  const ix = W.map((_, i) => i).filter(i => W[i].k), rank = (i: number) => (W[i].k.length > 3 ? 0 : 1000) + (i * 37 + 11) % 101
  const hid = new Set(st === 1 ? [...ix].sort((a, b) => rank(a) - rank(b)).slice(0, Math.max(1, Math.round(ix.length * [.25, .5, .75][lv - 1]))) : st ? ix : [])
  return W.map((o, i) => ({ ...o, hidden: hid.has(i) && !shown.has(i), shown: hid.has(i) && shown.has(i) }))
}
