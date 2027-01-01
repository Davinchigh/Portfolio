/**
 * One ZERO playing card: the face, the name and the effect line. Used for specials and wilds.
 */

import type { ZeroCard } from "@/content"

/** One ZERO card face and its effect. */
export function Card({ card, size = "md" }: { card: ZeroCard; size?: "md" | "sm" }) {
  return (
    <figure className={`zcard zcard-${card.tone} ${size === "sm" ? "zcard-sm" : ""}`}>
      <div className="zcard-face" aria-hidden="true">
        <span className="zcard-corner tl">{card.symbol}</span>
        <span className="zcard-symbol">{card.symbol}</span>
        <span className="zcard-label">{card.name}</span>
        <span className="zcard-corner br">{card.symbol}</span>
        <span className="zcard-band">ZERO · Ω</span>
      </div>
      <figcaption>
        <span className="zcard-name">{card.name}</span>
        <span className="zcard-effect">{card.effect}</span>
      </figcaption>
    </figure>
  )
}

