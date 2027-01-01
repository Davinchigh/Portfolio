/**
 * Home page section: certificates in two groups, professional and other recognition.
 * A card can open the original document when content/certifications.ts points at one.
 */

import { CertificateViewer } from "@/components/home/certificate-viewer"
import { Section } from "@/components/site/section"
import { certifications } from "@/content"

/** One issuer card: the list of certificates, and a viewer when a document exists. */
function CertCard({ c }: { c: (typeof certifications)[number] }) {
  return (
    <li className="cert-card flex flex-col rounded-2xl border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-medium leading-snug">{c.issuer}</h4>
        <span className="meta shrink-0 rounded-full border px-2 py-0.5">{c.year}</span>
      </div>
      {c.items.length === 1 ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.items[0]}</p>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {c.items.map((item) => (
            <li key={item} className="rounded-full border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      )}
      {c.doc && (
        <div className="mt-auto pt-4">
          <CertificateViewer doc={c.doc} issuer={c.issuer} />
        </div>
      )}
    </li>
  )
}

/** Professional certificates first, then languages, volunteering and appreciation. */
export function Certifications() {
  const professional = certifications.filter((c) => c.group === "professional")
  const other = certifications.filter((c) => c.group === "other")
  /** Counts individual certificates, not issuers, so a bundle of Claude courses counts fully. */
  const count = (list: typeof certifications) => list.reduce((n, c) => n + c.items.length, 0)
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Things I've been certified in"
      intro="Most recent first. Open any certificate to see the original, and verify it where the issuer allows."
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl">Professional</h3>
          <p className="meta">{count(professional)} certificates</p>
        </div>
        <div className="draw-line mt-3" aria-hidden="true" />
        <ul className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {professional.map((c) => (
            <CertCard key={c.issuer} c={c} />
          ))}
        </ul>
      </div>
      <div className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl">Other recognition</h3>
          <p className="meta">Languages, volunteering and appreciation</p>
        </div>
        <div className="draw-line mt-3" aria-hidden="true" />
        <ul className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {other.map((c) => (
            <CertCard key={c.issuer} c={c} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
