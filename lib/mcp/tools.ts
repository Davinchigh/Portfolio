/**
 * The six read-only tools the MCP server advertises. Each one reads from site content
 * or from Recall, and returns JSON an agent can quote with a source link.
 */

import { certifications, degree, person, roles, socials, work } from "@/content"
import { search } from "@/lib/recall/search"
import { ToolError, type Args, type Context, type Json, type Tool } from "./types"

/** Turns a site path into an absolute URL. External links are left alone. */
const abs = (origin: string, href: string) => (href.startsWith("http") ? href : `${origin}${href}`)

/**
 * Reads a required string argument, trims it, and caps its length.
 * Throws ToolError so the protocol can return a readable tool error.
 */
const text = (value: unknown, name: string, max = 300): string => {
  if (typeof value !== "string" || !value.trim()) throw new ToolError(`"${name}" must be a non-empty string.`)
  return value.trim().slice(0, max)
}

/** Tools in the order tools/list returns them. Tests and the MCP project page use this same list. */
export const TOOLS: Tool[] = [
  {
    name: "search_portfolio",
    title: "Search the portfolio",
    description:
      "Search everything on Benedict's portfolio (projects, roles, certificates, tools, education) and get the passages that answer a question, each with a link to its source. Use this first for any question about him.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "A question or keywords, e.g. 'has he led a team?' or 'FastAPI projects'." },
        limit: { type: "integer", minimum: 1, maximum: 8, description: "How many passages to return (default 4)." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    run: (args, { index, origin }) => {
      const query = text(args.query, "query")
      const limit = typeof args.limit === "number" ? Math.min(8, Math.max(1, Math.floor(args.limit))) : 4
      const hits = search(index, query, limit)
      return {
        query,
        results: hits.map((h) => ({
          title: h.doc.title,
          kind: h.doc.kind,
          passage: h.snippet,
          full_text: h.doc.text,
          url: abs(origin, h.doc.href),
        })),
      }
    },
  },
  {
    name: "list_projects",
    title: "List projects",
    description:
      "List every project on the portfolio with its slug, a one-line summary and its tags. Use a slug with get_project for the full write-up.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ({
      projects: work.map((w) => ({ slug: w.slug, title: w.title, kind: w.org, summary: w.hook, tags: w.tags })),
    }),
  },
  {
    name: "get_project",
    title: "Get a project",
    description:
      "The full write-up of one project: the problem, what Benedict did, the result, the tools used and links to try it or read the code.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", description: "The project's slug from list_projects, e.g. 'cravebox'." } },
      required: ["slug"],
      additionalProperties: false,
    },
    run: (args, { origin }) => {
      const slug = text(args.slug, "slug", 80).toLowerCase()
      const w = work.find((p) => p.slug === slug)
      if (!w) throw new ToolError(`No project "${slug}". Call list_projects for the slugs.`)
      return {
        slug: w.slug,
        title: w.title,
        kind: w.org,
        summary: w.hook,
        problem: w.problem,
        what_he_did: w.role,
        result: w.outcome,
        tags: w.tags,
        links: w.links.map((l) => ({ label: l.label, url: abs(origin, l.href) })),
        page: `${origin}/projects#${w.slug}`,
      }
    },
  },
  {
    name: "get_experience",
    title: "Get experience and education",
    description: "Benedict's roles (work, volunteering, leadership), newest first, and his degree.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ({
      education: degree,
      roles: roles.map((r) => ({
        company: r.company,
        role: r.role,
        kind: r.kind,
        start: r.start ?? null,
        end: r.end ?? null,
        summary: r.summary ?? null,
        highlights: r.bullets ?? [],
      })),
    }),
  },
  {
    name: "get_certifications",
    title: "Get certifications",
    description: "Benedict's certificates by issuer, with links to verify them where the issuer allows.",
    inputSchema: {
      type: "object",
      properties: {
        group: { type: "string", enum: ["professional", "other", "all"], description: "Which certificates (default all)." },
      },
      additionalProperties: false,
    },
    run: (args, { origin }) => {
      const group = args.group === "professional" || args.group === "other" ? args.group : "all"
      return {
        certifications: certifications
          .filter((c) => group === "all" || c.group === group)
          .map((c) => ({
            issuer: c.issuer,
            year: c.year,
            group: c.group,
            items: c.items,
            verify: c.doc?.verify ?? null,
            pdf: c.doc?.pdf ? abs(origin, c.doc.pdf) : null,
          })),
      }
    },
  },
  {
    name: "get_contact",
    title: "Get contact details",
    description: "How to reach Benedict, whether he is available, and where to download his CV.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: (_args, { origin }) => ({
      name: person.fullName,
      role: person.role,
      location: person.location,
      availability: person.status,
      email: person.email,
      cv: abs(origin, person.cv),
      links: socials.map((s) => ({ label: s.label, url: s.href })),
    }),
  },
]

/** Re-export so callers that only need the argument types can stay on this module. */
export type { Args, Context, Json }
