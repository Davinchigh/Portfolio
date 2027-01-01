/**
 * Scroll progress for kinetic text: writes --p on an element as it travels through the viewport.
 * Off with reduced motion, which stays at the end state.
 */

"use client"

import { useEffect, useRef } from "react"

/** True when the visitor asked for less motion. */
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Writes how far an element has travelled through the viewport to `--p` on it:
 * 0 as its top enters from below, 1 as its bottom leaves at the top.
 * Only runs while the element is near the screen. Off with reduced motion (stays at the end state).
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced()) {
      el.style.setProperty("--p", "1")
      return
    }
    let frame = 0
    let active = false
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const total = r.height + window.innerHeight
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / total))
      el.style.setProperty("--p", p.toFixed(4))
    }
    const onScroll = () => {
      if (active && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting
      if (active) update()
    }, { rootMargin: "20% 0px" })
    io.observe(el)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    update()
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])
  return ref
}
