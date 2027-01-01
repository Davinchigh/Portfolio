/**
 * Shared shapes for the portfolio MCP server: JSON values, JSON-RPC messages,
 * and the context a tool receives when it runs.
 */

import type { Index } from "@/lib/recall/search"

/** Any JSON value a tool may return. */
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }

/** Arguments object from a tools/call request. */
export type Args = Record<string, unknown>

/** One JSON-RPC 2.0 request. A missing id means the message is a notification. */
export type JsonRpcRequest = {
  jsonrpc: "2.0"
  id?: string | number | null
  method: string
  params?: Record<string, unknown>
}

/** One JSON-RPC 2.0 reply. Either result or error is set, never both. */
export type JsonRpcResponse = {
  jsonrpc: "2.0"
  id: string | number | null
  result?: unknown
  error?: { code: number; message: string }
}

/** What a tool can see while it runs: the site origin for absolute links, and the Recall index. */
export type Context = { origin: string; index: Index }

/** A read-only MCP tool: its public schema plus the function that answers a call. */
export type Tool = {
  name: string
  title: string
  description: string
  inputSchema: {
    type: "object"
    properties: Record<string, Json>
    required?: string[]
    additionalProperties: false
  }
  run: (args: Args, ctx: Context) => Json
}

/** Thrown by a tool when the caller sent bad arguments. The protocol turns this into a tool error, not a crash. */
export class ToolError extends Error {}
