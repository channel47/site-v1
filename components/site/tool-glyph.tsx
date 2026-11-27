/** Tool glyphs share the 47's grammar on a 24-unit grid: square terminals,
 * one stroke weight, and only 0°, 90° and 45° edges. */
const GLYPHS = {
  // A square lens with a 45° handle: the audit reads a store closely.
  audit: "M2 2H16V16H2Z M6 6V12H12V6Z M15.4 12.6L22.4 19.6L19.6 22.4L12.6 15.4Z",
} as const;

export type ToolGlyphName = keyof typeof GLYPHS;

export function ToolGlyph({ name }: { name: ToolGlyphName }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d={GLYPHS[name]} />
    </svg>
  );
}
