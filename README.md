# Benedict Frimpong Boateng: portfolio

**Live:** https://benedict-frimpong-boateng.vercel.app

![Home page in dark mode: a greeting, two ways to explore the site, and a stack of project screens](docs/screenshot.webp)

My portfolio, built with Next.js, React, TypeScript and Tailwind CSS. Besides the pages, it contains three small systems with their own tests:

| What | Code | Try it |
|---|---|---|
| **Flowline**: a workflow engine with parallel steps, retries and a naive Bayes classifier | [`lib/flowline`](lib/flowline) | [/projects/flowline](https://benedict-frimpong-boateng.vercel.app/projects/flowline) |
| **Recall**: BM25 search over the site, with an evaluation set | [`lib/recall`](lib/recall) | [/projects/recall](https://benedict-frimpong-boateng.vercel.app/projects/recall) |
| **MCP server**: the Model Context Protocol written without an SDK, with six read-only tools | [`lib/mcp`](lib/mcp) | [/projects/mcp](https://benedict-frimpong-boateng.vercel.app/projects/mcp) |

Most of the site's text lives in [`lib/site.ts`](lib/site.ts).

## Run it

Needs Node.js and pnpm (the version is set in `package.json`).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # Flowline, Recall and MCP tests
pnpm lint         # type check
pnpm build
```

`pnpm build:demos` rebuilds the compiled course demo from `builds-src/`.

## Privacy

The home page globe uses the approximate city that the host derives from a visitor's connection. It is not stored. See the [privacy page](https://benedict-frimpong-boateng.vercel.app/privacy).

---

Built by [Benedict Frimpong Boateng](https://benedict-frimpong-boateng.vercel.app), with AI coding assistants (Claude Code) helping with parts of the implementation and review. Design decisions, testing and verification are mine.
