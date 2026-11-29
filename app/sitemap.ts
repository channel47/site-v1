import type { MetadataRoute } from "next"
import { PUBLIC_PAGES, absoluteUrl } from "@/lib/discovery"
import { SITE_URL } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map(({ path }) => ({ url: absoluteUrl(SITE_URL, path) }))
}
