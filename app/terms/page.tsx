import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for channel47.dev.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <div className="st-page">
      <main id="main-content" className="st-shell">
        <header className="st-head">
          <h1 className="st-h1">Terms</h1>
          <p className="st-byline">Last updated November 2026</p>
        </header>

        <div className="st-prose">
          <p>The work orders on this site illustrate possible workflows. Review an agent’s proposed changes before applying them to a live account.</p>
          <p>The open-source tools linked here are distributed under the licenses in their respective repositories.</p>
          <p><a href="/">Back to the studio</a></p>
        </div>
      </main>
    </div>
  )
}
