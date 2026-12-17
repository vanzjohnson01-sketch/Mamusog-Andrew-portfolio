'use client'

import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { Crosshair, Layers, LocateFixed, Maximize2, Minus, Plus, Route } from 'lucide-react'
import { cn } from '@/lib/utils'

const TILE_THEMES = {
  dark: {
    label: 'Dark',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },
  streets: {
    label: 'Streets',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  light: {
    label: 'Light',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },
}

export default function VenueMapCanvas({
  venues,
  selectedVenue,
  onSelectVenue,
  userLocation,
  activeRoute,
  showTourOverview,
  onToggleTourOverview,
  onRequestLocation,
  className,
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const tileLayerRef = useRef(null)
  const venueLayerRef = useRef(null)
  const routeLayerRef = useRef(null)
  const overviewLayerRef = useRef(null)
  const userLayerRef = useRef(null)
  const [tileTheme, setTileTheme] = useState('dark')
  const [showThemeMenu, setShowThemeMenu] = useState(false)

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined

    const initialCenter = selectedVenue
      ? [selectedVenue.coordinates.lat, selectedVenue.coordinates.lng]
      : [14.5547, 121.0244]

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: true,
      attributionControl: true,
    })

    const initialTiles = L.tileLayer(TILE_THEMES.dark.url, {
      attribution: TILE_THEMES.dark.attribution,
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map)

    tileLayerRef.current = initialTiles
    overviewLayerRef.current = L.layerGroup().addTo(map)
    routeLayerRef.current = L.layerGroup().addTo(map)
    venueLayerRef.current = L.layerGroup().addTo(map)
    userLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    // Fit all venues smoothly after initial layout
    if (venues.length > 1) {
      const bounds = L.latLngBounds(venues.map((v) => [v.coordinates.lat, v.coordinates.lng]))
      map.fitBounds(bounds, { padding: [56, 56], maxZoom: 13 })
    }

    return () => {
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Swap tile themes dynamically
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const config = TILE_THEMES[tileTheme]
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current)
    }
    tileLayerRef.current = L.tileLayer(config.url, {
      attribution: config.attribution,
      maxZoom: 19,
      subdomains: tileTheme === 'streets' ? 'abc' : 'abcd',
    }).addTo(map)
    tileLayerRef.current.bringToBack()
  }, [tileTheme])

  // Render tour itinerary overview dotted connector
  useEffect(() => {
    const layer = overviewLayerRef.current
    if (!layer) return
    layer.clearLayers()

    if (!showTourOverview || venues.length < 2) return

    const latlngs = venues.map((venue) => [venue.coordinates.lat, venue.coordinates.lng])
    L.polyline(latlngs, {
      color: 'rgba(244, 242, 236, 0.35)',
      weight: 2,
      dashArray: '5 8',
      opacity: 0.65,
    }).addTo(layer)
  }, [venues, showTourOverview])

  // Render animated venue markers
  useEffect(() => {
    const layer = venueLayerRef.current
    if (!layer) return
    layer.clearLayers()

    venues.forEach((venue) => {
      const isSelected = selectedVenue?.id === venue.id

      const icon = L.divIcon({
        className: 'venue-marker-wrapper',
        html: `
          <div class="venue-pin ${isSelected ? 'is-active' : ''}" role="button" aria-label="${venue.name}">
            ${isSelected ? '<span class="venue-pin-pulse"></span>' : ''}
            <span>${venue.order}</span>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -22],
      })

      const marker = L.marker([venue.coordinates.lat, venue.coordinates.lng], {
        icon,
        zIndexOffset: isSelected ? 500 : 100,
      })

      const popupHtml = `
        <div style="overflow:hidden;border-radius:15px;">
          <div style="position:relative;height:96px;width:100%;overflow:hidden;background:#0c0c10;">
            <img src="${venue.coverImage}" alt="${venue.name}" style="height:100%;width:100%;object-fit:cover;display:block;" />
            <span style="position:absolute;left:10px;top:10px;border-radius:999px;background:rgba(6,6,8,0.82);border:1px solid rgba(255,255,255,0.16);padding:2px 8px;font-family:monospace;font-size:10px;letter-spacing:0.14em;color:#f4f2ec;text-transform:uppercase;">
              Stop ${venue.order} · ${venue.day}
            </span>
          </div>
          <div style="padding:12px 14px;">
            <p style="margin:0;font-weight:600;font-size:13px;line-height:1.3;color:#f4f2ec;">${venue.name}</p>
            <p style="margin:5px 0 0;font-family:monospace;font-size:10px;color:#e12720;letter-spacing:0.08em;text-transform:uppercase;">${venue.schedule.time}</p>
            <p style="margin:4px 0 0;font-size:11px;line-height:1.4;color:#93928d;">${venue.district}</p>
          </div>
        </div>
      `

      marker.bindPopup(popupHtml, { maxWidth: 250, minWidth: 230, closeButton: true })
      marker.on('click', () => {
        onSelectVenue?.(venue)
      })

      marker.addTo(layer)
    })
  }, [venues, selectedVenue, onSelectVenue])

  // Render user live location beacon & accuracy radius
  useEffect(() => {
    const layer = userLayerRef.current
    if (!layer) return
    layer.clearLayers()

    if (!userLocation) return

    if (userLocation.accuracy && userLocation.accuracy < 3000) {
      L.circle([userLocation.lat, userLocation.lng], {
        radius: Math.max(40, userLocation.accuracy),
        color: '#38bdf8',
        weight: 1,
        fillColor: '#38bdf8',
        fillOpacity: 0.1,
      }).addTo(layer)
    }

    const userIcon = L.divIcon({
      className: 'venue-marker-wrapper',
      html: `<div class="user-gps-beacon" title="${userLocation.isSimulated ? 'Simulated Assembly Hub' : 'Your Live Location'}"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    })

    L.marker([userLocation.lat, userLocation.lng], {
      icon: userIcon,
      zIndexOffset: 650,
    })
      .bindPopup(
        `<div style="padding:10px 12px;">
          <p style="margin:0;font-family:monospace;font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#38bdf8;">
            ${userLocation.isSimulated ? 'Simulated Origin' : 'Live GPS Position'}
          </p>
          <p style="margin:4px 0 0;font-size:12px;color:#f4f2ec;">
            ${userLocation.label || `${userLocation.lat.toFixed(5)}, ${userLocation.lng.toFixed(5)}`}
          </p>
        </div>`,
      )
      .addTo(layer)
  }, [userLocation])

  // Render active route polyline & smoothly fit camera
  useEffect(() => {
    const map = mapRef.current
    const layer = routeLayerRef.current
    if (!map || !layer) return
    layer.clearLayers()

    if (activeRoute?.coordinates?.length > 1) {
      // Soft crimson glow underlayer
      L.polyline(activeRoute.coordinates, {
        color: '#e12720',
        weight: 9,
        opacity: 0.22,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layer)

      // Crisp core route line
      L.polyline(activeRoute.coordinates, {
        color: '#e12720',
        weight: 3.5,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layer)

      // Animated white directional dashes
      L.polyline(activeRoute.coordinates, {
        color: '#ffffff',
        weight: 2,
        opacity: 0.72,
        dashArray: '6 12',
        className: 'animated-route-line',
      }).addTo(layer)

      const routeBounds = L.latLngBounds(activeRoute.coordinates)
      map.fitBounds(routeBounds, { padding: [64, 64], maxZoom: 15, animate: true, duration: 0.85 })
    } else if (selectedVenue) {
      map.flyTo([selectedVenue.coordinates.lat, selectedVenue.coordinates.lng], 14, {
        duration: 0.9,
        easeLinearity: 0.25,
      })
    }
  }, [activeRoute, selectedVenue])

  const handleZoomIn = () => mapRef.current?.zoomIn()
  const handleZoomOut = () => mapRef.current?.zoomOut()

  const handleFitAll = () => {
    const map = mapRef.current
    if (!map || !venues.length) return
    const pts = venues.map((v) => [v.coordinates.lat, v.coordinates.lng])
    if (userLocation) pts.push([userLocation.lat, userLocation.lng])
    map.fitBounds(L.latLngBounds(pts), { padding: [54, 54], maxZoom: 14, animate: true, duration: 0.8 })
  }

  const handleFocusSelected = () => {
    if (!mapRef.current || !selectedVenue) return
    mapRef.current.flyTo([selectedVenue.coordinates.lat, selectedVenue.coordinates.lng], 15, {
      duration: 0.8,
    })
  }

  return (
    <div
      data-lenis-prevent
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/60',
        className,
      )}
    >
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive Educational Tour GPS Map" />

      {/* Top-left floating HUD status */}
      <div className="pointer-events-none absolute left-4 top-4 z-[400] flex flex-wrap items-center gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 backdrop-blur-xl">
          <span
            className={cn(
              'size-2 rounded-full',
              userLocation ? 'bg-sky-400 shadow-[0_0_8px_#38bdf8]' : 'bg-accent animate-pulse',
            )}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">
            {userLocation
              ? userLocation.isSimulated
                ? 'Demo Origin Active'
                : 'Live GPS Locked'
              : `${venues.length} Tour Stops`}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTourOverview}
          aria-pressed={showTourOverview}
          className={cn(
            'pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-xl transition-all',
            showTourOverview
              ? 'border-accent/60 bg-accent/20 text-foreground'
              : 'border-white/15 bg-black/70 text-muted hover:text-foreground',
          )}
        >
          <Route aria-hidden="true" className="size-3" />
          Itinerary Path
        </button>
      </div>

      {/* Top-right Map Style & Quick Camera Controls */}
      <div className="absolute right-4 top-4 z-[400] flex flex-col items-end gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowThemeMenu((prev) => !prev)}
            aria-label="Change map style"
            aria-expanded={showThemeMenu}
            className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/75 text-foreground backdrop-blur-xl transition hover:border-accent hover:text-accent"
          >
            <Layers aria-hidden="true" className="size-4" />
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 mt-2 flex w-32 flex-col gap-1 rounded-xl border border-white/15 bg-surface/95 p-1.5 shadow-2xl backdrop-blur-xl">
              {Object.entries(TILE_THEMES).map(([key, theme]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTileTheme(key)
                    setShowThemeMenu(false)
                  }}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.18em] transition',
                    tileTheme === key
                      ? 'bg-accent text-white'
                      : 'text-muted hover:bg-white/10 hover:text-foreground',
                  )}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-black/75 backdrop-blur-xl">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="flex size-10 items-center justify-center border-b border-white/10 text-foreground transition hover:bg-white/10 hover:text-accent"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="flex size-10 items-center justify-center text-foreground transition hover:bg-white/10 hover:text-accent"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleFocusSelected}
          aria-label="Focus selected venue"
          title="Focus selected venue"
          className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/75 text-foreground backdrop-blur-xl transition hover:border-accent hover:text-accent"
        >
          <Crosshair aria-hidden="true" className="size-4" />
        </button>

        <button
          type="button"
          onClick={handleFitAll}
          aria-label="Fit all venues in view"
          title="Fit all venues"
          className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/75 text-foreground backdrop-blur-xl transition hover:border-accent hover:text-accent"
        >
          <Maximize2 aria-hidden="true" className="size-4" />
        </button>

        <button
          type="button"
          onClick={onRequestLocation}
          aria-label="Center on my live location"
          title="Locate me"
          className="flex size-10 items-center justify-center rounded-xl border border-accent/50 bg-accent/90 text-white shadow-lg shadow-accent/30 transition hover:bg-accent"
        >
          <LocateFixed aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
