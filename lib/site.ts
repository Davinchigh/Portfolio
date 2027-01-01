/**
 * Everything the site says, in one place. Edit here, not in the components.
 */

export const person = {
  name: "Benedict Frimpong",
  fullName: "Benedict Frimpong Boateng",
  nickname: "Or just BFB",
  role: "Software developer and AI engineer",
  bio: "I build with Claude, test things properly and ship fast. Before that I was an SAP training consultant and course builder, so I like software that people can actually learn to use.",
  location: "Accra, Ghana",
  timeZone: "Africa/Accra",
  email: "frimpongboatengbenedict@gmail.com",
  status: "Open to full time and freelance work",
  cv: "/Benedict_Frimpong_Boateng_CV.pdf",
  photo: "/images/benedict-frimpong-boateng.jpeg",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/Davinchigh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/benedict-frimpong-boateng-552490249/" },
]

// ---------- Experience ----------

export type Role = {
  id: string
  company: string
  role: string
  start?: string // YYYY or YYYY-MM
  end?: string | "present"
  kind: "work" | "volunteer" | "leadership"
  logo?: string
  summary?: string
  bullets?: string[]
}

export const roles: Role[] = [
  {
    id: "coderaccoon",
    logo: "/logos/coderaccoon.png",
    company: "CodeRaccoon",
    role: "SAP Training Consultant, Team Lead",
    start: "2025-11",
    end: "2026-08",
    kind: "work",
    summary: "National Service placement: built SAP training courses and simulations, beta-tested a learning platform and led the team.",
    bullets: [
      "Beta tested the AMBYLON Craft platform: ran test cases, logged defects, reported usability issues.",
      "Built live SAP Fiori simulations and end to end business process walkthroughs in Assima.",
      "Built Rise 360 courses on Excel (12 modules with narration), mathematics and SAP.",
      "Completed SAP S/4HANA Cloud end to end processes (IEE2E) with Brandenburg University.",
      "Led the team on prompt engineering and ran automated Excel timesheets and status reports.",
    ],
  },
  {
    id: "nextgen",
    logo: "/logos/nextgen.png",
    company: "NextGen Youth Movement Teens Conference",
    role: "Facilitator, AI and Coding Session",
    start: "2026",
    end: "2026",
    kind: "volunteer",
    summary: "Certificate of Appreciation",
  },
  {
    id: "rbf",
    logo: "/logos/rbf.png",
    company: "Raising Beautiful Flowers",
    role: "Liaison",
    start: "2025-01",
    end: "2026-04",
    kind: "leadership",
  },
  {
    id: "it-support",
    company: "Church, family and friends",
    role: "Volunteer IT Support",
    kind: "volunteer",
  },
  {
    id: "nextit",
    logo: "/logos/nextit.png",
    company: "NextIT Consult",
    role: "Database Management Apprentice (Odoo)",
    start: "2025-05",
    end: "2025-08",
    kind: "work",
    bullets: [
      "Helped set up an Odoo point of sale for Ideal Market as the supermarket moved online.",
      "Photographed products and added them to the Odoo inventory.",
      "Helped build business websites with the Odoo suite.",
    ],
  },
  {
    id: "upwork",
    company: "Upwork",
    role: "Freelance Web Developer",
    start: "2023-01",
    end: "2024-08",
    kind: "work",
    bullets: ["Website builds, UI and design work, and beta testing for clients while studying."],
  },
  {
    id: "kng",
    logo: "/logos/kng.png",
    company: "KNG Technologies",
    role: "Java Programming Trainee",
    start: "2023-10",
    end: "2023-11",
    kind: "work",
    bullets: ["Trained in Java with a focus on object oriented programming."],
  },
]

// ---------- Education ----------

export const degree = {
  school: "University of Ghana, Legon",
  detail: "BSc Statistics with Computer Science",
  dates: "2022 – 2027",
  coursework: [
    { area: "Computing", courses: "Programming, Data Structures and Algorithms I and II, Database Fundamentals, Computer Networks." },
    { area: "Also", courses: "Mobile App Development, Human Computer Interaction, Digital and Logic Systems Design." },
    { area: "Statistics", courses: "Data Mining, Regression, Applied Time Series, Bayesian Statistics, Statistical Inference I and II." },
    { area: "Also", courses: "Multivariate Distributions, Design of Experiments, Sampling and Survey Methods, Biostatistics." },
    { area: "Mathematics", courses: "Calculus, Linear Algebra. Languages taught: Python, Java, C++." },
  ],
}

// ---------- Selected work ----------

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
    outcome: "Answers from this site's own content, in your browser. Its page shows a live score on 35 test questions, recomputed on every build with the misses listed, and 10 tests cover the ranking and the score.",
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

// ---------- Builds you can try ----------

/**
 * Personal learning apps first built for one person. These public copies are anonymised:
 * they greet whoever opens them, using a name the visitor types (kept in their browser only).
 */
