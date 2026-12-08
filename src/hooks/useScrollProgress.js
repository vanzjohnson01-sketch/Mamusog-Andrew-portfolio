import { useScroll, useSpring } from 'framer-motion'

export default function useScrollProgress() {
  const { scrollYProgress } = useScroll()
  return useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
}
