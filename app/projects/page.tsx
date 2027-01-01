/**
 * Projects page: every case study, then design work and side projects.
 */

import type { Metadata } from "next"
import { CaseStudy } from "@/components/home/work"
import { Designs, Ventures } from "@/components/home/more-sections"
import { work } from "@/content"

export const metadata: Metadata = { title: "Projects | Benedict Frimpong Boateng" }

/** Projects listing page. */
export default function ProjectsPage() {
  return (
    <main>
      <header className="wrap pb-6 pt-32 sm:pt-40">
        <p className="eyebrow">Projects</p>
        <h1 className="mt-4 text-5xl tracking-[-0.05em] sm:text-6xl">Everything I&apos;ve shipped</h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Builds, analysis, designs and side projects. More gets added as I ship it.
        </p>
      </header>

      <section className="wrap py-10" aria-label="Builds and analysis">
        {work.map((item, i) => (
          <CaseStudy key={item.slug} item={item} index={i} headingLevel="h2" />
        ))}
      </section>

      <Designs />
      <Ventures />
    </main>
  )
}
