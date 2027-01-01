/**
 * Certificates grouped for the home page, the resume, search and the MCP tools.
 * A doc, when present, points at a preview image, an optional PDF and an optional verify link.
 */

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
