/**
 * Side projects listed under "Things I started" on the home page and the projects page.
 */

export const ventures = [
  {
    title: "AI tutoring apps",
    summary: "Three personal learning apps I built for a friend with Claude Code. Try them yourself in the builds section.",
    status: "built",
    tags: ["Claude API", "Claude Code"],
    href: "/#builds",
  },
  {
    title: "ZERO, an original card game",
    summary: "Twelve laws, influence tokens and six special cards. Designed and branded by me, heading to print.",
    status: "in progress",
    tags: ["Game design", "Branding", "Claude Code"],
    href: "/projects/zero",
  },
  {
    title: "Lizab House of Fashion",
    summary: "The brand, flyer and a Three.js website for my mom's fashion house, where a silk scarf carries you through the collection.",
    status: "in progress",
    tags: ["Branding", "Three.js", "Next.js"],
    href: "https://lizab-house-of-fashion.vercel.app",
  },
] as const
