'use client'

import { motion } from 'framer-motion'
import useMagnetic from '@/hooks/useMagnetic'
import { cn } from '@/lib/utils'

export default function MagneticButton({ children, strength = 0.3, className }) {
  const { ref, x, y, handlers } = useMagnetic(strength)

  return (
    <motion.div ref={ref} style={{ x, y }} className={cn('inline-block', className)} {...handlers}>
      {children}
    </motion.div>
  )
}
