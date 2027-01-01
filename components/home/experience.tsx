"use client"

import { useMemo, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import { HandNote } from "@/components/site/hand-note"
import { Section } from "@/components/site/section"
import { degree, roles, type Role } from "@/content"
import { ForMode } from "@/components/visitor"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"]

function label(value: string) {
  if (value === "present" || /^\d{4}$/.test(value)) return value
  const [y, m] = value.split("-")
  return `${MONTHS[Number(m) - 1]} ${y}`
}
function range(r: Role) {
  if (!r.start) return ""
  if (!r.end || r.start === r.end) return label(r.start)
  return `${label(r.start)} to ${label(r.end)}`
}
/** Year as a decimal: 2025-11 → 2025.83. Bare years cover the whole year. */
function decimal(value: string, isEnd = false) {
  if (value === "present") {
    const now = new Date()
    return now.getFullYear() + now.getMonth() / 12
  }
  const [y, m] = value.split("-").map(Number)
  if (!m) return y + (isEnd ? 1 : 0)
  return y + (m - 1 + (isEnd ? 1 : 0)) / 12
}
const dated = roles.filter((r): r is Role & { start: string; end: string } => Boolean(r.start && r.end))
const sorted = [...roles].sort((a, b) => decimal(b.start ?? "0000") - decimal(a.start ?? "0000"))

function Initials({ company, current, logo }: { company: string; current?: boolean; logo?: string }) {
  const text = company
    .replace(/\(.*\)/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
  return (
    <span
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold text-muted-foreground transition-transform duration-200 group-hover:scale-110 group-hover:border-route/60 motion-reduce:transform-none ${
        logo ? "bg-white" : "bg-card"
      }`}
    >
      {logo ? <img src={logo} alt="" aria-hidden="true" className="h-full w-full rounded-[11px] object-contain" /> : text}
      {current && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-live ring-2 ring-background" />}
    </span>
  )
}

function ListView() {
  const [open, setOpen] = useState<string | null>("coderaccoon")
  return (
    <ul className="relative before:absolute before:bottom-6 before:left-[21px] before:top-6 before:w-px before:bg-border">
      {sorted.map((r) => {
        const hasDetails = Boolean(r.summary || r.bullets?.length)
        const isOpen = open === r.id
        const panelId = `role-${r.id}`
        const header = (
          <>
            <Initials company={r.company} current={r.end === "present"} logo={r.logo} />
            <span className="min-w-0 flex-1 pt-0.5">
              <span className="block font-medium">{r.company}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{r.role}</span>
              {range(r) && <span className="meta mt-1 block sm:hidden">{range(r)}</span>}
            </span>
            <span className="meta flex items-center gap-2 whitespace-nowrap pt-1">
              {range(r) && <span className="hidden sm:inline">{range(r)}</span>}
              {hasDetails ? (
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              ) : (
                <span className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </>
        )
        return (
          <li key={r.id} className="relative py-1">
            {hasDetails ? (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : r.id)}
                className="group -mx-2 flex w-[calc(100%+1rem)] items-start gap-4 rounded-xl px-2 py-2 text-left transition-colors hover:bg-accent/60 hover:[&_.font-medium]:text-route"
              >
                {header}
              </button>
            ) : (
              <div className="group -mx-2 flex w-[calc(100%+1rem)] items-start gap-4 rounded-xl px-2 py-2 transition-colors hover:bg-accent/60 hover:[&_.font-medium]:text-route">{header}</div>
            )}
            {hasDetails && (
              <div id={panelId} className="fold" data-open={isOpen ? "" : undefined} inert={!isOpen}>
                <div>
                  <div className="ml-[60px] max-w-[36em] pb-2 pt-3 text-sm leading-relaxed text-muted-foreground">
                    {r.summary && <p>{r.summary}</p>}
                    {r.bullets && (
                      <ul className="mt-2 space-y-1.5">
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-route" aria-hidden="true">
                              *
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function TimelineView() {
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

export function Experience() {
  const [view, setView] = useState<"list" | "timeline">("list")
  const toggle = (
    <div className="flex items-center gap-3">
      <HandNote arrow="none" className="hidden -rotate-6 text-xl sm:inline-flex">
        Try both
      </HandNote>
      <div role="group" aria-label="Experience view" className="relative grid grid-cols-2 rounded-full border bg-card p-1">
        <span aria-hidden="true" className={`seg-pill inset-y-1 left-1 w-[calc(50%-4px)] ${view === "timeline" ? "translate-x-full" : ""}`} />
        {(["list", "timeline"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={`relative z-10 min-h-11 min-w-[76px] rounded-full px-3 text-sm transition-colors duration-300 sm:min-h-9 ${
              view === v ? "text-background" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {v === "list" ? "List" : "Timeline"}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <Section
      id="experience"
      eyebrow={<ForMode recruiter="Experience" explorer="The road so far" />}
      title={<ForMode recruiter="Where I've worked" explorer="Every stop taught me something" />}
      aside={toggle}
    >
      <div key={view} className="swap-in">
        {view === "list" ? <ListView /> : <TimelineView />}
      </div>
      <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 rounded-2xl border bg-card px-5 py-4">
        <p className="eyebrow">Education</p>
        <p className="font-medium">{degree.detail}</p>
        <p className="text-sm text-muted-foreground">{degree.school}</p>
        <p className="meta sm:ml-auto">{degree.dates}</p>
      </div>
    </Section>
  )
}
