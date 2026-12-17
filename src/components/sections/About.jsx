import Image from 'next/image'
import FadeIn from '@/components/animations/FadeIn'
import Parallax from '@/components/animations/Parallax'
import AnimatedStat from '@/components/ui/AnimatedStat'
import SectionTitle from '@/components/ui/SectionTitle'
import SkillPill from '@/components/ui/SkillPill'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { backgroundImages } from '@/data/imageData'
import { aboutContent, personalInfo } from '@/data/portfolioData'
import { skillCategories } from '@/data/skillsData'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden border-b border-border px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <Image
        src={backgroundImages.about}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-[0.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-12 -z-10 size-[520px] rounded-full bg-accent/[0.06] blur-[120px]"
      />

      <div className="mx-auto max-w-[84rem]">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-20">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <SectionTitle
                id="about-title"
                eyebrow="About / 01"
                lines={aboutContent.headingLines}
              />

              <FadeIn direction="blur-up" delay={0.12}>
                <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                  {aboutContent.introduction}
                </p>
              </FadeIn>

              <FadeIn direction="blur-up" delay={0.2}>
                <blockquote className="mt-8 border-l-2 border-accent/70 pl-5 text-sm italic leading-relaxed text-foreground/80">
                  “{personalInfo.motto}”
                </blockquote>
              </FadeIn>
            </div>

            {/* Animated Metric Bento Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {aboutContent.stats.map((stat, index) => (
                <FadeIn key={stat.id} direction="scale" delay={index * 0.07}>
                  <SpotlightCard className="p-4 sm:p-5">
                    <AnimatedStat value={stat.value} suffix={stat.suffix} label={stat.label} />
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          </div>

          <Parallax offset={22} className="flex flex-col justify-end">
            <FadeIn direction="blur-up" delay={0.15}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                    Technical Stack &amp; Ecosystem
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    4 Domains
                  </span>
                </div>

                <div className="space-y-7">
                  {skillCategories.map((category) => (
                    <div key={category.id}>
                      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                        {category.title}
                      </h3>
                      <ul className="flex flex-wrap gap-2">
                        {category.skills.map((skill, index) => (
                          <li key={skill}>
                            <SkillPill label={skill} delay={index * 0.03} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </FadeIn>
          </Parallax>
        </div>
      </div>
    </section>
  )
}
