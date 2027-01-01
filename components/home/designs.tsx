/**
 * Home and projects page section: design work, each card linking out to the live site.
 */

import { ArrowUpRight } from "lucide-react"
import { FadeImage } from "@/components/site/fade-image"
import { Tilt } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { designs } from "@/content"

/** Grid of design projects. */
export function Designs() {
  return (
    <Section id="designs" eyebrow="Design work" title="Screens I've designed" intro="UI and UX work, from Figma files to finished sites. Open one to explore it.">
      <div className="stagger grid gap-x-8 gap-y-10 md:grid-cols-3">
        {designs.map((d) => (
          <article key={d.slug}>
            <a href={d.href} target="_blank" rel="noopener noreferrer" className="group block">
              <Tilt max={4} className="shot">
                <FadeImage src={d.image} alt={d.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none" />
              </Tilt>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl group-hover:underline group-hover:underline-offset-4">{d.title}</h3>
                  <p className="meta mt-1">{d.note}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap pt-1 text-sm text-muted-foreground group-hover:text-foreground">
                  {"LinkLabel" in d && d.linkLabel ? d.linkLabel : "Figma"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.summary}</p>
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
