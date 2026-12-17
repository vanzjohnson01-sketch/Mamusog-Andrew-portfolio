'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check, Copy, Download, Mail } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import MagneticButton from '@/components/animations/MagneticButton'
import Reveal from '@/components/animations/Reveal'
import Button from '@/components/ui/Button'
import SocialIcon from '@/components/ui/SocialIcon'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { backgroundImages } from '@/data/imageData'
import { contactContent, personalInfo, socialLinks } from '@/data/portfolioData'

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const githubLink = socialLinks.find((link) => link.id === 'github')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard fallback safely ignored
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <Image
        src={backgroundImages.contact}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[150px]"
      />

      <div className="mx-auto max-w-[84rem]">
        <SpotlightCard className="p-8 sm:p-12 lg:p-16">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">Contact / 07</p>
          </div>

          <h2
            id="contact-title"
            className="mt-6 font-display text-[clamp(3.6rem,10vw,9.25rem)] uppercase leading-[0.86] tracking-tight text-foreground"
          >
            <Reveal lines={contactContent.headingLines} />
          </h2>

          <FadeIn direction="blur-up" delay={0.12}>
            <div className="mt-12 flex flex-col gap-10 border-t border-border pt-10 lg:flex-row lg:items-end lg:justify-between">
              <ul className="flex flex-wrap gap-3">
                <li>
                  <MagneticButton strength={0.2}>
                    <Button href={`mailto:${personalInfo.email}`} variant="primary">
                      <Mail aria-hidden="true" className="size-4" />
                      Email Me
                    </Button>
                  </MagneticButton>
                </li>
                <li>
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border-strong bg-surface/70 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/70 active:scale-[0.98]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check aria-hidden="true" className="size-4 text-emerald-400" />
                          Email Copied
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="size-3.5 text-muted" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </li>
                <li>
                  <MagneticButton strength={0.2}>
                    <Button href={githubLink.href} variant="outline">
                      <SocialIcon id="github" className="size-4" />
                      GitHub
                    </Button>
                  </MagneticButton>
                </li>
                <li>
                  <MagneticButton strength={0.2}>
                    <Button href={personalInfo.resumeHref} download variant="outline">
                      <Download aria-hidden="true" className="size-4" />
                      Resume
                    </Button>
                  </MagneticButton>
                </li>
              </ul>

              <div className="flex flex-col gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted lg:text-right">
                {personalInfo.location && <p className="text-[10px] text-accent">{personalInfo.location}</p>}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-foreground transition-colors duration-300 hover:text-accent"
                >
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
          </FadeIn>
        </SpotlightCard>
      </div>
    </section>
  )
}
