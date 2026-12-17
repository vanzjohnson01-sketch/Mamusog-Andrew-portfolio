'use client'

import Image from 'next/image'
import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { useLenisInstance } from '@/components/layout/Providers'
import { easeOutExpo } from '@/lib/animations'
import { cn } from '@/lib/utils'

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const getDistance = (first, second) => Math.hypot(first.x - second.x, first.y - second.y)

export default function ImageLightbox({ images, activeIndex, isOpen, onClose, onChange }) {
  const [mounted, setMounted] = useState(false)
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const closeButtonRef = useRef(null)
  const stageRef = useRef(null)
  const triggerRef = useRef(null)
  const pointersRef = useRef(new Map())
  const pointerStartRef = useRef(null)
  const pinchStartRef = useRef(null)
  const lenis = useLenisInstance()

  const safeIndex = clamp(activeIndex, 0, Math.max(0, images.length - 1))
  const currentImage = images[safeIndex]

  useEffect(() => {
    setMounted(true)
  }, [])

  const updateZoom = useCallback((nextZoom) => {
    const boundedZoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM)
    setZoom(boundedZoom)
    if (boundedZoom === MIN_ZOOM) setOffset({ x: 0, y: 0 })
  }, [])

  const changeImage = useCallback(
    (direction) => {
      if (images.length < 2) return
      const next = (safeIndex + direction + images.length) % images.length
      onChange?.(next)
      updateZoom(MIN_ZOOM)
      setHasFailed(false)
      setIsLoaded(false)
    },
    [images.length, onChange, safeIndex, updateZoom],
  )

  const jumpToImage = useCallback(
    (index) => {
      if (index === safeIndex) return
      onChange?.(index)
      updateZoom(MIN_ZOOM)
      setHasFailed(false)
      setIsLoaded(false)
    },
    [onChange, safeIndex, updateZoom],
  )

  const close = useCallback(() => {
    onClose?.()
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [onClose])

  useEffect(() => {
    if (!isOpen) {
      lenis?.start()
      return undefined
    }

    setZoom(MIN_ZOOM)
    setOffset({ x: 0, y: 0 })
    setIsDragging(false)
    pointersRef.current.clear()
    triggerRef.current = document.activeElement
    requestAnimationFrame(() => closeButtonRef.current?.focus())

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      lenis?.start()
    }
  }, [isOpen, lenis])

  useEffect(() => {
    setHasFailed(false)
    setIsLoaded(false)
  }, [safeIndex])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      changeImage(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      changeImage(-1)
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault()
      updateZoom(zoom + 0.5)
    } else if (event.key === '-') {
      event.preventDefault()
      updateZoom(zoom - 0.5)
    } else if (event.key === '0') {
      event.preventDefault()
      updateZoom(MIN_ZOOM)
    } else if (event.key === 'Tab') {
      const buttons = [...event.currentTarget.querySelectorAll('button:not([disabled])')]
      const firstButton = buttons[0]
      const lastButton = buttons[buttons.length - 1]
      if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault()
        lastButton?.focus()
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault()
        firstButton?.focus()
      }
    }
  }

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = { x: event.clientX, y: event.clientY }
    pointersRef.current.set(event.pointerId, point)
    pointerStartRef.current = { ...point, offset, zoom }
    if (pointersRef.current.size === 2) {
      const [first, second] = [...pointersRef.current.values()]
      pinchStartRef.current = { distance: getDistance(first, second), zoom }
    } else {
      setIsDragging(zoom > MIN_ZOOM)
    }
  }

  const handlePointerMove = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const [first, second] = [...pointersRef.current.values()]
      const distance = getDistance(first, second)
      updateZoom(pinchStartRef.current.zoom * (distance / pinchStartRef.current.distance))
      return
    }

    if (zoom > MIN_ZOOM && pointerStartRef.current) {
      const bounds = stageRef.current?.getBoundingClientRect()
      const maxX = ((bounds?.width ?? window.innerWidth) * (zoom - 1)) / 2
      const maxY = ((bounds?.height ?? window.innerHeight) * (zoom - 1)) / 2
      setOffset({
        x: clamp(pointerStartRef.current.offset.x + event.clientX - pointerStartRef.current.x, -maxX, maxX),
        y: clamp(pointerStartRef.current.offset.y + event.clientY - pointerStartRef.current.y, -maxY, maxY),
      })
    }
  }

  const handlePointerUp = (event) => {
    const start = pointerStartRef.current
    const wasPinching = pointersRef.current.size > 1
    pointersRef.current.delete(event.pointerId)
    if (pointersRef.current.size < 2) pinchStartRef.current = null
    setIsDragging(false)

    if (!wasPinching && start && zoom === MIN_ZOOM && Math.abs(event.clientX - start.x) > 56) {
      changeImage(event.clientX < start.x ? 1 : -1)
    }

    if (pointersRef.current.size === 1) {
      const [remaining] = pointersRef.current.values()
      pointerStartRef.current = { ...remaining, offset, zoom }
    } else {
      pointerStartRef.current = null
    }
  }

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image preview"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: easeOutExpo }}
          onClick={close}
          onKeyDown={handleKeyDown}
          data-lenis-prevent
          className="fixed inset-0 z-[120] flex flex-col bg-black/94 text-foreground outline-none backdrop-blur-2xl"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-8">
            <div className="min-w-0">
              <p className="truncate font-mono text-xs uppercase tracking-[0.18em] text-foreground/90">
                {currentImage.caption || currentImage.alt}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {safeIndex + 1} / {images.length} · Scroll or double-click to zoom · Swipe or arrows to browse
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => updateZoom(zoom - 0.5)}
                disabled={zoom <= MIN_ZOOM}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-white/30 hover:bg-white/10 disabled:opacity-35"
              >
                <Minus aria-hidden="true" className="size-4" />
              </button>
              <span className="w-12 text-center font-mono text-[11px] tabular-nums text-foreground/85">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => updateZoom(zoom + 0.5)}
                disabled={zoom >= MAX_ZOOM}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-white/30 hover:bg-white/10 disabled:opacity-35"
              >
                <Plus aria-hidden="true" className="size-4" />
              </button>
              {zoom > MIN_ZOOM && (
                <button
                  type="button"
                  aria-label="Reset zoom"
                  onClick={() => updateZoom(MIN_ZOOM)}
                  className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-white/30 hover:bg-white/10"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                </button>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close fullscreen preview"
                onClick={close}
                className="ml-2 flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          {/* Interactive viewport stage */}
          <div
            ref={stageRef}
            onClick={(event) => event.stopPropagation()}
            onWheel={(event) => {
              event.preventDefault()
              updateZoom(zoom * Math.exp(-event.deltaY * 0.002))
            }}
            onDoubleClick={() => updateZoom(zoom > MIN_ZOOM ? MIN_ZOOM : 2.2)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              'relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4 sm:p-8',
              zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in',
            )}
          >
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation()
                    changeImage(-1)
                  }}
                  className="absolute left-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:border-accent hover:bg-accent/90 sm:left-6"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation()
                    changeImage(1)
                  }}
                  className="absolute right-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:border-accent hover:bg-accent/90 sm:right-6"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </>
            )}

            {hasFailed ? (
              <div className="flex flex-col items-center gap-4 text-center text-white/60">
                <ImageOff aria-hidden="true" className="size-10" />
                <p className="font-mono text-xs uppercase tracking-[0.2em]">Image unavailable</p>
              </div>
            ) : (
              <motion.div
                key={typeof currentImage.src === 'string' ? currentImage.src : currentImage.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
                className="relative h-full w-full"
              >
                {!isLoaded && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="size-8 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
                  </div>
                )}
                <div
                  className="relative h-full w-full transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
                    transitionDuration: isDragging ? '0ms' : undefined,
                  }}
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    sizes="100vw"
                    onLoad={() => setIsLoaded(true)}
                    onError={() => setHasFailed(true)}
                    className={cn(
                      'pointer-events-none select-none object-contain transition-opacity duration-300',
                      isLoaded ? 'opacity-100' : 'opacity-0',
                    )}
                    draggable={false}
                  />
                </div>
              </motion.div>
            )}
          </div>

          {/* Thumbnail filmstrip */}
          {images.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3"
            >
              {images.map((item, index) => {
                const isActive = index === safeIndex
                return (
                  <button
                    key={`${item.alt}-${index}`}
                    type="button"
                    aria-label={`View image ${index + 1}: ${item.alt}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => jumpToImage(index)}
                    className={cn(
                      'relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-300',
                      isActive
                        ? 'scale-105 border-accent ring-2 ring-accent/40'
                        : 'border-white/15 opacity-55 hover:opacity-100',
                    )}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                )
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
