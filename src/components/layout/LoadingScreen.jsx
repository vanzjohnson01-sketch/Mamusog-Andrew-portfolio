'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { personalInfo } from '@/data/portfolioData'
import { easeInOutQuart, easeOutExpo } from '@/lib/animations'

const SESSION_KEY = 'lm-portfolio-loaded'

export default function LoadingScreen() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return undefined
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // ignore storage restrictions
    }

    setVisible(true)
    const timer = window.setTimeout(() => setVisible(false), 1100)
    return () => window.clearTimeout(timer)
  }, [shouldReduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.95 }}
          transition={{ duration: 0.72, ease: easeInOutQuart }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-background"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="flex flex-col items-center gap-3"
          >
            <p className="font-display text-6xl tracking-wider text-foreground">{personalInfo.logoMark}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-muted">
              {personalInfo.name}
            </p>
          </motion.div>

          <div className="h-[2px] w-48 overflow-hidden rounded-full bg-border">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: easeOutExpo }}
              className="h-full origin-left bg-gradient-to-r from-accent/70 via-accent to-foreground"
            />
          </div>
          <span className="sr-only">Loading application</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
