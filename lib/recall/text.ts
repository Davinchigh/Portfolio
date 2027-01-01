/**
 * Text handling for Recall: stop words, a small stemmer, tokenizing, and the synonym table
 * used to expand a query. Ranking lives in search.ts and calls these helpers.
 */

const STOP = new Set(
  "a an the and or but if so to of in on at for from by with is are was were be been am i me my we our you your he she his her him it its this that these those as do does did have has had not no can could would should will just what which who whom when where how why any some there about into than then also tell show give know".split(
    " ",
  ),
)

/** "manage" and "managed" should meet: both end up as "manag". */
function dropE(word: string) {
  return word.length > 4 && word.endsWith("e") ? word.slice(0, -1) : word
}

const IRREGULAR: Record<string, string> = {
  taught: "teach",
  led: "lead",
  built: "build",
  wrote: "write",
  written: "write",
  ran: "run",
  made: "make",
}

/** Words that should find each other. Each group is expanded in both directions. */
const SYNONYM_GROUPS = [
  ["job", "role", "work", "position", "employment", "career", "experience"],
  ["ai", "llm", "claude", "prompt", "gpt", "machine", "ml"],
  ["test", "qa", "quality", "defect", "bug"],
  ["lead", "manage", "led", "leadership", "manager", "team"],
  ["teach", "train", "course", "learning", "lesson", "tutor", "education"],
  ["database", "sql", "mysql", "postgres", "odoo", "data"],
  ["design", "ui", "ux", "figma", "brand", "logo"],
  ["certificate", "certification", "certified", "qualification", "credential"],
  ["school", "university", "degree", "study", "legon", "education"],
  ["automation", "automate", "workflow", "pipeline"],
  ["game", "card", "zero"],
  ["contact", "email", "reach", "hire", "available", "availability"],
  ["frontend", "react", "typescript", "javascript", "next"],
  ["backend", "api", "fastapi", "server", "python", "java"],
  ["forecast", "statistics", "analysis", "series", "model"],
  ["search", "retrieval", "rag", "bm25"],
  ["shop", "store", "supermarket", "retail", "stock", "inventory"],
  ["sap", "erp", "consultant", "consulting"],
  ["volunteer", "community", "youth", "church"],
]

/** A deliberately small stemmer: enough to match "tested", "testing" and "tests". */
export function stem(word: string): string {
  if (IRREGULAR[word]) return IRREGULAR[word]
  if (word.length <= 3) return word
  for (const [suffix, replacement] of [
    ["ies", "y"],
    ["ing", ""],
    ["ed", ""],
    ["es", ""],
    ["s", ""],
  ] as const) {
    if (word.endsWith(suffix) && word.length - suffix.length >= 3) return dropE(word.slice(0, -suffix.length) + replacement)
  }
  return dropE(word)
}

/** Lowercases, drops punctuation and stop words, then stems what remains. */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]+/g, " ")
    .split(/[\s.]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem)
}

/** Stemmed synonym lookup. Built once from SYNONYM_GROUPS. */
export const SYNONYMS = new Map<string, string[]>()
for (const group of SYNONYM_GROUPS) {
  const stems = group.map(stem)
  for (const word of stems) {
    SYNONYMS.set(word, [...new Set([...(SYNONYMS.get(word) ?? []), ...stems.filter((w) => w !== word)])])
  }
}
