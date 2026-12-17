'use client'

import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { easeOutExpo, viewportOnce } from '@/lib/animations'

export default function AnimatedStat({ value, suffix = '', label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, viewportOnce)
  const shouldReduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const displayValue = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (!isInView) return undefined

    const controls = animate(count, value, {
      duration: shouldReduceMotion ? 0 : 0.9,
      ease: easeOutExpo,
    })
    return () => controls.stop()
  }, [count, isInView, shouldReduceMotion, value])

  return (
    <div ref={ref}>
      <p className="font-display text-4xl leading-none tabular-nums text-foreground sm:text-5xl">
        <motion.span>{displayValue}</motion.span>
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</p>
    </div>
  )
}
