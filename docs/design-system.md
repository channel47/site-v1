# 47 design system, v2

The canonical design reference for channel47.dev: free and low-cost tools for
marketing on a web that AI agents read, presented in long-form pieces that end
in a working tool.

| Source | Owns |
| --- | --- |
| `app/tokens.css` | Every value: color, plates, type, space, layout, shape, motion. |
| `app/recipes.css` | Shared tool components: buttons, links, fields, run field, tags, plates, tool cards, contents, status, results, steps, tables, callouts, states, tool block. |
| `app/globals.css` | Base styles and site chrome (header, menu, footer, theme switch) plus v1 surfaces (collection, articles, session) until they are replaced. |
| `app/mark-motion.css` | The mark's arrival and hover reprint. |
| `/design` | The live reference. It reads `tokens.css` at build time and renders every recipe in every state. Not indexed. |

Extend these sources. Do not add parallel themes or one-off page systems.

## Direction

Editorial and quiet, with a few earned moments of color and awe. Most of every
page is mineral paper and charcoal ink. The tool is the hero: its input sits
where the eye lands and its result is set like a well made page, not a
dashboard. The feel is timeless and bookish: color plates bound into a book,
a ruler, a table of contents, a printed impression. Use these as structure, not
as costume.

Four principles: paper first; the tool is the hero; one moment per view; real
states only (designed loading, empty and error states, and no faked result,
count or claim).

## Mark

The geometric 47 is the identity. Its geometry is fixed in
`components/site/mark.ts`: a 48 × 24 silhouette, two 21-unit numerals with a
6-unit channel, 7-unit stems, square terminals, a 45° bridge about 7 units
across. Each numeral is one closed path. Never typeset 47 as a substitute.

Clear space is 7 units on every side; inside a control the 48px target supplies
it. Header 48 × 24 (40 × 20 on phones), footer 28 × 14, never below 24 wide;
browser icons use the exported tile. Versions: ink on paper, paper on ink,
accent, and plate ink on the cobalt plate. Do not stretch, round, outline,
shadow or set it over busy imagery.

### Mark in motion

Drawn, then printed. `MARK_PIECES` in `components/site/animated-mark.tsx` cuts
the master into six exact sub-shapes (not clipped windows, which leak hairlines
mid-flight).

| Phase | Timing (of `--motion-logo`, 1400ms) | Behavior |
| --- | --- | --- |
| Drawing | 0 to 75% | Pieces enter in drawing order 70ms apart, each along its own axis (the bridge along its 45°), in the accent, `--ease-logo`. |
| Impression | 50 to 100% | One ink edge sweeps left to right at 45°, `--ease-impression`, printing the complete outline. The 4 prints while the 7 lands. |
| Settle | last 6% | Pieces take the ink color so no accent fringe survives under the print. |
| Hover reprint | `--motion-logo-hover`, 960ms | The ink lifts right to left to a solid accent outline, holds, and prints again. Nothing moves. Mouse and fine pointers only; an unfinished cycle cannot restart. |
| Reduced motion | none | The complete mark, still. |

The home mark plays the arrival on load and on click. Inner-page header marks
reprint on hover and navigate home. The footer mark is static. Inside the
cobalt menu the accent is the menu's light ink.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--page` | #f4f4f0 | #1b1c19 | The paper. |
| `--surface` | #e9e9e2 | #292b25 | Insets: code, callouts, tags. |
| `--surface-raised` | #ffffff | #32352d | Fields and results that sit on top. |
| `--ink` | #22231f | #f3f2e9 | Headings, controls, the mark. |
| `--body` | #464740 | #cecec4 | Sustained reading. |
| `--muted` | #62645a | #a5a79a | Metadata and hints (4.5:1 on page and surface). |
| `--rule` | #d3d3ca | #3b3d36 | Table rows and quiet dividers. Not a boundary. |
| `--field-edge` | #8a8c81 | #7c7e72 | Field boundaries, 3:1 or better (WCAG 1.4.11). |
| `--accent` / `--accent-ink` | #2349dc / #fff | #91a8ff / #1b1c19 | Links, focus, hover. Never decoration. |
| `--success` `--warning` `--error` | | | Passing, partial and missing checks, and real errors only. |
| `--disabled-ink` / `--disabled-surface` | | | Disabled controls, without opacity. |

