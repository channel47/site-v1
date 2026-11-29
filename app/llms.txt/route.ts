import { PUBLIC_PAGES, absoluteUrl } from "@/lib/discovery"
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  return new Response([
    `# ${SITE_NAME}`, "", SITE_DESCRIPTION, "",
    ...PUBLIC_PAGES.map(page => `- [${page.title}](${absoluteUrl(SITE_URL, page.path)})`),
    "- [Open-source ad connectors](https://github.com/channel47/mcps)",
    "- Contact Jackson at jackson@channel47.dev", "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
