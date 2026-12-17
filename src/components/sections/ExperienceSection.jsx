import FadeIn from '@/components/animations/FadeIn'
import Badge from '@/components/ui/Badge'
import SectionTitle from '@/components/ui/SectionTitle'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { experienceEntries } from '@/data/experienceData'

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-b border-border px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-[84rem]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionTitle
              id="experience-title"
              eyebrow="Experience / 02"
              lines={['BUILDING', 'MOMENTUM.']}
              description="A progressive trajectory from core web fundamentals to designing and shipping modern full-stack architectures."
            />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[1.15rem] top-8 hidden w-px bg-gradient-to-b from-accent via-border-strong to-transparent sm:block"
            />
            <ol className="space-y-5">
              {experienceEntries.map((entry, index) => (
                <li key={entry.id} className="relative sm:pl-12">
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-7 hidden size-3 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_rgba(225,39,32,0.75)] sm:block"
                  />
                  <FadeIn direction="blur-up" delay={index * 0.08}>
                    <SpotlightCard className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-display text-3xl uppercase leading-none text-accent">
                            {entry.marker}
                          </span>
                          <Badge>{entry.role}</Badge>
                        </div>
                        <span className="font-mono text-xs text-muted">{entry.year}</span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {entry.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                        {entry.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {entry.technologies.map((technology) => (
                          <li key={technology}>
                            <Badge>{technology}</Badge>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
