'use client'

import { motion } from 'framer-motion'
import useScrollProgress from '@/hooks/useScrollProgress'

export default function ScrollProgress() {
  const scaleX = useScrollProgress()

  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-70 h-0.5 origin-left bg-accent" />
}
