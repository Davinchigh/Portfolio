"use client"

/**
 * Scrolls to the top on route change, unless the URL has a hash.
 */

import { useEffect } from "react"
import { usePathname } from "next/navigation"

/** Resets scroll on navigation when there is no hash. */
export default function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  return null
}
