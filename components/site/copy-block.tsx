"use client"

/**
 * Copyable command block with one version per operating system.
 */

import { useId, useState } from "react"
import { Check, Copy } from "lucide-react"

/** Commands to run, in one version per system, with one button that copies the version on show. */
export function CopyBlock({ versions, label }: { versions: { name: string; text: string }[]; label: string }) {
  const [pick, setPick] = useState(0)
  const [done, setDone] = useState(false)
  const name = useId()
  const { text } = versions[pick]
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="flex items-center justify-between gap-4 border-b pl-5 pr-2">
        <fieldset className="flex gap-5 text-sm">
          <legend className="sr-only">{label}: choose your system</legend>
          {versions.map((v, i) => (
            <label key={v.name} className="inline-flex min-h-12 cursor-pointer items-center">
              <input type="radio" name={name} checked={pick === i} onChange={() => setPick(i)} className="peer sr-only" />
              <span className="border-b-2 border-transparent pb-0.5 text-muted-foreground transition-colors hover:text-foreground peer-checked:border-route peer-checked:text-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-amber">
                {v.name}
              </span>
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={() =>
            navigator.clipboard.writeText(text).then(() => {
              setDone(true)
              setTimeout(() => setDone(false), 1500)
            })
          }
          className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {done ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{done ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="whitespace-pre-wrap p-5 font-mono text-[13px] leading-7 [overflow-wrap:anywhere]">
        <code>{text}</code>
      </pre>
    </div>
  )
}
