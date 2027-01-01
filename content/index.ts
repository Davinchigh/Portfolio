/**
 * Public entry for site content. Pages and libraries import from here so they do not
 * need to know which topic file a fact lives in.
 */

export { person, socials } from "./person"
export { roles, type Role } from "./experience"
export { degree } from "./education"
export { work, type Work } from "./work"
export { builds } from "./builds"
export { designs } from "./designs"
export { ventures } from "./ventures"
export { stack, type Tool } from "./stack"
export { openSource, languages } from "./open-source"
export { certifications, type CertificateDoc, type CertGroup } from "./certifications"
export { stats } from "./stats"
export { companies, road, coreSkills, proof, lessons } from "./visitor"
export {
  madeWith,
  phases,
  philosophy,
  specials,
  suits,
  tokenTiers,
  wilds,
  zeroStats,
  type Tag,
  type ZeroCard,
} from "./zero"
