/**
 * The invoice intake workflow: read the invoice, check the arithmetic, reject duplicates,
 * decide who approves, optionally schedule payment, and notify the right person.
 * `pause` lets the demo slow each step so a visitor can watch. Tests pass nothing and run instantly.
 */

import { PAID_INVOICES } from "./data"
import type { Step, Workflow } from "./engine"
import { invoiceProblems, parseInvoice, type Invoice } from "./extract"

/** `pause` lets a UI slow the steps down enough to watch. Tests pass nothing and run instantly. */
type Pace = { pause?: (ms: number) => Promise<void> }

type Approval = { decision: "auto-approved" | "needs manager" | "needs finance director"; limit: string }

/** Builds the invoice intake workflow. Pass `pause` from the UI to slow the steps down. */
export function invoiceIntake({ pause = async () => {} }: Pace = {}): Workflow<string> {
  const steps: Step<string>[] = [
    {
      id: "read",
      name: "Read the invoice",
      about: "Vendor, number, dates, line items and totals",
      run: async ({ input }): Promise<Invoice> => {
        await pause(600)
        if (!input.trim()) throw new Error("The invoice is empty")
        return parseInvoice(input)
      },
    },
    {
      id: "check",
      name: "Check the arithmetic",
      about: "Line items against the subtotal, subtotal and tax against the total",
      needs: ["read"],
      run: async ({ outputs }) => {
        await pause(550)
        const problems = invoiceProblems(outputs.read as Invoice)
        if (problems.length) throw new Error(problems.join("; "))
        return { ok: true, lines: (outputs.read as Invoice).lines.length }
      },
    },
    {
      id: "duplicate",
      name: "Check for a duplicate",
      about: "Against invoice numbers already paid",
      needs: ["read"],
      run: async ({ outputs }) => {
        await pause(450)
        const number = (outputs.read as Invoice).number
        if (number && PAID_INVOICES.includes(number)) throw new Error(`${number} has already been paid`)
        return { duplicate: false }
      },
    },
    {
      id: "approve",
      name: "Decide who approves",
      about: "Under 1,000 is automatic, under 5,000 a manager, above that finance",
      needs: ["check", "duplicate"],
      run: async ({ outputs }): Promise<Approval> => {
        await pause(400)
        const total = (outputs.read as Invoice).total ?? 0
        if (total < 1000) return { decision: "auto-approved", limit: "under 1,000" }
        if (total < 5000) return { decision: "needs manager", limit: "1,000 to 5,000" }
        return { decision: "needs finance director", limit: "over 5,000" }
      },
    },
    {
      id: "schedule",
      name: "Schedule the payment",
      about: "Two days before the due date; only for automatic approvals",
      needs: ["approve"],
      when: ({ outputs }) => (outputs.approve as Approval | undefined)?.decision === "auto-approved",
      run: async ({ outputs }) => {
        await pause(400)
        const invoice = outputs.read as Invoice
        const due = invoice.due ? new Date(`${invoice.due}T00:00:00Z`) : null
        const payOn = due ? new Date(due.getTime() - 2 * 86_400_000).toISOString().slice(0, 10) : "on approval"
        return { payOn, amount: invoice.total, vendor: invoice.vendor }
      },
    },
    {
      id: "notify",
      name: "Tell the right person",
      about: "A summary for the approver, or a confirmation for accounts",
      needs: ["approve"],
      run: async ({ outputs }) => {
        await pause(350)
        const invoice = outputs.read as Invoice
        const approval = outputs.approve as Approval
        const to = approval.decision === "auto-approved" ? "accounts" : approval.decision === "needs manager" ? "shop manager" : "finance director"
        return { to, message: `${invoice.number} from ${invoice.vendor}, ${invoice.total?.toFixed(2)}: ${approval.decision}.` }
      },
    },
  ]
  return { id: "invoice-intake", name: "Invoice intake", steps }
}

