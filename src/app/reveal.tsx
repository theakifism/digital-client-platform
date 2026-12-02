'use client'

import { useEffect } from 'react'

// Items marked with the class "d-reveal" swing up out of the page into place the first time they scroll into view.
// If JavaScript or IntersectionObserver is missing, nothing is hidden: the items simply show normally.
export default function Reveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.d-reveal'))
    if (items.length === 0) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') {
      items.forEach((item) => item.setAttribute('data-in', ''))
      return
    }
    document.documentElement.classList.add('d-js')
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const item = entry.target as HTMLElement
            item.setAttribute('data-in', '')
            seen.unobserve(item)
            // the stagger delay is only for the first swing in; remove it so hovering later feels instant
            window.setTimeout(() => item.style.removeProperty('--d-delay'), 1400)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((item, i) => {
      item.style.setProperty('--d-delay', `${(i % 4) * 90}ms`)
      seen.observe(item)
    })
    return () => {
      seen.disconnect()
      document.documentElement.classList.remove('d-js')
    }
  }, [])
  return null
}
