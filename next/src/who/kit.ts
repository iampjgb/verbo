// The pieces a family tree is laid out from, shared by the big tree and the one on a person's page (treeKit, treePath in app.js).
// A piece: N its people {id, x, r: row}, C the left and right edge of each row, E its lines, x where it hangs from the row above
export type Node = { id: number | null; x: number; r: number; [k: string]: unknown }
export type Edge = { k: 'c' | 'to' | 'rail'; x: number; r: number; x2?: number; to?: number; n?: number; t?: number } // c to a box, to a rail beside a stack of names, rail that stack's own line; t the line to Jesus
export type Piece<N extends Node = Node> = { N: N[]; C: ([number, number] | null)[]; E: Edge[]; x: number; col?: 1 }

export function kit<N extends Node>(W: number, GX: number) {
  const leaf = (n: Omit<N, 'x' | 'r'>): Piece<N> => ({ N: [{ ...n, x: 0, r: 0 } as N], C: [[-W / 2, W / 2]], E: [], x: 0 })
  const shift = (t: Piece<N>, dx: number) => {
    if (dx) { for (const n of t.N) n.x += dx; for (const c of t.C) if (c) { c[0] += dx; c[1] += dx } for (const e of t.E) { e.x += dx; if (e.x2 != null) e.x2 += dx } t.x += dx }
    return t
  }
  const down = (t: Piece<N>, k: number) => { for (const n of t.N) n.r += k; for (const e of t.E) { e.r += k; if (e.to != null) e.to += k } for (let i = 0; i < k; i++) t.C.unshift(null); return t }
  const join = (a: Piece<N>, b: Piece<N>) => {
    a.N = a.N.concat(b.N); a.E = a.E.concat(b.E)
    b.C.forEach((c, i) => { if (!c) return; const q = a.C[i]; a.C[i] = q ? [Math.min(q[0], c[0]), Math.max(q[1], c[1])] : [c[0], c[1]] })
    for (let i = 0; i < a.C.length; i++) a.C[i] ??= null
    return a
  }
  // b goes as close to a as it can without touching it in any row; dir says on which side
  const beside = (a: Piece<N>, b: Piece<N>, dir: number) => {
    let d: number | null = null
    b.C.forEach((c, i) => { const q = a.C[i]; if (!c || !q) return; const v = dir > 0 ? q[1] + GX - c[0] : q[0] - GX - c[1]; d = d == null ? v : dir > 0 ? Math.max(d, v) : Math.min(d, v) })
    shift(b, d ?? 0); return join(a, b)
  }
  // several pieces in a row, with their middle at 0; and where each of them then hangs
  const row = (B: Piece<N>[]) => {
    const a: Piece<N> = { N: [], C: [], E: [], x: 0 }; B.forEach((b, i) => { if (i) beside(a, b, 1); else join(a, b) })
    const mid = (B[0].x + B[B.length - 1].x) / 2, at = B.map(b => ({ x: b.x - mid, col: b.col })); shift(a, -mid); return { a, at }
  }
  return { leaf, shift, down, join, beside, row }
}
export function path(e: Edge, H: number, RH: number, BUS: number): string {
  const y0 = e.r * RH, r1 = e.to ?? e.r + 1, by = r1 * RH - (RH - H) + BUS, y1 = r1 * RH
  if (e.k === 'rail') { let d = `M${e.x} ${y0 - (RH - H) + BUS}V${y0 + (e.n! - 1) * RH + H / 2}`; for (let i = 0; i < e.n!; i++) d += `M${e.x} ${y0 + i * RH + H / 2}h10`; return d }
  const a = e.x, b = e.x2!, q = Math.min(8, Math.abs(b - a) / 2) * Math.sign(b - a), to = e.k === 'to'
  if (!q) return `M${a} ${y0 + H}V${to ? by : y1}`
  return `M${a} ${y0 + H}V${by - 8}Q${a} ${by} ${a + q} ${by}H${to ? b : `${b - q}Q${b} ${by} ${b} ${by + 8}V${y1}`}`
}
