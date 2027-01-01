/**
 * Selected projects. The home page, the projects page, search, MCP and the resume all read this list.
 * Keep slugs stable: they are used as page anchors and as search document ids.
 */

import { QUESTIONS } from "@/lib/recall/eval"

export type Work = {
  slug: string
  org: string
  title: string
  hook: string
  problem: string
  role: string
  outcome: string
  tags: string[]
  image: string
  /** The app's dark-mode screen, when it has one. Shown in dark mode, with a switch to compare. */
  imageDark?: string
  imageAlt: string
  contain?: boolean
  links: { label: string; href: string }[]
}

export const work: Work[] = [
  {
    slug: "cravebox",
    org: "Client project, bakery ordering site",
    title: "CraveBox",
    hook: "An ordering site for an Accra bakery, where you design your cake in live 3D before you pay for it.",
    problem: "A custom cake is hard to describe in a message. Size, tiers, colour and price take rounds of back and forth before anyone starts baking, and big orders need their own pricing.",
    role: "Built it end to end in Next.js and Postgres: a menu with options, basket and checkout with delivery zones and time slots, a cake builder in React Three Fiber with tiers, finishes, toppings and a cut-a-slice view, and a staff order book with email, WhatsApp and SMS replies.",
    outcome: "Live for the bakery. Every price, option and discount is recalculated on the server, payments are wired to Paystack for MoMo, cards and bank transfer, orders of GHS 1,000 or more get 5% off and GHS 5,000 or more get 10% off, and an optional AI assistant, first built on the Claude API and now on Gemini, answers only from the menu.",
    tags: ["Next.js", "React Three Fiber", "Postgres", "Paystack", "Gemini API", "Netlify"],
    image: "/images/cravebox.webp",
    imageDark: "/images/cravebox-dark.webp",
    imageAlt: "CraveBox cake builder: a two-tier white cake with pearl borders and berries in a 3D view, beside controls for shape, tiers, width and height",
    links: [{ label: "Visit the bakery", href: "https://cravebox-k.netlify.app" }],
  },
  {
    slug: "lendloop",
    org: "Personal project, neighborhood lending",
    title: "LendLoop",
    hook: "A neighborhood board where people list tools, borrow them for a set of dates, and follow each loan until it comes back.",
    problem: "A drill or a ladder often sits unused next door, but a group chat hides what is free, who already asked, and whether the tool has come home.",
    role: "Built it with Next.js, TypeScript, Clerk and Convex. Neighbors list tools, request a date range and track the loan. Visitors can see what is available, and the public query never returns who owns a tool. Convex calls self-hosted n8n through HMAC signed, idempotent webhooks, with an error workflow if a run fails.",
    outcome: "The loan stays the source of truth even if a notification fails. Vitest covers the access rules, webhook signatures, idempotency and loan states. There is no public deployment yet, so the code is the way in.",
    tags: ["Next.js", "TypeScript", "Clerk", "Convex", "n8n", "Docker Compose", "Vitest"],
    image: "/images/lendloop.webp",
    imageDark: "/images/lendloop-dark.webp",
    imageAlt: "LendLoop public board: the line Borrow what you need, Lend what you don't, beside photos of a cordless drill, camp stove and stand mixer, with available tools listed below and no owner names shown",
    links: [{ label: "Code", href: "https://github.com/Davinchigh/lendloop" }],
  },
  {
    slug: "shoptally",
    org: "Personal project, full stack",
    title: "ShopTally",
    hook: "A till that sends MoMo payment prompts, and reconciliation for small shops.",
    problem: "A shop can take dozens of MoMo payments a day, and owners check them against their sales by hand, so short payments and forgotten sales slip through.",
    role: "Built a React and TypeScript app on a FastAPI REST API (Postgres on the live demo, MySQL in Docker and CI): sales that can never oversell, MoMo prompts at the till through Paystack (test mode) that record a sale only once the money is confirmed, and a matcher that pairs every statement payment with a sale.",
    outcome: "Flags missing, short, duplicate and unexplained payments in plain language. 102 backend tests, run in GitHub Actions against a real MySQL service, and crashes are reported to Sentry with customers' phone numbers masked.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "MySQL", "Paystack", "CI"],
    image: "/images/shoptally-live.jpg",
    imageAlt: "ShopTally sign-in page with illustrated shop products and a button to walk into the demo shop",
    links: [{ label: "Try the demo shop", href: "https://shop-tally-v2.vercel.app" }, { label: "Code", href: "https://github.com/Davinchigh/ShopTallyV2" }],
  },
  {
    slug: "opspilot",
    org: "Personal project, AI operations",
    title: "OpsPilot",
    hook: "An AI operations desk for small businesses: it sorts messages, drafts replies and waits for a person to approve.",
    problem: "Small businesses answer the same customer questions all day, and an unchecked AI reply can invent a price or miss an allergy warning.",
    role: "Built a Python pipeline that triages each message, finds the facts with BM25 search, drafts a reply with its sources and checks it for prompt injection, unsupported prices and sensitive topics. Model output is validated, with one repair attempt and a rules fallback, and phone numbers and emails are masked first. The desk now sits in a matte charcoal dashboard with a left sidebar.",
    outcome: "Nothing is sent without approval. On 22 synthetic test cases, intent accuracy was 0.86 with rules and 0.91 with Gemini, but the model missed some messages that needed a person, so approval stays. Minimum scores are enforced in GitHub Actions. The public demo uses the rules engine only, with no AI model.",
    tags: ["Python", "Gemini API", "BM25", "Guardrails", "Evaluation", "MCP"],
    image: "/images/opspilot.webp",
    imageAlt: "OpsPilot charcoal dashboard with a left sidebar: six waiting messages, a flagged prompt-injection complaint, a holding draft reply, and the decision path on the right",
    links: [
      { label: "Try the demo", href: "https://opspilot-nu.vercel.app" },
      { label: "Code", href: "https://github.com/Davinchigh/opspilot" },
    ],
  },
  {
    slug: "studyflow",
    org: "Personal project, full stack",
    title: "StudyFlow",
    hook: "A study planner that turns deadlines and a class timetable into a week you can actually get through.",
    problem: "A task list shows what is due but not whether the week is manageable, and students lose track of how much work is left against how much they have really done.",
    role: "Built a React app with a lazy-loaded Three.js background on a FastAPI API. It imports .ics timetables, plans study sessions before each test, runs a focus timer and takes plain-language changes such as 'move SQL practice to Monday', with undo.",
    outcome: "Live for testers: every browser gets a private workspace stored as its own Postgres schema on Neon, with optional sign-in through Neon Auth to open a plan on any device. Progress keeps planned effort and recorded focus time apart.",
    tags: ["React", "Three.js", "FastAPI", "Postgres", "Neon Auth", "Docker"],
    image: "/images/studyflow.webp",
    imageAlt: "StudyFlow's Now view: the next class, an overdue statistics problem set with planned and studied time, a 25 minute focus timer, and a summary of overdue, due today and studied this week",
    links: [
      { label: "Open the app", href: "https://studyflow-st.vercel.app" },
      { label: "Code", href: "https://github.com/Davinchigh/studyflow" },
    ],
  },
  {
    slug: "ai-test-case-generator",
    org: "Personal project, AI product",
    title: "AI Test Case Generator",
    hook: "Paste code, a bug report or a requirement and get a structured test plan back.",
    problem: "Writing test plans by hand is slow, so edge cases, security checks and regression tests are the first things to get skipped.",
    role: "Built a Next.js app on the Vercel AI SDK with eight workflows, from 'bug to tests' to code review. Each has its own prompt, and the model's answer must pass a Zod schema before anyone sees it.",
    outcome: "Returns prioritised unit, integration, edge, negative and security cases with test code for Vitest, Jest, pytest, JUnit, Playwright or Cypress, downloadable as a file named for your framework or copied as markdown, with a coverage map that shows which kinds of test are missing and a checklist that tracks which cases you have written. Plans are saved to Postgres through Prisma with sign-in and history, and the export and API code have their own tests.",
    tags: ["Next.js", "Vercel AI SDK", "Zod", "Prisma", "Postgres", "Vitest"],
    image: "/images/ai-test-case-generator.webp",
    imageAlt: "AI Test Case Generator: a discount function pasted in on the left; on the right its finished plan, with a priority bar, a download button for generated.test.ts, tabs for unit, integration, edge, negative and security cases, and the first four unit cases",
    links: [{ label: "Open the app", href: "https://ai-test-case-generator-one.vercel.app" }],
  },
  {
    slug: "flowline",
    org: "Personal project, workflow automation",
    title: "Flowline",
    hook: "A workflow engine you can watch work: it triages a support inbox or an invoice, step by step.",
    problem: "Automations fail quietly. A step times out or a total does not add up, and nobody can say what ran, what was skipped or why.",
    role: "Wrote a dependency-free TypeScript engine: steps declare what they need, independent steps run in parallel, failures retry with backoff and every state change is an event. On top sit a naive Bayes intent classifier, an entity extractor and two full workflows.",
    outcome: "Runs live in your browser with nothing sent to a server. 18 tests cover the engine, the classifier and both workflows, and the classifier labels all 25 held-out demo messages correctly.",
    tags: ["TypeScript", "Workflow automation", "Text classification", "Vitest"],
    image: "/images/flowline.webp",
    imageAlt: "Flowline run view: a support message on the left and eight workflow steps on the right, each marked done with its timing, including a customer lookup that succeeded on its second attempt",
    links: [
      { label: "Try it live", href: "/projects/flowline" },
      { label: "Code", href: "https://github.com/Davinchigh/Portfolio/tree/main/lib/flowline" },
    ],
  },
  {
    slug: "bfb-mcp",
    org: "Personal project, AI agents and MCP",
    title: "BFB MCP Server",
    hook: "This portfolio as an MCP server: connect Claude or any agent and it can search my work, open projects and find how to reach me.",
    problem: "Agents are becoming how people look things up, but a portfolio is a page made for eyes. An assistant asked about a candidate has to scrape and guess.",
    role: "Implemented the Model Context Protocol by hand (stateless JSON-RPC 2.0 over streamable HTTP, version negotiation, notifications, batches) with six read-only tools on top of Recall, the site's own search engine.",
    outcome: "Live at /api/mcp and checked with the official MCP SDK client. Six tests cover the protocol and the tools, and the project page sends real requests so you can watch what an agent sees.",
    tags: ["MCP", "AI agents", "JSON-RPC", "TypeScript", "Next.js"],
    image: "/images/mcp.webp",
    imageDark: "/images/mcp-dark.webp",
    imageAlt: "The MCP server's console: a tools/call request to search_portfolio for 'has he led a team?' beside the JSON-RPC response with the matching passage and its source link",
    links: [
      { label: "Connect and try it", href: "/projects/mcp" },
      { label: "Code", href: "https://github.com/Davinchigh/Portfolio/tree/main/lib/mcp" },
    ],
  },
  {
    slug: "recall",
    org: "Personal project, search and evaluation",
    title: "Recall",
    hook: "Ask this portfolio a question and get the passage that answers it, with its source.",
    problem: "A portfolio makes the reader hunt. A recruiter with one question, such as 'has he led a team?', should not have to scroll for it.",
    role: "Built the retrieval half of a RAG system from scratch: a BM25 index over everything on this site, with stemming, synonyms and title weighting, plus an evaluation set that scores it.",
    outcome: `Answers from this site's own content, in your browser. Its page shows a live score on ${QUESTIONS.length} test questions, recomputed on every build with the misses listed, and 10 tests cover the ranking and the score.`,
    tags: ["TypeScript", "Information retrieval", "BM25", "Evaluation"],
    image: "/images/recall.webp",
    imageAlt: "Recall search page: the question 'has he led a team?' with the matching passage from the CodeRaccoon role highlighted, its source link, and the evaluation scores below",
    links: [
      { label: "Try it live", href: "/projects/recall" },
      { label: "Code", href: "https://github.com/Davinchigh/Portfolio/tree/main/lib/recall" },
    ],
  },
  {
    slug: "class-planner",
    org: "Personal project, rebuilt from college",
    title: "Class Planner",
    hook: "Upload your timetable once, always know where your next class is.",
    problem: "Statistics students juggle timetables in spreadsheets and group chats, and assignments slip through.",
    role: "Designed and built it end to end in React and TypeScript, including a forgiving Excel and CSV importer.",
    outcome: "Live app with a next class countdown ring, the week in numbers, free time between classes, an assignment tracker and a one-click export to Google, Outlook or Apple calendar. Light and dark themes, and 31 tests on the parser, the schedule and the calendar file.",
    tags: ["React", "TypeScript", "Data parsing", "UI design"],
    image: "/images/class-planner.webp",
    imageDark: "/images/class-planner-dark.webp",
    imageAlt: "Class Planner dashboard: four numbers for the week, the next class with a countdown ring, today's classes with a four hour free gap, and assignments grouped by overdue and due this week",
    links: [
      { label: "Try it live", href: "https://class-planner-stats.vercel.app" },
      { label: "Code", href: "https://github.com/Davinchigh/stats-student-dashboard" },
    ],
  },
  {
    slug: "covid-time-series",
    org: "University of Ghana, final year project",
    title: "Forecasting COVID-19 cases in Ghana",
    hook: "A reproducible pipeline that forecasts weekly cases four weeks out.",
    problem: "Noisy, unevenly reported case data made simple trend lines misleading for planning.",
    role: "Data cleaning, EDA, STL decomposition, stationarity tests, then Holt-Winters and autoregressive models in Python.",
    outcome: "28-day forecasts with 95% prediction intervals, checked with rolling-origin cross-validation against a naive baseline. Its page lets you stand in any of 63 past weeks, compare the forecast with what was reported, and run your own back-test.",
    tags: ["Python", "Time series", "Statistics"],
    image: "/images/covid-explorer.webp",
    imageDark: "/images/covid-explorer-dark.webp",
    imageAlt: "Forecast explorer: on 15 May 2022 Holt-Winters pointed to 216 cases over four weeks and Ghana reported 1,321, shown as bars climbing out of the forecast range above a timeline since 2020",
    links: [
      { label: "Explore it live", href: "/projects/covid-19" },
      {
        label: "Code",
        href: "https://github.com/Davinchigh/ghana-covid19-forecasting",
      },
    ],
  },
  {
    slug: "java-inventory",
    org: "College project, rebuilt",
    title: "Java Inventory System",
    hook: "A desktop stock manager for a small shop.",
    problem: "Small shops track stock on paper and only notice shortages when a customer asks.",
    role: "Built in Java and Swing with clear OOP layers: model, service, storage and UI.",
    outcome: "Stock in and out with history, stock bars and status pills, value by category, and a reorder report that works out what to buy and what it costs. Light and dark themes drawn by hand, 12 tests, no dependencies.",
    tags: ["Java", "Swing", "OOP", "Java2D", "Testing"],
    image: "/images/java-inventory.webp",
    imageDark: "/images/java-inventory-dark.webp",
    imageAlt: "Inventory window: summary cards, a stock table with green, amber and red stock bars and status pills, and a side panel with stock value by category and the latest movements",
    links: [{ label: "Code", href: "https://github.com/Davinchigh/java-inventory-system" }],
  },
  {
    slug: "lizab-house-of-fashion",
    org: "Family business, brand and website, in progress",
    title: "Lizab House of Fashion",
    hook: "The brand and a Three.js website for my mom's fashion house, where a silk scarf carries you through the collection.",
    problem: "A tailor's best work lives in photos on a phone. Customers had no way to browse pieces, check stock or book a fitting without calling.",
    role: "Designed the brand and built the site in Next.js with a Three.js silk scarf, a shop with live stock from Supabase, a staff studio, and Esi: an AI sales assistant that answers by chat through n8n and by voice through LiveKit and Gemini Live.",
    outcome: "In progress. Live as a preview with sample pieces while her real photos come in. Every channel shares one back office, so a phone order shows up in the studio straight away.",
    tags: ["Next.js", "Three.js", "Supabase", "n8n", "Voice AI", "Branding"],
    image: "/images/lizab.webp",
    imageAlt: "Lizab House of Fashion home page: a model in a black blazer holding a gold silk scarf in front of the word LIZAB in large gold letters",
    links: [{ label: "Visit the site", href: "https://lizab-house-of-fashion.vercel.app" }],
  },
  {
    slug: "zero",
    org: "Original game, in progress",
    title: "ZERO, The Architect's Edition",
    hook: "A card game where information is a weapon and every favour becomes a debt.",
    problem: "Fast shedding card games reward luck. I wanted one where reading people and planning ahead decide who wins.",
    role: "Designed the rules, the full deck, influence tokens and the brand, then built the game's site with Claude Code.",
    outcome: "12 laws, 6 special cards and 4 wild types, shared with a group of players and now heading to print.",
    tags: ["Game design", "Systems design", "Branding"],
    image: "/images/zero/zero-mark.webp",
    imageAlt: "The ZERO mark: a gold omega on a card inside a ringed dial on a black background",
    links: [{ label: "See the full game", href: "/projects/zero" }],
  },
]
