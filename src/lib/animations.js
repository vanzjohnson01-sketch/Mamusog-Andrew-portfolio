export const easeOutExpo = [0.22, 1, 0.36, 1]

export const viewportOnce = { once: true, amount: 0.25 }

export const magneticSpring = { stiffness: 180, damping: 19, mass: 0.4 }

const revealOffsets = {
  up: { x: 0, y: 48 },
  left: { x: -56, y: 0 },
  right: { x: 56, y: 0 },
  scale: { x: 0, y: 0 },
  blur: { x: 0, y: 24 },
}

export function createRevealVariants(direction = 'up') {
  const offset = revealOffsets[direction] ?? revealOffsets.up
  const hidden = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    scale: direction === 'scale' ? 0.92 : 1,
  }
  const visible = { opacity: 1, x: 0, y: 0, scale: 1 }

  if (direction === 'blur') {
    hidden.filter = 'blur(12px)'
    visible.filter = 'blur(0px)'
  }

  return { hidden, visible }
}
