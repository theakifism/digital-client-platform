'use client'

import { useEffect, useRef } from 'react'

// Makes a block lean toward the mouse (computers) so its layers shift against each other.
// It only writes two numbers, --tx and --ty (each from -1 to 1); the CSS decides what leans.
// Phones and people who prefer less motion get no tilt at all.
export default function DepthTilt({
  className,
  decorative = true,
  children,
}: {
  className?: string
  decorative?: boolean
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!canHover.matches || reduce.matches) return

    let frame = 0
    let tx = 0
    let ty = 0
    const paint = () => {
      frame = 0
      el.style.setProperty('--tx', tx.toFixed(3))
      el.style.setProperty('--ty', ty.toFixed(3))
    }
    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width - 0.5) * 2))
      ty = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height - 0.5) * 2))
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      if (!frame) frame = requestAnimationFrame(paint)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={className} aria-hidden={decorative ? 'true' : undefined}>
      {children}
    </div>
  )
}
