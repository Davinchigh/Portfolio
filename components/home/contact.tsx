"use client"

/**
 * Home page contact section: email, copy button, CV download and social links.
 */

import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { HandNote } from "@/components/site/hand-note"
import { person, socials } from "@/content"
import { useVisitor } from "@/components/visitor"

/** Contact section at the bottom of the home page. */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const { mode, company } = useVisitor()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap scroll-mt-20">
      <div className="border-t py-24 sm:py-32">
      <p className="eyebrow">{mode === "recruiter" ? "Your move" : "Say hello"}</p>
      <h2 id="contact-title" className="mt-4 max-w-4xl text-4xl leading-[1.02] sm:text-7xl">
        You&apos;ve seen my journey. I&apos;d like to be part of yours.
      </h2>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        {mode === "recruiter"
          ? `Open to full time roles and freelance projects, remote or in Accra, and I can start right away.${company ? ` I'd love to hear what ${company} is building.` : ""}`
          : "A question about AI, a project you're stuck on, or just to say hi. I read everything and reply within a day or two."}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={`mailto:${person.email}`} className="pill-button">
          Email me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={copy} className="ghost-button">
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy email"}
        </button>
        <a href={person.cv} download className="ghost-button">
          Download CV
        </a>
        <span className="sr-only" role="status">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
      <p className="mt-4 break-all text-sm text-muted-foreground">{person.email}</p>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1 text-sm">
            {s.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
        <HandNote arrow="left" className="-rotate-2 text-xl">
          Say hi, I don&apos;t bite
        </HandNote>
      </div>
      </div>
    </section>
  )
}
