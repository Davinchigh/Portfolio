/**
 * Resume page. Reads the same content as the rest of the site, laid out for printing and scanning.
 */

import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Download } from "lucide-react"
import { certifications, degree, languages, openSource, person, roles, socials, stack, work } from "@/content"

export const metadata: Metadata = { title: "Resume | Benedict Frimpong Boateng" }

const RESUME_PROJECTS = ["lendloop", "shoptally", "opspilot", "cravebox", "studyflow", "ai-test-case-generator", "bfb-mcp"]

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"]
/** Turns YYYY or YYYY-MM into a short month label. */
const label = (v: string) => (v === "present" || /^\d{4}$/.test(v) ? v : `${MONTHS[Number(v.split("-")[1]) - 1]} ${v.split("-")[0]}`)
/** Sort key so present roles come first and undated roles come last. */
const sortKey = (v?: string) => (!v ? "0000" : v === "present" ? "9999" : v)
/** Human date range for a resume row, or nothing when the role has no dates. */
const datesOf = (start?: string, end?: string) => {
  if (!start) return undefined
  if (!end || start === end) return label(start)
  return `${label(start)} to ${label(end)}`
}

const education = [
  { title: degree.school, detail: degree.detail, dates: degree.dates, coursework: degree.coursework },
  { title: "Brandenburg University of Applied Sciences", detail: "End-to-End Business Processes with SAP S/4HANA Cloud (IEE2E)", dates: "June 2026" },
  { title: "Claude Academy by Anthropic", detail: "Certifications in Claude Code, MCP and AI fluency", dates: "Sept 2026 to present" },
  { title: "ALX", detail: "AI Starter Kit", dates: "Apr to May 2025" },
]

/** One resume section: a heading on the left, the rows on the right. */
function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t py-10 md:grid-cols-12 md:gap-10">
      <h2 id={id} className="eyebrow md:col-span-3 md:pt-1">
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  )
}

/** One resume row: title, optional subtitle, optional dates, then extra detail. */
function Row({ title, sub, dates, children }: { title: string; sub?: string; dates?: string; children?: ReactNode }) {
  return (
    <li className="grid gap-1 border-t py-5 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-x-8">
      <div className="min-w-0">
        <h3 className="font-medium">{title}</h3>
        {sub && <p className="mt-0.5 max-w-[36em] text-sm text-muted-foreground">{sub}</p>}
        {children && <div className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">{children}</div>}
      </div>
      {dates && <p className="meta sm:pt-1 sm:text-right">{dates}</p>}
    </li>
  )
}

/** Resume page body. */
export default function ResumePage() {
  const ordered = [...roles].sort((a, b) => sortKey(b.start).localeCompare(sortKey(a.start)))
  return (
    <main>
      <header className="wrap pb-6 pt-32 sm:pt-40">
        <p className="eyebrow">Resume</p>
        <h1 className="mt-4 text-5xl tracking-[-0.05em] sm:text-6xl">{person.fullName}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">{person.role}, based in {person.location}.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={person.cv} download className="pill-button">
            <Download className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
          </a>
          <a href={`mailto:${person.email}`} className="link inline-flex min-h-11 items-center break-all text-sm text-muted-foreground">
            {person.email}
          </a>
          {socials.slice(0, 2).map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center text-sm">
              {s.label}
            </a>
          ))}
        </div>
      </header>

      <div className="wrap pb-10">
        <Block id="r-experience" title="Experience">
          <ul>
            {ordered.filter((r) => r.kind === "work").map((r) => (
              <Row key={r.id} title={r.company} sub={r.role} dates={datesOf(r.start, r.end)}>
                {(r.summary || r.bullets) && (
                  <>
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
                  </>
                )}
              </Row>
            ))}
          </ul>
        </Block>

        <Block id="r-projects" title="Selected projects">
          <ul>
            {RESUME_PROJECTS.map((slug) => work.find((w) => w.slug === slug)).map(
              (w) =>
                w && (
                  <Row key={w.slug} title={w.title} sub={w.hook}>
                    <p>{w.tags.join(", ")}</p>
                    <p className="mt-2 flex flex-wrap gap-x-5">
                      {w.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-medium">
                          {l.label}
                        </a>
                      ))}
                    </p>
                  </Row>
                ),
            )}
          </ul>
        </Block>

        <Block id="r-volunteer" title="Volunteering and leadership">
          <ul>
            {ordered.filter((r) => r.kind !== "work").map((r) => (
              <Row key={r.id} title={r.company} sub={r.role} dates={datesOf(r.start, r.end)}>
                {(r.summary || r.bullets) && (
                  <>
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
                  </>
                )}
              </Row>
            ))}
          </ul>
        </Block>

        <Block id="r-education" title="Education">
          <ul>
            {education.map((e) => (
              <Row key={e.title} title={e.title} sub={e.detail} dates={e.dates}>
                {"coursework" in e && e.coursework && (
                  <dl className="space-y-2">
                    {e.coursework.map((c, i) => (
                      <div key={`${c.area}-${i}`}>
                        <dt className="font-medium text-foreground">{c.area}</dt>
                        <dd>{c.courses}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Row>
            ))}
          </ul>
        </Block>

        <Block id="r-skills" title="Skills">
          <ul className="grid gap-6 sm:grid-cols-3">
            {stack.map((g) => (
              <li key={g.label}>
                <h3 className="font-medium">{g.label}</h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{g.tools.map((t) => t.name).join(", ")}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[36em] text-sm leading-relaxed text-muted-foreground">
            Also: software, AI and UI/UX testing, instructional design, data analysis and visualisation, SQL,
            team leadership, public speaking and cybersecurity fundamentals.
          </p>
        </Block>

        <Block id="r-opensource" title="Open source">
          <ul>
            {openSource.map((item) => (
              <Row key={item.href} title={item.repo} sub={item.detail}>
                <p className="mt-2">
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-medium">
                    View the pull request
                  </a>
                </p>
              </Row>
            ))}
          </ul>
        </Block>

        <Block id="r-certs" title="Certifications">
          <ul>
            {certifications.map((c) => (
              <Row key={c.issuer} title={c.issuer} sub={c.items.join(", ")} dates={c.year} />
            ))}
          </ul>
        </Block>

        <Block id="r-languages" title="Languages">
          <p className="text-sm leading-relaxed text-muted-foreground">{languages}</p>
        </Block>
      </div>
    </main>
  )
}
