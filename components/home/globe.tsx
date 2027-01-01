/**
 * Home page "where you come in" section: a spinning globe with Accra and the visitor's city,
 * plus the local times. Projection and clock helpers live in globe/place.ts.
 */

"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe from "cobe"
import Link from "next/link"
import { useTheme } from "next-themes"
import { HandNote } from "@/components/site/hand-note"
import { Glitch } from "@/components/site/glitch"
import { Stop } from "@/components/site/route"
import { useVisitor } from "@/components/visitor"
import { ACCRA, HOME_TZ, clock, countryName, facing, gap, offset, project, type Here } from "./globe/place"

/** Highlights a fact in the globe copy. */
const Hi = ({ children }: { children: React.ReactNode }) => <span className="text-foreground">{children}</span>

/** Globe section: local times, Accra weather, and the spinning canvas. */
export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const youDot = useRef<HTMLSpanElement>(null)
  const { mode, company } = useVisitor()
  const pointer = useRef<number | null>(null)
  const phi = useRef<number | null>(null)
  const target = useRef<number | null>(null)
  const velocity = useRef(0)
  const spin = useRef(0.0025)
  const lastMove = useRef({ x: 0, t: 0, v: 0 })
  const [here, setHere] = useState<Here>({ home: ACCRA, visitor: null })
  const latest = useRef(here)
  const [loaded, setLoaded] = useState(false)
  const [now, setNow] = useState<Date | null>(null)
  const [visitorTz, setVisitorTz] = useState<string | null>(null)
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme !== "light"

  // Visitor's time zone comes from their own browser. It never leaves the page.
  useEffect(() => {
    try {
      setVisitorTz(Intl.DateTimeFormat().resolvedOptions().timeZone || null)
    } catch {
      setVisitorTz(null)
    }
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch("/api/here", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Here | null) => data && setHere(data))
      .catch(() => {})
      .finally(() => setLoaded(true))
    return () => ctrl.abort()
  }, [])

  // Keep the latest location for the render loop, so new data never rebuilds the globe.
  useEffect(() => {
    latest.current = here
    if (here.visitor) {
      // Turn to show both dots.
      const dLon = ((here.visitor.lon - here.home.lon + 540) % 360) - 180
      target.current = facing(here.home.lon + dLon / 2)
    }
  }, [here])

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let width = el.offsetWidth
    const dpr = Math.min(window.devicePixelRatio || 1, width < 400 ? 1.5 : 2)
    if (phi.current === null) phi.current = facing(ACCRA.lon) - 0.35
    const onResize = () => (width = el.offsetWidth)
    window.addEventListener("resize", onResize)

    // Only Ben's dot is drawn by cobe (one colour for all markers). The visitor's dot is an
    // orange element placed over the canvas each frame with the same projection.
    const markers = [{ location: [ACCRA.lat, ACCRA.lon] as [number, number], size: 0.08 }]

    const globe = createGlobe(el, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: phi.current,
      theta: 0.2,
      dark: dark ? 1 : 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: dark ? 5 : 8,
      mapBaseBrightness: dark ? 0 : 0.05,
      baseColor: dark ? [0.11, 0.18, 0.21] : [0.93, 0.96, 0.97],
      markerColor: dark ? [0.98, 0.75, 0.14] : [0.69, 0.29, 0.03],
      glowColor: dark ? [0.07, 0.13, 0.15] : [0.84, 0.9, 0.92],
      markers,
      onRender: (state) => {
        let angle = phi.current ?? 0
        if (pointer.current === null) {
          // Turn smoothly to face the visitor once we know where they are.
          if (target.current !== null) {
            const left = ((target.current - angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI
            angle += reduced ? left : left * 0.06
            if (reduced || Math.abs(left) < 0.002) target.current = null
          }
          // Carry the drag's speed, let it die away, then ease back into the slow spin.
          angle += velocity.current
          velocity.current *= 0.95
          if (!reduced) {
            spin.current += (0.0025 - spin.current) * 0.02
            angle += spin.current
          }
          phi.current = angle
        }
        state.phi = angle
        state.width = width * dpr
        state.height = width * dpr
        const dot = youDot.current
        const visitor = latest.current.visitor
        if (dot && visitor) {
          const p = project(visitor.lat, visitor.lon, angle, 0.2)
          dot.style.left = `${p.x * 100}%`
          dot.style.top = `${p.y * 100}%`
          dot.style.opacity = String(Math.max(0, Math.min(1, p.z * 5)))
        }
      },
    })
    requestAnimationFrame(() => (el.style.opacity = "1"))

    // No need to keep drawing while the globe is off screen.
    const observer = new IntersectionObserver(([entry]) => globe.toggle(entry.isIntersecting))
    observer.observe(el)

    return () => {
      observer.disconnect()
      globe.destroy()
      window.removeEventListener("resize", onResize)
    }
  }, [dark])

  const { home, visitor } = here
  const place = visitor ? [visitor.city, countryName(visitor.country)].filter(Boolean).join(", ") : ""
  // Same city as Ben (within about 40 km): one line instead of two that repeat each other.
  const sameCity =
    !!visitor && Math.abs(visitor.lat - home.lat) < 0.4 && Math.abs(visitor.lon - home.lon) < 0.4

  return (
    <section id="now" aria-labelledby="now-title" className="wrap scroll-mt-20 py-16 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <p className="eyebrow relative text-signal">
            <Stop you />
            Where you come in
          </p>
          <h2 id="now-title" className="mt-3 text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
            <Glitch text={mode === "recruiter" ? `Next stop: ${company ? company : "your team"}` : "Next stop: wherever you're headed"} />
          </h2>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
            {sameCity ? (
              <p aria-live="polite">
                You&apos;re reading this from <Hi>{place}</Hi>, and so am I
                {now && (
                  <>
                    . It&apos;s <Hi>{clock(now, HOME_TZ)}</Hi> for both of us
                  </>
                )}
                {home.tempC != null && (
                  <>
                    {" "}
                    and <Hi>{home.tempC}°C</Hi> outside
                  </>
                )}
                . Small world.
              </p>
            ) : (
              <>
                <p aria-live="polite">
                  {visitor ? (
                    <>
                      You&apos;re reading this from somewhere near <Hi>{place}</Hi>
                      {now && visitorTz ? (
                        <>
                          , where it&apos;s <Hi>{clock(now, visitorTz)}</Hi>.
                        </>
                      ) : (
                        "."
                      )}
                    </>
                  ) : !loaded ? (
                    "Finding you on the map..."
                  ) : now && visitorTz ? (
                    <>
                      You&apos;re somewhere on this globe, where it&apos;s <Hi>{clock(now, visitorTz)}</Hi>. That much I know.
                    </>
                  ) : (
                    "You're somewhere on this globe. That much I know."
                  )}
                </p>
                <p>
                  I&apos;m in <Hi>{home.city}</Hi>
                  {now && (
                    <>
                      , where it&apos;s <Hi>{clock(now, HOME_TZ)}</Hi>
                    </>
                  )}
                  {home.tempC != null && (
                    <>
                      {" "}
                      and <Hi>{home.tempC}°C</Hi>
                    </>
                  )}
                  .{now && visitorTz ? ` ${gap(offset(now, visitorTz) - offset(now, HOME_TZ))}` : ""}
                </p>
              </>
            )}
            <p className="text-foreground">
              I build tools around practical tasks: tracking sales, planning study, testing software and automating repeated work.
              Browse the projects below or get in touch if you&apos;re hiring.
            </p>
          </div>
          <HandNote arrow="none" className="mt-8 -rotate-2 text-xl">
            Give it a spin
          </HandNote>
          <p className="meta mt-8 max-w-sm text-[13px] leading-relaxed">
            Your rough location is worked out from your IP address by my host, shown only to you, and never saved.{" "}
            <Link href="/privacy" className="link">
              Privacy
            </Link>
            . Weather by{" "}
            <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="link">
              open-meteo
            </a>
            .
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <canvas
            ref={canvas}
            role="img"
            aria-label={`A dotted globe marking ${home.city}${visitor ? ` and ${visitor.city}` : ""}. Drag to spin it.`}
            className="h-full w-full cursor-grab opacity-0 transition-opacity duration-1000 active:cursor-grabbing motion-reduce:transition-none"
            style={{ contain: "layout paint size", touchAction: "pan-y" }}
            onPointerDown={(e) => {
              pointer.current = e.clientX
              target.current = null
              velocity.current = 0
              spin.current = 0
              lastMove.current = { x: e.clientX, t: e.timeStamp, v: 0 }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerUp={(e) => {
              if (pointer.current === null) return
              pointer.current = null
              // A pause before letting go means no throw. Cap the speed so a hard flick stays readable.
              const recent = e.timeStamp - lastMove.current.t < 80
              velocity.current = recent ? Math.max(-0.12, Math.min(0.12, lastMove.current.v)) : 0
            }}
            onPointerCancel={() => (pointer.current = null)}
            onPointerMove={(e) => {
              if (pointer.current === null) return
              const dx = (e.clientX - pointer.current) / 200
              pointer.current = e.clientX
              phi.current = (phi.current ?? 0) + dx
              const dt = Math.max(1, e.timeStamp - lastMove.current.t)
              lastMove.current = { x: e.clientX, t: e.timeStamp, v: (dx / dt) * (1000 / 60) }
            }}
          />
          {visitor && (
            <span
              ref={youDot}
              aria-hidden="true"
              className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal opacity-0 ring-4 ring-signal/25"
            />
          )}
          <div className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-4 text-xs text-subtle">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-route" aria-hidden="true" /> Me
            </span>
            {visitor && (
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" /> you
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
