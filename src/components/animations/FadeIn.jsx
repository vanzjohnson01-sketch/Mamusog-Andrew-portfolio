'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { createRevealVariants, easeOutExpo, viewportOnce } from '@/lib/animations'

export default function FadeIn({
  children,
  direction = 'blur-up',
  delay = 0,
  duration = 0.72,
  animateOnMount = false,
  className,
}) {
  const shouldReduceMotion = useReducedMotion()
  const triggerProps = animateOnMount
    ? { animate: 'visible' }
    : { whileInView: 'visible', viewport: viewportOnce }

  return (
    <motion.div
      className={className}
      variants={createRevealVariants(direction)}
      initial="hidden"
      {...triggerProps}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: easeOutExpo,
      }}
    >
      {children}
    </motion.div>
  )
}
