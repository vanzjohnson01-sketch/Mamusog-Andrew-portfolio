import { useEffect } from 'react'
import { createLenis } from '@/lib/lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = createLenis()
    const syncScrollTrigger = () => ScrollTrigger.update()
    const runFrame = (time) => lenis.raf(time * 1000)

    lenis.on('scroll', syncScrollTrigger)
    gsap.ticker.add(runFrame)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(runFrame)
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
    }
  }, [])
}
