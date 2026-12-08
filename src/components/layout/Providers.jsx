'use client'

import { MotionConfig } from 'framer-motion'
import useLenis from '@/hooks/useLenis'

export default function Providers({ children }) {
  useLenis()

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
