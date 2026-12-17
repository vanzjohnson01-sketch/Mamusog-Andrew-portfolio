import { Quote } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import SectionTitle from '@/components/ui/SectionTitle'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { testimonials } from '@/data/portfolioData'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="border-b border-border px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-[84rem]">
        <SectionTitle
          id="testimonials-title"
          eyebrow="Endorsements / 06"
          lines={['KIND WORDS']}
          description="Notes from collaborators, engineering peers, and mentors."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <li key={testimonial.id}>
              <FadeIn direction="blur-up" delay={index * 0.08} className="h-full">
                <SpotlightCard className="flex h-full flex-col justify-between gap-8 p-7 sm:p-8">
                  <div className="space-y-5">
                    <Quote aria-hidden="true" className="size-6 text-accent/75" />
                    <blockquote>
                      <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                        “{testimonial.quote}”
                      </p>
                    </blockquote>
                  </div>

                  <figcaption className="border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    <span className="block text-foreground">{testimonial.name}</span>
                    <span className="mt-1 block text-[10px] text-muted">{testimonial.role}</span>
                  </figcaption>
                </SpotlightCard>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
