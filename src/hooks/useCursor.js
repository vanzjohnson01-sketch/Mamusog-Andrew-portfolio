import { useEffect, useState } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

const ringSpring = { stiffness: 260, damping: 28, mass: 0.6 }

export default function useCursor() {
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useSpring(dotX, ringSpring)
  const ringY = useSpring(dotY, ringSpring)
  const [isEnabled, setIsEnabled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [variant, setVariant] = useState('default')

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!finePointer.matches) return undefined

    setIsEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const handlePointerMove = (event) => {
      dotX.set(event.clientX)
      dotY.set(event.clientY)
    }

    const handlePointerOver = (event) => {
      if (!(event.target instanceof Element)) return
      if (event.target.closest('.leaflet-container, input, textarea, select')) {
        setIsHidden(true)
        return
      }
      setIsHidden(false)

      if (event.target.closest('[data-cursor="view"]')) setVariant('view')
      else if (event.target.closest('a, button, [role="button"]')) setVariant('interactive')
      else setVariant('default')
    }

    const handleMouseLeave = () => setIsHidden(true)
    const handleMouseEnter = () => setIsHidden(false)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerover', handlePointerOver)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [dotX, dotY])

  return { isEnabled: isEnabled && !isHidden, variant, dotX, dotY, ringX, ringY }
}
