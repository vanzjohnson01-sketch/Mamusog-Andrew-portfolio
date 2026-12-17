'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo, viewportOnce } from '@/lib/animations'

export default function SkillPill({ label, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.span
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewportOnce}
      whileHover={{ y: -2, scale: 1.03, transition: { duration: 0.2 } }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay,
        ease: easeOutExpo,
      }}
      className="inline-flex cursor-default items-center rounded-full border border-border bg-surface-elevated/80 px-4 py-1.5 font-mono text-[11px] text-foreground/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-foreground"
    >
      {label}
    </motion.span>
  )
}
