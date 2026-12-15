import Link from "next/link"
import { CertificateViewer } from "@/components/home/certificate-viewer"
import { ArrowUpRight } from "lucide-react"
import { FadeImage } from "@/components/site/fade-image"
import { Tilt } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { BrandGradients, ToolIcon, brandColor } from "@/components/site/tool-icon"
import { certifications, designs, stack, ventures } from "@/lib/site"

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

export function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Tools I reach for"
      intro="Tools from my projects, work and study. Hover or tab to any of them to see it in its own colours."
    >
      <BrandGradients />
      <div className="stagger grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group) => (
          <div key={group.label}>
            <h3 className="eyebrow">{group.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <span
                    tabIndex={0}
                    style={{ "--brand": brandColor(tool.icon) } as React.CSSProperties}
                    className="tool-tile group relative flex h-14 w-14 items-center justify-center rounded-xl border bg-card"
                  >
                    <ToolIcon icon={tool.icon} name={tool.name} reveal />
                    <span className="sr-only">{tool.name}</span>
                    <span
                      aria-hidden="true"
                      className="tool-name pointer-events-none absolute -top-10 left-1/2 z-20 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1 text-xs font-medium text-foreground shadow-md"
                    >
                      {tool.name}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function CertCard({ c }: { c: (typeof certifications)[number] }) {
  return (
    <li className="cert-card flex flex-col rounded-2xl border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-medium leading-snug">{c.issuer}</h4>
        <span className="meta shrink-0 rounded-full border px-2 py-0.5">{c.year}</span>
      </div>
      {c.items.length === 1 ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.items[0]}</p>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {c.items.map((item) => (
            <li key={item} className="rounded-full border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      )}
      {c.doc && (
        <div className="mt-auto pt-4">
          <CertificateViewer doc={c.doc} issuer={c.issuer} />
        </div>
      )}
    </li>
  )
}

export function Certifications() {
  const professional = certifications.filter((c) => c.group === "professional")
  const other = certifications.filter((c) => c.group === "other")
  const count = (list: typeof certifications) => list.reduce((n, c) => n + c.items.length, 0)
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Things I've been certified in"
      intro="Most recent first. Open any certificate to see the original, and verify it where the issuer allows."
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl">Professional</h3>
          <p className="meta">{count(professional)} certificates</p>
        </div>
        <div className="draw-line mt-3" aria-hidden="true" />
        <ul className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {professional.map((c) => (
            <CertCard key={c.issuer} c={c} />
          ))}
        </ul>
      </div>
      <div className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl">Other recognition</h3>
          <p className="meta">Languages, volunteering and appreciation</p>
        </div>
        <div className="draw-line mt-3" aria-hidden="true" />
        <ul className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {other.map((c) => (
            <CertCard key={c.issuer} c={c} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
