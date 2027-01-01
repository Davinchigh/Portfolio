/**
 * Headline numbers on the home page. Each value is counted from the lists in this folder,
 * so adding a project or a certificate updates the figure without a second edit.
 */

import { certifications } from "./certifications"
import { designs } from "./designs"
import { roles } from "./experience"
import { ventures } from "./ventures"
import { work } from "./work"

const certificateCount = certifications.reduce((n, c) => n + c.items.length, 0)

/** Only finished, working things count as shipped. Work still in progress, like ZERO, is left out. */
const shippedCount =
  work.filter((w) => !w.org.includes("in progress")).length + designs.length + ventures.filter((v) => v.status === "built").length

/** Four figures shown under the hero: years building, shipped work, certificates, and roles. */
export const stats = [
  { value: new Date().getFullYear() - 2022, suffix: "+", label: "Years building things" },
  { value: shippedCount, suffix: "", label: "Projects and designs" },
  { value: certificateCount, suffix: "", label: "Certificates and awards" },
  { value: roles.length, suffix: "", label: "Roles, internships and volunteer posts" },
]