`.scheme-light` and `.scheme-dark` force a subtree into one palette. The theme
switch, first-paint boot and cross-tab sync are unchanged from v1.

## Plates

A plate is a flat field of saturated pigment, like a color plate bound into a
book of black and white pages. Plates keep their value in both themes.

| Plate | Field | Ink | Use |
| --- | --- | --- | --- |
| Cobalt | #123ce5 | #f5f4e9 | The house color: mark drawing, menu wash, brand plate. |
| Viridian | #0e5e55 | #f5f4e9 | A tool's plate. |
| Tyrian | #5b1e4f | #f5f4e9 | A tool's plate. |
| Chrome | #f2c230 | #22231f | A tool's plate. |

Apply with `.plate-cobalt` (and so on), which set `--plate` and `--plate-ink`.
Rules: one plate per view; plates never carry status, so scores and pass or
fail results always sit on paper; each tool owns one pigment for its tile, page
header and tool block; text on a plate uses that plate's ink at full strength
and 14px or larger; focus rings on a plate use the plate ink; fields on a plate
stay light in both themes (`tokens.css` scopes the light palette to
`.tool-block .run-row`).

## Type

Instrument Serif (regular and italic, static) states; Instrument Sans (variable
400 to 700) explains and does the work. Both are self-hosted WOFF2 in
`app/fonts` with OFL licenses; `assets/fonts` holds static TTFs for social
images. Serif is never bold and never below 20px. Sans uses 500 for labels and
actions, 600 for emphasis. Sentence case everywhere, no all-caps labels, no
letterspaced eyebrows. Monospace (`--font-mono`) only for code, paths and
literal values. Numbers in results and tables use tabular figures (`tnum`).

| Token | Size | Role |
| --- | --- | --- |
| `--text-display` | 64 to 128px | Italic serif page titles. |
| `--text-heading` | 42 to 72px | Page and piece headlines, 1.02 leading. |
| `--text-subheading` | 36px | Section heads, tool block titles. |
| `--text-title` | 24px | Tool names, verdicts, state titles. |
| `--text-lede` | 20px | Ledes and section intros. |
| `--text-body` | 18px (17 on phones) | Reading, 1.75 leading. |
| `--text-ui` | 16px | Interface, fields (no iOS zoom). |
| `--text-sm` | 14px | Secondary interface, tables. |
| `--text-xs` | 12px | Captions and metadata. Raised from 11px for tool data. |

## Space, layout and shape

Spacing steps `--space-1` to `--space-10`: 4, 8, 12, 16, 24, 36, 48, 72, 96,
144px. Measures: `--reading-width` 660px, `--tool-width` 760px,
`--media-width` 960px, `--page-width` 1248px. A 12-column grid with 24px gaps
above 960px, 6 columns to 720px, then one column inside 24px gutters.
Breakpoints: 520, 720, 900, 960px.

Radius follows role: `--radius-control` (round) for anything pressed,
`--radius-surface` 16px for containers, `--radius-media` 8px for media and
plates, `--radius-detail` 2px for inline code and small details. Tool tiles
round at 8% of their size. Depth is flat: `--elevation-popover` for floating
panels, and one soft shadow under a result resting on a plate.

## Components

All recipes are shown in every state on `/design`.

