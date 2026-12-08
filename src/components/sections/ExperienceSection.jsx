import FadeIn from '@/components/animations/FadeIn'
import { experienceEntries } from '@/data/experienceData'

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="px-6 py-24 md:px-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-24">
        <div className="md:sticky md:top-32 md:self-start">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">Experience / 02</p>
          <h2 id="experience-title" className="mt-8 font-display text-[clamp(3.75rem,7vw,7rem)] uppercase leading-[0.84]">
            <span className="block">Building</span>
            <span className="block text-foreground/35">Momentum.</span>
          </h2>
        </div>

        <div>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">History</p>
          <ol className="border-t border-border">
            {experienceEntries.map((entry, index) => (
              <li key={entry.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-5 border-b border-border py-7 md:grid-cols-[5.5rem_minmax(0,1fr)] md:gap-8 md:py-9">
                <span className="pt-1 font-display text-2xl uppercase leading-none text-accent md:text-3xl">{entry.marker}</span>
                <FadeIn direction="up" delay={index * 0.06}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="text-lg font-semibold text-foreground md:text-xl">{entry.title}</h3>
                    <span className="font-mono text-xs text-muted">{entry.year}</span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{entry.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {entry.technologies.map((technology) => (
                      <li key={technology} className="font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/65">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
