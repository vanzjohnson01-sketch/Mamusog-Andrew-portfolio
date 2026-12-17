'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  Calendar,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Copy,
  Footprints,
  LocateFixed,
  MapPin,
  Navigation,
  RefreshCw,
  Route,
  Sparkles,
} from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import Badge from '@/components/ui/Badge'
import MediaImage from '@/components/ui/MediaImage'
import { MapSkeleton, Skeleton } from '@/components/ui/Skeleton'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { DEFAULT_DEMO_ORIGIN, tourDays, tourVenues } from '@/data/tourVenuesData'
import { easeOutExpo, springSnappy } from '@/lib/animations'
import {
  buildGoogleMapsUrl,
  fetchBestRoute,
  formatCoordinates,
  formatDistance,
  formatDuration,
  haversineDistanceMeters,
} from '@/lib/geo'
import { cn } from '@/lib/utils'

const VenueMapCanvas = dynamic(() => import('@/components/tour/VenueMapCanvas'), {
  ssr: false,
  loading: () => <MapSkeleton />,
})

export default function GpsVenueTracker({ isFullPage = false }) {
  const [selectedDay, setSelectedDay] = useState('All')
  const [selectedVenueId, setSelectedVenueId] = useState(tourVenues[0].id)
  const [travelMode, setTravelMode] = useState('driving')
  const [showTourOverview, setShowTourOverview] = useState(true)
  const [showSteps, setShowSteps] = useState(false)
  const [copiedCoords, setCopiedCoords] = useState(false)

  // Live Geolocation state
  const [gpsStatus, setGpsStatus] = useState('idle') // idle | locating | active | denied | unavailable | timeout | unsupported
  const [gpsErrorMessage, setGpsErrorMessage] = useState('')
  const [userLocation, setUserLocation] = useState(null)
  const watchIdRef = useRef(null)

  // Route calculation state
  const [activeRoute, setActiveRoute] = useState(null)
  const [routeLoading, setRouteLoading] = useState(false)

  const filteredVenues = useMemo(() => {
    if (selectedDay === 'All') return tourVenues
    return tourVenues.filter((venue) => venue.day === selectedDay)
  }, [selectedDay])

  const selectedVenue = useMemo(() => {
    return (
      filteredVenues.find((venue) => venue.id === selectedVenueId) ||
      filteredVenues[0] ||
      tourVenues[0]
    )
  }, [filteredVenues, selectedVenueId])

  // Ensure selectedVenueId stays synchronized with filter changes
  useEffect(() => {
    if (selectedVenue && selectedVenue.id !== selectedVenueId) {
      setSelectedVenueId(selectedVenue.id)
    }
  }, [selectedVenue, selectedVenueId])

  // Cleanup geolocation watch on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [])

  const stopGpsWatch = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current)
      watchIdRef.current = null
    }
  }, [])

  const requestLiveLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGpsStatus('unsupported')
      setGpsErrorMessage(
        'Geolocation is not supported by this browser. You can still preview routes from the Manila Assembly Hub or open directions directly in Google Maps.',
      )
      return
    }

    stopGpsWatch()
    setGpsStatus('locating')
    setGpsErrorMessage('')

    const handleSuccess = (position) => {
      setUserLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        isSimulated: false,
        label: 'Your Live GPS Location',
      })
      setGpsStatus('active')
      setGpsErrorMessage('')
    }

    const handleError = (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        setGpsStatus('denied')
        setGpsErrorMessage(
          'Location permission was denied. Enable Location access in your browser site settings and tap Retry, or preview routes using the Manila Assembly Hub.',
        )
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        setGpsStatus('unavailable')
        setGpsErrorMessage(
          'Your device could not determine a GPS fix right now. Try moving near a window, Retry, or simulate a route from the Manila Assembly Hub.',
        )
      } else {
        setGpsStatus('timeout')
        setGpsErrorMessage(
          'Location request timed out. Tap Retry to request GPS again, or preview routing from the Manila Assembly Hub.',
        )
      }
    }

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 15000,
    })

    // Start subtle live updates once permission is granted
    watchIdRef.current = navigator.geolocation.watchPosition(
      handleSuccess,
      () => {
        // Keep initial error handling quiet on watch errors
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000,
      },
    )
  }, [stopGpsWatch])

  const activateSimulatedOrigin = useCallback(() => {
    stopGpsWatch()
    setUserLocation({
      lat: DEFAULT_DEMO_ORIGIN.lat,
      lng: DEFAULT_DEMO_ORIGIN.lng,
      accuracy: 120,
      isSimulated: true,
      label: DEFAULT_DEMO_ORIGIN.label,
    })
    setGpsStatus('active')
    setGpsErrorMessage('')
  }, [stopGpsWatch])

  // Fetch best route whenever origin, selected venue, or travel mode changes
  useEffect(() => {
    if (!userLocation || !selectedVenue) {
      setActiveRoute(null)
      setRouteLoading(false)
      return undefined
    }

    const abortController = new AbortController()
    setRouteLoading(true)

    fetchBestRoute({
      origin: userLocation,
      destination: selectedVenue.coordinates,
      mode: travelMode,
      signal: abortController.signal,
    })
      .then((routeData) => {
        if (!abortController.signal.aborted) {
          setActiveRoute(routeData)
          setRouteLoading(false)
        }
      })
      .catch(() => {
        if (!abortController.signal.aborted) {
          setRouteLoading(false)
        }
      })

    return () => abortController.abort()
  }, [userLocation, selectedVenue, travelMode])

  const handleCopyCoordinates = async () => {
    if (!selectedVenue) return
    const text = `${selectedVenue.coordinates.lat}, ${selectedVenue.coordinates.lng}`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedCoords(true)
      window.setTimeout(() => setCopiedCoords(false), 1800)
    } catch {
      // Clipboard fallback ignored safely
    }
  }

  const googleMapsUrl = buildGoogleMapsUrl({
    destination: selectedVenue.coordinates,
    origin: userLocation,
    mode: travelMode,
  })

  return (
    <div className="space-y-6">
      {/* Control Bar: Day Filter + GPS Action + Travel Mode */}
      <FadeIn direction="blur-up">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:px-5">
          {/* Day Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter tour venues by day">
            {tourDays.map((day) => {
              const isSelected = selectedDay === day
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    'relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors',
                    isSelected ? 'text-foreground' : 'text-muted hover:text-foreground',
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tour-day-filter-pill"
                      transition={springSnappy}
                      className="absolute inset-0 -z-10 rounded-full border border-accent/50 bg-accent/18"
                    />
                  )}
                  {day}
                </button>
              )
            })}
          </div>

          {/* Right controls: Travel mode + GPS trigger */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Travel mode"
              className="inline-flex items-center rounded-full border border-border bg-background/70 p-1"
            >
              <button
                type="button"
                onClick={() => setTravelMode('driving')}
                aria-pressed={travelMode === 'driving'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all',
                  travelMode === 'driving'
                    ? 'bg-foreground text-background'
                    : 'text-muted hover:text-foreground',
                )}
              >
                <Car aria-hidden="true" className="size-3.5" />
                Drive
              </button>
              <button
                type="button"
                onClick={() => setTravelMode('walking')}
                aria-pressed={travelMode === 'walking'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all',
                  travelMode === 'walking'
                    ? 'bg-foreground text-background'
                    : 'text-muted hover:text-foreground',
                )}
              >
                <Footprints aria-hidden="true" className="size-3.5" />
                Walk
              </button>
            </div>

            <button
              type="button"
              onClick={requestLiveLocation}
              disabled={gpsStatus === 'locating'}
              className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90 active:translate-y-0 disabled:opacity-60"
            >
              <LocateFixed
                aria-hidden="true"
                className={cn('size-3.5', gpsStatus === 'locating' && 'animate-spin')}
              />
              {gpsStatus === 'locating'
                ? 'Locating...'
                : userLocation && !userLocation.isSimulated
                  ? 'Refresh GPS'
                  : 'Use My Location'}
            </button>

            {!userLocation && (
              <button
                type="button"
                onClick={activateSimulatedOrigin}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition hover:border-foreground/30 hover:text-foreground"
              >
                <Sparkles aria-hidden="true" className="size-3 text-accent" />
                Preview Route
              </button>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Graceful Permission Denied / Fallback Banner */}
      <AnimatePresence>
        {(gpsStatus === 'denied' || gpsStatus === 'unavailable' || gpsStatus === 'timeout' || gpsStatus === 'unsupported') && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            role="alert"
            className="overflow-hidden"
          >
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/[0.08] p-4 sm:flex-row sm:items-center sm:px-5">
              <div className="flex items-start gap-3">
                <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-400" />
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300">
                    {gpsStatus === 'denied' ? 'Location Permission Denied' : 'GPS Signal Fallback'}
                  </p>
                  <p className="text-xs leading-relaxed text-foreground/85">{gpsErrorMessage}</p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {gpsStatus !== 'unsupported' && (
                  <button
                    type="button"
                    onClick={requestLiveLocation}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-200 transition hover:bg-amber-400/25"
                  >
                    <RefreshCw aria-hidden="true" className="size-3" />
                    Retry GPS
                  </button>
                )}
                <button
                  type="button"
                  onClick={activateSimulatedOrigin}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground transition hover:bg-white/20"
                >
                  <Compass aria-hidden="true" className="size-3" />
                  Route from Manila Hub
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Split Grid: Venue List + Interactive Leaflet Map */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        {/* Venue Selector Column */}
        <div
          data-lenis-prevent
          className={cn(
            'flex gap-3 overflow-x-auto pb-2 xl:flex-col xl:overflow-y-auto xl:overflow-x-visible xl:pb-0 xl:pr-1',
            isFullPage ? 'xl:max-h-[620px]' : 'xl:max-h-[560px]',
          )}
        >
          {filteredVenues.map((venue) => {
            const isSelected = venue.id === selectedVenue.id
            const approxDistance = userLocation
              ? formatDistance(haversineDistanceMeters(userLocation, venue.coordinates))
              : null

            return (
              <button
                key={venue.id}
                type="button"
                onClick={() => setSelectedVenueId(venue.id)}
                aria-current={isSelected ? 'true' : undefined}
                className={cn(
                  'group relative flex w-[270px] shrink-0 flex-col gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 xl:w-full',
                  isSelected
                    ? 'border-accent/70 bg-accent/[0.09] shadow-lg shadow-accent/10'
                    : 'border-border bg-surface/65 hover:border-border-strong hover:bg-surface-elevated/80',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition-colors',
                        isSelected
                          ? 'bg-accent text-white'
                          : 'border border-border bg-background text-muted group-hover:border-accent/50 group-hover:text-foreground',
                      )}
                    >
                      {venue.order}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {venue.day}
                    </span>
                  </div>

                  {approxDistance ? (
                    <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
                      {approxDistance}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-muted">{venue.schedule.duration}</span>
                  )}
                </div>

                <div>
                  <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-white">
                    {venue.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin aria-hidden="true" className="size-3 shrink-0 text-accent/80" />
                    {venue.district}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border/70 pt-2.5 font-mono text-[10px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden="true" className="size-3" />
                    {venue.schedule.time}
                  </span>
                  <span className="uppercase tracking-[0.14em] text-foreground/65">{venue.category}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Interactive Leaflet Map Canvas */}
        <VenueMapCanvas
          venues={filteredVenues}
          selectedVenue={selectedVenue}
          onSelectVenue={(venue) => setSelectedVenueId(venue.id)}
          userLocation={userLocation}
          activeRoute={activeRoute}
          showTourOverview={showTourOverview}
          onToggleTourOverview={() => setShowTourOverview((prev) => !prev)}
          onRequestLocation={requestLiveLocation}
          className={cn('w-full', isFullPage ? 'h-[460px] md:h-[620px]' : 'h-[420px] md:h-[560px]')}
        />
      </div>

      {/* Selected Venue Spotlight Card: Photo, Schedule, Route Telemetry, Turn-by-Turn & Google Maps CTA */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedVenue.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.42, ease: easeOutExpo }}
        >
          <SpotlightCard className="p-5 sm:p-7 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
              {/* Left: Venue Image + Mini Gallery (opens Lightbox!) */}
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface">
                  <MediaImage
                    src={selectedVenue.coverImage}
                    alt={`${selectedVenue.name} educational tour venue`}
                    caption={`${selectedVenue.name} — ${selectedVenue.district}`}
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    gallery={selectedVenue.gallery}
                    galleryIndex={0}
                  />
                </div>

                {/* Route Telemetry Strip */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-border bg-background/65 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Distance</p>
                    {routeLoading ? (
                      <Skeleton className="mt-1.5 h-5 w-16" />
                    ) : (
                      <p className="mt-1 font-mono text-base font-semibold tabular-nums text-foreground">
                        {activeRoute ? formatDistance(activeRoute.distanceMeters) : 'Enable GPS'}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-border bg-background/65 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Est. Travel</p>
                    {routeLoading ? (
                      <Skeleton className="mt-1.5 h-5 w-16" />
                    ) : (
                      <p className="mt-1 font-mono text-base font-semibold tabular-nums text-accent">
                        {activeRoute ? formatDuration(activeRoute.durationSeconds) : '—'}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-border bg-background/65 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Visit Length</p>
                    <p className="mt-1 font-mono text-base font-semibold tabular-nums text-foreground">
                      {selectedVenue.schedule.duration}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Complete Venue Info, Visit Schedule, Highlights & Navigation Actions */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">Stop {selectedVenue.order}</Badge>
                  <Badge>{selectedVenue.day}</Badge>
                  <Badge>{selectedVenue.category}</Badge>
                  {activeRoute && (
                    <Badge className="border-sky-400/30 bg-sky-400/10 text-sky-300">
                      {activeRoute.isEstimated ? 'Estimated Route' : 'Live OSRM Road Route'}
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-4xl uppercase leading-[0.92] tracking-tight text-foreground sm:text-5xl">
                    {selectedVenue.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {selectedVenue.description}
                  </p>
                </div>

                {/* Address & Schedule Details */}
                <div className="grid gap-3 rounded-xl border border-border bg-background/55 p-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div className="space-y-0.5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Venue Address</p>
                      <p className="text-xs leading-relaxed text-foreground/90">{selectedVenue.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Calendar aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div className="space-y-0.5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Visit Schedule</p>
                      <p className="text-xs font-medium text-foreground">{selectedVenue.schedule.date}</p>
                      <p className="font-mono text-[11px] text-muted">{selectedVenue.schedule.time}</p>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    Session Highlights
                  </p>
                  <ul className="space-y-2">
                    {selectedVenue.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                        <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Actions: Navigate with Google Maps + Copy Coords + Turn-by-Turn */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-accent bg-accent px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-accent/40 active:translate-y-0"
                  >
                    <Navigation aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    Navigate with Google Maps
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyCoordinates}
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/80 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/85 transition hover:border-accent/60 hover:text-foreground"
                  >
                    {copiedCoords ? (
                      <>
                        <Check aria-hidden="true" className="size-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="size-3.5 text-muted" />
                        {formatCoordinates(selectedVenue.coordinates.lat, selectedVenue.coordinates.lng)}
                      </>
                    )}
                  </button>

                  {activeRoute?.steps?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowSteps((prev) => !prev)}
                      aria-expanded={showSteps}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition hover:border-border-strong hover:text-foreground"
                    >
                      <Route aria-hidden="true" className="size-3.5 text-accent" />
                      {showSteps ? 'Hide Directions' : `Route Steps (${activeRoute.steps.length})`}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn('size-3.5 transition-transform duration-300', showSteps && 'rotate-180')}
                      />
                    </button>
                  )}
                </div>

                {/* Expandable Turn-by-Turn Navigation Details */}
                <AnimatePresence initial={false}>
                  {showSteps && activeRoute?.steps?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.38, ease: easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-xl border border-border bg-background/80 p-4">
                        <div className="mb-3 flex items-center justify-between border-b border-border pb-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                            Navigation Details · {travelMode === 'walking' ? 'Walking' : 'Driving'}
                          </p>
                          <span className="font-mono text-[10px] text-muted">
                            {formatDistance(activeRoute.distanceMeters)} · {formatDuration(activeRoute.durationSeconds)}
                          </span>
                        </div>
                        <ol className="max-h-56 space-y-2.5 overflow-y-auto pr-1" data-lenis-prevent>
                          {activeRoute.steps.map((step, index) => (
                            <li key={step.id} className="flex items-start justify-between gap-4 text-xs">
                              <div className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-mono text-[9px] text-muted">
                                  {index + 1}
                                </span>
                                <span className="leading-relaxed text-foreground/90">{step.instruction}</span>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted">
                                {step.distance}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
