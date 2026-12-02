// Preview-only stand-in for next/dynamic (client-side lazy component).
import { lazy, Suspense } from 'react'

export default function dynamic(loader) {
  const Lazy = lazy(loader)
  return function Dynamic(props) {
    return (
      <Suspense fallback={null}>
        <Lazy {...props} />
      </Suspense>
    )
  }
}