| Recipe | Notes |
| --- | --- |
| `.button` | Ink pill; hover turns accent with `--accent-ink`; press scales 0.97 over 160ms; disabled uses the disabled tokens; busy (`aria-busy`) shows `.button-progress` and says what is happening. Variants `.button-secondary` (3:1 edge), `.button-quiet` (text), `.button-compact` (40px face, 48px target), `.plate-button`. One primary action per view. |
| Links | `.link` accent and underlined in prose; `.link-quiet` ink with a soft underline; `.link-direction` with `DirectionCue`, whose surface fills while the arrow stays still. |
| `.field` | Label, 48px input with a `--field-edge` boundary, hint, and `.field-message` for errors tied by `aria-describedby`. |
| Email capsule | `Capture` (`.ea-*`): now a raised field with a 3:1 edge, one capsule ring while typing and the button's own ring when it has focus. |
| `.run-field` | The address input for every tool that takes one. Accepts a bare domain or a pasted URL and normalizes on submit (`normalizeStore`); no fixed `https://` prefix. `type="url"`, URL keyboard, no autocapitalize or spellcheck. Hint and a "use the sample" action sit under it; errors replace the hint. Stacks below 520px. `.run-large` for heroes and tool blocks. |
| `.tag`, `.meta` | Tags are static facts, never interactive or colored. Metadata is plain words separated by space, not dots or bars. |
| `.tool-tile`, `ToolGlyph` | The tool's pigment with a glyph drawn in the mark's grammar on a 24-unit grid: square ends, 0°, 90° and 45° only. |
| `.tool-card` | Tile, serif name, one line, metadata, `DirectionCue`; the whole card is one link. |
| `.contents` | The tool index, set like a table of contents: serif name, dotted leader, price or status at the right edge, description below. The leader drops on phones. |
| `StatusMark` | Shape, color and a word: solid disc with check (Passing), half-filled ring (Partial), crossed ring (Missing), dashed ring (Not checked). Not checked never counts against a score. |
| `.data-table` | Ink header rule, quiet row rules, tabular figures, `.num` right-aligned. Wrap in a focusable `.table-scroll` region, whose edge shadows show that it scrolls. |
| `CodeBlock` | The `.st-code` inset with `CopyButton` in its own column; the `pre` is focusable so long lines scroll by keyboard. |
| `.layout-grid` | 12 columns, 6 below 960px, one below 720px. |
| `.callout` | Surface inset with an icon and a bold first line; `.callout-caution` for warnings. |

### Results and states

A result (`.result`) always sits on paper: the score in large italic serif with
"of 100", a one-sentence verdict, the source and a sample or date label, then
the ruler, area counts, then "What to fix first": checks sorted by severity,
each tagged with its area, with passing checks folded into a Show/Hide
disclosure and an "Audit another store" action at the end. Every failing check
says why it matters and, where possible, gives a copyable fix. Area counts
never include checks that did not run. When a scan is partial there is no score: the
numeral becomes a dash and the ruler stays empty.

The ruler (`.ruler`) is a printed 0 to 100 scale with ticks every 2 and 10.
Its marker travels to the value once over `--motion-measure`; the number never
counts up. It is `role="img"` with a text label.

Running shows `.steps`: real phases, each done, current or queued, plus Cancel.
Empty states (`.state-empty`) invite an action. Errors (`.state-error`) say what
happened and how to fix it, with Run again and Edit address; they don't
apologize.

## Motion

Motion answers a person's action or marks one moment. Nothing loops for
decoration or drifts, scroll belongs to the reader, and reduced motion removes
all of it, including the ruler, the plate opening and progress spinners.

| Token | Value | Use |
| --- | --- | --- |
| `--motion-press` | 160ms | Press compression. |
| `--motion-ui` | 320ms | Color and opacity (`--ease-out`). |
| `--motion-feedback` | 420ms | One settle for a real confirmation or error. |
| `--motion-disclosure` | 560ms | Opening and closing (`--ease-settle`). |
| `--motion-reveal` | 720ms | Page arrival (`--ease-arrival`), at most three 60ms steps. |
| `--motion-measure` | 1100ms | The ruler marker. |
| `--motion-plate` | 1200ms | The plate opening at the end of a piece. |
| `--motion-logo` / `-hover` | 1400 / 960ms | The mark (`--ease-logo`, `--ease-impression`). |
| `--motion-menu-open` | 900ms | The cobalt wash (`--ease-menu`). |

JavaScript reads durations through `motionMilliseconds`. `PageMotion`,
`MotionBootstrap`, the menu reel and the theme reveal keep their v1 behavior:
native momentum, no scroll interception, fail-open first paint. Do not run page
arrivals over an active tool.

