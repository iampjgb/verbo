// Writing the live app hadn't saved yet: it keeps what is typed in a note under vb-nd-<window> (and verbo-ned-draft from older versions) as
// { e: the note, html, body, at }, and puts it into the note the next time it starts. The carry does the same, on its own copy of the notes:
// the live app's saved data is never changed. A draft of a note in Recently deleted, or with nothing written, is left out, as the live app does.
type Draft = { e?: Record<string, unknown>; html?: unknown; body?: unknown; at?: unknown }
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
export const isDraft = (k: string) => k === 'verbo-ned-draft' || k.startsWith('vb-nd-')
export function drafts(): Draft[] {
  const o: Draft[] = []
  try { for (const k of Object.keys(localStorage)) if (isDraft(k)) { try { const d: unknown = JSON.parse(localStorage.getItem(k) || 'null'); if (obj(d)) o.push(d) } catch { /* unreadable: left as it is */ } } } catch { /* no storage */ }
  return o.sort((a, b) => (+(a.at as number) || 0) - (+(b.at as number) || 0))
}
// notes and ntrash in the live app's shape; returns the notes with the drafts put in, and how many were put in
export function fold(notes: unknown, bin: unknown, list: Draft[]): { notes: unknown; n: number } {
  if (!list.length || (notes !== undefined && !Array.isArray(notes))) return { notes, n: 0 }
  let NN = (Array.isArray(notes) ? notes : []) as Record<string, unknown>[], n = 0
  const binned = new Set((Array.isArray(bin) ? bin : []).filter(obj).map(x => x.id))
  for (const dr of list) {
    const e = dr.e, body = typeof dr.body === 'string' ? dr.body : '', at = +(dr.at as number) || 0
    if (!obj(e) || !/^(string|number)$/.test(typeof e.id) || binned.has(e.id)) continue
    const own = typeof e.title === 'string' ? e.title.trim() : ''
    if (!body.trim() && !own) continue
    const old = NN.find(x => obj(x) && x.id === e.id)
    if (old && !(+(old.updatedAt as number) < at - 50 || ((old.body ?? '') !== body && !old.updatedAt))) continue
    const nt = { ...(old ?? {}), ...e, html: typeof dr.html === 'string' ? dr.html : '', body, title: own || body.split('\n')[0].slice(0, 60), autoTitle: !own, updatedAt: at, createdAt: (old && old.createdAt) || at }
    NN = [nt, ...NN.filter(x => !(obj(x) && x.id === e.id))]; n++
  }
  return { notes: NN, n }
}
