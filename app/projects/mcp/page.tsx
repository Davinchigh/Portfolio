/**
 * MCP project page: how to connect, a live console, and the six tools.
 */

import type { Metadata } from "next"
import { Notes, ProjectPage } from "@/components/projects/project-page"
import { McpDemo } from "@/components/projects/mcp-demo"
import { TOOLS } from "@/lib/mcp/server"

export const metadata: Metadata = {
  title: "An MCP server for this portfolio | Benedict Frimpong Boateng",
  description: "Connect Claude or any MCP client to this site and ask it about my work. Six read-only tools over the site's own data, live at /api/mcp.",
}

/** MCP project page. */
export default function McpPage() {
  return (
    <ProjectPage
      eyebrow="Project, AI agents and MCP"
      title="BFB MCP server"
      intro="This portfolio is also an MCP server. Connect Claude, or any agent that speaks the Model Context Protocol, and it can search my work, open a project, read my experience and certificates, and find how to reach me. Everything comes from this site, with links back to the source."
      code="https://github.com/Davinchigh/Portfolio/tree/main/lib/mcp"
    >
      <section className="mt-12" aria-label="Connect and try it">
        <McpDemo />
      </section>

      <section className="mt-20" aria-labelledby="tools-title">
        <p className="eyebrow">What an agent can do with it</p>
        <h2 id="tools-title" className="mt-3 text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
          Six tools
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.name} className="rounded-2xl border bg-card p-5">
              <p className="font-mono text-sm text-route">{t.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
              {Object.keys(t.inputSchema.properties).length > 0 && (
                <p className="meta mt-3">Takes: {Object.keys(t.inputSchema.properties).join(", ")}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Notes
        items={[
          {
            title: "The protocol, by hand",
            body: "Stateless JSON-RPC 2.0 over streamable HTTP, with version negotiation, notifications and batches. No SDK: about 200 lines, so every part of the protocol is visible.",
          },
          {
            title: "Retrieval it can trust",
            body: "The search_portfolio tool runs Recall, the BM25 engine with its own evaluation set, so an agent gets real passages with sources instead of a guess.",
          },
          {
            title: "Safe to leave open",
            body: "Read-only and public data only: no keys, nothing stored or logged, a 64 kb request limit, and tool errors that tell the agent what to do next.",
          },
        ]}
      />
    </ProjectPage>
  )
}
