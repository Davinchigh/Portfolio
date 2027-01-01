/**
 * A Model Context Protocol (MCP) server for this portfolio. Any MCP client (Claude Desktop, Claude Code,
 * the MCP Inspector, an agent) can connect to /api/mcp and use these tools to answer questions about
 * Benedict from the site's own data. Stateless JSON-RPC 2.0 over Streamable HTTP; read-only.
 *
 * Protocol handling lives here. The tools themselves live in tools.ts.
 */

import { corpus } from "@/lib/recall/corpus"
import { buildIndex, type Index } from "@/lib/recall/search"
import { TOOLS } from "./tools"
import { ToolError, type Args, type JsonRpcRequest, type JsonRpcResponse } from "./types"

export { TOOLS } from "./tools"
export type { JsonRpcRequest, JsonRpcResponse } from "./types"

/** Name and version sent in initialize and in the GET description of /api/mcp. */
export const SERVER_INFO = { name: "bfb-portfolio", title: "Benedict Frimpong Boateng's portfolio", version: "1.0.0" }

/** Protocol versions this server will speak, newest first. An unknown request falls back to the first. */
export const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"]

let cachedIndex: Index | null = null

/** Builds the Recall index once per process. The corpus is static for a given deploy. */
const getIndex = () => (cachedIndex ??= buildIndex(corpus()))

/** Successful JSON-RPC reply. */
const ok = (id: JsonRpcResponse["id"], result: unknown): JsonRpcResponse => ({ jsonrpc: "2.0", id, result })

/** Failed JSON-RPC reply. */
const fail = (id: JsonRpcResponse["id"], code: number, message: string): JsonRpcResponse => ({
  jsonrpc: "2.0",
  id,
  error: { code, message },
})

/**
 * Handles one JSON-RPC message. Returns null for notifications, which get no reply.
 * The HTTP route is responsible for batches, body size and CORS.
 */
export function handle(message: unknown, origin: string): JsonRpcResponse | null {
  if (!message || typeof message !== "object" || Array.isArray(message)) return fail(null, -32600, "Invalid request")
  const req = message as Partial<JsonRpcRequest>
  const isNotification = !("id" in req)
  const id = (req.id ?? null) as JsonRpcResponse["id"]
  if (req.jsonrpc !== "2.0" || typeof req.method !== "string") return isNotification ? null : fail(id, -32600, "Invalid request")
  if (isNotification) return null

  switch (req.method) {
    case "initialize": {
      const asked = typeof req.params?.protocolVersion === "string" ? req.params.protocolVersion : ""
      return ok(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions:
          "Tools for answering questions about Benedict Frimpong Boateng, a software developer and AI engineer in Accra. Start with search_portfolio; use get_project for detail. Everything comes from his portfolio site, with source links.",
      })
    }
    case "ping":
      return ok(id, {})
    case "tools/list":
      return ok(id, { tools: TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema })) })
    case "tools/call": {
      const name = req.params?.name
      const tool = TOOLS.find((t) => t.name === name)
      if (!tool) return fail(id, -32602, `Unknown tool: ${String(name)}`)
      const args = (req.params?.arguments ?? {}) as Args
      if (typeof args !== "object" || Array.isArray(args)) return fail(id, -32602, "Arguments must be an object")
      try {
        const data = tool.run(args, { origin, index: getIndex() })
        return ok(id, { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false })
      } catch (e) {
        if (e instanceof ToolError) return ok(id, { content: [{ type: "text", text: e.message }], isError: true })
        return fail(id, -32603, "Internal error")
      }
    }
    default:
      return fail(id, -32601, `Method not found: ${req.method}`)
  }
}
