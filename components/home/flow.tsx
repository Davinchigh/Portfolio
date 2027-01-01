"use client"

/**
 * Orders the home page sections. Recruiters see proof first; everyone else sees the story first.
 */

import { Fragment } from "react"
import { useVisitor } from "@/components/visitor"

type Key = "stats" | "experience" | "lessons" | "work" | "ventures" | "builds" | "designs" | "stack" | "certifications" | "now"

/** Recruiters get proof first. Everyone else gets the story first. */
const ORDER: Record<"recruiter" | "explorer", Key[]> = {
  recruiter: ["stats", "work", "builds", "experience", "stack", "certifications", "designs", "ventures", "now"],
  explorer: ["experience", "lessons", "work", "builds", "ventures", "designs", "stats", "stack", "certifications", "now"],
}

/** Renders home page sections in recruiter or explorer order. */
export function Flow({ sections }: { sections: Record<Key, React.ReactNode> }) {
  const { mode } = useVisitor()
  const order = ORDER[mode === "recruiter" ? "recruiter" : "explorer"]
  return (
    <>
      {order.map((k) => (
        <Fragment key={k}>{sections[k]}</Fragment>
      ))}
    </>
  )
}
