/**
 * Shared section frame: stop on the route, heading, optional intro, then the body.
 */

import type { ReactNode } from "react"
import { Reveal } from "@/components/site/motion"
import { Stop } from "@/components/site/route"

/** A stop on the route: the stop's name, a heading, an optional one-line intro, then content. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  aside,
  children,
  revealBody = true,
}: {
  id: string
  eyebrow: ReactNode
  title: ReactNode
  intro?: ReactNode
  aside?: ReactNode
  children: ReactNode
  /** Set false when the content brings its own scroll animation. */
  revealBody?: boolean
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap scroll-mt-20 py-16 sm:py-20">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow relative">
            <Stop />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
            <span className="mask-line">
              <span>{title}</span>
            </span>
          </h2>
          {intro && <p className="mt-3 max-w-xl text-muted-foreground">{intro}</p>}
        </div>
        {aside}
      </Reveal>
      {revealBody ? <Reveal delay={90} flat>{children}</Reveal> : children}
    </section>
  )
}
