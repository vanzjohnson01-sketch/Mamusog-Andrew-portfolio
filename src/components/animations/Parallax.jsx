'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function Parallax({ children, offset = 40, className }) {
  const ref = useRef(null)
  const [isActive, setIsActive] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setIsActive(!shouldReduceMotion)
  }, [shouldReduceMotion])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], isActive ? [offset, -offset] : [0, 0])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}
