import ProjectCard from '@/components/ui/ProjectCard'
import SectionTitle from '@/components/ui/SectionTitle'
import { projects } from '@/data/projectsData'

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border px-6 py-24 md:px-24 md:py-36">
      <SectionTitle id="work-title" eyebrow="Selected work / 04" lines={['PROJECTS']} />
      <div className="mt-12 flex flex-col border-b border-border md:mt-16">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
