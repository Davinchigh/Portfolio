/**
 * Home page experience section. The visitor can switch between a list and a timeline.
 * The list and the timeline live in experience/ so each view can change on its own.
 */

"use client"

import { useState } from "react"
import { HandNote } from "@/components/site/hand-note"
import { Section } from "@/components/site/section"
import { ForMode } from "@/components/visitor"
import { degree } from "@/content"
import { ListView } from "./experience/list"
import { TimelineView } from "./experience/timeline"

/** Experience section with a list/timeline switch and the degree line underneath. */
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
