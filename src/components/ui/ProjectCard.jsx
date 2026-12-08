'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import MediaImage from '@/components/ui/MediaImage'
import SocialIcon from '@/components/ui/SocialIcon'
import { easeOutExpo } from '@/lib/animations'

export default function ProjectCard({ project }) {
  const [isOpen, setIsOpen] = useState(false)
  const detailsId = `project-details-${project.id}`
  const projectImages = [
    { src: project.coverImage, alt: `${project.title} cover image` },
    ...project.gallery.map((src, index) => ({ src, alt: `${project.title} gallery image ${index + 1}` })),
  ]

  return (
    <article className="group border-t border-border">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={detailsId}
        onClick={() => setIsOpen((open) => !open)}
        className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto_2.75rem] items-center gap-3 py-6 text-left md:grid-cols-[4rem_minmax(0,1fr)_auto_3.5rem] md:gap-6 md:py-8"
      >
        <span className="font-mono text-[10px] text-muted">{project.id}</span>
        <span className="min-w-0">
          <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-muted md:text-[10px]">
            {project.status}
          </span>
          <span className="block truncate font-display text-[clamp(2rem,5vw,4.75rem)] uppercase leading-[0.9] transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </span>
        </span>
        <span className="font-mono text-[10px] text-muted md:text-xs">{project.year}</span>
        <span className="flex size-10 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-accent group-hover:text-accent md:size-12">
          {isOpen ? (
            <ArrowDown aria-hidden="true" className="size-4 rotate-180 transition-transform md:size-5" />
          ) : (
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:size-5" />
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
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-8 md:grid-cols-2 md:gap-12 md:pb-12">
              <div className="relative aspect-video overflow-hidden bg-surface">
                <MediaImage
                  src={project.coverImage}
                  alt={`${project.title} cover image`}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  gallery={projectImages}
                />
              </div>
              <div className="flex flex-col items-start gap-6">
                <p className="max-w-2xl leading-relaxed text-muted">{project.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li key={technology}>
                      <Badge>{technology}</Badge>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Button href={project.githubUrl} variant="outline">
                    <SocialIcon id="github" className="size-4" />
                    GitHub
                  </Button>
                  <Button href={project.liveUrl} variant="primary">
                    Live Demo
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </div>
            </div>

            {project.gallery.length > 0 && (
              <ul className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                {project.gallery.map((image, index) => (
                  <li key={image} className="relative aspect-video overflow-hidden bg-surface">
                    <MediaImage
                      src={image}
                      alt={`${project.title} gallery image ${index + 1}`}
                      sizes="(min-width: 768px) 30vw, 50vw"
                      gallery={projectImages}
                      galleryIndex={index + 1}
                    />
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
