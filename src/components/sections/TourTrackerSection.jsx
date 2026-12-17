import { ArrowUpRight, Compass } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import GpsVenueTracker from '@/components/tour/GpsVenueTracker'
import Button from '@/components/ui/Button'
import SectionTitle from '@/components/ui/SectionTitle'

export default function TourTrackerSection() {
  return (
    <section
      id="tour-tracker"
      aria-labelledby="tour-tracker-title"
      className="relative overflow-hidden border-b border-border bg-surface/35 px-6 py-24 sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-20 -z-10 size-[540px] rounded-full bg-accent/[0.07] blur-[140px]"
      />

      <div className="mx-auto max-w-[84rem]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <SectionTitle
            id="tour-tracker-title"
            eyebrow="Educational Tour / 05"
            lines={['GPS VENUE', 'TRACKER']}
            description="Interactive OpenStreetMap & Leaflet tracker for every educational tour venue—complete with live GPS positioning, optimal route calculation, travel time, and one-tap Google Maps navigation."
          />

          <FadeIn direction="blur-up" delay={0.1}>
            <Button href="/tour" variant="outline">
              <Compass aria-hidden="true" className="size-4 text-accent" />
              Full Tour View
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Button>
          </FadeIn>
        </div>

        <GpsVenueTracker />
      </div>
    </section>
  )
}
