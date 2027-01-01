/**
 * Company mark for a role: the logo when one exists, otherwise the first letters of the name.
 * A live dot marks a role that is still current.
 */

/** Logo or initials in a rounded square, with an optional current-role dot. */
export function Initials({ company, current, logo }: { company: string; current?: boolean; logo?: string }) {
  const text = company
    .replace(/\(.*\)/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
  return (
    <span
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold text-muted-foreground transition-transform duration-200 group-hover:scale-110 group-hover:border-route/60 motion-reduce:transform-none ${
        logo ? "bg-white" : "bg-card"
      }`}
    >
      {logo ? <img src={logo} alt="" aria-hidden="true" className="h-full w-full rounded-[11px] object-contain" /> : text}
      {current && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-live ring-2 ring-background" />}
    </span>
  )
}
