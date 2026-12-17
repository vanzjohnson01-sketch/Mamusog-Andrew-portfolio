import { ArrowLeft, Compass, ExternalLink } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import MediaImage from '@/components/ui/MediaImage'
import SectionTitle from '@/components/ui/SectionTitle'
import SocialIcon from '@/components/ui/SocialIcon'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { projects } from '@/data/projectsData'

export const metadata = {
  title: 'Projects Showcase | Lizandro Mamusog',
  description:
    'Explore full-stack web applications, AI productivity tools, and telemetry dashboards crafted by Lizandro Mamusog.',
}

export default function ProjectsPage() {
  const allProjectCovers = projects.map((project) => ({
    src: project.coverImage,
    alt: `${project.title} preview`,
    caption: `${project.id} · ${project.title} (${project.category})`,
  }))

  return (
    <main id="main" className="overflow-x-clip pb-24 pt-28 sm:pt-32">
      <section className="relative px-6 pb-12 sm:px-10 md:px-16 lg:px-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -z-10 size-[620px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]"
        />

        <div className="mx-auto max-w-[84rem]">
          <FadeIn direction="blur-up" animateOnMount>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Button href="/" variant="outline">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Back to Portfolio
              </Button>
              <Button href="/tour" variant="primary">
                <Compass aria-hidden="true" className="size-4" />
                Open Tour GPS Tracker
              </Button>
            </div>
          </FadeIn>

          <SectionTitle
            id="projects-page-title"
            eyebrow="Selected Engineering Archive"
            lines={['FEATURED', 'PROJECTS']}
            description="A closer look at every full-stack build, design system, and real-time platform. Click any showcase mockup to inspect it in fullscreen zoom."
          />
        </div>
      </section>

      <section aria-label="All projects grid" className="px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-[84rem] gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn
              key={project.id}
              direction="blur-up"
              delay={index * 0.06}
              className={index === 0 ? 'md:col-span-2' : ''}
            >
              <SpotlightCard id={`project-${project.id}`} className="flex h-full flex-col overflow-hidden p-5 sm:p-7">
                <div
                  className={
                    index === 0
                      ? 'grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center'
                      : 'flex h-full flex-col gap-6'
                  }
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-background">
                    <MediaImage
                      src={project.coverImage}
                      alt={`${project.title} full UI showcase`}
                      caption={`${project.id} · ${project.title}`}
                      sizes={index === 0 ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 768px) 46vw, 100vw'}
                      gallery={allProjectCovers}
                      galleryIndex={index}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">{project.id}</Badge>
                        <Badge>{project.category}</Badge>
                        <Badge
                          className={
                            project.status === 'Completed'
                              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                              : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>

                      <h2 className="mt-4 font-display text-4xl uppercase leading-[0.9] text-foreground sm:text-5xl">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <ul className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <li key={tech}>
                            <Badge>{tech}</Badge>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3 pt-1">
                        <Button href={project.githubUrl} variant="outline">
                          <SocialIcon id="github" className="size-4" />
                          GitHub Repo
                        </Button>
                        <Button href="/#contact" variant="primary">
                          Discuss Build
                          <ExternalLink aria-hidden="true" className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  )
}
