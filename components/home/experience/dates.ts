/**
 * Date helpers for the experience list and timeline. Roles may omit dates; those
 * still appear in the list and are left off the timeline.
 */

import { roles, type Role } from "@/content"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"]

/** Turns YYYY or YYYY-MM into a short label such as "Nov 2025". */
export function label(value: string) {
  if (value === "present" || /^\d{4}$/.test(value)) return value
  const [y, m] = value.split("-")
  return `${MONTHS[Number(m) - 1]} ${y}`
}

/** Human date range for a role, or an empty string when the role has no dates. */
export function range(r: Role) {
  if (!r.start) return ""
  if (!r.end || r.start === r.end) return label(r.start)
  return `${label(r.start)} to ${label(r.end)}`
}

/** Year as a decimal: 2025-11 becomes 2025.83. Bare years cover the whole year. */
export function decimal(value: string, isEnd = false) {
  if (value === "present") {
    const now = new Date()
    return now.getFullYear() + now.getMonth() / 12
  }
  const [y, m] = value.split("-").map(Number)
  if (!m) return y + (isEnd ? 1 : 0)
  return y + (m - 1 + (isEnd ? 1 : 0)) / 12
}

/** Roles that have both a start and an end, so they can sit on the timeline. */
export const dated = roles.filter((r): r is Role & { start: string; end: string } => Boolean(r.start && r.end))

/** Newest first. Roles without a start sort last. */
export const sorted = [...roles].sort((a, b) => decimal(b.start ?? "0000") - decimal(a.start ?? "0000"))
