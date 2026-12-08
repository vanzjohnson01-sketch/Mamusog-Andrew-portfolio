'use client'

import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigationItems } from '@/constants/navigation'
import { easeOutExpo } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function MobileMenu({ activeSectionId }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((previous) => !previous)}
        className="fixed right-6 top-6 z-60 flex size-12 items-center justify-center border border-border bg-background/80 text-foreground backdrop-blur-md transition-colors duration-300 hover:border-accent hover:text-accent"
      >
        {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id={menuId}
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="fixed inset-0 z-50 flex items-center bg-background px-8"
          >
            <ul className="flex flex-col gap-6">
              {navigationItems.map((item, index) => {
                const isActive = item.id === activeSectionId

                return (
                  <motion.li
                    key={item.id}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + index * 0.06, duration: 0.6, ease: easeOutExpo }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'font-display text-6xl uppercase leading-none tracking-tight transition-colors duration-300 hover:text-accent',
                        isActive ? 'text-accent' : 'text-foreground',
                      )}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
