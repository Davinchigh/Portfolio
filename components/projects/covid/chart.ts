/**
 * Shared drawing helpers for the COVID-19 explorer charts: pixel width, axis ticks,
 * and the fill used for past weeks so gridlines never show through the bars.
 */

"use client"

import { useEffect, useRef, useState } from "react"
import { covid } from "@/lib/covid/backtest"

/** Models the visitor can pick: Holt-Winters level, autoregression, baseline. */
export const CHOICES = [1, 4, 0]

/** Short names used in the opening sentence. */
export const SUBJECT: Record<number, string> = { 0: "repeating last week", 1: "Holt-Winters", 4: "autoregression" }

/** 15 May 2022: the week before a wave the model did not see coming. */
export const OPENING_FOLD = 5

/** How many past weeks the focus chart shows before the forecast. */
export const LOOKBACK = 16

/** Last fold index. */
export const LAST = covid.folds - 1

/** Solid, so gridlines never show through the bars. */
export const PAST = "color-mix(in srgb, hsl(var(--foreground)) 45%, hsl(var(--background)))"

/** Whole-number case counts, grouped the British way the rest of the page uses. */
export const n = (v: number) => Math.round(v).toLocaleString("en-GB")

/** Draws at the real pixel width, so labels stay the same size on a phone as on a desktop. */
export function useWidth(initial: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** Even, round, whole-number steps from zero: the tightest scale that still covers `max`. */
export function ticks(max: number) {
  const need = Math.max(max, 4)
  const p = 10 ** Math.floor(Math.log10(need / 4))
  const options = [1, 2, 2.5, 5, 10].map((m) => m * p).filter(Number.isInteger).flatMap((step) => [3, 4, 5].map((count) => ({ step, count })))
  const { step, count } = options.filter((o) => o.step * o.count >= need).reduce((a, b) => (b.step * b.count < a.step * a.count ? b : a))
  return Array.from({ length: count + 1 }, (_, i) => i * step)
}
