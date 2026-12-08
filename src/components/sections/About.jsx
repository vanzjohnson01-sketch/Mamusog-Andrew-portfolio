import Image from 'next/image'
import Reveal from '@/components/animations/Reveal'
import SkillPill from '@/components/ui/SkillPill'
import { aboutContent, personalInfo } from '@/data/portfolioData'
import { backgroundImages } from '@/data/imageData'
import { skillCategories } from '@/data/skillsData'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden border-b border-border px-6 py-24 md:px-24 md:py-36">
      <Image
        src={backgroundImages.about}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-[0.035]"
      />
      <div className="relative z-10 grid gap-16 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-20">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">About / 01</p>
          <h2 id="about-title" className="mt-8 font-display text-[clamp(3.75rem,7.5vw,7.5rem)] uppercase leading-[0.84] tracking-tight">
            <Reveal lines={aboutContent.headingLines} />
          </h2>
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{aboutContent.introduction}</p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-foreground/80">
            {personalInfo.currentStatus}
          </p>
        </div>

        <div className="flex flex-col justify-end gap-10 md:pb-2">
          <p className="border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            Logic, languages & frameworks
          </p>
          {skillCategories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-accent">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill, index) => (
                  <li key={skill}>
                    <SkillPill label={skill} delay={index * 0.035} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
