/**
 * Tools grouped for the home page stack section and the resume skills list.
 * The icon key must match a name in components/site/tool-icon.tsx.
 */

export type Tool = { name: string; icon: string }
export const stack: { label: string; tools: Tool[] }[] = [
  {
    label: "Languages and frontend",
    tools: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Java", icon: "java" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Three.js", icon: "threejs" },
      { name: "React Three Fiber", icon: "r3f" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    label: "Backend and data",
    tools: [
      { name: "Node.js", icon: "nodejs" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "SQLAlchemy", icon: "sqlalchemy" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Prisma", icon: "prisma" },
      { name: "Supabase", icon: "supabase" },
      { name: "Convex", icon: "convex" },
      { name: "Clerk", icon: "clerk" },
      { name: "Neon", icon: "neon" },
      { name: "Zod", icon: "zod" },
    ],
  },
  {
    label: "Testing and shipping",
    tools: [
      { name: "pytest", icon: "pytest" },
      { name: "Vitest", icon: "vitest" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Docker", icon: "docker" },
      { name: "Sentry", icon: "sentry" },
      { name: "Vercel", icon: "vercel" },
      { name: "Netlify", icon: "netlify" },
      { name: "Railway", icon: "railway" },
    ],
  },
  {
    label: "AI and automation",
    tools: [
      { name: "Claude", icon: "claude" },
      { name: "Claude Code", icon: "claudecode" },
      { name: "Anthropic API", icon: "anthropic" },
      { name: "MCP", icon: "mcp" },
      { name: "ChatGPT", icon: "openai" },
      { name: "Codex", icon: "codex" },
      { name: "Gemini", icon: "gemini" },
      { name: "n8n", icon: "n8n" },
      { name: "LiveKit", icon: "livekit" },
      { name: "v0", icon: "v0" },
      { name: "GitHub Copilot", icon: "copilot" },
      { name: "Perplexity", icon: "perplexity" },
    ],
  },
  {
    label: "SAP, learning and design",
    tools: [
      { name: "SAP S/4HANA Cloud", icon: "sap" },
      { name: "Articulate Rise 360", icon: "rise" },
      { name: "Figma", icon: "figma" },
      { name: "Excel", icon: "excel" },
      { name: "Odoo", icon: "odoo" },
    ],
  },
]
