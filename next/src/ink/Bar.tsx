// The writing tools (the live app's dpBar). A first stand-in, so the parts that use it can be built at the same time.
export type BarProps = {
  undo: () => void; redo: () => void; can: [boolean, boolean]
  done?: () => void   // handwriting in a note: Back to typing
  clear?: () => void  // Drawing: the eraser's panel offers Clear the drawing
  hand?: boolean      // the notebook: a hand that turns pages and never writes
  flat?: boolean      // the tools stand in a column beside the note (dpBar's K.flat)
}
export function Bar(_p: BarProps) { return null }
