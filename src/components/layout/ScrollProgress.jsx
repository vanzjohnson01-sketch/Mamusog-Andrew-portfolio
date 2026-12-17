'use client'

import { motion } from 'framer-motion'
import useScrollProgress from '@/hooks/useScrollProgress'

export default function ScrollProgress() {
  const scaleX = useScrollProgress()

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-70 h-[2px] origin-left bg-gradient-to-r from-accent/60 via-accent to-[#ff6b63] shadow-[0_0_12px_rgba(225,39,32,0.75)]"
    />
  )
}
