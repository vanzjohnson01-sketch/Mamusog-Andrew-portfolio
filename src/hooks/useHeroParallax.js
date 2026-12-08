import { useEffect } from 'react'
import { gsap } from '@/lib/gsap'

function createScrollTrigger(section) {
  return {
    trigger: section,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  }
}

export default function useHeroParallax(sectionRef, backdropRef, contentRef) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const section = sectionRef.current
    const context = gsap.context(() => {
      gsap.to(backdropRef.current, {
        scale: 1.18,
        ease: 'none',
        scrollTrigger: createScrollTrigger(section),
      })
      gsap.to(contentRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: createScrollTrigger(section),
      })
    }, section)

    return () => context.revert()
  }, [sectionRef, backdropRef, contentRef])
}
