/**
 * Experience list view: each role expands to show the summary and bullets.
 * CodeRaccoon starts open so the first visit is not an empty accordion.
 */

"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { range, sorted } from "./dates"
import { Initials } from "./initials"

/** Accordion list of roles, newest first. */
export function ListView() {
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

