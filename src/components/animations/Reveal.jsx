'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo, viewportOnce } from '@/lib/animations'

const lineVariants = {
  hidden: { y: '110%' },
  visible: { y: '0%' },
}

export default function Reveal({ lines, animateOnMount = false, delay = 0, className }) {
  const shouldReduceMotion = useReducedMotion()
  const triggerProps = animateOnMount ? { animate: 'visible' } : { whileInView: 'visible', viewport: viewportOnce }

  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={lineVariants}
            initial="hidden"
            {...triggerProps}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : delay + index * 0.12,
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
