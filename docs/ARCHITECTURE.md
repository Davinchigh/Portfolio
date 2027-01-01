# Architecture

This site is a Next.js portfolio. The pages, the live demos, the search engine and the MCP server all read from the same content. Changing a project write-up in one place updates the home page, the projects page, search, and the MCP tools together.

The goal of this layout is that a reader can open one folder and know what it owns. A change to copy should not require opening a component. A change to search ranking should not require opening a page.

## How a request moves

1. A visitor hits a route in `app/`.
2. The page imports UI from `components/` and facts from `content/`.
3. Interactive demos call into `lib/` (Flowline, Recall, COVID back-test).
4. The MCP route at `/api/mcp` hands JSON-RPC to `lib/mcp`, which reads `content/` and Recall.
5. The guide on every page runs Recall in the browser against the same corpus.

Nothing in `content/` imports from `components/` or `app/`. Search and MCP may import content. Components may import content and lib. Pages compose components. That one-way rule is what keeps a copy edit from breaking a demo, and a demo edit from rewriting the resume.

## Layers

### `content/`: what the site says

Owns every fact a visitor can read: name, roles, projects, certificates, stack, lessons, company names for tailored links, and the ZERO game write-up.

Each file is one topic. `content/index.ts` re-exports them so a page can import `{ work, person }` without knowing the split. Edit the topic file, not the component that displays it.

Why it is separate: the old `lib/site.ts` mixed identity, jobs, projects, certificates and recruiter copy in one 700-line file. A typo in a certificate could sit next to a project link, and search, MCP and the resume all imported that same blob.

### `app/`: pages and HTTP routes

Owns URLs, metadata, and the order of sections on each page. A page should read like a table of contents: which components appear, and which content they show.

`app/api/mcp` is the public MCP endpoint. `app/api/here` returns a coarse visitor city for the globe. Neither stores anything.

Why pages stay thin: if a page also holds chart math or search ranking, a layout tweak and a scoring tweak land in the same file.

### `components/`: what the visitor sees

Owns React UI.

- `components/layout/`: chrome that wraps every page (navbar, footer, theme).
- `components/visitor.tsx`: who is reading (recruiter or explorer) and the tailored company name. This is React state, so it lives with components, not in `lib/`.
- `components/home/`: sections of the home page. Larger sections that used to be one file (experience list and timeline, globe math and copy, the four "more" sections) are split so one view can change without opening the other.
- `components/projects/`: live demos and the shared project page frame.
- `components/site/`: small pieces reused across pages (section frame, motion, logo, guide).

Why: a component renders. It does not own the words, and it does not own the search index.

### `lib/`: engines and helpers

Owns code that is not a page and not copy.

- `lib/recall/`: BM25 search. `text.ts` stems and expands queries. `search.ts` builds the index and ranks. `corpus.ts` turns `content/` into passages. `eval.ts` scores the ranking against a fixed question set.
- `lib/mcp/`: the Model Context Protocol server, written without an SDK. `types.ts` holds JSON-RPC shapes. `tools.ts` holds the six read-only tools. `server.ts` handles initialize, ping, tools/list and tools/call.
- `lib/flowline/`: the workflow engine, classifier, extractors, demo data, and the two workflows (`support-triage.ts` and `invoice-intake.ts`).
- `lib/covid/`: weekly case data and the back-test helpers used by the COVID-19 page.
- `lib/logo-paths.ts`: SVG outlines for the mark and signature.

Why search and MCP stay in `lib/`: they are libraries with tests. The UI and the HTTP route are callers.

### `tests/`

Owns checks that the claims on the site stay true: search scores, Flowline behaviour, MCP protocol, COVID metrics, and that every image path in content exists on disk.

### `builds-src/` and `public/`

`builds-src/` is the source for the compiled course demos under `public/builds/`. Those demos are standalone pages, not part of the Next.js component tree. `public/` holds images, the CV, certificates and the compiled demos.

### `docs/`

Owns this architecture note and the README screenshot. It is not imported by the site.

## Where to edit

| If you want to change | Open |
|---|---|
| A project write-up, role, or certificate | `content/` |
| How a section looks | `components/` |
| Which sections a URL shows | `app/` |
| Search ranking or the corpus | `lib/recall/` |
| An MCP tool or the JSON-RPC handler | `lib/mcp/` |
| A Flowline step | `lib/flowline/` |

## What this restructure does not change

Routes, copy, images, demo behaviour, MCP responses and search scores stay the same. The live site should look and read as it did before. The difference is where each piece lives, and that each file says what it is for.
