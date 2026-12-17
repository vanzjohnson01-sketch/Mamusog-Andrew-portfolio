import { ArrowUpRight } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import SectionTitle from '@/components/ui/SectionTitle'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { services } from '@/data/servicesData'

export default function WhatIDoSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative border-b border-border bg-surface/35 px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-[84rem]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <SectionTitle
            id="services-title"
            eyebrow="Capabilities / 03"
            lines={['WHAT I DO']}
          />
          <FadeIn direction="blur-up" delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:pb-2 md:text-right">
              Thoughtful digital craft—spanning kinetic user interfaces, reliable APIs, and applied AI workflows.
            </p>
          </FadeIn>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id}>
              <FadeIn direction="blur-up" delay={index * 0.06} className="h-full">
                <SpotlightCard className="group flex h-full flex-col justify-between p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.22em] text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex size-9 items-center justify-center rounded-full border border-border bg-background/70 text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-4xl uppercase leading-[0.92] tracking-tight text-foreground transition-colors duration-300 group-hover:text-white sm:text-5xl">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </SpotlightCard>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
