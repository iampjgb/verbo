import { useStore } from '../lib/store'
import { useNotes } from '../notes/db'

// someone who has read nothing and kept nothing sees no empty box
export const useSome = () => { const { rows } = useNotes(), hl = useStore('hl'), { list } = useStore('search'), { b, c, v } = useStore('place'), d = useStore('days').list; return !(b === 42 && c === 1 && v <= 1 && !d.length) || !!rows?.some(r => !r.gone) || !!Object.keys(hl).length || !!list.length }