export const builds = [
  {
    slug: "masterclass",
    title: "AI & Prompt Engineering Masterclass",
    line: "12 units from zero to agents, with illustrated lessons you can listen to, hands-on activities, quick checks that unlock each lesson, a prompt coach and a certificate.",
    detail: "React, built with Claude Code. Narrated with Kokoro-82M, an open-source voice model. This preview uses pre-written lessons.",
    href: "/builds/masterclass.html",
  },
  {
    slug: "promptmastery",
    title: "PromptMastery",
    line: "A hands-on prompt course with narrated sessions, playgrounds, quizzes that unlock each session, a journal and a certificate with your name on it.",
    detail: "Vanilla JavaScript single-page app, saves progress in your browser.",
    href: "/builds/promptmastery.html",
  },
  {
    slug: "the-climb",
    title: "The Climb",
    line: "A personal training app: answer five questions for a four-week plan, check in each day, and follow a guided workout that adapts to how it felt.",
    detail: "Readiness check-ins, rings, streaks and achievements. Everything stays on your device.",
    href: "/builds/the-climb.html",
  },
]

// ---------- Design work ----------

export const designs = [
  {
    slug: "glee-garden",
    title: "Glee Garden",
    note: "Brand, logo and website",
    summary: "A concept garden care business for Accra, from brand to business plan: care plans and project pricing, a 90-day plant guarantee, a planting guide for southern Ghana, and a plan builder where a little garden grows as you choose.",
    image: "/images/glee-garden.webp",
    imageAlt: "Glee Garden plan builder: an illustrated garden with a house, lawn, flower bed, trees and a kitchen garden beside choices for space, size, sun and needs, recommending the Home plan",
    href: "https://glee-garden.vercel.app",
    linkLabel: "Live site",
  },
  {
    slug: "jean-nelson-aka-hall",
    title: "Jean Nelson Aka Hall",
    note: "Unofficial hall guide",
    summary: "A guide to my old hall for freshers, parents and old royals, with a scroll-through 3D clay model of the hall: the way in, the namesake, a room, hall week and the conference room, with every fact sourced.",
    image: "/images/jean-nelson-aka-hall-live.jpg",
    imageAlt: "Jean Nelson Aka Hall guide home page, showing the hall building and links to walk through the hall",
    href: "https://jean-nelson-aka-hall.vercel.app",
    linkLabel: "Live site",
  },
]

// ---------- Things I started ----------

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

// ---------- Stack ----------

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

// ---------- Open source, languages ----------

export const openSource = [
  {
    repo: "cookiedebug/bestnailnurse",
    detail: "PR #1 (merged Dec 2026): fixed production login on Railway with Next.js rewrites.",
    href: "https://github.com/cookiedebug/bestnailnurse/pull/1",
  },
  {
    repo: "alok-108/phantom",
    detail: "PR #155 (merged Oct 2026): added a regression test for a subprocess OSError.",
    href: "https://github.com/alok-108/phantom/pull/155",
  },
]

export const languages = "English (fluent) | German (A1 and A2 certificates)"

// ---------- Certifications ----------

/** A certificate a recruiter can open: preview image (and `-thumb`), the original PDF and an online check where one exists. */
export type CertificateDoc = { image: string; pdf?: string; verify?: string; label: string }

/** "professional": technical and industry certificates. "other": languages, appreciation and volunteer recognition. */
export type CertGroup = "professional" | "other"

export const certifications: { issuer: string; year: string; items: string[]; group: CertGroup; doc?: CertificateDoc }[] = [
  {
    issuer: "Claude Academy by Anthropic", group: "professional",
    year: "2026",
    items: [
      "Claude Code 101",
      "Claude Code in Action",
      "Introduction to MCP",
      "AI Fluency",
      "Claude 101",
      "AI Capabilities and Limitations",
      "Introduction to Claude Cowork",
      "Introduction to MCP: Advanced Topics",
      "Claude Platform 101",
      "Introduction to Claude Tag",
      "Building Effective Human Agent Teams",
    ],
  },
  { issuer: "National Service, Ghana", group: "professional", year: "2026", items: ["National Service certificate"] },
  {
    issuer: "Brandenburg University of Applied Sciences", group: "professional",
    year: "2026",
    items: ["SAP S/4HANA Cloud End-to-End Business Processes (IEE2E)"],
    doc: {
      label: "SAP S/4HANA Cloud IEE2E certificate, Brandenburg University of Applied Sciences, June 2026",
      image: "/certificates/sap-iee2e",
      pdf: "/certificates/sap-iee2e.pdf",
      verify: "https://e-zertifikat.th-brandenburg.de/koaga-luggo-onenm-ucoej-dirip",
    },
  },
  {
    issuer: "CodeRaccoon, Ambylon and Dicebridge Training", group: "professional",
    year: "2026",
    items: ["Professional Achievement: Mathematics Curriculum, Stages 1 to 12"],
    doc: {
      label: "Certificate of Professional Achievement for a Mathematics Curriculum on the Ambylon learning platform, April 2026",
      image: "/certificates/coderaccoon-curriculum",
      pdf: "/certificates/coderaccoon-curriculum.pdf",
    },
  },
  {
    issuer: "NextGen Youth Movement", group: "other",
    year: "2026",
    items: ["Certificate of Appreciation, facilitator at Teens Conference 2026"],
    doc: {
      label: "Certificate of Appreciation from NextGen Youth Movement, Teens Conference 2026",
      image: "/certificates/nextgen-appreciation",
      pdf: "/certificates/nextgen-appreciation.pdf",
    },
  },
  {
    issuer: "AHK, German Industry and Commerce in Ghana", group: "professional",
    year: "2026",
    items: ["Intercultural Training for IT Professionals"],
    doc: {
      label: "AHK certificate of successful participation, Intercultural Training for IT Professionals, January 2026",
      image: "/certificates/ahk-intercultural",
      pdf: "/certificates/ahk-intercultural.pdf",
    },
  },
  { issuer: "Udemy", group: "professional", year: "2025", items: ["Prompt Engineering"] },
  { issuer: "CodeRaccoon", group: "professional", year: "2026", items: ["Course Creation"] },
  { issuer: "SoloLearn", group: "professional", year: "2022", items: ["HTML", "CSS", "JavaScript"] },
  { issuer: "AMBYLON Craft", group: "other", year: "2025", items: ["German A1 and A2"] },
  {
    issuer: "ALX Ghana", group: "professional",
    year: "2025",
    items: ["AI Starter Kit"],
    doc: {
      label: "ALX AI Starter Kit certificate of achievement, May 2025",
      image: "/certificates/alx-ai-starter-kit",
      verify: "https://savanna.alxafrica.com/certificates/sneTcR3yN8",
    },
  },
]

