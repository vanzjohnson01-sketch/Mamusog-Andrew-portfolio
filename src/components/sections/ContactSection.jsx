import Image from 'next/image'
import { Mail } from 'lucide-react'
import MagneticButton from '@/components/animations/MagneticButton'
import Reveal from '@/components/animations/Reveal'
import Button from '@/components/ui/Button'
import { contactContent, personalInfo, socialLinks } from '@/data/portfolioData'
import { backgroundImages } from '@/data/imageData'

export default function ContactSection() {
  const githubLink = socialLinks.find((link) => link.id === 'github')

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-border px-6 py-24 md:px-24 md:py-36">
      <Image
        src={backgroundImages.contact}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-[0.08]"
      />
      <div className="relative z-10">
        <h2 id="contact-title" className="font-display text-[clamp(4rem,11vw,10rem)] uppercase leading-[0.88]">
          <Reveal lines={contactContent.headingLines} />
        </h2>

        <div className="mt-16 flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <ul className="flex flex-wrap gap-4">
            <li>
              <MagneticButton>
                <Button href={`mailto:${personalInfo.email}`} variant="primary">
                  <Mail aria-hidden="true" className="size-4" />
                  Email Me
                </Button>
              </MagneticButton>
            </li>
            <li>
              <MagneticButton>
                <Button href={githubLink.href} variant="outline">
                  GitHub
                </Button>
              </MagneticButton>
            </li>
            <li>
              <MagneticButton>
                <Button href={personalInfo.resumeHref} download variant="outline">
                  Download Resume
                </Button>
              </MagneticButton>
            </li>
          </ul>

          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {personalInfo.location && <p>{personalInfo.location}</p>}
            <a href={`mailto:${personalInfo.email}`} className="text-foreground transition-colors duration-300 hover:text-accent">
              {personalInfo.email}
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}
              className="transition-colors duration-300 hover:text-accent"
            >
              {personalInfo.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
