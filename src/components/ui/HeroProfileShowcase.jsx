'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import ImageLightbox from '@/components/ui/ImageLightbox'

const SLIDE_INTERVAL = 500
const slideTransition = {
  duration: 0.5,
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
        aria-label={`Open ${images[activeIndex].alt} in fullscreen preview`}
        onClick={() => setIsOpen(true)}
        className="absolute inset-0 z-0 block size-full cursor-zoom-in overflow-hidden"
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
                scale: isActive ? 1 : 1.035,
                x: isActive ? 0 : index < activeIndex ? -4 : 4,
              }}
              transition={slideTransition}
              style={{ zIndex: isActive ? 1 : 0 }}
              className="absolute inset-0"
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
                  loading="eager"
                  onError={() => handleImageError(index)}
                  className="hero-portrait-drift object-cover object-[center_50%] saturate-[0.65] brightness-[0.62] contrast-110"
                />
              )}
            </motion.div>
          )
        })}
      </button>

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
