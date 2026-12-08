import SectionTitle from '@/components/ui/SectionTitle'
import SkillPill from '@/components/ui/SkillPill'
import { skillCategories } from '@/data/skillsData'

export default function SkillsSection() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="bg-surface px-6 py-28 md:px-24 md:py-40">
      <SectionTitle id="stack-title" eyebrow="Stack" lines={['THE STACK']} />
      <div className="mt-16 grid gap-14 md:grid-cols-2 xl:grid-cols-4">
        {skillCategories.map((category) => (
          <div key={category.id}>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{category.title}</h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {category.skills.map((skill, index) => (
                <li key={skill}>
                  <SkillPill label={skill} delay={index * 0.05} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
