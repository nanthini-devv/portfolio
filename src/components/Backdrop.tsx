import { useEffect, useRef } from 'react'
import './Backdrop.css'

/** Slow drifting light behind the page, plus a dot grid that shows around the pointer. */
export function Backdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    function follow(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--x', `${e.clientX}px`)
        ref.current?.style.setProperty('--y', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', follow, { passive: true })
    return () => {
      window.removeEventListener('pointermove', follow)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <div className="glow glow-violet" />
      <div className="glow glow-blue" />
      <div className="dots" />
    </div>
  )
}
