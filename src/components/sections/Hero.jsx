'use client'

import { useRef } from 'react'
import Reveal from '@/components/animations/Reveal'
import AnimatedText from '@/components/ui/AnimatedText'
import HeroProfileShowcase from '@/components/ui/HeroProfileShowcase'
import { heroContent, personalInfo } from '@/data/portfolioData'
import useHeroParallax from '@/hooks/useHeroParallax'

export default function Hero() {
  const sectionRef = useRef(null)
  const backdropRef = useRef(null)
  const contentRef = useRef(null)
  useHeroParallax(sectionRef, backdropRef, contentRef)

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-background px-6 py-28 md:px-24"
    >
      <div ref={backdropRef} className="absolute inset-0 z-0 will-change-transform">
        <HeroProfileShowcase images={heroContent.images} />
        <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-b from-black/35 via-black/20 to-background/95" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_44%,transparent_10%,rgba(0,0,0,0.32)_92%)]" />
        <div className="grain pointer-events-none absolute inset-0 z-20 opacity-60" />
      </div>

      <div ref={contentRef} className="pointer-events-none relative z-10 mx-auto w-full max-w-[90rem] text-center will-change-transform">
        <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/75 md:text-xs">{heroContent.label}</p>
        <h1 id="hero-title" className="mt-8 font-display text-[clamp(3rem,12.5vw,13rem)] uppercase leading-[0.77] tracking-[-0.035em]">
          {heroContent.headlineLines.map((line, index) => (
            <span key={line} className="block">
              {line === heroContent.highlightWord ? (
                <AnimatedText text={line} delay={0.7} revealColor className="block" />
              ) : (
                <Reveal lines={[line]} animateOnMount delay={index * 0.12} />
              )}
            </span>
          ))}
        </h1>
        <p className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/65 md:text-xs md:tracking-[0.22em]">
          {personalInfo.roles.map((role, index) => (
            <span key={role} className="inline-flex items-center gap-4">
              {index > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-accent" />}
              {role}
            </span>
          ))}
        </p>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">{personalInfo.currentStatus}</p>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">Scroll to explore</span>
        <span aria-hidden="true" className="hero-scroll-pulse block h-8 w-px origin-top bg-accent" />
      </div>
    </section>
  )
}
