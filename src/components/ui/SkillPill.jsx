'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo, viewportOnce } from '@/lib/animations'

export default function SkillPill({ label, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.span
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      whileHover={{ y: -3, transition: { duration: 0.3 } }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : delay, ease: easeOutExpo }}
      className="inline-flex cursor-default border border-border bg-background/40 px-4 py-2 font-mono text-xs text-foreground/80 shadow-sm backdrop-blur-sm transition-colors duration-300 hover:border-accent hover:text-foreground"
    >
      {label}
    </motion.span>
  )
}
