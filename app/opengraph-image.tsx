import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "channel47 studio and its sculpture of 47 cobalt fins"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const image = await readFile(join(process.cwd(), "assets/studio-preview.png"))
  return new Response(new Uint8Array(image), { headers: { "Content-Type": contentType } })
}
