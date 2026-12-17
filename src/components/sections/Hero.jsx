'use client'

import { useRef } from 'react'
import { ArrowDownRight, Compass, Sparkles } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import MagneticButton from '@/components/animations/MagneticButton'
import Reveal from '@/components/animations/Reveal'
import AnimatedText from '@/components/ui/AnimatedText'
import Button from '@/components/ui/Button'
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
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-background px-6 pb-20 pt-28 sm:px-10 md:px-16 lg:px-24"
    >
      {/* Parallax visual backdrop */}
      <div ref={backdropRef} className="absolute inset-0 z-0 will-change-transform">
        <HeroProfileShowcase images={heroContent.images} />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-background/60 via-background/35 to-background" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(225,39,32,0.12)_0%,transparent_52%,rgba(6,6,8,0.82)_100%)]" />
        <div className="ambient-grid pointer-events-none absolute inset-0 z-10 opacity-40" />
        <div className="grain pointer-events-none absolute inset-0 z-20 opacity-50" />
      </div>

      {/* Main Hero Content */}
      <div
        ref={contentRef}
        className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[84rem] flex-col items-center text-center will-change-transform"
      >
        <FadeIn direction="blur-up" animateOnMount delay={0.08}>
          <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 px-4 py-2 backdrop-blur-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/90">
              {heroContent.label}
            </span>
          </div>
        </FadeIn>

        <h1
          id="hero-title"
          className="mt-7 font-display text-[clamp(3.6rem,12vw,12.25rem)] uppercase leading-[0.8] tracking-[-0.03em] text-foreground drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
        >
          {heroContent.headlineLines.map((line, index) => (
            <span key={line} className="block">
              {line === heroContent.highlightWord ? (
                <AnimatedText text={line} delay={0.35} revealColor className="block" />
              ) : (
                <Reveal lines={[line]} animateOnMount delay={0.08 + index * 0.1} />
              )}
            </span>
          ))}
        </h1>

        <FadeIn direction="blur-up" animateOnMount delay={0.35}>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80 md:text-xs">
            {personalInfo.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-4">
                {index > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-accent" />}
                {role}
              </span>
            ))}
          </p>
        </FadeIn>

        <FadeIn direction="blur-up" animateOnMount delay={0.45}>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {personalInfo.currentStatus}
          </p>
        </FadeIn>

        {/* Primary & Secondary Hero Actions */}
        <FadeIn direction="blur-up" animateOnMount delay={0.55}>
          <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton strength={0.2}>
              <Button href="/tour" variant="primary">
                <Compass aria-hidden="true" className="size-4" />
                Open GPS Venue Tracker
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button href="#work" variant="outline">
                <Sparkles aria-hidden="true" className="size-3.5 text-accent" />
                Explore Projects
                <ArrowDownRight aria-hidden="true" className="size-4" />
              </Button>
            </MagneticButton>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">Scroll to explore</span>
        <span aria-hidden="true" className="hero-scroll-pulse block h-7 w-px origin-top bg-accent" />
      </div>
    </section>
  )
}
