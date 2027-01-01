/**
 * Globe helpers: clocks, time-zone gaps, country names, and the projection that places
 * a lat/lon on the cobe canvas. The Globe component owns the canvas and the copy.
 */

export type Place = { city: string; country?: string; lat: number; lon: number; tempC?: number | null }
export type Here = { home: Place; visitor: Place | null }

export const HOME_TZ = "Africa/Accra"
export const ACCRA: Place = { city: "Accra", country: "GH", lat: 5.6037, lon: -0.187, tempC: null }

/** Longitude in degrees to the globe's phi angle so that place faces the viewer (cobe's convention). */
export const facing = (lon: number) => Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2)

/** Local clock time in the given zone, 24-hour, British order. */
export const clock = (d: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(d)

/** Minutes a time zone is ahead of UTC right now. */
export function offset(d: Date, timeZone: string) {
  const local = new Date(d.toLocaleString("en-US", { timeZone }))
  const utc = new Date(d.toLocaleString("en-US", { timeZone: "UTC" }))
  return Math.round((local.getTime() - utc.getTime()) / 60000)
}

/** Plain sentence for how far the visitor's clock is from Accra. */
export function gap(minutes: number) {
  if (minutes === 0) return "Same time as you, by the way."
  const abs = Math.abs(minutes)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  const amount = `${h ? `${h} hour${h === 1 ? "" : "s"}` : ""}${h && m ? " " : ""}${m ? `${m} min` : ""}`
  return minutes > 0 ? `you're ${amount} ahead of me.` : `you're ${amount} behind me.`
}

/** English country name for an ISO code, or null if the code is missing or unknown. */
export function countryName(code?: string) {
  if (!code) return null
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? null
  } catch {
    return null
  }
}

/**
 * Where a lat/lon lands on the canvas, using cobe's own maths (marker position,
 * rotation matrix and 0.8 radius from its shader). Returns fractions of the canvas
 * size and depth (z > 0 means the front of the globe).
 */
export function project(lat: number, lon: number, phi: number, theta: number) {
  const la = (lat * Math.PI) / 180
  const lo = (lon * Math.PI) / 180 - Math.PI
  const a = Math.cos(la)
  const w = [-a * Math.cos(lo), Math.sin(la), a * Math.sin(lo)]
  const c = Math.cos(theta)
  const d = Math.cos(phi)
  const e = Math.sin(theta)
  const f = Math.sin(phi)
  const x = d * w[0] + f * w[2]
  const y = f * e * w[0] + c * w[1] - d * e * w[2]
  const z = -f * c * w[0] + e * w[1] + d * c * w[2]
  return { x: (0.8 * x + 1) / 2, y: (1 - 0.8 * y) / 2, z }
}
