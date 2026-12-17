'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Expand, ImageOff } from 'lucide-react'
import ImageLightbox from '@/components/ui/ImageLightbox'
import { ImageSkeleton } from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

export default function MediaImage({
  src,
  alt,
  caption,
  sizes = '100vw',
  priority = false,
  className,
  containerClassName,
  gallery,
  galleryIndex = 0,
  showExpandHint = true,
}) {
  const [hasFailed, setHasFailed] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(galleryIndex)
  const images = gallery?.length ? gallery : [{ src, alt, caption }]

  const openPreview = () => {
    setActiveIndex(galleryIndex)
    setIsOpen(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={openPreview}
        data-cursor="view"
        aria-label={`Open ${alt} in fullscreen preview`}
        className={cn(
          'group/media absolute inset-0 z-10 block size-full cursor-zoom-in overflow-hidden bg-surface text-left focus-visible:outline-2 focus-visible:outline-accent',
          containerClassName,
        )}
      >
        {!isLoaded && !hasFailed && <ImageSkeleton />}

        {hasFailed ? (
          <MediaPlaceholder alt={alt} />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasFailed(true)}
            className={cn(
              'object-cover transition-all duration-700 ease-out will-change-transform group-hover/media:scale-[1.05]',
              isLoaded ? 'opacity-100' : 'opacity-0',
              className,
            )}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/media:opacity-100"
        />

        {showExpandHint && !hasFailed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/media:translate-y-0 group-hover/media:opacity-100"
          >
            <Expand className="size-3" />
            Expand
          </span>
        )}
      </button>

      <ImageLightbox
        images={images}
        activeIndex={activeIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onChange={setActiveIndex}
      />
    </>
  )
}

function MediaPlaceholder({ alt }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-border bg-surface p-4 text-center"
    >
      <ImageOff aria-hidden="true" className="size-6 text-muted" />
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Visual unavailable
        <span className="mt-1 block normal-case tracking-normal text-muted/70">{alt}</span>
      </p>
    </div>
  )
}
