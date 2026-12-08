'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import ImageLightbox from '@/components/ui/ImageLightbox'

export default function MediaImage({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  className,
  gallery,
  galleryIndex = 0,
}) {
  const [hasFailed, setHasFailed] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(galleryIndex)
  const images = gallery?.length ? gallery : [{ src, alt }]

  const openPreview = () => {
    setActiveIndex(galleryIndex)
    setIsOpen(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={openPreview}
        aria-label={`Open ${alt} in fullscreen preview`}
        className="absolute inset-0 z-10 cursor-zoom-in overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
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
            onError={() => setHasFailed(true)}
            className={cn('object-cover', className)}
          />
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
      className="absolute inset-0 flex items-center justify-center border border-dashed border-border bg-surface p-4 text-center"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Image unavailable
        <span className="mt-2 block normal-case tracking-normal">{alt}</span>
      </p>
    </div>
  )
}
