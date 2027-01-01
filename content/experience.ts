/**
 * Roles shown on the home page experience section, the resume, search and the MCP tools.
 * Dates are YYYY or YYYY-MM. A role with no dates still appears in the list.
 */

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
