'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenisInstance } from '@/components/layout/Providers'
import { personalInfo } from '@/data/portfolioData'
import { easeOutExpo } from '@/lib/animations'

const SESSION_KEY = 'lm-cinematic-loader-shown'
const LOAD_DURATION_MS = 1350
const EXIT_HOLD_MS = 180

export default function LoadingScreen() {
  const [phase, setPhase] = useState('idle') // idle | active | done
  const [progress, setProgress] = useState(0)
  const lenis = useLenisInstance()

  const dismiss = useCallback(() => {
    setPhase('done')
  }, [])

  // Initialize once on client mount (prevents SSR/hydration mismatches)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setPhase('done')
      return undefined
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        setPhase('done')
        return undefined
      }
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage access restrictions
    }

    setPhase('active')
    return undefined
  }, [])

  // Drive smooth 60 FPS progress animation & clean exit while active
  useEffect(() => {
    if (phase !== 'active') {
      lenis?.start()
      return undefined
    }

    lenis?.stop()

    let rafId = 0
    let exitTimer = 0
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const linear = Math.min(1, elapsed / LOAD_DURATION_MS)
      // Smooth cubic ease-out for Apple/Linear-like progression feel
      const eased = 1 - (1 - linear) ** 3
      const nextPercent = Math.round(eased * 100)
      setProgress(nextPercent)

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setPhase('done')
        }, EXIT_HOLD_MS)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.removeEventListener('keydown', handleKeyDown)
      lenis?.start()
    }
  }, [phase, lenis, dismiss])

  const isVisible = phase === 'active'

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cinematic-loading-screen"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{
            opacity: 0,
            scale: 1.045,
            filter: 'blur(14px)',
            transition: { duration: 0.68, ease: easeOutExpo },
          }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-hidden bg-background px-6 select-none"
        >
          {/* Ambient Animated Gradient Aura */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="loader-orb-a absolute left-1/2 top-1/2 -ml-[26rem] -mt-[22rem] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(225,39,32,0.22)_0%,rgba(225,39,32,0.06)_42%,transparent_72%)] blur-3xl" />
            <div className="loader-orb-b absolute left-1/2 top-1/2 -ml-[10rem] -mt-[12rem] size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(244,242,236,0.09)_0%,rgba(244,242,236,0.02)_46%,transparent_72%)] blur-3xl" />
            <div className="ambient-grid absolute inset-0 opacity-35" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(6,6,8,0.88)_100%)]" />
            <div className="grain absolute inset-0 opacity-75" />
          </div>

          {/* Center Brand Monogram & Typography */}
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            {/* Subtle luminous ring + logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86, filter: 'blur(14px)', y: 12 }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
              transition={{ duration: 0.72, ease: easeOutExpo }}
              className="relative flex items-center justify-center"
            >
              {/* Soft breathing crimson glow behind logo */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0.35, 0.75, 0.45], scale: [0.95, 1.06, 0.98] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-6 rounded-full bg-accent/25 blur-2xl"
              />

              <div className="relative flex items-center justify-center rounded-2xl border border-white/15 bg-surface/85 px-7 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                <span className="font-display text-5xl leading-none tracking-[0.08em] text-foreground drop-shadow-[0_0_24px_rgba(225,39,32,0.4)] sm:text-6xl">
                  {personalInfo.logoMark}
                </span>
              </div>
            </motion.div>

            {/* Name & Role subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.14, ease: easeOutExpo }}
              className="mt-6 space-y-1.5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.36em] text-foreground/90">
                {personalInfo.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                Full Stack Developer · Educational Tour
              </p>
            </motion.div>

            {/* Minimal Progress Bar + Tabular Counter + Animated Dots */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: easeOutExpo }}
              className="mt-9 w-full max-w-[16rem] space-y-3"
            >
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  aria-hidden="true"
                  className="h-full origin-left rounded-full bg-gradient-to-r from-accent/60 via-accent to-foreground shadow-[0_0_14px_rgba(225,39,32,0.85)] will-change-transform"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                <span className="inline-flex items-center gap-2">
                  <span>Loading</span>
                  <span aria-hidden="true" className="inline-flex items-center gap-1">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: dot * 0.16,
                          ease: 'easeInOut',
                        }}
                        className="size-1 rounded-full bg-accent"
                      />
                    ))}
                  </span>
                </span>
                <span className="tabular-nums text-foreground/85">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </motion.div>
          </div>

          <span className="sr-only">Loading portfolio, {progress} percent complete</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
