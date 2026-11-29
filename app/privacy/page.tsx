import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How channel47 handles the little data it collects.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <div className="st-page">
      <main id="main-content" className="st-shell">
        <header className="st-head">
          <h1 className="st-h1">Privacy</h1>
          <p className="st-byline">Last updated November 2026</p>
        </header>

        <div className="st-prose">
          <p>Emailing Jackson opens a draft in your email app. Your message reaches Jackson when you send it. The studio uses the information you share to reply to your inquiry.</p>
          <p>If you previously subscribed to the newsletter, Kit handles that subscription. You can unsubscribe using the link in any issue.</p>
          <p>For a privacy request, email <a href="mailto:jackson@channel47.dev">jackson@channel47.dev</a>.</p>
          <p><a href="/">Back to the studio</a></p>
        </div>
      </main>
    </div>
  )
}
