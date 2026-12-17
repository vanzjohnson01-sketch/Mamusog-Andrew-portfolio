'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo, viewportOnce } from '@/lib/animations'

const lineVariants = {
  hidden: { y: '108%', opacity: 0.25 },
  visible: { y: '0%', opacity: 1 },
}

export default function Reveal({ lines, animateOnMount = false, delay = 0, className }) {
  const shouldReduceMotion = useReducedMotion()
  const triggerProps = animateOnMount ? { animate: 'visible' } : { whileInView: 'visible', viewport: viewportOnce }

  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block will-change-transform"
            variants={lineVariants}
            initial="hidden"
            {...triggerProps}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.85,
              delay: shouldReduceMotion ? 0 : delay + index * 0.1,
              ease: easeOutExpo,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
