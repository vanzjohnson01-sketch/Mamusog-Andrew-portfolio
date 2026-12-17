'use client'

import { useCallback, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export default function SpotlightCard({ children, className, spotlightColor = 'rgba(225, 39, 32, 0.14)', ...props }) {
  const cardRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0, opacity: 0 })

  const handleMouseMove = useCallback((event) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      opacity: 1,
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setPosition((prev) => ({ ...prev, opacity: 0 }))
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'hairline-card group/spotlight relative overflow-hidden rounded-2xl transition-[border-color,transform,box-shadow] duration-500 hover:border-border-strong',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500"
        style={{
          opacity: position.opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
