/**
 * Copy that depends on who is reading: tailored company names, the road so far,
 * recruiter proof points, core skills, and the lessons on the explorer path.
 */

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
