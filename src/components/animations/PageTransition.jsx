'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo } from '@/lib/animations'

export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: easeOutExpo }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  )
}