// ---------- Stats (all countable from the lists above or the CV) ----------

const certificateCount = certifications.reduce((n, c) => n + c.items.length, 0)
// Only finished, working things count as shipped: work still in progress (like ZERO) is left out.
const shippedCount =
  work.filter((w) => !w.org.includes("in progress")).length + designs.length + ventures.filter((v) => v.status === "built").length

export const stats = [
  { value: new Date().getFullYear() - 2022, suffix: "+", label: "Years building things" },
  { value: shippedCount, suffix: "", label: "Projects and designs" },
  { value: certificateCount, suffix: "", label: "Certificates and awards" },
  { value: roles.length, suffix: "", label: "Roles, internships and volunteer posts" },
]

// ---------- Personalisation ----------

/**
 * Tailored links: /?for=<slug> greets that company by name and opens the recruiter view.
 * Add the companies you apply to here so their names are spelled properly.
 * Unknown slugs still work and are title-cased (zof-ai becomes "Zof AI").
 */
export const companies: Record<string, string> = {
  "zof-ai": "Zof AI",
  finnest: "Finnest Technologies",
  "sao-pay": "Sao Pay",
  "elidel-prestige": "Elidel Prestige",
  "micro-labs": "Micro Labs",
  remotown: "Remotown",
  fruum: "Fruum",
  "generation-ghana": "Generation Ghana",
}

/** The road so far, in one line per stop. Shown in the hero for anyone who wants the story. */
export const road = [
  { year: "2022", place: "Legon", line: "Started Statistics with Computer Science at the University of Ghana" },
  { year: "2023", place: "KNG Technologies", line: "Trained in Java and object-oriented programming" },
  { year: "2025", place: "ALX", line: "Finished the AI Starter Kit with a grade of 100" },
  { year: "2025", place: "NextIT", line: "Helped a supermarket move online with Odoo" },
  { year: "2025", place: "CodeRaccoon", line: "SAP training consultant, course builder, beta tester, then team lead" },
  { year: "Now", place: "Accra", line: "Building with Claude and looking for the next stop" },
]

/** For recruiters: the skills to scan for, each backed by a project on the page. */
export const coreSkills = [
  "LLM apps with the Claude and Gemini APIs",
  "Retrieval and evaluation (keyword search)",
  "Workflow automation and agents (n8n, MCP)",
  "TypeScript, React and Next.js",
  "Python and FastAPI",
  "PostgreSQL and SQL",
  "Testing with Vitest and pytest",
  "SAP S/4HANA Cloud",
]

/** For recruiters: what you get, backed by the work further down the page. */
export const proof = [
  { title: "I ship working things", line: "Live apps, tested code and a card game heading to print, all linked below." },
  { title: "I test properly", line: "Beta-tested a learning platform with manual test cases and defect reports, and write tests for my own code." },
  { title: "I make tech learnable", line: "Built SAP courses and simulations, then taught my team prompt engineering." },
]

/** For everyone else: things the road taught me. All true, all from the stops above. */
export const lessons = [
  {
    title: "Start before you feel ready",
    line: "My first database job was an apprenticeship, helping a supermarket move online. Months later I was leading a team at CodeRaccoon.",
  },
  {
    title: "Teach what you learn",
    line: "After earning a prompt engineering certificate, I trained my team on it. You learn a thing twice when you teach it.",
  },
  {
    title: "Never stop learning",
    line: "I keep taking on unfamiliar tools and putting them to work, from SAP training and software testing to building apps with React and FastAPI.",
  },
]
