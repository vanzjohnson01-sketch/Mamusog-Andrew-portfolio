'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { colors } from '@/constants/theme'
import { easeOutExpo } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function AnimatedText({ text, delay = 0, className, revealColor = false }) {
  const shouldReduceMotion = useReducedMotion()
  const characters = Array.from(text)

  const hiddenState = { y: '100%' }
  const visibleState = { y: '0%' }
  if (revealColor) {
    hiddenState.color = colors.foreground
    visibleState.color = colors.accent
  }

  return (
    <span className={cn('inline-block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex overflow-hidden pb-[0.08em]">
        {characters.map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            className="inline-block"
            initial={hiddenState}
            animate={visibleState}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : delay + index * 0.05,
              ease: easeOutExpo,
            }}
          >
            {character === ' ' ? '\u00A0' : character}
          </motion.span>
        ))}
      </span>
    </span>
  )
}
