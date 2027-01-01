/**
 * Decorative scroll bands and a paragraph whose words light up as it crosses the screen.
 */

"use client"

import type { CSSProperties } from "react"
import { useScrollProgress } from "./scroll"

/**
 * Big lines of text that slide sideways as you scroll, alternate rows in opposite directions.
 * Purely decorative: the same words are on the page as real text.
 */
export function ScrollBand({ rows }: { rows: string[][] }) {
  const ref = useScrollProgress<HTMLDivElement>()
  return (
    <div ref={ref} aria-hidden="true" className="scroll-band select-none">
      {rows.map((words, r) => (
        <div key={r} className={`scroll-band-row ${r % 2 ? "is-reverse" : ""}`}>
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="scroll-band-run">
              {words.map((w, i) => (
                <span key={i} className={(i + r) % 2 ? "band-outline" : "band-solid"}>
                  {w}
                  <i className="band-dot" />
                </span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/** A paragraph whose words light up one after another as it scrolls through the screen, like reading along. */
export function ReadAlong({ text, className = "" }: { text: string; className?: string }) {
  const ref = useScrollProgress<HTMLParagraphElement>()
  const words = text.split(" ")
  return (
    <p ref={ref} className={`read-along ${className}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  )
}

