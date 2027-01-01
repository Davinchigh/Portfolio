/**
 * Status mark for one Flowline step: pending, running, succeeded, failed or skipped.
 */

import { Check, Minus, X } from "lucide-react"
import type { StepStatus } from "@/lib/flowline/engine"

/** Icon for a step's current status. */
export function StatusDot({ status }: { status: StepStatus }) {
  const base = "relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300"
  if (status === "succeeded")
    return (
      <span className={`${base} border-route bg-route text-background`}>
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
    )
  if (status === "failed")
    return (
      <span className={`${base} border-destructive bg-destructive text-destructive-foreground`}>
        <X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
    )
  if (status === "skipped")
    return (
      <span className={`${base} border-dashed border-input bg-background text-subtle`}>
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    )
  if (status === "running")
    return (
      <span className={`${base} border-route bg-background`}>
        <span className="h-2 w-2 animate-pulse rounded-full bg-route motion-reduce:animate-none" />
      </span>
    )
  return <span className={`${base} border-input bg-background`} />
}

