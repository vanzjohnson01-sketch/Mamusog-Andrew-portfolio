import Reveal from '@/components/animations/Reveal'
import { cn } from '@/lib/utils'

export default function SectionTitle({ id, eyebrow, lines, className }) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">{eyebrow}</p>
      <h2 id={id} className="font-display text-[clamp(3.25rem,8vw,7.5rem)] uppercase leading-[0.9]">
        <Reveal lines={lines} />
      </h2>
    </div>
  )
}
