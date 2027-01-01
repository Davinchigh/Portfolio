/**
 * robots.txt: allow the site, keep crawlers out of /api, and point at the sitemap.
 */

import type { MetadataRoute } from "next"

/** robots.txt contents. */
export default function robots(): MetadataRoute.Robots {
  const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  }
}
