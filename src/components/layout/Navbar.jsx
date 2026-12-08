'use client'

import MobileMenu from '@/components/layout/MobileMenu'
import { navigationItems } from '@/constants/navigation'
import { personalInfo } from '@/data/portfolioData'
import useActiveSection from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'

const sectionIds = navigationItems.map((item) => item.id)

export default function Navbar() {
  const activeSectionId = useActiveSection(sectionIds)

  return (
    <>
      <a
        href="#hero"
        aria-label="Back to top"
        className="fixed left-6 top-6 z-50 flex h-12 items-center border border-border bg-background/80 px-3 font-display text-xl tracking-wide text-foreground backdrop-blur-md transition-colors duration-300 hover:border-accent hover:text-accent md:left-8 md:top-8"
      >
        {personalInfo.logoMark}
      </a>
      <nav aria-label="Primary" className="fixed right-8 top-8 z-50 hidden md:block">
        <ul className="flex flex-col items-end gap-4">
          {navigationItems.map((item) => {
            const isActive = item.id === activeSectionId

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'group flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] transition-colors duration-300',
                    isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px w-8 origin-right bg-accent transition-transform duration-500',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                  <span className="relative pb-1">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <MobileMenu activeSectionId={activeSectionId} />
    </>
  )
}
