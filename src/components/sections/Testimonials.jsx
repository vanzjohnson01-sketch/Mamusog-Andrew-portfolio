import FadeIn from '@/components/animations/FadeIn'
import SectionTitle from '@/components/ui/SectionTitle'
import { testimonials } from '@/data/portfolioData'

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="border-t border-border px-6 py-24 md:px-24 md:py-36">
      <SectionTitle id="testimonials-title" eyebrow="Testimonials" lines={['KIND WORDS']} />
      <ul className="mt-16 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <li key={testimonial.id}>
            <FadeIn delay={index * 0.1} className="h-full">
              <figure className="flex h-full flex-col justify-between gap-10 border border-border bg-background/40 p-8 shadow-sm backdrop-blur-sm md:p-12">
                <blockquote>
                  <p className="text-xl leading-relaxed text-foreground md:text-2xl">{`“${testimonial.quote}”`}</p>
                </blockquote>
                <figcaption className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  <span className="block text-foreground">{testimonial.name}</span>
                  {testimonial.role}
                </figcaption>
              </figure>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  )
}
