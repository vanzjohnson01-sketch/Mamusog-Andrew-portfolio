export const easeOutExpo = [0.22, 1, 0.36, 1]

export const easeInOutQuart = [0.76, 0, 0.24, 1]

export const viewportOnce = { once: true, amount: 0.18 }

export const magneticSpring = { stiffness: 190, damping: 20, mass: 0.38 }

export const springSnappy = { type: 'spring', stiffness: 360, damping: 32, mass: 0.7 }

export const springGentle = { type: 'spring', stiffness: 180, damping: 26, mass: 0.9 }

const revealOffsets = {
  up: { x: 0, y: 36 },
  down: { x: 0, y: -36 },
  left: { x: -44, y: 0 },
  right: { x: 44, y: 0 },
  scale: { x: 0, y: 12 },
  blur: { x: 0, y: 20 },
  'blur-up': { x: 0, y: 28 },
  none: { x: 0, y: 0 },
}

export function createRevealVariants(direction = 'up') {
  const offset = revealOffsets[direction] ?? revealOffsets.up
  const useBlur = direction === 'blur' || direction === 'blur-up'
  const useScale = direction === 'scale'

  const hidden = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    scale: useScale ? 0.94 : 1,
    ...(useBlur ? { filter: 'blur(10px)' } : {}),
  }

  const visible = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    ...(useBlur ? { filter: 'blur(0px)' } : {}),
  }

  return { hidden, visible }
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      delayChildren: delay,
      staggerChildren: 0.07,
    },
  }),
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: easeOutExpo },
  },
}
