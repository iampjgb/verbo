import type { ReactNode } from 'react'
import { Low } from './Low'

// A drawer from the bottom with its name, Close and a padded body: the shared drawer (Low.tsx) in its usual dress
export const Sheet = ({ title, onClose, children, pin }: { title: string; onClose: () => void; children: ReactNode; pin?: ReactNode }) =>
  <Low name={title} onClose={onClose} pin={pin} body="leading-[1.5] px-[20px] pb-[calc(24px+env(safe-area-inset-bottom))]">{children}</Low>
