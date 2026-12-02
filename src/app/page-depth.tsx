'use client'

import { useEffect } from 'react'

// Colour orbs fixed far behind the whole page. As you scroll they drift up at different slow speeds,
// so the page gets a back layer that moves against the front layers. It only writes --page-y (the scroll position).
export default function PageDepth() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    let frame = 0
    const paint = () => {
      frame = 0
      root.style.setProperty('--page-y', String(Math.round(window.scrollY)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    paint()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      root.style.removeProperty('--page-y')
    }
  }, [])

  return (
    <div className="d-page-bg" aria-hidden="true">
      <i className="d-pg p1" />
      <i className="d-pg p2" />
      <i className="d-pg p3" />
    </div>
  )
}
