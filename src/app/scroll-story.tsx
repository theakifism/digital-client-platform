'use client'

import { useEffect, useRef } from 'react'

// A tall section with a sticky "stage" inside it. While the visitor scrolls through the section,
// this writes plain numbers into CSS variables and the CSS does all the 3D moving:
//   --p  = progress of the whole story, 0 to 1
//   --s1 ... --sN = progress of each scene, 0 to 1 (scene 2 starts when scene 1 ends, and so on)
//   data-active = which scene is on screen right now (0, 1, 2 ...), used to highlight the caption
// Without JavaScript the section is just a normal short block (the tall version needs data-live).
// For people who prefer less motion every scene is shown finished and nothing moves.
const clamp = (n: number) => Math.min(1, Math.max(0, n))

export default function ScrollStory({
  scenes,
  className,
  children,
}: {
  scenes: number
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const write = (p: number, activeScene: number) => {
      el.style.setProperty('--p', p.toFixed(4))
      for (let i = 0; i < scenes; i++) el.style.setProperty(`--s${i + 1}`, clamp(p * scenes - i).toFixed(4))
      el.dataset.active = String(activeScene)
    }

    const update = () => {
      frame = 0
      if (reduce.matches) {
        el.removeAttribute('data-live')
        write(1, scenes - 1)
        return
      }
      el.setAttribute('data-live', '1')
      const box = el.getBoundingClientRect()
      const travel = box.height - window.innerHeight
      const p = travel > 0 ? clamp(-box.top / travel) : 1
      write(p, Math.min(scenes - 1, Math.floor(p * scenes)))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }, [scenes])

  return (
    <div ref={ref} className={className} data-active="0" style={{ ['--scenes' as string]: scenes }}>
      {children}
    </div>
  )
}
