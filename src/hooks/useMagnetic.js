import { useCallback, useRef } from 'react'
import { useSpring } from 'framer-motion'
import { magneticSpring } from '@/lib/animations'

export default function useMagnetic(strength = 0.3) {
  const ref = useRef(null)
  const x = useSpring(0, magneticSpring)
  const y = useSpring(0, magneticSpring)

  const handlePointerMove = useCallback(
    (event) => {
      if (event.pointerType !== 'mouse' || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      x.set((event.clientX - rect.left - rect.width / 2) * strength)
      y.set((event.clientY - rect.top - rect.height / 2) * strength)
    },
    [strength, x, y],
  )

  const handlePointerLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return {
    ref,
    x,
    y,
    handlers: { onPointerMove: handlePointerMove, onPointerLeave: handlePointerLeave },
  }
}
