'use client'

// Home scroll aids: a full-width backdrop fixed to each section (it scrolls with
// the section, so nothing flickers) and a thin progress bar at the top.
import { useEffect, useState } from 'react'

export function Fondo({
  tipo,
  children,
}: {
  tipo: string
  children: React.ReactNode
}) {
  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className={`fondo fondo-${tipo} pointer-events-none absolute inset-x-0 -top-20 -bottom-10 -z-10`}
      />
      {children}
    </div>
  )
}

export function BarraScorrimento() {
  const [progresso, setProgresso] = useState(0)
  useEffect(() => {
    let frame = 0
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const h = document.documentElement
        setProgresso(h.scrollTop / (h.scrollHeight - innerHeight || 1))
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-lime-300"
      style={{ transform: `scaleX(${progresso})` }}
    />
  )
}
