'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import MediaImage from '@/components/ui/MediaImage'
import SocialIcon from '@/components/ui/SocialIcon'
import { easeOutExpo } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function ProjectCard({ project, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const detailsId = `project-details-${project.id}`
  const projectImages = project.gallery?.length
    ? project.gallery
    : [{ src: project.coverImage, alt: `${project.title} preview`, caption: project.title }]

  return (
    <article
      id={`project-${project.id}`}
      className={cn(
        'group rounded-2xl border transition-all duration-400',
        isOpen
          ? 'border-border-strong bg-surface/85 shadow-2xl shadow-black/50'
          : 'border-border bg-surface/40 hover:border-border-strong hover:bg-surface/65',
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={detailsId}
        onClick={() => setIsOpen((open) => !open)}
        className="grid w-full grid-cols-[2.25rem_minmax(0,1fr)_auto_2.5rem] items-center gap-3 px-5 py-5 text-left sm:px-7 sm:py-6 md:grid-cols-[3.5rem_minmax(0,1fr)_auto_3rem] md:gap-6"
      >
        <span className="font-mono text-xs text-accent">{project.id}</span>
        <span className="min-w-0">
          <span className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span>{project.category}</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-border-strong" />
            <span className={project.status === 'Completed' ? 'text-emerald-400' : 'text-amber-300'}>
              {project.status}
            </span>
          </span>
          <span className="block truncate font-display text-[clamp(1.85rem,4.5vw,3.75rem)] uppercase leading-[0.92] text-foreground transition-colors duration-300 group-hover:text-white">
            {project.title}
          </span>
        </span>
        <span className="hidden font-mono text-xs text-muted sm:inline">{project.year || '2026'}</span>
        <span
          className={cn(
            'flex size-10 items-center justify-center rounded-full border transition-all duration-300 md:size-11',
            isOpen
              ? 'border-accent bg-accent text-white'
              : 'border-border bg-background/70 text-foreground group-hover:border-accent group-hover:text-accent',
          )}
        >
          {isOpen ? (
            <ArrowDown aria-hidden="true" className="size-4 rotate-180 transition-transform" />
          ) : (
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={detailsId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.48, ease: easeOutExpo }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 pb-6 pt-6 sm:px-7 sm:pb-8">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-background">
                  <MediaImage
                    src={project.coverImage}
                    alt={`${project.title} showcase interface`}
                    caption={`${project.title} — ${project.category}`}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    gallery={projectImages}
                    galleryIndex={0}
                  />
                </div>

                <div className="flex flex-col items-start gap-5">
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <Badge>{technology}</Badge>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button href={project.githubUrl} variant="outline">
                      <SocialIcon id="github" className="size-4" />
                      Source Code
                    </Button>
                    <Button href={project.liveUrl} variant="primary">
                      Inspect Project
                      <ExternalLink aria-hidden="true" className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </div>

              {projectImages.length > 1 && (
                <div className="mt-6">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    Gallery Previews — Click any frame to zoom
                  </p>
                  <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                    {projectImages.map((image, index) => (
                      <li
                        key={`${image.src}-${index}`}
                        className="relative aspect-video overflow-hidden rounded-xl border border-border bg-background"
                      >
                        <MediaImage
                          src={image.src}
                          alt={image.alt}
                          caption={image.caption}
                          sizes="(min-width: 768px) 30vw, 50vw"
                          gallery={projectImages}
                          galleryIndex={index}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
