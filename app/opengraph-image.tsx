import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image"
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo"

export const alt = SITE_NAME
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return renderOgImage({
    kicker: "AI workflows for e-commerce teams",
    title: "Fire the busywork.",
    artwork: "/brand/fold-study.webp",
    description: SITE_DESCRIPTION,
  })
}
