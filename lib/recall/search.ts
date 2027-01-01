/**
 * Recall: a small search engine. BM25 ranking over short passages, with extra weight for
 * words in a passage's title. Stemming and synonyms live in text.ts.
 * It is the retrieval half of a RAG system, with no model in the loop: every answer is a
 * passage that exists, shown with where it came from.
 */

import { SYNONYMS, tokenize } from "./text"

export { stem, tokenize } from "./text"

/** One searchable passage, built from site content. */
export type Doc = {
  id: string
  /** What kind of thing this is: role, project, certificate and so on. */
  kind: string
  title: string
  text: string
  href: string
}

/** Precomputed term statistics for a set of documents. */
export type Index = {
  docs: Doc[]
  /** Term frequencies per document. */
  frequencies: Map<string, number>[]
  lengths: number[]
  averageLength: number
  /** How many documents contain each term. */
  documentFrequency: Map<string, number>
}

/** Title words are repeated this many times so a match in the title ranks higher. */
const TITLE_WEIGHT = 3

/**
 * Builds an index over the given passages. Call once per corpus; search() reuses the result.
 */
export function buildIndex(docs: Doc[]): Index {
  const frequencies: Index["frequencies"] = []
  const lengths: number[] = []
  const documentFrequency = new Map<string, number>()
  for (const doc of docs) {
    const terms = [...Array(TITLE_WEIGHT).fill(tokenize(doc.title)).flat(), ...tokenize(`${doc.kind} ${doc.text}`)] as string[]
    const tf = new Map<string, number>()
    for (const term of terms) tf.set(term, (tf.get(term) ?? 0) + 1)
    for (const term of tf.keys()) documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1)
    frequencies.push(tf)
    lengths.push(terms.length)
  }
  const averageLength = lengths.reduce((a, b) => a + b, 0) / Math.max(1, lengths.length)
  return { docs, frequencies, lengths, averageLength, documentFrequency }
}

/** One ranked result, with the sentence that matched best and the stemmed terms that hit. */
export type Hit = {
  doc: Doc
  score: number
  /** The sentence in the passage that matches the question best. */
  snippet: string
  /** Query terms (stemmed) found in the passage, for highlighting. */
  matched: string[]
}

const K1 = 1.4
const B = 0.75
/** Expanded terms count for less than the words actually typed. */
const SYNONYM_WEIGHT = 0.35

/**
 * Ranks passages against a query with BM25. Typed words weigh more than synonyms.
 * An empty query, or one that is only stop words, returns no hits.
 */
export function search(index: Index, query: string, limit = 3): Hit[] {
  const typed = [...new Set(tokenize(query))]
  if (typed.length === 0) return []
  const weights = new Map<string, number>(typed.map((t) => [t, 1]))
  for (const term of typed) for (const other of SYNONYMS.get(term) ?? []) if (!weights.has(other)) weights.set(other, SYNONYM_WEIGHT)

  const n = index.docs.length
  const hits: Hit[] = []
  index.docs.forEach((doc, i) => {
    let score = 0
    const matched: string[] = []
    for (const [term, weight] of weights) {
      const tf = index.frequencies[i].get(term)
      if (!tf) continue
      const df = index.documentFrequency.get(term) ?? 0
      const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5))
      score += weight * idf * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * index.lengths[i]) / index.averageLength)))
      matched.push(term)
    }
    if (score > 0) hits.push({ doc, score, matched, snippet: bestSentence(doc.text, weights) })
  })
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}

/** Picks the sentence in a passage that shares the most weighted query terms. */
function bestSentence(text: string, weights: Map<string, number>): string {
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean)
  let best = sentences[0] ?? text
  let bestScore = -1
  for (const sentence of sentences) {
    const terms = new Set(tokenize(sentence))
    let score = 0
    for (const [term, weight] of weights) if (terms.has(term)) score += weight
    if (score > bestScore) {
      bestScore = score
      best = sentence
    }
  }
  return best
}

/** Splits text into pieces, marking the words that match the query so a UI can highlight them. */
export function highlight(text: string, matched: string[]): { text: string; hit: boolean }[] {
  const terms = new Set(matched)
  return text.split(/(\s+)/).map((piece) => ({ text: piece, hit: tokenize(piece).some((t) => terms.has(t)) }))
}
