import SocialIcon from '@/components/ui/SocialIcon'
import { socialLinks } from '@/data/portfolioData'

export default function SocialRail() {
  return (
    <nav
      aria-label="Social links"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-6 md:left-8 md:flex"
    >
      <ul className="flex flex-col items-center gap-6">
        {socialLinks.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex size-10 items-center justify-center text-muted transition-[transform,color] duration-300 hover:scale-110 hover:text-accent"
            >
              <SocialIcon id={link.id} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="h-16 w-px bg-border" />
    </nav>
  )
}
