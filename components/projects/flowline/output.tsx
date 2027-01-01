/**
 * Readable view of what a Flowline step produced. Classify and draft get their own layout;
 * everything else is shown as JSON.
 */

import type { Prediction } from "@/lib/flowline/classifier"

/** A compact, readable view of what a step produced. */
export function Output({ id, value }: { id: string; value: unknown }) {
  if (id === "classify") {
    const p = value as Prediction
    return (
      <div className="space-y-2">
        {p.scores.slice(0, 3).map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="inline-block w-20 text-foreground first-letter:uppercase">{s.label}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full rounded-full bg-route transition-[width] duration-700" style={{ width: `${Math.max(2, s.probability * 100)}%` }} />
            </span>
            <span className="w-10 text-right tabular-nums">{Math.round(s.probability * 100)}%</span>
          </div>
        ))}
        {p.evidence.length > 0 && <p>Because of: {p.evidence.join(", ")}</p>}
      </div>
    )
  }
  if (id === "draft") {
    const d = value as { to: string; body: string }
    return (
      <div>
        <p>To: {d.to}</p>
        <p className="mt-2 whitespace-pre-line font-sans text-sm leading-relaxed text-foreground">{d.body}</p>
      </div>
    )
  }
  return <pre className="whitespace-pre-wrap break-words">{JSON.stringify(value, null, 2)}</pre>
}

