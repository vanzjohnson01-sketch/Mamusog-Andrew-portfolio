'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Compass } from 'lucide-react'
import MobileMenu from '@/components/layout/MobileMenu'
import { navigationItems } from '@/constants/navigation'
import { personalInfo } from '@/data/portfolioData'
import useActiveSection from '@/hooks/useActiveSection'
import { springSnappy } from '@/lib/animations'
import { cn } from '@/lib/utils'

const homeSectionIds = ['hero', 'about', 'experience', 'services', 'work', 'tour-tracker', 'testimonials', 'contact']

export default function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const activeSectionId = useActiveSection(isHome ? homeSectionIds : [])
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const getIsItemActive = (item) => {
    if (pathname?.startsWith('/tour')) return item.id === 'tour'
    if (pathname?.startsWith('/projects')) return item.id === 'work'
    if (!isHome) return false
    if (item.homeSectionId && activeSectionId === item.homeSectionId) return true
    return activeSectionId === item.id
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${personalInfo.name} — Home`}
            className={cn(
              'pointer-events-auto group flex h-11 items-center gap-2.5 rounded-full border px-4 transition-all duration-300',
              scrolled
                ? 'border-border-strong bg-surface/85 shadow-lg shadow-black/40 backdrop-blur-xl'
                : 'border-border bg-background/70 backdrop-blur-md',
              'hover:border-accent/60',
            )}
          >
            <span className="font-display text-xl tracking-wider text-foreground transition-colors duration-300 group-hover:text-accent">
              {personalInfo.logoMark}
            </span>
            <span className="hidden h-3.5 w-px bg-border sm:block" aria-hidden="true" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 group-hover:text-foreground sm:inline">
              Portfolio
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className={cn(
              'pointer-events-auto hidden items-center gap-1 rounded-full border p-1.5 transition-all duration-300 md:flex',
              scrolled
                ? 'border-border-strong bg-surface/88 shadow-xl shadow-black/50 backdrop-blur-xl'
                : 'border-border bg-background/70 backdrop-blur-md',
            )}
          >
            {navigationItems.map((item) => {
              const isActive = getIsItemActive(item)
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300',
                    isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={springSnappy}
                      className="absolute inset-0 -z-10 rounded-full border border-border-strong bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    />
                  )}
                  {item.id === 'tour' && <Compass aria-hidden="true" className="size-3.5 text-accent" />}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="pointer-events-auto hidden items-center gap-2 md:flex">
            <Link
              href="/tour"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-accent/50 bg-accent px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-accent/35 active:translate-y-0"
            >
              <span>Live GPS</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu activeSectionId={activeSectionId} pathname={pathname} />
    </>
  )
}
