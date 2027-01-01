"use client"

/**
 * Site navbar: wordmark, page links, view switch on the home page, theme toggle and the mobile menu.
 */

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { useVisitor } from "@/components/visitor"
import { Wordmark } from "@/components/site/logo"

/** Switch between the recruiter view and the story view. Home page only. */
function ViewSwitch({ className = "" }: { className?: string }) {
  const { mode, setMode } = useVisitor()
  const views = [
    { mode: "recruiter" as const, label: "Hiring" },
    { mode: "explorer" as const, label: "Exploring" },
  ]
  return (
    <div role="group" aria-label="View the site as" className={`relative grid grid-cols-2 rounded-full border bg-card p-0.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`seg-pill inset-y-0.5 left-0.5 w-[calc(50%-2px)] ${mode === "explorer" ? "translate-x-full" : ""} ${mode === "unknown" ? "scale-75 opacity-0" : ""}`}
      />
      {views.map((v) => {
        const on = mode === v.mode
        return (
          <button
            key={v.mode}
            type="button"
            aria-pressed={on}
            onClick={() => setMode(v.mode)}
            className={`relative z-10 min-h-9 rounded-full px-3.5 text-xs font-medium transition-colors duration-300 ${
              on ? "text-background" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {v.label}
          </button>
        )
      })}
    </div>
  )
}

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
]

/** Site navbar. */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)
  const glass = useRef<HTMLDivElement>(null)
  // A soft highlight follows the pointer across the glass.
  const glow = (e: React.PointerEvent) => {
    const el = glass.current
    if (!el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--gx", `${e.clientX - r.left}px`)
    el.style.setProperty("--gy", `${e.clientY - r.top}px`)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Real refraction (an SVG displacement map as a backdrop filter) only works in Chromium; elsewhere the glass stays a plain blur.
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands ?? []
    if (brands.some((b) => /Chromium/.test(b.brand)) && !window.matchMedia("(prefers-reduced-transparency: reduce)").matches) {
      glass.current?.classList.add("is-refracting")
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        ref={glass}
        onPointerMove={glow}
        data-scrolled={scrolled || open ? "" : undefined}
        className="glass-nav pointer-events-auto mx-auto max-w-5xl rounded-[22px]"
      >
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="liquid-glass" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <span className="glass-fluid" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      <nav className="flex h-14 items-center justify-between pl-3 pr-2 sm:pl-4" aria-label="Main">
        <Link href="/" className="logo-link inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-bold tracking-tight" aria-label="Bfb, Benedict Frimpong Boateng, home">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = l.href === pathname
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link inline-flex min-h-11 items-center rounded-full px-3 text-sm transition-colors duration-200 ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            )
          })}
          <span className="mx-2 h-5 w-px bg-border" aria-hidden="true" />
          {pathname === "/" && <ViewSwitch className="mr-1" />}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-accent"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className="fold md:hidden" data-open={open ? "" : undefined} inert={!open}>
        <div>
          <div className="border-t border-foreground/10">
            {pathname === "/" && (
              <div className="flex items-center justify-between px-4 pt-4">
                <span className="text-sm text-muted-foreground">View the site as</span>
                <ViewSwitch />
              </div>
            )}
            <ul className="px-4 py-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg transition-colors hover:text-route">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </div>
    </header>
  )
}
