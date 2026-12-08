import Lenis from 'lenis'

export function createLenis() {
  return new Lenis({
    duration: 1.2,
    easing: (time) => Math.min(1, 1.001 - 2 ** (-10 * time)),
    smoothWheel: true,
    anchors: true,
  })
}
