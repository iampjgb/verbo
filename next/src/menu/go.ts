import type { Go } from '../App'
import { menuShut } from '../lib/nav'
import type { Note } from '../notes/db'

// The reader opens a passage; what the menu has open closes first
let to: Go | null = null
export const setGo = (f: Go) => { to = f }
export const goTo: Go = (p, flash) => menuShut(() => to?.(p, flash))

// a new note opens in the editor
let make: ((x: Partial<Note>) => void) | null = null
export const setNew = (f: (x: Partial<Note>) => void) => { make = f }
export const newNote = (x: Partial<Note> = {}) => make?.(x)
