import { createContext } from 'react'

// the layer in which lists and time wheels open: the one of the menu, or the drawer they are in
export const Box = createContext<HTMLElement | null>(null)
