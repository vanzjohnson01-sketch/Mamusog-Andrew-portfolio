import { ArrowLeft, Calendar, Compass, MapPin } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import GpsVenueTracker from '@/components/tour/GpsVenueTracker'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import MediaImage from '@/components/ui/MediaImage'
import SectionTitle from '@/components/ui/SectionTitle'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { tourVenues } from '@/data/tourVenuesData'

export const metadata = {
  title: 'Educational Tour GPS Venue Tracker | Lizandro Mamusog',
  description:
    'Interactive GPS Venue Tracker for all Computer Science Educational Tour locations with live location tracking, OpenStreetMap routing, travel times, and Google Maps navigation.',
}

export default function TourPage() {
  const allTourImages = tourVenues.map((venue) => ({
    src: venue.coverImage,
    alt: `${venue.name} (${venue.district})`,
    caption: `Stop ${venue.order} · ${venue.name} — ${venue.schedule.date} (${venue.schedule.time})`,
  }))

  return (
    <main id="main" className="overflow-x-clip pb-24 pt-28 sm:pt-32">
      {/* Page Header */}
      <section className="relative px-6 pb-12 sm:px-10 md:px-16 lg:px-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -z-10 size-[640px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[150px]"
        />
        <div className="mx-auto max-w-[84rem]">
          <FadeIn direction="blur-up" animateOnMount>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Button href="/" variant="outline">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Back to Portfolio
              </Button>
              <div className="flex items-center gap-2">
                <Badge variant="accent">
                  <Compass aria-hidden="true" className="size-3" />
                  3-Day Metro Manila Tour
                </Badge>
                <Badge>{tourVenues.length} Verified Stops</Badge>
              </div>
            </div>
          </FadeIn>

          <SectionTitle
            id="tour-page-title"
            eyebrow="Live Geospatial Companion"
            lines={['EDUCATIONAL TOUR', 'GPS VENUE TRACKER']}
            description="Track every educational tour stop on an interactive Leaflet & OpenStreetMap canvas. Enable live GPS to draw the optimal route from your current position, inspect travel distance and ETA, or launch turn-by-turn directions in Google Maps."
          />
        </div>
      </section>

      {/* Full Interactive GPS Venue Tracker */}
      <section aria-label="Interactive GPS map and venue directory" className="px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="mx-auto max-w-[84rem]">
          <GpsVenueTracker isFullPage />
        </div>
      </section>

      {/* Complete Visual Venue Itinerary Grid (every photo opens fullscreen Lightbox!) */}
      <section
        aria-labelledby="itinerary-gallery-title"
        className="mt-24 border-t border-border px-6 pt-20 sm:px-10 md:px-16 lg:px-24"
      >
        <div className="mx-auto max-w-[84rem]">
          <SectionTitle
            id="itinerary-gallery-title"
            eyebrow="Itinerary Visual Archive"
            lines={['ALL TOUR', 'LOCATIONS']}
            description="Browse every stop in chronological order. Click any venue photograph to inspect it in the fullscreen zoomable lightbox."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tourVenues.map((venue, index) => (
              <FadeIn key={venue.id} direction="blur-up" delay={index * 0.06} className="h-full">
                <SpotlightCard className="flex h-full flex-col overflow-hidden p-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-background">
                    <MediaImage
                      src={venue.coverImage}
                      alt={`${venue.name} architectural photo`}
                      caption={`Stop ${venue.order} · ${venue.name}`}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                      gallery={allTourImages}
                      galleryIndex={index}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 px-1 pb-2 pt-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="accent">Stop {venue.order} · {venue.day}</Badge>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          {venue.category}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                        {venue.name}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                        {venue.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-border pt-3.5 text-xs text-muted">
                      <p className="flex items-center gap-2">
                        <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                        <span className="truncate">{venue.district}</span>
                      </p>
                      <p className="flex items-center gap-2 font-mono text-[11px]">
                        <Calendar aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                        <span>{venue.schedule.time}</span>
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