## Color and awe

Pages stay quiet so a few moments can be loud. These are the only ones, and
each is earned by something the person did or reached:

| Moment | Where | Earned by |
| --- | --- | --- |
| The mark is drawn and printed | Home, once per visit, and on request | Arriving |
| The cobalt wash | The menu | Opening it |
| The plate opens | The end of a piece, where reading turns into a tool | Reading to the end |
| The measure | A result | Running the tool |
| A tool's pigment | Its tile, page header and tool block | Choosing that tool |

Never two at once, never on a timer, never instead of content.

## A piece that ends in a tool

The core format. A piece uses the reading recipes (reading measure, serif
headline, sans body at 18/1.75, italic serif pull quote, captioned figure) and
ends in a `.tool-block` with the tool's plate class:

```html
<section class="tool-block plate-viridian" aria-labelledby="…">
  <div class="tool-block-field" aria-hidden="true"></div>
  <div class="tool-block-inner"><!-- head, run field, stage --></div>
</section>
```

Render it with `ToolBlock` (`components/site/tool-block.tsx`), which writes
that markup. The block breaks out to the full window width. When the reader
reaches it, its pigment field opens once, from a card framing the tool to the
page edges, over `--motion-plate`. It never closes again, so a result growing
inside cannot pull it back. Only the field's clip animates: the form keeps a
fixed width and position, so nothing moves under a finger. Server HTML,
no-JS visits and reduced motion get the open plate. Inside, the run field's action takes the plate's pigment; running steps,
results and errors are set on paper laid on the plate. The last paragraph of
the piece leads into the tool in plain words.

## Accessibility

- Text 4.5:1 and field edges 3:1 in both themes; `/design` computes the ratios from `tokens.css`.
- Focus is a 2px accent ring offset from the shape; plate ink on plates.
- Every target is at least 48 × 48, including compact buttons and icon controls.
- Color is never alone: status has a shape and a word; prose links are underlined.
- Tools announce each phase in a polite live region, set `aria-busy` on the form while running, and move focus to the result (or the error) when it arrives, with a visible ring for keyboard users.
- Fields are 16px; URL inputs use the URL keyboard without autocapitalize or spellcheck. Never disable zoom.
- Reduced motion: no arrivals, mark animation, plate opening, ruler travel or spinning; the menu becomes an ordinary list.

## Site chrome

The header holds the mark and one three-dot menu trigger at every size. The
menu is a native modal: a cobalt circle washes out from the trigger, oversized
italic serif links scroll through a reel with native momentum, the current
destination is centered and marked `aria-current`, Escape and Close restore
focus. The footer holds the 28px mark, Privacy, Terms and the theme switch,
whose palette change reveals as a circle from the control. Details live in the
components themselves; preserve their keyboard, focus and reduced-motion
behavior. A persistent Tools link beside the trigger is proposed in the
`/design` homepage composition and not yet shipped.

## Brand kit

`pnpm brand:build` (Node 24) generates, from `mark.ts` and `tokens.css`: mark
SVG and 1024px PNG masters in ink, white and accent cobalt; the mark on the
cobalt plate (SVG); the ink and cobalt avatars (1024px); the social card base
(1200 × 630, paper with one cobalt plate); the theme-aware `icon.svg`, 32px
light and dark icons, and the Apple icon; and the current email mark. Never
change old versioned email artwork. Live social cards come from
`lib/og-image.tsx`: title on the left, and the collection cover or the cobalt
plate with the mark on the right. `/design#brand-kit` links every file.

## Verification before shipping

1. `pnpm typecheck`, `pnpm build`, `pnpm test:motion`, `pnpm test:theme`, `pnpm check:seo-surfaces`.
2. Look at `/design`, `/` and `/tools` in light and dark at 1440, 768 and 390.
3. Check keyboard focus, reduced motion, the mark arrival and reprint, the plate opening and the run field's invalid, running, result and error states.

A successful build alone does not establish visual or interaction quality.
