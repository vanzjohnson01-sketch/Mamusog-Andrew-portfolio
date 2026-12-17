const EARTH_RADIUS_METERS = 6371000

const toRad = (deg) => (deg * Math.PI) / 180

export function haversineDistanceMeters(origin, destination) {
  const dLat = toRad(destination.lat - origin.lat)
  const dLng = toRad(destination.lng - origin.lng)
  const lat1 = toRad(origin.lat)
  const lat2 = toRad(destination.lat)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return EARTH_RADIUS_METERS * c
}

export function formatDistance(meters) {
  if (typeof meters !== 'number' || Number.isNaN(meters)) return '—'
  if (meters < 1000) return `${Math.round(meters)} m`
  const km = meters / 1000
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`
}

export function formatDuration(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds)) return '—'
  const totalMinutes = Math.max(1, Math.round(seconds / 60))
  if (totalMinutes < 60) return `${totalMinutes} min`
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return minutes > 0 ? `${hours} hr ${minutes} min` : `${hours} hr`
}

export function formatCoordinates(lat, lng) {
  const latDir = lat >= 0 ? 'N' : 'S'
  const lngDir = lng >= 0 ? 'E' : 'W'
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`
}

export function buildGoogleMapsUrl({ destination, origin, mode = 'driving' }) {
  const params = new URLSearchParams({
    api: '1',
    destination: `${destination.lat},${destination.lng}`,
    travelmode: mode === 'walking' ? 'walking' : 'driving',
  })

  if (origin && typeof origin.lat === 'number' && typeof origin.lng === 'number') {
    params.set('origin', `${origin.lat},${origin.lng}`)
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`
}

function buildCurvedFallbackPoints(origin, destination, segments = 24) {
  const points = []
  const midLat = (origin.lat + destination.lat) / 2
  const midLng = (origin.lng + destination.lng) / 2
  const dLat = destination.lat - origin.lat
  const dLng = destination.lng - origin.lng
  // Slight perpendicular curve so the path feels organic on the map
  const curveLat = midLat - dLng * 0.12
  const curveLng = midLng + dLat * 0.12

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments
    const inv = 1 - t
    const lat = inv * inv * origin.lat + 2 * inv * t * curveLat + t * t * destination.lat
    const lng = inv * inv * origin.lng + 2 * inv * t * curveLng + t * t * destination.lng
    points.push([lat, lng])
  }

  return points
}

function formatManeuverInstruction(step) {
  const type = step.maneuver?.type || 'continue'
  const modifier = step.maneuver?.modifier ? ` ${step.maneuver.modifier}` : ''
  const road = step.name ? ` onto ${step.name}` : ''

  if (type === 'depart') return `Head${modifier}${road || ' toward destination'}`
  if (type === 'arrive') return 'Arrive at educational tour venue'
  if (type === 'roundabout' || type === 'rotary') return `Enter roundabout${road}`
  if (type === 'merge') return `Merge${modifier}${road}`
  if (type === 'fork') return `Keep${modifier} at fork${road}`
  if (type === 'turn') return `Turn${modifier}${road}`
  if (type === 'new name') return `Continue${road}`
  return `Continue${modifier}${road}`
}

export async function fetchBestRoute({ origin, destination, mode = 'driving', signal }) {
  const osrmProfile = mode === 'walking' ? 'foot' : 'driving'
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5500)

  const handleExternalAbort = () => controller.abort()
  signal?.addEventListener('abort', handleExternalAbort)

  try {
    const url = `https://router.project-osrm.org/route/v1/${osrmProfile}/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&steps=true`
    const response = await fetch(url, { signal: controller.signal })

    if (!response.ok) {
      throw new Error(`Routing service responded with ${response.status}`)
    }

    const data = await response.json()
    const route = data?.routes?.[0]
    if (!route?.geometry?.coordinates?.length) {
      throw new Error('No route geometry returned')
    }

    const coordinates = route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
    const rawSteps = route.legs?.[0]?.steps ?? []
    const steps = rawSteps
      .filter((step) => step.distance > 15 || step.maneuver?.type === 'arrive')
      .slice(0, 12)
      .map((step, index) => ({
        id: `step-${index}`,
        instruction: formatManeuverInstruction(step),
        distance: formatDistance(step.distance),
        road: step.name || '',
      }))

    return {
      coordinates,
      distanceMeters: route.distance,
      durationSeconds: route.duration,
      steps,
      isEstimated: false,
      mode,
    }
  } catch (error) {
    if (signal?.aborted) throw error

    const straightMeters = haversineDistanceMeters(origin, destination)
    const roadFactor = mode === 'walking' ? 1.22 : 1.32
    const estimatedMeters = Math.max(120, straightMeters * roadFactor)
    // Realistic Metro Manila average urban driving (~24 km/h) or walking (~4.6 km/h)
    const metersPerSecond = mode === 'walking' ? 1.28 : 6.7
    const estimatedSeconds = estimatedMeters / metersPerSecond

    return {
      coordinates: buildCurvedFallbackPoints(origin, destination),
      distanceMeters: estimatedMeters,
      durationSeconds: estimatedSeconds,
      steps: [
        {
          id: 'est-1',
          instruction: 'Depart from your current starting point toward the main arterial corridor',
          distance: formatDistance(estimatedMeters * 0.35),
          road: 'Estimated direct path',
        },
        {
          id: 'est-2',
          instruction: 'Follow primary urban routes toward the venue district',
          distance: formatDistance(estimatedMeters * 0.55),
          road: 'Open Google Maps for live traffic turns',
        },
        {
          id: 'est-3',
          instruction: 'Arrive at the educational tour venue',
          distance: formatDistance(estimatedMeters * 0.1),
          road: '',
        },
      ],
      isEstimated: true,
      mode,
    }
  } finally {
    clearTimeout(timeoutId)
    signal?.removeEventListener('abort', handleExternalAbort)
  }
}
