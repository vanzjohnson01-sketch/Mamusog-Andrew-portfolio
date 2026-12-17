'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import { createLenis } from '@/lib/lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const LenisContext = createContext(null)

export function useLenisInstance() {
  return useContext(LenisContext)
}

export default function Providers({ children }) {
  const [lenisInstance, setLenisInstance] = useState(null)
  const [reducedMotionMode, setReducedMotionMode] = useState('never')
  const pathname = usePathname()

  useEffect(() => {
    setReducedMotionMode('user')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = createLenis()
    setLenisInstance(lenis)

    const syncScrollTrigger = () => ScrollTrigger.update()
    const runFrame = (time) => lenis.raf(time * 1000)

    lenis.on('scroll', syncScrollTrigger)
    gsap.ticker.add(runFrame)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(runFrame)
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [])

  useEffect(() => {
    if (!lenisInstance) return
    if (!window.location.hash) {
      lenisInstance.scrollTo(0, { immediate: true })
    }
  }, [pathname, lenisInstance])

  return (
    <LenisContext.Provider value={lenisInstance}>
      <MotionConfig reducedMotion={reducedMotionMode}>{children}</MotionConfig>
    </LenisContext.Provider>
  )
}
