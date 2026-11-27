import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "image-size";

/** Read app/tokens.css at build time so the reference page cannot drift from it. */
function block(source: string, opener: string) {
  const start = source.indexOf(opener);
  if (start < 0) throw new Error(`Missing token block: ${opener}`);
  const body = source.slice(source.indexOf("{", start) + 1, source.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  ) as Record<string, string>;
}

const source = readFileSync(join(process.cwd(), "app/tokens.css"), "utf8");
export const LIGHT = block(source, ":root,\n.scheme-light");
export const DARK = { ...LIGHT, ...block(source, ':root[data-theme="dark"]') };
export const PLATES = block(source, "/* Plates");
export const SYSTEM = block(source, ":root {\n  /* Type */");

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

export function brandFile(path: string) {
  const full = join(process.cwd(), "public", path);
  const bytes = statSync(full).size;
  let dimensions = "";
  try {
    const { width, height } = imageSize(readFileSync(full));
    if (width && height) dimensions = `${width} × ${height}`;
  } catch { /* Unsupported formats simply omit dimensions. */ }
  const size = bytes < 1024 ? `${bytes} B` : `${Math.round(bytes / 1024)} KB`;
  return { path, size, dimensions };
}
