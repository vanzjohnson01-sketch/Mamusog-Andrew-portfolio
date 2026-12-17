'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLenisInstance } from '@/components/layout/Providers'
import { springSnappy } from '@/lib/animations'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const { scrollYProgress } = useScroll()
  const lenis = useLenisInstance()

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setProgress(latest)
      setIsVisible(window.scrollY > 360)
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - progress * circumference

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.75, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 18 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={springSnappy}
          className="group fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full border border-border-strong bg-surface/90 text-foreground shadow-2xl shadow-black/60 backdrop-blur-xl transition-colors hover:border-accent/60 hover:text-accent md:bottom-8 md:right-8"
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full -rotate-90"
            viewBox="0 0 48 48"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(244, 242, 236, 0.08)"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#e12720"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <ArrowUp
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
