import type { Go } from '../App'
import { menuShut } from '../lib/nav'

// The reader opens a passage; what the menu has open closes first
let to: Go | null = null
export const setGo = (f: Go) => { to = f }
export const goTo: Go = (p, flash) => menuShut(() => to?.(p, flash))
