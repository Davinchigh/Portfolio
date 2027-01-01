/**
 * The support inbox workflow: clean a message, classify it, extract details, look up the customer,
 * score priority, route it, optionally page a lead, and draft a reply.
 * `pause` lets the demo slow each step so a visitor can watch. Tests pass nothing and run instantly.
 */

import { predict, train, type Prediction } from "./classifier"
import { CUSTOMERS, TEAMS, TRAINING } from "./data"
import type { Step, Workflow } from "./engine"
import { extractEntities, type Entities } from "./extract"

/** `pause` lets a UI slow the steps down enough to watch. Tests pass nothing and run instantly. */
type Pace = { pause?: (ms: number) => Promise<void> }

const model = train(TRAINING)

type Customer = { known: boolean; name?: string; plan?: string; since?: number; openTickets?: number }
type Priority = { level: "low" | "normal" | "high"; score: number; reasons: string[] }
type Route = { team: string; slaHours: number; needsHuman: boolean }

const REPLIES: Record<string, string> = {
  billing: "I'm sorry about the trouble with your payment. I've passed this to our billing team with the details below, and they will check the charge and put it right.",
  technical: "Thanks for reporting this. I've logged it with our support engineers along with the details below so they can reproduce it.",
  account: "I can help you get back into your account. I've sent this to the team that handles access, and they will confirm it's you before changing anything.",
  sales: "Thanks for your interest. I've asked our sales team to send you pricing for what you described.",
  delivery: "I'm sorry your order hasn't gone to plan. I've asked our logistics team to trace it using the reference below.",
}

/** Builds the support triage workflow. Pass `pause` from the UI to slow the steps down. */
export function supportTriage({ pause = async () => {} }: Pace = {}): Workflow<string> {
  const steps: Step<string>[] = [
    {
      id: "clean",
      name: "Clean the message",
      about: "Trim it, collapse whitespace, count the words",
      run: async ({ input }) => {
        await pause(350)
        const text = input.replace(/\s+/g, " ").trim()
        if (!text) throw new Error("The message is empty")
        return { text, words: text.split(" ").length }
      },
    },
    {
      id: "classify",
      name: "Classify the intent",
      about: `Naive Bayes model trained on ${model.examples} labelled messages`,
      needs: ["clean"],
      run: async ({ outputs }) => {
        await pause(700)
        return predict(model, (outputs.clean as { text: string }).text)
      },
    },
    {
      id: "extract",
      name: "Extract the details",
      about: "Emails, phone numbers, amounts, order ids, dates, urgency",
      needs: ["clean"],
      run: async ({ outputs }) => {
        await pause(500)
        return extractEntities((outputs.clean as { text: string }).text)
      },
    },
    {
      id: "customer",
      name: "Look up the customer",
      about: "A stand-in for a CRM call that times out on its first try",
      needs: ["extract"],
      retry: { attempts: 3, backoffMs: 400 },
      run: async ({ outputs, attempt }): Promise<Customer> => {
        await pause(450)
        if (attempt === 1) throw new Error("Customer directory timed out")
        const email = (outputs.extract as Entities).emails[0]
        const found = email ? CUSTOMERS[email] : undefined
        return found ? { known: true, ...found } : { known: false }
      },
    },
    {
      id: "priority",
      name: "Score the priority",
      about: "Urgency words, repeat contact, plan and money at stake",
      needs: ["classify", "extract", "customer"],
      run: async ({ outputs }): Promise<Priority> => {
        await pause(400)
        const entities = outputs.extract as Entities
        const customer = outputs.customer as Customer
        const intent = outputs.classify as Prediction
        const reasons: string[] = []
        let score = 0
        if (entities.urgency.length) {
          score += Math.min(3, entities.urgency.length)
          reasons.push(`Urgent wording: ${entities.urgency.join(", ")}`)
        }
        if (customer.plan === "business") {
          score += 2
          reasons.push("business plan customer")
        } else if (customer.plan === "pro") {
          score += 1
          reasons.push("pro plan customer")
        }
        if ((customer.openTickets ?? 0) > 0) {
          score += 1
          reasons.push(`${customer.openTickets} tickets already open`)
        }
        if (intent.label === "billing" && entities.amounts.length) {
          score += 1
          reasons.push("money already taken")
        }
        const level = score >= 4 ? "high" : score >= 2 ? "normal" : "low"
        return { level, score, reasons }
      },
    },
    {
      id: "route",
      name: "Route to a team",
      about: "By intent, with a response target; unsure cases go to a person",
      needs: ["classify", "priority"],
      run: async ({ outputs }): Promise<Route> => {
        await pause(350)
        const intent = outputs.classify as Prediction
        const priority = outputs.priority as Priority
        const base = TEAMS[intent.label]
        const needsHuman = intent.confidence < 0.6
        return {
          team: needsHuman ? "triage desk (a person decides)" : base.team,
          slaHours: priority.level === "high" ? Math.ceil(base.slaHours / 4) : base.slaHours,
          needsHuman,
        }
      },
    },
    {
      id: "escalate",
      name: "Page the duty lead",
      about: "Only runs when the priority is high",
      needs: ["priority", "route"],
      when: ({ outputs }) => (outputs.priority as Priority | undefined)?.level === "high",
      run: async ({ outputs }) => {
        await pause(350)
        const route = outputs.route as Route
        return { paged: `${route.team} duty lead`, channel: "on-call" }
      },
    },
    {
      id: "draft",
      name: "Draft the reply",
      about: "A template filled with what was found, for a person to send",
      needs: ["classify", "extract", "customer", "route"],
      run: async ({ outputs }) => {
        await pause(500)
        const intent = outputs.classify as Prediction
        const entities = outputs.extract as Entities
        const customer = outputs.customer as Customer
        const route = outputs.route as Route
        const greeting = customer.name ? `Hello ${customer.name.split(" ")[0]},` : "Hello,"
        const details = [
          entities.orderIds.length ? `reference ${entities.orderIds.join(", ")}` : null,
          entities.amounts.length ? `amount ${entities.amounts.map((a) => `${a.currency} ${a.value.toFixed(2)}`).join(", ")}` : null,
          entities.dates.length ? `date ${entities.dates.join(", ")}` : null,
        ].filter(Boolean)
        return {
          to: entities.emails[0] ?? "(no email found, reply in the original channel)",
          body: [
            greeting,
            REPLIES[intent.label],
            details.length ? `What I've noted: ${details.join("; ")}.` : null,
            `You'll hear from us within ${route.slaHours} working hour${route.slaHours === 1 ? "" : "s"}.`,
          ]
            .filter(Boolean)
            .join("\n\n"),
        }
      },
    },
  ]
  return { id: "support-triage", name: "Support inbox triage", steps }
}

/** The trained classifier, shared with the demo so the page can show held-out accuracy. */
export const classifierModel = model
