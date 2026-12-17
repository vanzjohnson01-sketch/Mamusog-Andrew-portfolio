import { marqueeItems } from '@/data/portfolioData'

function MarqueeGroup({ items, isDecorative = false }) {
  return (
    <ul aria-hidden={isDecorative || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 font-display text-4xl uppercase leading-none tracking-wide text-foreground/75 transition-colors duration-300 hover:text-foreground md:text-6xl"
        >
          {item}
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  )
}

export default function MarqueeSection() {
  return (
    <section
      aria-label="Core technologies"
      className="relative overflow-hidden border-y border-border bg-surface/40 py-6 md:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
      />
      <div className="marquee-track flex w-max">
        <MarqueeGroup items={marqueeItems} />
        <MarqueeGroup items={marqueeItems} isDecorative />
      </div>
    </section>
  )
}
