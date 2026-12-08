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
      duration: shouldReduceMotion ? 0 : 0.8,
      ease: easeOutExpo,
    })
    return () => controls.stop()
  }, [count, isInView, shouldReduceMotion, value])

  return (
    <div ref={ref}>
      <p className="font-display text-5xl leading-none tabular-nums md:text-8xl">
        <motion.span>{displayValue}</motion.span>
        {suffix}
      </p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
    </div>
  )
}
