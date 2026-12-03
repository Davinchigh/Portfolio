"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

/** Commands to run, with one button that copies all of them. */
export function CopyBlock({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false)
  return (
    <div className="relative rounded-xl border bg-card">
      <pre className="whitespace-pre-wrap p-5 pr-16 font-mono text-[13px] leading-7 [overflow-wrap:anywhere]" aria-label={label}>
        <code>{text}</code>
      </pre>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard.writeText(text).then(() => {
            setDone(true)
            setTimeout(() => setDone(false), 1500)
          })
        }
        className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        {done ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        <span className="sr-only">{done ? "Copied" : `Copy: ${label}`}</span>
      </button>
    </div>
  )
}
