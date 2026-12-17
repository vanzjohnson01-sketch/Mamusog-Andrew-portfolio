'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { useEffect, useState } from 'react'
import ImageLightbox from '@/components/ui/ImageLightbox'
import { cn } from '@/lib/utils'

const SLIDE_INTERVAL = 4800
const slideTransition = {
  duration: 1.15,
  ease: [0.22, 1, 0.36, 1],
}

export default function HeroProfileShowcase({ images }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedImages, setFailedImages] = useState([])
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isHovered || isOpen || images.length < 2) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length)
    }, SLIDE_INTERVAL)

    return () => window.clearInterval(intervalId)
  }, [images.length, isHovered, isOpen])

  const handleImageError = (index) => {
    setFailedImages((current) => (current.includes(index) ? current : [...current, index]))
  }

  return (
    <div
      className="absolute inset-0 isolate overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        data-cursor="view"
        aria-label={`Open ${images[activeIndex].alt} in fullscreen preview`}
        onClick={() => setIsOpen(true)}
        className="group/heroimg absolute inset-0 z-0 block size-full cursor-zoom-in overflow-hidden"
      >
        {images.map((image, index) => {
          const isActive = index === activeIndex
          const hasFailed = failedImages.includes(index)

          return (
            <motion.div
              key={image.id}
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.06,
              }}
              transition={slideTransition}
              style={{ zIndex: isActive ? 1 : 0 }}
              className="absolute inset-0 will-change-transform"
            >
              {hasFailed ? (
                <div className="absolute inset-0 flex items-center justify-center bg-surface text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Profile image unavailable
                </div>
              ) : (
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={() => handleImageError(index)}
                  className="hero-portrait-drift object-cover object-[center_42%] saturate-[0.68] brightness-[0.55] contrast-[1.08] transition-all duration-700 group-hover/heroimg:brightness-[0.64]"
                />
              )}
            </motion.div>
          )
        })}
      </button>

      {/* Subtle interactive portrait switcher & lightbox hint */}
      {images.length > 1 && (
        <div className="pointer-events-auto absolute bottom-8 right-6 z-30 hidden items-center gap-3 rounded-full border border-white/10 bg-black/45 px-3.5 py-2 backdrop-blur-xl md:right-12 md:flex">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero portraits">
            {images.map((img, index) => (
              <button
                key={img.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show portrait ${index + 1}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveIndex(index)
                }}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500',
                  index === activeIndex ? 'w-6 bg-accent' : 'w-1.5 bg-white/30 hover:bg-white/60',
                )}
              />
            ))}
          </div>
          <span aria-hidden="true" className="h-3 w-px bg-white/15" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setIsOpen(true)
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white"
          >
            <Expand aria-hidden="true" className="size-3" />
            Gallery
          </button>
        </div>
      )}

      <ImageLightbox
        images={images}
        activeIndex={activeIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onChange={setActiveIndex}
      />
    </div>
  )
}
