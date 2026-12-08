'use client'

import Image from 'next/image'
import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ImageOff, Minus, Plus, X } from 'lucide-react'

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const getDistance = (first, second) => Math.hypot(first.x - second.x, first.y - second.y)

export default function ImageLightbox({ images, activeIndex, isOpen, onClose, onChange }) {
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  const closeButtonRef = useRef(null)
  const stageRef = useRef(null)
  const triggerRef = useRef(null)
  const pointersRef = useRef(new Map())
  const pointerStartRef = useRef(null)
  const pinchStartRef = useRef(null)
  const currentImage = images[activeIndex]

  const updateZoom = useCallback((nextZoom) => {
    const boundedZoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM)
    setZoom(boundedZoom)
    if (boundedZoom === MIN_ZOOM) setOffset({ x: 0, y: 0 })
  }, [])

  const changeImage = useCallback(
    (direction) => {
      if (images.length < 2) return
      onChange((activeIndex + direction + images.length) % images.length)
      updateZoom(MIN_ZOOM)
      setHasFailed(false)
    },
    [activeIndex, images.length, onChange, updateZoom],
  )

  const close = useCallback(() => {
    onClose()
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return undefined

    setZoom(MIN_ZOOM)
    setOffset({ x: 0, y: 0 })
    setIsDragging(false)
    pointersRef.current.clear()
    triggerRef.current = document.activeElement
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [isOpen])

  useEffect(() => {
    setHasFailed(false)
  }, [activeIndex])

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

    if (!wasPinching && start && zoom === MIN_ZOOM && Math.abs(event.clientX - start.x) > 64) {
      changeImage(event.clientX < start.x ? 1 : -1)
    }

    if (pointersRef.current.size === 1) {
      const [remaining] = pointersRef.current.values()
      pointerStartRef.current = { ...remaining, offset, zoom }
    } else {
      pointerStartRef.current = null
    }
  }

  if (!isOpen || !currentImage) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen image preview"
      tabIndex={-1}
      onClick={close}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white outline-none backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <p className="min-w-0 truncate font-mono text-xs uppercase tracking-[0.18em] text-white/70">
          {currentImage.alt} <span className="ml-2">{activeIndex + 1} / {images.length}</span>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Zoom out"
            onClick={(event) => {
              event.stopPropagation()
              updateZoom(zoom - 0.5)
            }}
            disabled={zoom <= MIN_ZOOM}
            className="rounded-full border border-white/20 p-2 transition hover:bg-white/10 disabled:opacity-40"
          >
            <Minus aria-hidden="true" className="size-5" />
          </button>
          <span className="w-12 text-center font-mono text-xs">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            onClick={(event) => {
              event.stopPropagation()
              updateZoom(zoom + 0.5)
            }}
            disabled={zoom >= MAX_ZOOM}
            className="rounded-full border border-white/20 p-2 transition hover:bg-white/10 disabled:opacity-40"
          >
            <Plus aria-hidden="true" className="size-5" />
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close fullscreen preview"
            onClick={(event) => {
              event.stopPropagation()
              close()
            }}
            className="ml-2 rounded-full border border-white/20 p-2 transition hover:bg-white/10"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        onClick={(event) => event.stopPropagation()}
        onWheel={(event) => {
          event.preventDefault()
          updateZoom(zoom * Math.exp(-event.deltaY * 0.002))
        }}
        onDoubleClick={() => updateZoom(zoom > MIN_ZOOM ? MIN_ZOOM : 2)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden ${zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'}`}
      >
        {hasFailed ? (
          <div className="flex flex-col items-center gap-4 text-center text-white/60">
            <ImageOff aria-hidden="true" className="size-10" />
            <p className="font-mono text-xs uppercase tracking-[0.2em]">Image unavailable</p>
          </div>
        ) : (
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
              onError={() => setHasFailed(true)}
              className="pointer-events-none select-none object-contain"
              draggable={false}
            />
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex justify-center gap-3 px-4 py-4">
          <button
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation()
              changeImage(-1)
            }}
            className="rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest transition hover:bg-white/10"
          >
            Previous
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation()
              changeImage(1)
            }}
            className="rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest transition hover:bg-white/10"
          >
            Next
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}
