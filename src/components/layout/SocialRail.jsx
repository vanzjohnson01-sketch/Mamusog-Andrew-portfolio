import SocialIcon from '@/components/ui/SocialIcon'
import { socialLinks } from '@/data/portfolioData'

export default function SocialRail() {
  return (
    <nav
      aria-label="Social links"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <ul className="flex flex-col items-center gap-1.5 rounded-full border border-border bg-surface/75 p-1.5 shadow-lg shadow-black/40 backdrop-blur-xl">
        {socialLinks.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex size-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:scale-110 hover:bg-hover hover:text-accent"
            >
              <SocialIcon id={link.id} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="h-12 w-px bg-gradient-to-b from-border to-transparent" />
    </nav>
  )
}
