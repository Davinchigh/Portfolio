/**
 * Root layout: fonts, theme, visitor mode, navbar, footer and the site guide.
 */

import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "@fontsource-variable/caveat"
import "./globals.css"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import { Guide } from "@/components/site/guide"
import { Ambient } from "@/components/site/ambient"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { VisitorProvider } from "@/components/visitor"

const title = "Benedict Frimpong Boateng | Software developer and AI engineer"
const description =
  "Software developer and AI engineer in Accra, Ghana. I build with Claude, test things properly and ship fast. Open to full time and freelance work."

// Absolute URLs for link previews: the production domain on Vercel, or a local one when building elsewhere.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
  ],
}

const visitorScript = `try{var f=new URLSearchParams(location.search).get("for");var s=localStorage.getItem("bfb-visitor");if((f&&/^[a-z0-9][a-z0-9-]{0,31}$/i.test(f.trim()))||s==="recruiter"||s==="explorer")document.documentElement.setAttribute("data-visitor","")}catch(e){}`

/** Wraps every page with theme, visitor mode, chrome and the guide. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: visitorScript }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <VisitorProvider>
          <Ambient />
          <Navbar />
          <div id="main">{children}</div>
          <Footer />
          <Guide />
          </VisitorProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
