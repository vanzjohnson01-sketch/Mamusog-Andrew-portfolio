'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { createRevealVariants, easeOutExpo, viewportOnce } from '@/lib/animations'

export default function FadeIn({ children, direction = 'up', delay = 0, duration = 0.8, className }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      variants={createRevealVariants(direction)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: shouldReduceMotion ? 0 : duration, delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  )
}
