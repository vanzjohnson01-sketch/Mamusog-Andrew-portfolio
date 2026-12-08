import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/servicesData'

export default function WhatIDoSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-border px-6 py-24 md:px-24 md:py-36">
      <div className="mb-12 flex items-end justify-between gap-8 md:mb-16">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">Capabilities / 03</p>
          <h2 id="services-title" className="mt-5 font-display text-[clamp(3.5rem,7vw,7rem)] uppercase leading-[0.84]">
            What I do
          </h2>
        </div>
        <p className="hidden max-w-xs pb-2 text-sm leading-relaxed text-muted md:block">
          Thoughtful digital work, from the first interaction to the systems running behind it.
        </p>
      </div>
      <ul>
        {services.map((service, index) => (
          <li key={service.id} className="group border-t border-border">
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 py-6 md:grid-cols-[4rem_minmax(0,1fr)_3rem] md:gap-6 md:py-8">
              <span className="font-mono text-[10px] text-accent">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-[clamp(2.5rem,7.5vw,7.5rem)] uppercase leading-[0.86] transition-colors duration-300 group-hover:text-accent">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:mt-4 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-[max-height,opacity] md:duration-500 md:group-hover:max-h-24 md:group-hover:opacity-100">
                  {service.description}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 justify-self-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:size-8"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
