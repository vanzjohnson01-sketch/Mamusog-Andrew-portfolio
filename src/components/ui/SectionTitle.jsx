import Reveal from '@/components/animations/Reveal'
import { cn } from '@/lib/utils'

export default function SectionTitle({ id, eyebrow, lines, description, className }) {
  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="inline-flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">{eyebrow}</p>
      </div>
      <h2 id={id} className="font-display text-[clamp(3.25rem,7.2vw,6.75rem)] uppercase leading-[0.88] tracking-tight text-foreground">
        <Reveal lines={lines} />
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">{description}</p>
      )}
    </div>
  )
}
