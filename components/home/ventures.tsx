/**
 * Home and projects page section: side projects, with in-progress ones marked in amber.
 */

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Tilt } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { ventures } from "@/content"

/** Cards for work started on the side. */
export function Ventures() {
  return (
    <Section id="started" eyebrow="Side projects" title="Projects I've built on the side" intro="Built on my own time, mostly with Claude Code. Amber means still in progress.">
      <ul className="stagger grid gap-5 md:grid-cols-3">
        {ventures.map((v) => {
          const active = v.status === "in progress"
          return (
            <Tilt as="li" key={v.title} className={`flex flex-col rounded-2xl border bg-card p-6 ${active ? "border-route/60" : ""}`}>
              <p className="meta flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${active ? "bg-route" : "bg-subtle"}`} aria-hidden="true" />
                <span className="inline-block first-letter:uppercase">{v.status}</span>
              </p>
              <h3 className="mt-1 text-lg">
                {v.href.startsWith("http") ? (
                  <a href={v.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1">
                    {v.title} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={v.href} className="link inline-flex min-h-11 items-center">
                    {v.title}
                  </Link>
                )}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{v.summary}</p>
              <p className="meta mt-4">{v.tags.join(", ")}</p>
            </Tilt>
          )
        })}
      </ul>
    </Section>
  )
}
