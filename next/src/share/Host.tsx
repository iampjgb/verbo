// Where the share designer opens, over every page; its code loads the first time it is opened
import { lazy, Suspense } from 'react'
import { useShareReq } from './open'

const Share = lazy(() => import('./Share'))
export function ShareHost() {
  const r = useShareReq()
  return r ? <Suspense><Share key={r.n} req={r} /></Suspense> : null
}
