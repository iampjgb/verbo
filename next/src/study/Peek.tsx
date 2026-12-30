import type { Go } from '../App'
import { peekClose, type At } from '../lib/nav'
import type { Note } from '../notes/db'
import { Sheet } from '../ui/Sheet'
export default function Peek({ at: _, go: _g, note: _n }: { at: At; go: Go; note: (x: Partial<Note>) => void }) { return <Sheet title="Study" onClose={peekClose}><p>Not part of this trial yet.</p></Sheet> }
