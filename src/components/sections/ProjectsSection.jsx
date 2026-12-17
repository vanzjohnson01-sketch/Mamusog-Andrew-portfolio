'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import Button from '@/components/ui/Button'
import ProjectCard from '@/components/ui/ProjectCard'
import SectionTitle from '@/components/ui/SectionTitle'
import { projects } from '@/data/projectsData'
import { springSnappy } from '@/lib/animations'
import { cn } from '@/lib/utils'

const STATUS_FILTERS = ['All', 'Completed', 'In Progress', 'Planned']

export default function ProjectsSection({ showViewAllLink = true }) {
  const [activeStatus, setActiveStatus] = useState('All')

  const visibleProjects =
    activeStatus === 'All'
      ? projects
      : projects.filter((project) => project.status === activeStatus)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-b border-border px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-[84rem]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle
            id="work-title"
            eyebrow="Selected work / 04"
            lines={['PROJECTS']}
            description="Production-minded builds spanning civic web portals, AI productivity tools, and telemetry dashboards."
          />

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects by status"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface/70 p-1"
            >
              {STATUS_FILTERS.map((status) => {
                const isSelected = activeStatus === status
                return (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStatus(status)}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors',
                      isSelected ? 'text-foreground' : 'text-muted hover:text-foreground',
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-status-filter"
                        transition={springSnappy}
                        className="absolute inset-0 -z-10 rounded-full border border-accent/50 bg-accent/18"
                      />
                    )}
                    {status}
                  </button>
                )
              })}
            </div>

            {showViewAllLink && (
              <Button href="/projects" variant="outline">
                Full Gallery
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Button>
            )}
          </div>
        </div>

        <div className="mt-12 space-y-4">
          {visibleProjects.map((project, index) => (
            <FadeIn key={project.id} direction="blur-up" delay={index * 0.05}>
              <ProjectCard project={project} defaultOpen={index === 0} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
