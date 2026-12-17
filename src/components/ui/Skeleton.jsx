import { cn } from '@/lib/utils'

export function Skeleton({ className }) {
  return <div aria-hidden="true" className={cn('skeleton-shimmer rounded-xl', className)} />
}

export function ImageSkeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'skeleton-shimmer absolute inset-0 flex items-center justify-center bg-surface',
        className,
      )}
    >
      <div className="size-8 rounded-full border border-border/60 border-t-accent/60 animate-spin" />
    </div>
  )
}

export function MapSkeleton() {
  return (
    <div className="relative flex h-[480px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 md:h-[600px]">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-36 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
        <Skeleton className="h-9 w-24 rounded-full" />
      </div>

      <div className="relative z-10 mx-auto flex flex-col items-center gap-4 text-center">
        <div className="relative flex size-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
          <span className="size-3 rounded-full bg-accent animate-ping" />
          <span className="absolute size-2.5 rounded-full bg-accent" />
        </div>
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-foreground">Initializing GPS Map</p>
          <p className="text-xs text-muted">Loading OpenStreetMap tiles &amp; venue coordinates...</p>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-3">
        <Skeleton className="h-16 rounded-xl" />
        <Skeleton className="h-16 rounded-xl" />
        <Skeleton className="h-16 rounded-xl" />
      </div>
    </div>
  )
}
