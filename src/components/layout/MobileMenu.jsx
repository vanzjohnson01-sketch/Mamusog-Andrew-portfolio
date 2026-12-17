'use client'

import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Menu, X } from 'lucide-react'
import { useLenisInstance } from '@/components/layout/Providers'
import { navigationItems } from '@/constants/navigation'
import { personalInfo, socialLinks } from '@/data/portfolioData'
import { easeOutExpo } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function MobileMenu({ activeSectionId, pathname }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const lenis = useLenisInstance()

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isOpen) {
      lenis?.start()
      return undefined
    }

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [isOpen, lenis])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setIsOpen((previous) => !previous)}
        className="fixed right-4 top-4 z-60 flex size-11 items-center justify-center rounded-full border border-border-strong bg-surface/85 text-foreground shadow-lg shadow-black/40 backdrop-blur-xl transition-colors duration-300 hover:border-accent hover:text-accent sm:right-8 sm:top-6"
      >
        {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id={menuId}
            aria-label="Mobile navigation"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            className="fixed inset-0 z-55 flex flex-col justify-between bg-background/95 px-6 pb-10 pt-24"
          >
            <ul className="flex flex-col gap-3">
              {navigationItems.map((item, index) => {
                const isActive =
                  (pathname?.startsWith('/tour') && item.id === 'tour') ||
                  (pathname?.startsWith('/projects') && item.id === 'work') ||
                  (pathname === '/' && (item.id === activeSectionId || item.homeSectionId === activeSectionId))

                return (
                  <motion.li
                    key={item.id}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 16, opacity: 0 }}
                    transition={{ delay: 0.04 + index * 0.05, duration: 0.45, ease: easeOutExpo }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-300',
                        isActive
                          ? 'border-accent/50 bg-accent/10 text-foreground'
                          : 'border-border bg-surface/50 text-foreground/85 hover:border-border-strong',
                      )}
                    >
                      <span className="flex items-center gap-3 font-display text-4xl uppercase leading-none tracking-tight">
                        {item.id === 'tour' && <Compass aria-hidden="true" className="size-6 text-accent" />}
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.li>
                )
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45, ease: easeOutExpo }}
              className="space-y-4 border-t border-border pt-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{personalInfo.email}</p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-accent hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
