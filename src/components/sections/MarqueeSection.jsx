import { marqueeItems } from '@/data/portfolioData'

function MarqueeGroup({ items, isDecorative = false }) {
  return (
    <ul aria-hidden={isDecorative || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 font-display text-5xl uppercase leading-none text-foreground md:text-7xl">
          {item}
          <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
        </li>
      ))}
    </ul>
  )
}

export default function MarqueeSection() {
  return (
    <section aria-label="Technologies" className="overflow-hidden border-y border-border py-6 md:py-8">
      <div className="marquee-track flex w-max">
        <MarqueeGroup items={marqueeItems} />
        <MarqueeGroup items={marqueeItems} isDecorative />
      </div>
    </section>
  )
}
