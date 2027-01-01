/**
 * Experience timeline view: dated roles as bars across the years.
 * Hover previews a role; click keeps it. Roles without dates stay on the list only.
 */

"use client"

import { useMemo, useRef, useState } from "react"
import { roles, type Role } from "@/content"
import { dated, decimal, range } from "./dates"
import { Initials } from "./initials"

/** Year bars for roles that have dates. */
export function TimelineView() {
  const [active, setActive] = useState<string>("coderaccoon")
  const [hovered, setHovered] = useState<string | null>(null)
  const { first, last, years } = useMemo(() => {
    const first = Math.floor(Math.min(...dated.map((r) => decimal(r.start))))
    const last = Math.ceil(Math.max(...dated.map((r) => decimal(r.end, true))))
    return { first, last, years: Array.from({ length: last - first }, (_, i) => first + i) }
  }, [])
  const span = last - first
  const pct = (v: number) => ((v - first) / span) * 100
  const shownId = hovered ?? active
  const chosen = roles.find((r) => r.id === shownId)
  const bounds = (r: Role & { start: string; end: string }) => {
    const left = pct(decimal(r.start))
    return { left, width: Math.max(pct(decimal(r.end, true)) - left, 7) }
  }
  const lastBand = useRef<{ left: number; width: number } | null>(null)
  if (hovered) {
    const hoveredRole = dated.find((r) => r.id === hovered)
    if (hoveredRole) lastBand.current = bounds(hoveredRole)
  }
  const band = lastBand.current

  return (
    <div>
      <div className="overflow-x-auto pb-2 pt-2">
        <div className="relative min-w-[640px]" onMouseLeave={() => setHovered(null)}>
          <div className="relative h-6">
            {years.map((y) => (
              <span key={y} className="meta absolute top-0" style={{ left: `${pct(y)}%` }}>
                {y}
              </span>
            ))}
          </div>
          <ul className="relative space-y-2 py-2">
            {years.map((y) => (
              <li key={`line-${y}`} aria-hidden="true" className="pointer-events-none absolute bottom-0 top-0 w-px bg-border" style={{ left: `${pct(y)}%` }} />
            ))}
            {/* Highlight band across the hovered role's years */}
            <li
              aria-hidden="true"
              className={`pointer-events-none absolute -top-8 bottom-0 rounded-lg border-x border-dashed border-route/50 bg-route/[0.06] transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                hovered && band ? "opacity-100" : "opacity-0"
              } ${band ? "" : "hidden"}`}
              style={band ? { left: `${band.left}%`, width: `${band.width}%` } : undefined}
            />
            {[...dated].sort((a, b) => decimal(a.start) - decimal(b.start)).map((r) => {
              const { left, width } = bounds(r)
              const isActive = r.id === active
              const isHovered = r.id === hovered
              const dimmed = hovered !== null && !isHovered
              const narrow = width < 16
              const labelOnLeft = left + width > 80
              return (
                <li key={r.id} className="relative h-10">
                  {narrow && (
                    // The name beside a narrow bar is part of the bar: hovering or clicking it does the same thing.
                    // (Keyboard users reach the bar button itself, which carries the full label.)
                    <span
                      aria-hidden="true"
                      onMouseEnter={() => setHovered(r.id)}
                      onClick={() => setActive(r.id)}
                      className={`absolute inset-y-0 flex cursor-pointer items-center whitespace-nowrap rounded-md px-2 text-sm transition-colors ${
                        isHovered ? "text-foreground underline decoration-route/60 underline-offset-4" : "text-muted-foreground"
                      }`}
                      style={labelOnLeft ? { right: `${100 - left}%` } : { left: `calc(${left + width}% + 4px)` }}
                    >
                      {r.company}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setActive(r.id)}
                    onMouseEnter={() => setHovered(r.id)}
                    onFocus={() => setHovered(r.id)}
                    onBlur={() => setHovered(null)}
                    aria-pressed={isActive}
                    aria-label={`${r.company}, ${r.role}, ${range(r)}`}
                    className={`absolute inset-y-0 flex items-center gap-2 overflow-hidden rounded-lg border ${narrow ? "justify-center px-2" : "px-3"} text-left text-sm transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] hover:shadow-lg hover:shadow-route/10 focus-visible:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
                      isActive
                        ? "border-route bg-route/15 text-foreground"
                        : isHovered
                          ? "border-route/60 bg-route/10 text-foreground"
                          : dimmed
                            ? "border-border/40 bg-transparent text-muted-foreground"
                            : "bg-card text-muted-foreground"
                    }`}
                    style={{ left: `${left}%`, width: `${width}%`, minWidth: 44 }}
                  >
                    {r.logo ? (
                      <img src={r.logo} alt="" aria-hidden="true" className={`h-6 w-6 shrink-0 rounded bg-white object-contain transition-opacity ${narrow ? "mx-auto" : ""} ${dimmed ? "opacity-50" : ""}`} />
                    ) : null}
                    <span className={narrow ? "sr-only" : "truncate"}>{r.company}</span>
                  </button>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-7 z-10 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[11px] tabular-nums text-background shadow transition-all duration-200 motion-reduce:transition-none ${
                      isHovered ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                    }`}
                    style={labelOnLeft ? { right: `${100 - left - width}%` } : { left: `${left}%` }}
                  >
                    {range(r)}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      {chosen && (
        <div
          key={chosen.id}
          className={`swap-in mt-6 rounded-xl border p-5 transition-colors ${hovered && hovered !== active ? "border-dashed bg-card/60" : "bg-card"}`}
          aria-live="polite"
        >
          <div className="flex items-start gap-4">
            <Initials company={chosen.company} current={chosen.end === "present"} logo={chosen.logo} />
            <div>
              <p className="font-medium">{chosen.company}</p>
              <p className="text-sm text-muted-foreground">{chosen.role}</p>
              {range(chosen) && <p className="meta mt-1">{range(chosen)}</p>}
            </div>
          </div>
          {chosen.summary && <p className="mt-3 text-sm text-muted-foreground">{chosen.summary}</p>}
          {hovered && hovered !== active && <p className="meta mt-3">Previewing. Click the bar to keep it.</p>}
        </div>
      )}
    </div>
  )
}

