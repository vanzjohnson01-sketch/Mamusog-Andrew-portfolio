import { footerContent } from '@/data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12 md:px-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{footerContent.copyright}</p>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          Built using {footerContent.builtWith.join(' / ')}
        </p>
      </div>
    </footer>
  )
}
