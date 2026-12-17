import Link from 'next/link'
import SocialIcon from '@/components/ui/SocialIcon'
import { navigationItems } from '@/constants/navigation'
import { footerContent, personalInfo, socialLinks } from '@/data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/50 px-6 py-14 sm:px-10 md:px-16 lg:px-24">
      <div className="mx-auto max-w-[84rem]">
        <div className="flex flex-col justify-between gap-10 pb-10 md:flex-row md:items-end">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-3 font-display text-3xl tracking-wider text-foreground transition-colors hover:text-accent">
              {personalInfo.logoMark}
              <span className="font-sans text-sm font-medium tracking-tight text-muted">{personalInfo.name}</span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Designing and engineering refined full-stack interfaces, AI workflows, and interactive geospatial experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ul className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  <SocialIcon id={link.id} className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            {footerContent.copyright} · All rights reserved
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            Crafted with {footerContent.builtWith.join(' · ')}
          </p>
        </div>
      </div>
    </footer>
  )
}
