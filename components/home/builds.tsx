"use client"

/**
 * Home page builds: three learning apps a visitor can open, optionally with a name.
 */

import { useId, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { HandNote } from "@/components/site/hand-note"
import { Tilt } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { builds } from "@/content"

/** Letters, spaces, dots and hyphens only, same rule the apps use. */
const clean = (v: string) =>
  v
    .replace(/[^\p{L}\p{M} .-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 30)

/** One build: preview, copy, and an optional name before opening the app. */
function BuildCard({ build, index }: { build: (typeof builds)[number]; index: number }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const id = useId()
  const who = clean(name)
  const href = who ? `${build.href}#name=${encodeURIComponent(who)}` : build.href

  return (
    <Tilt as="li" className="build-card flex flex-col overflow-hidden rounded-2xl border bg-card">
      <div className="border-b bg-muted/40">
        <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <i className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 truncate font-mono text-[10px] text-subtle">{build.href.replace("/builds/", "")}</span>
        </div>
        <div className="build-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/builds/${build.slug}.webp`} alt={`${build.title}, the app's opening screen`} loading="lazy" className="dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/builds/${build.slug}-dark.webp`} alt={`${build.title}, the app's opening screen`} loading="lazy" className="hidden dark:block" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
      <p className="meta">0{index + 1}</p>
      <h3 className="mt-2 text-xl">{build.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{build.line}</p>
      <p className="meta mt-3 text-[13px] leading-relaxed">{build.detail}</p>

      <div className="mt-auto pt-6">
        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={false}
            className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition-colors hover:border-amber/60 hover:text-amber"
          >
            Try this build
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              window.open(href, "_blank", "noopener")
            }}
            className="swap-in space-y-3"
          >
            <label htmlFor={id} className="block text-sm">
              What should it call you? <span className="text-muted-foreground">(optional)</span>
            </label>
            <input
              id={id}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              autoComplete="given-name"
              maxLength={30}
              placeholder="Your first name"
              className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber"
            />
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-foreground px-5 text-sm font-medium text-background"
              >
                Open it{who ? ` for ${who}` : ""} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button type="button" onClick={() => setOpen(false)} className="min-h-11 px-2 text-sm text-muted-foreground hover:text-foreground">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
      </div>
    </Tilt>
  )
}

/** Builds section on the home page. */
export function Builds() {
  return (
    <Section
      id="builds"
      eyebrow="Builds you can try"
      title="Apps I built for a friend, now for you"
      intro="I made these as personal learning apps for one person. These copies greet whoever opens them. Your name never leaves your browser."
      aside={
        <HandNote arrow="none" className="hidden -rotate-3 text-xl sm:inline-flex">
          Go on, open one
        </HandNote>
      }
    >
      <ul className="deal grid gap-5 md:grid-cols-3">
        {builds.map((b, i) => (
          <BuildCard key={b.slug} build={b} index={i} />
        ))}
      </ul>
    </Section>
  )
}
