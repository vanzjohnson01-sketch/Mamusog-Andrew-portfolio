'use client'

import { motion } from 'framer-motion'
import useCursor from '@/hooks/useCursor'
import { cn } from '@/lib/utils'

const ringVariants = {
  default: 'size-10 -m-5 border-white/40',
  interactive: 'size-10 -m-5 scale-150 border-accent bg-accent/10',
  view: 'size-20 -m-10 border-accent bg-accent text-foreground',
}

export default function CustomCursor() {
  const { isEnabled, variant, dotX, dotY, ringX, ringY } = useCursor()

  if (!isEnabled) return null

  return (
    <>
      <motion.div aria-hidden="true" style={{ x: dotX, y: dotY }} className="pointer-events-none fixed left-0 top-0 z-80">
        <div
          className={cn(
            '-m-1 size-2 bg-foreground transition-[opacity,background-color] duration-300',
            variant === 'interactive' && 'bg-accent',
            variant === 'view' && 'opacity-0',
          )}
        />
      </motion.div>
      <motion.div aria-hidden="true" style={{ x: ringX, y: ringY }} className="pointer-events-none fixed left-0 top-0 z-79">
        <div
          className={cn(
            'flex items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-out',
            ringVariants[variant],
          )}
        >
          <span
            className={cn(
              'font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300',
              variant === 'view' ? 'opacity-100' : 'opacity-0',
            )}
          >
            View
          </span>
        </div>
      </motion.div>
    </>
  )
}
