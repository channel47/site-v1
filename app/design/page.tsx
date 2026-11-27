import type { Metadata } from "next";
import { CheckCircle, Info, Warning, WarningCircle, DotsThree, ArrowLineDown } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { DirectionCue } from "@/components/site/direction-cue";
import { CodeBlock } from "@/components/site/code-block";
import { ToolGlyph } from "@/components/site/tool-glyph";
import { StatusGlyph, StatusMark, STATUS_LABEL, type Status } from "@/components/site/status-mark";
import { MARK_HEIGHT, MARK_PATH, MARK_VIEWBOX, MARK_WIDTH } from "@/components/site/mark";
import { MarkLab, ConstructionLines } from "@/components/design/mark-lab";
import { EasingLab, RulerReplay } from "@/components/design/motion-demos";
import { AuditDemo } from "@/components/design/audit-demo";
import { ToolBlock } from "@/components/site/tool-block";
import { SampleResult, Steps, UnreachableState, Ruler } from "@/components/design/audit-parts";
import { LIGHT, DARK, PLATES, SYSTEM, contrast, brandFile } from "@/components/design/tokens";
import "./design.css";

export const metadata: Metadata = {
  title: "Design system",
  description: "The channel47 design system: mark, color, type, components, motion and brand files.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design" },
  openGraph: { title: "Design system", description: "The channel47 design system.", url: "/design" },
};

const SECTIONS = [
  ["principles", "Principles"],
  ["mark", "Mark"],
  ["mark-motion", "Mark in motion"],
  ["color", "Color"],
  ["plates", "Plates"],
  ["type", "Type"],
  ["space", "Space and layout"],
  ["shape", "Shape"],
  ["components", "Components"],
  ["results", "Results"],
  ["states", "States"],
  ["motion", "Motion"],
  ["awe", "Color and awe"],
  ["access", "Accessibility"],
  ["brand-kit", "Brand kit"],
  ["compositions", "Compositions"],
  ["piece", "Piece to tool"],
] as const;

function Mark({ width = MARK_WIDTH, height = MARK_HEIGHT, style }: { width?: number; height?: number; style?: React.CSSProperties }) {
  return (
    <svg viewBox={MARK_VIEWBOX} width={width} height={height} fill="currentColor" aria-hidden="true" style={style}>
      <path d={MARK_PATH} />
    </svg>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="ds-section" aria-labelledby={`${id}-title`}>
      <header className="ds-section-head">
        <h2 id={`${id}-title`} className="ds-h2">{title}</h2>
        {intro ? <p className="ds-intro">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}

function Specimen({ label, note, children, wide = false }: { label: string; note?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <figure className={`ds-specimen${wide ? " ds-specimen-wide" : ""}`}>
      <div className="ds-specimen-body">{children}</div>
      <figcaption><span className="ds-specimen-label">{label}</span>{note ? <span>{note}</span> : null}</figcaption>
    </figure>
  );
}

const ratio = (value: number) => `${value.toFixed(1)}:1`;

const COLOR_ROLES: [string, string][] = [
  ["page", "The paper. Every page starts here."],
  ["surface", "Insets: code, callouts, tags."],
  ["surface-raised", "Fields and results that sit on top."],
  ["ink", "Headings, controls, the mark."],
  ["body", "Sustained reading."],
  ["muted", "Metadata and hints."],
  ["rule", "Table rows and quiet dividers."],
  ["field-edge", "Field boundaries, 3:1 or better."],
  ["accent", "Links, focus and hover. Never decoration."],
  ["success", "Passing checks."],
  ["warning", "Partial checks."],
  ["error", "Missing checks and errors."],
];

const CONTRAST_PAIRS: [string, string, string, number][] = [
  ["ink", "page", "Headings", 4.5],
  ["body", "page", "Reading text", 4.5],
  ["muted", "page", "Metadata", 4.5],
  ["muted", "surface", "Metadata on insets", 4.5],
  ["accent", "page", "Links", 4.5],
  ["accent-ink", "accent", "Text on accent", 4.5],
  ["success", "page", "Passing", 4.5],
  ["warning", "page", "Partial", 4.5],
  ["error", "page", "Missing", 4.5],
  ["field-edge", "page", "Field edge", 3],
  ["field-edge", "surface-raised", "Field edge on white", 3],
];

const PIGMENTS = [
  ["cobalt", "Cobalt", "The house color: the mark's drawing, the menu, the brand plate.", "Cobalt blue was first made by Louis Jacques Thénard in Paris in 1802."],
  ["viridian", "Viridian", "A tool's own plate.", "Viridian, a chromium oxide green, was patented in Paris in 1859."],
  ["tyrian", "Tyrian", "A tool's own plate.", "Tyrian purple was dyed from sea snails in Phoenician cities."],
  ["chrome", "Chrome", "A tool's own plate. Takes dark ink.", "Chrome yellow followed the discovery of chromium in 1797."],
] as const;

const TYPE_SCALE = [
  ["display", "Display", "var(--font-display)", "italic", "Tools"],
  ["heading", "Heading", "var(--font-display)", "normal", "What a shopping agent sees"],
  ["subheading", "Subheading", "var(--font-display)", "normal", "Try it on a store you know"],
  ["title", "Title", "var(--font-display)", "normal", "Store audit"],
  ["lede", "Lede", "var(--font-body)", "normal", "A store can look complete to a person and still be thin to an agent."],
  ["body", "Body", "var(--font-body)", "normal", "Prices drawn by JavaScript, return policies inside images and blocked crawlers all leave gaps."],
  ["ui", "Interface", "var(--font-body)", "normal", "Run audit"],
  ["sm", "Small", "var(--font-body)", "normal", "Paste a store or product address."],
  ["xs", "Caption", "var(--font-body)", "normal", "Sample result"],
] as const;

const SPACES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"] as const;

const MOTION_TOKENS = [
  ["--motion-press", "Press compression"],
  ["--motion-ui", "Color and opacity"],
  ["--motion-feedback", "A real confirmation or error"],
  ["--motion-disclosure", "Opening and closing"],
  ["--motion-reveal", "Page arrival"],
  ["--motion-object", "Objects settling"],
  ["--motion-measure", "The ruler marker"],
  ["--motion-plate", "The plate opening at the end of a piece"],
  ["--motion-logo", "The mark's arrival"],
  ["--motion-logo-hover", "The mark's reprint"],
  ["--motion-menu-open", "The cobalt wash"],
] as const;

const BRAND_FILES = [
  ["brand/channel47-mark-ink.svg", "Mark, ink"],
  ["brand/channel47-mark-ink.png", "Mark, ink"],
  ["brand/channel47-mark-white.svg", "Mark, white"],
  ["brand/channel47-mark-white.png", "Mark, white"],
  ["brand/channel47-mark-cobalt.svg", "Mark, accent cobalt"],
  ["brand/channel47-mark-cobalt.png", "Mark, accent cobalt"],
  ["brand/channel47-mark-on-cobalt.svg", "Mark on the cobalt plate"],
  ["brand/channel47-avatar.png", "Avatar, ink"],
  ["brand/channel47-avatar-cobalt.png", "Avatar, cobalt plate"],
  ["brand/channel47-card.svg", "Social card base"],
  ["brand/channel47-card.png", "Social card base"],
  ["icon.svg", "Browser icon, follows the theme"],
  ["icon-light-32x32.png", "Browser icon, light"],
  ["icon-dark-32x32.png", "Browser icon, dark"],
  ["apple-icon.png", "Home screen icon"],
] as const;

export default function DesignPage() {
  return (
    <div className="st-page ds-page">
      <SiteHeader />
      <main id="main-content" className="ds">
        <header className="ds-opening">
          <h1 className="ds-title">Design system</h1>
          <div className="ds-opening-text">
            <p className="ds-lede">How channel47 looks, reads and moves. Every value on this page is read from the live tokens, so what you see here is what ships.</p>
            <p className="meta"><span>Version 2</span><span>November 2026</span><span>Not indexed</span></p>
          </div>
        </header>

        <div className="ds-layout">
          <nav className="ds-contents" aria-label="On this page">
            <ol>
              {SECTIONS.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ol>
          </nav>

          <div className="ds-body">
            <Section id="principles" title="Principles">
              <ul className="ds-principles">
                <li><strong>Paper first.</strong> Most of every page is paper and ink. Color is rare, so when it appears it means something.</li>
                <li><strong>The tool is the hero.</strong> The input sits where the eye lands. Results are set like a good page, not a dashboard.</li>
                <li><strong>One moment per view.</strong> Each screen gets at most one plate or one orchestrated motion. Everything around it stays still.</li>
                <li><strong>Real states only.</strong> Loading, empty and error states are designed. No result, count or claim is ever faked.</li>
              </ul>
            </Section>

            <Section id="mark" title="Mark" intro="The geometric 47 is the identity. Its geometry is fixed: reuse the outlines in components/site/mark.ts and never typeset 47 as a substitute.">
              <div className="ds-grid-2">
                <Specimen label="Construction" note="48 × 24 units. 7-unit stems, a 6-unit channel, and a 45° bridge about 7 units across." wide>
                  <div className="ds-construction">
                    <ConstructionLines />
                    <Mark width={480} height={240} />
                  </div>
                </Specimen>
              </div>
              <div className="ds-grid-3">
                <Specimen label="Clear space" note="7 units on every side. In a control, the 48px target supplies it.">
                  <div className="ds-clearspace"><Mark width={144} height={72} /></div>
                </Specimen>
                <Specimen label="Sizes" note="Header 48, phones 40, footer 28. Never below 24 wide.">
                  <div className="ds-sizes">
                    {[48, 40, 28, 24].map((w) => (
                      <span key={w}><Mark width={w} height={w / 2} /><small>{w}</small></span>
                    ))}
                  </div>
                </Specimen>
                <Specimen label="Versions" note="Ink on paper, paper on ink, accent, and plate ink on the cobalt plate.">
                  <div className="ds-versions">
                    <span className="scheme-light"><Mark width={56} height={28} /></span>
                    <span className="scheme-dark"><Mark width={56} height={28} /></span>
                    <span className="scheme-light" style={{ color: "var(--accent)" }}><Mark width={56} height={28} /></span>
                    <span className="plate plate-cobalt"><Mark width={56} height={28} /></span>
                  </div>
                </Specimen>
              </div>
              <h3 className="ds-h3">Don’t</h3>
              <div className="ds-donts">
                {[
                  ["Stretch or condense it", <Mark key="a" width={88} height={28} style={{ transform: "scaleX(1.35)" }} />],
                  ["Round the corners", <svg key="b" viewBox="-2 -2 52 28" width={60} height={32} aria-hidden="true"><path d={MARK_PATH} fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" /></svg>],
                  ["Typeset it", <span key="c" className="ds-dont-type">47</span>],
                  ["Add effects", <Mark key="d" width={56} height={28} style={{ filter: "drop-shadow(3px 4px 2px rgb(0 0 0 / .45))" }} />],
                ].map(([label, art]) => (
                  <figure key={label as string} className="ds-dont">
                    <div>{art}</div>
                    <figcaption><StatusGlyph status="fail" /> {label}</figcaption>
                  </figure>
                ))}
              </div>
            </Section>

            <Section id="mark-motion" title="Mark in motion" intro="Drawn, then printed. The master is cut into six pieces that travel along their own axes in the accent. One ink impression then sweeps across on the 45° of the bridge and leaves the finished outline.">
              <MarkLab />
              <p className="ds-reduced-note">Reduced motion is on, so the stage shows the still mark and the controls have nothing to play.</p>
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Mark motion timing">
                <table className="data-table ds-table">
                  <thead><tr><th>Phase</th><th>When</th><th>Curve</th><th>What happens</th></tr></thead>
                  <tbody>
                    <tr><td>Drawing</td><td className="ds-nowrap">0 to 1050ms</td><td><code>--ease-logo</code></td><td>Pieces enter 70ms apart in drawing order: the 4’s stems, then the 7’s bar, bridge and stem.</td></tr>
                    <tr><td>Impression</td><td className="ds-nowrap">700 to 1400ms</td><td><code>--ease-impression</code></td><td>The ink edge sweeps left to right at 45°, so the 4 is printed while the 7 is still landing.</td></tr>
                    <tr><td>Settle</td><td className="ds-nowrap">1316 to 1400ms</td><td>linear</td><td>The pieces take the ink color, so no accent fringe survives under the print.</td></tr>
                    <tr><td>Reprint on hover</td><td className="ds-nowrap">960ms</td><td><code>--ease-impression</code></td><td>The ink lifts back to the drawing and prints again. Nothing leaves its place.</td></tr>
                    <tr><td>Reduced motion</td><td>None</td><td>None</td><td>The complete mark, still. Hover does nothing.</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="ds-note">Why it changed: the first version faded each piece from blue to ink on its own, which left a faint ghost behind moving pieces. The impression makes the ending one decisive event, borrowed from how a printed page is made.</p>
            </Section>

            <Section id="color" title="Color" intro="Mineral paper and warm charcoal ink, with one strong blue for links and focus. Light and dark are both first-class; the toggle in the footer switches this page.">
              <div className="ds-swatches">
                {COLOR_ROLES.map(([name, role]) => (
                  <div className="ds-swatch" key={name}>
                    <div className="ds-swatch-chips">
                      <span style={{ background: LIGHT[name] }} />
                      <span style={{ background: DARK[name] }} />
                    </div>
                    <p className="ds-swatch-name"><code>--{name}</code></p>
                    <p className="ds-swatch-role">{role}</p>
                    <p className="meta"><span>{LIGHT[name]}</span><span>{DARK[name]}</span></p>
                  </div>
                ))}
              </div>
              <h3 className="ds-h3">Contrast</h3>
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Contrast ratios">
                <table className="data-table ds-table">
                  <thead><tr><th>Pair</th><th>Use</th><th className="num">Light</th><th className="num">Dark</th><th className="num">Needs</th></tr></thead>
                  <tbody>
                    {CONTRAST_PAIRS.map(([fg, bg, use, need]) => {
                      const light = contrast(LIGHT[fg], LIGHT[bg]);
                      const dark = contrast(DARK[fg], DARK[bg]);
                      return (
                        <tr key={`${fg}-${bg}`}>
                          <td><code>{fg}</code> on <code>{bg}</code></td>
                          <td>{use}</td>
                          <td className="num">{ratio(light)}</td>
                          <td className="num">{ratio(dark)}</td>
                          <td className="num">{light >= need && dark >= need ? <StatusMark status="pass" label={`${need}:1`} /> : <StatusMark status="fail" label={`${need}:1`} />}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <caption>Computed from app/tokens.css when the page is built.</caption>
                </table>
              </div>
              <h3 className="ds-h3">Side by side</h3>
              <div className="ds-schemes">
                {(["scheme-light", "scheme-dark"] as const).map((scheme) => (
                  <div className={`${scheme} ds-scheme`} key={scheme}>
                    <p className="ds-scheme-title">{scheme === "scheme-light" ? "Light" : "Dark"}</p>
                    <p className="ds-scheme-body">Body text sits on paper. <a className="link" href="#color">Links use the accent.</a></p>
                    <div className="ds-row">
                      <span className="button button-compact">Run audit</span>
                      <span className="button button-secondary button-compact">Cancel</span>
                    </div>
                    <div className="ds-row">
                      {(["pass", "partial", "fail", "unchecked"] as Status[]).map((s) => <StatusMark key={s} status={s} />)}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="plates" title="Plates" intro="A plate is a flat field of saturated pigment, like a color plate bound into a book of black and white pages. Plates are where color is allowed to be loud. They keep their value in both themes, like printed color.">
              <div className="ds-plates">
                {PIGMENTS.map(([key, name, use, history]) => {
                  const plate = PLATES[`plate-${key}`];
                  const ink = PLATES[`plate-${key}-ink`];
                  return (
                    <figure className={`plate plate-${key} ds-plate`} key={key}>
                      <div className="ds-plate-top">
                        <span className="ds-plate-name">{name}</span>
                        <span className="tool-tile" style={{ "--tile-size": "48px", background: "var(--plate-ink)", color: "var(--plate)" } as React.CSSProperties}>{key === "cobalt" ? <Mark width={30} height={15} /> : <ToolGlyph name="audit" />}</span>
                      </div>
                      <figcaption>
                        <p>{history}</p>
                        <p className="ds-plate-meta"><span>{plate}</span><span>Ink {ink}</span><span>{ratio(contrast(plate, ink))}</span></p>
                        <p className="ds-plate-use">{use}</p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
              <ul className="ds-rules">
                <li>One plate per view. A second plate cancels the first.</li>
                <li>Plates never carry status. A score or a pass and fail result is always set on paper, so a green or yellow plate can’t be read as a verdict.</li>
                <li>Each tool owns one pigment for its tile, its page header and its tool block. Cobalt belongs to channel47 itself.</li>
                <li>Text on a plate uses that plate’s ink at full strength and is never smaller than 14px.</li>
              </ul>
            </Section>

            <Section id="type" title="Type" intro="Two faces from one family. Instrument Serif speaks in headlines; Instrument Sans does the reading and the work. Both are self-hosted.">
              <div className="ds-type-pair">
                <div className="ds-type-face">
                  <p className="ds-type-glyphs ds-serif"><span>Aa</span><em>Aa</em></p>
                  <p className="ds-type-name">Instrument Serif</p>
                  <p className="ds-type-note">Regular and italic only. Display, headings, the score and quotations. Never bold, never below 20px.</p>
                </div>
                <div className="ds-type-face">
                  <p className="ds-type-glyphs ds-sans"><span style={{ fontWeight: 400 }}>Aa</span><span style={{ fontWeight: 600 }}>Aa</span></p>
                  <p className="ds-type-name">Instrument Sans</p>
                  <p className="ds-type-note">Variable 400 to 700. Reading, interface, data. 500 for labels and actions, 600 for emphasis.</p>
                </div>
              </div>
              <div className="ds-scale">
                {TYPE_SCALE.map(([token, label, family, style, sample]) => (
                  <div className="ds-scale-row" key={token}>
                    <p className="ds-scale-meta"><span>{label}</span><code>--text-{token}</code><span>{SYSTEM[`text-${token}`]}</span></p>
                    <p className="ds-scale-sample" style={{ fontSize: `var(--text-${token})`, fontFamily: family, fontStyle: style, lineHeight: token === "display" || token === "heading" ? 1.02 : token === "subheading" || token === "title" ? 1.2 : 1.5 }}>{sample}</p>
                  </div>
                ))}
              </div>
              <div className="ds-grid-2">
                <Specimen label="Figures" note="Numbers in results and tables use tabular figures, so columns line up.">
                  <p className="ds-figures"><span className="ds-tnum">62 of 100</span><span className="ds-tnum">1,248</span><span className="ds-tnum">3 of 8</span></p>
                </Specimen>
                <Specimen label="Pairing" note="Serif states, sans explains. A serif headline never sits on a serif lede.">
                  <div className="ds-pairing">
                    <p className="ds-pairing-head">Store audit</p>
                    <p className="ds-pairing-body">See how AI shopping agents read your store, and what to fix first.</p>
                  </div>
                </Specimen>
              </div>
              <ul className="ds-rules">
                <li>Sentence case everywhere. No all-caps labels and no letterspaced eyebrows.</li>
                <li>Reading measure is 660px, about 70 characters at body size, with 1.75 leading.</li>
                <li>Monospace only for code, paths and literal values.</li>
              </ul>
            </Section>

            <Section id="space" title="Space and layout" intro="A ten-step scale. Small steps group details; 72 to 144px separate ideas. Pages sit on a 12-column grid inside fluid gutters.">
              <div className="ds-spaces">
                {SPACES.map((step) => (
                  <div className="ds-space" key={step}>
                    <code>--space-{step}</code>
                    <span className="ds-space-bar" style={{ width: `var(--space-${step})` }} />
                    <span className="ds-space-value">{SYSTEM[`space-${step}`]}</span>
                  </div>
                ))}
              </div>
              <h3 className="ds-h3">Measures</h3>
              <div className="ds-measures">
                {[
                  ["reading-width", "Reading", "Prose, piece headers, the run field’s hint text."],
                  ["tool-width", "Tool", "Run fields and results."],
                  ["media-width", "Media", "Figures and screenshots may widen to here."],
                  ["page-width", "Page", "Indexes, compositions and this page."],
                ].map(([token, label, use]) => (
                  <div className="ds-measure" key={token}>
                    <span className="ds-measure-bar" style={{ width: `min(100%, calc(var(--${token}) / 1248px * 100%))` }} />
                    <p><strong>{label}</strong> <code>--{token}</code> {SYSTEM[token]}. {use}</p>
                  </div>
                ))}
              </div>
              <h3 className="ds-h3">Grid</h3>
              <div className="layout-grid ds-columns" aria-hidden="true">
                {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
              </div>
              <p className="ds-note"><code>.layout-grid</code>: 12 columns with 24px gaps above 960px, 6 columns to 720px, then a single column inside 24px gutters. Resize the window to watch it change. Breakpoints: 520, 720, 900 and 960px.</p>
            </Section>

            <Section id="shape" title="Shape" intro="Radius follows role. Things you press are round; things that hold content are softly square; printed things are nearly square.">
              <div className="ds-shapes">
                <Specimen label="Control" note="--radius-control, fully round"><span className="button">Run audit</span></Specimen>
                <Specimen label="Surface" note="--radius-surface, 16px"><span className="ds-shape-box" style={{ borderRadius: "var(--radius-surface)" }} /></Specimen>
                <Specimen label="Media and plates" note="--radius-media, 8px"><span className="ds-shape-box plate plate-cobalt" /></Specimen>
                <Specimen label="Detail" note="--radius-detail, 2px. Inline code."><code className="ds-inline-code">robots.txt</code></Specimen>
              </div>
              <p className="ds-note">Depth is flat. The only shadow is <code>--elevation-popover</code>, for things that float over the page, and the soft shadow under a result resting on a plate.</p>
            </Section>

            <Section id="components" title="Components" intro="Recipes live in app/recipes.css. Every state shown here is the real class, forced into place for reference.">
              <h3 className="ds-h3">Buttons</h3>
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Button states">
                <div className="ds-states">
                  <span />
                  {["Default", "Hover", "Focus", "Pressed", "Disabled", "Busy"].map((state) => <span key={state} className="ds-state-label">{state}</span>)}
                  {[["Primary", ""], ["Secondary", " button-secondary"], ["Quiet", " button-quiet"]].map(([name, cls]) => (
                    <div className="ds-states-row" key={name}>
                      <span className="ds-state-label">{name}</span>
                      <span><button type="button" className={`button${cls}`}>Run audit</button></span>
                      <span><button type="button" className={`button${cls}`} data-force="hover" tabIndex={-1}>Run audit</button></span>
                      <span><button type="button" className={`button${cls}`} data-force="focus" tabIndex={-1}>Run audit</button></span>
                      <span><button type="button" className={`button${cls}`} data-force="active" tabIndex={-1}>Run audit</button></span>
                      <span><button type="button" className={`button${cls}`} disabled>Run audit</button></span>
                      <span><button type="button" className={`button${cls}`} aria-busy="true" tabIndex={-1}><span className="button-progress" aria-hidden="true" />Running</button></span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="ds-note">One primary action per view. Compact buttons are 40px tall but keep a 48px target. Busy buttons say what is happening.</p>

              <h3 className="ds-h3">Links</h3>
              <div className="ds-grid-3">
                <Specimen label="Inline" note="Accent, underlined, thickens on hover."><p className="ds-p">Read the <a className="link" href="#components">structured data guide</a> before you start.</p></Specimen>
                <Specimen label="Quiet" note="Ink with a soft underline, for secondary paths."><p className="ds-p"><a className="link-quiet" href="#components">How the score works</a></p></Specimen>
                <Specimen label="Directional" note="The cue fills; the arrow never moves."><a className="link-direction" href="#compositions">Open the store audit <DirectionCue /></a></Specimen>
              </div>

              <h3 className="ds-h3">Fields</h3>
              <div className="ds-grid-2">
                <Specimen label="Text field" note="Default, focused, invalid and disabled.">
                  <div className="ds-stack">
                    <label className="field"><span className="field-label">Store name</span><input className="field-input" placeholder="Linen and Co." /></label>
                    <label className="field"><span className="field-label">Store name</span><input className="field-input" data-force="focus" defaultValue="Linen and Co." tabIndex={-1} /></label>
                    <label className="field">
                      <span className="field-label">Contact email</span>
                      <input className="field-input" aria-invalid="true" defaultValue="hello@linen" aria-describedby="ds-email-error" />
                      <span className="field-message" id="ds-email-error"><WarningCircle size={16} aria-hidden="true" />Add the part after the @, like linen.com.</span>
                    </label>
                    <label className="field"><span className="field-label">Plan</span><input className="field-input" disabled defaultValue="Free" /><span className="field-hint">Every tool here is free to try.</span></label>
                  </div>
                </Specimen>
                <Specimen label="Email capsule" note="The existing subscription recipe, now with a 3:1 edge and one focus ring.">
                  <div className="ds-stack">
                    <div className="ea-formwrap">
                      <div className="ea-formrow"><input className="ea-in" placeholder="Your email" aria-label="Email address (example)" /><button type="button" className="ea-btn"><span>Subscribe</span></button></div>
                      <p className="ea-helper">Idle</p>
                    </div>
                    <div className="ea-formwrap">
                      <div className="ea-formrow"><input className="ea-in" defaultValue="reader@example.com" aria-label="Email address (sending example)" /><button type="button" className="ea-btn" disabled><span>Subscribe</span><span className="ea-sending">Sending…</span></button></div>
                      <p className="ea-helper">Sending</p>
                    </div>
                    <div className="ea-formwrap">
                      <div className="ea-formrow"><input className="ea-in" defaultValue="reader@example" aria-invalid="true" aria-label="Email address (error example)" /><button type="button" className="ea-btn"><span>Subscribe</span></button></div>
                      <p className="ea-form-error">That address is missing its ending. Check it and try again.</p>
                    </div>
                    <div className="ea-ok"><CheckCircle size={20} aria-hidden="true" /><span className="serif ea-ok-title">You’re subscribed.</span></div>
                  </div>
                </Specimen>
              </div>

              <h3 className="ds-h3">Run field</h3>
              <p className="ds-p ds-measure-text">The input for every tool that takes an address. It accepts a bare domain or a pasted URL and normalizes on submit, so there is no fixed prefix to fight. It stacks below 520px. Try it: submit it empty, or with an address containing “offline”.</p>
              <div className="ds-run-demo"><AuditDemo /></div>

              <h3 className="ds-h3">Tools</h3>
              <div className="ds-grid-2">
                <Specimen label="Tool card" note="Tile, name, one line, metadata. The whole card is one link.">
                  <a className="tool-card plate-viridian" href="#compositions">
                    <span className="tool-tile"><ToolGlyph name="audit" /></span>
                    <span>
                      <span className="tool-card-name">Store audit</span>
                      <span className="tool-card-desc" style={{ display: "block" }}>See how AI shopping agents read your store, and what to fix first.</span>
                      <span className="meta"><span>Free</span><span>In development</span></span>
                    </span>
                    <DirectionCue />
                  </a>
                </Specimen>
                <Specimen label="Tiles" note="One pigment per tool. Glyphs use the mark’s grammar: square ends, 0°, 90° and 45° only.">
                  <div className="ds-row">
                    {(["cobalt", "viridian", "tyrian", "chrome"] as const).map((p) => (
                      <span key={p} className={`tool-tile plate-${p}`} style={{ "--tile-size": "64px" } as React.CSSProperties}><ToolGlyph name="audit" /></span>
                    ))}
                    <span className="tool-tile tool-tile-empty" style={{ "--tile-size": "64px" } as React.CSSProperties}><ToolGlyph name="audit" /></span>
                  </div>
                </Specimen>
              </div>
              <Specimen label="Contents" note="The tool index is set like a book’s table of contents. Names in serif, a dotted leader, price at the right edge." wide>
                <ol className="contents">
                  <li><a className="contents-entry" href="#compositions"><span className="contents-name">Tool name</span><span className="contents-leader" /><span className="contents-status">Free</span><span className="contents-desc">One plain line about what the tool does for the person using it.</span></a></li>
                  <li><a className="contents-entry" href="#compositions"><span className="contents-name">A second tool</span><span className="contents-leader" /><span className="contents-status">In development</span><span className="contents-desc">Entries that are not ready yet still link to a page that says so.</span></a></li>
                </ol>
              </Specimen>

              <h3 className="ds-h3">Tags and metadata</h3>
              <div className="ds-grid-2">
                <Specimen label="Tags" note="Static facts about a thing. Never interactive, never colored.">
                  <div className="ds-row"><span className="tag">Free</span><span className="tag">In development</span><span className="tag tag-outline">Shopify</span><span className="tag tag-outline">Sample result</span></div>
                </Specimen>
                <Specimen label="Metadata" note="Plain words separated by space, not by dots or bars.">
                  <p className="meta"><span>shop.example.com</span><span>Checked 26 November 2026</span><span>35 requests</span></p>
                </Specimen>
              </div>

              <h3 className="ds-h3">Table</h3>
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Sample checks by area">
                <table className="data-table">
                  <thead><tr><th>Area</th><th>What it covers</th><th className="num">Passing</th><th className="num">Checks</th></tr></thead>
                  <tbody>
                    <tr><td>Access</td><td>Whether agents can reach and load the store</td><td className="num">2</td><td className="num">3</td></tr>
                    <tr><td>Products</td><td>Prices, stock and details an agent can read</td><td className="num">1</td><td className="num">2</td></tr>
                    <tr><td>Trust</td><td>Policies, contact details and identity</td><td className="num">1</td><td className="num">2</td></tr>
                    <tr><td>Checkout</td><td>Whether an agent could complete a purchase</td><td className="num">0</td><td className="num">1</td></tr>
                  </tbody>
                  <caption>Sample data. Numbers align on tabular figures; the header rule is ink, row rules are quiet.</caption>
                </table>
              </div>

              <h3 className="ds-h3">Code</h3>
              <div className="ds-grid-2">
                <Specimen label="Inline" note="Paths and literal values only."><p className="ds-p">Add a <code className="ds-inline-code">sitemap.xml</code> link to <code className="ds-inline-code">robots.txt</code>.</p></Specimen>
                <Specimen label="Block" note="Copy sits in its own column and reports success or failure."><CodeBlock code={"User-agent: *\nAllow: /\nSitemap: https://shop.example.com/sitemap.xml"} /></Specimen>
              </div>

              <h3 className="ds-h3">Callouts</h3>
              <div className="ds-grid-2">
                <div className="callout"><Info size={20} aria-hidden="true" /><div><p className="callout-title">What the audit can’t see</p><p>Programs you join off the site, like merchant accounts, don’t show up on the storefront, so they are listed but not scored.</p></div></div>
                <div className="callout callout-caution"><Warning size={20} aria-hidden="true" /><div><p className="callout-title">Before you change robots.txt</p><p>Keep a copy of the current file. A wrong rule can hide the whole store from search.</p></div></div>
              </div>
            </Section>

            <Section id="results" title="Results" intro="A result reads like a well set page: the score, one plain sentence, the measure, then what to fix, most serious first. It always sits on paper.">
              <div className="ds-result"><SampleResult /></div>
              <div className="ds-grid-2">
                <Specimen label="Status" note="Shape first, then color, then a word. The four silhouettes stay distinct in grayscale.">
                  <div className="ds-status-legend">
                    {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                      <p key={s}><StatusMark status={s} /><span>{{ pass: "The check passed.", partial: "Part of it works.", fail: "It is missing or broken.", unchecked: "It could not run. It never counts against the score." }[s]}</span></p>
                    ))}
                  </div>
                </Specimen>
                <Specimen label="No score" note="When a store blocks part of the scan, the ruler stays empty rather than showing a false number.">
                  <Ruler />
                </Specimen>
              </div>
            </Section>

            <Section id="states" title="States" intro="Every tool has four moments besides the result. Each one tells the person what is happening or what to do next.">
              <div className="ds-grid-2">
                <Specimen label="Empty" note="An invitation to act.">
                  <div className="state state-empty">
                    <p className="state-title">No audits yet</p>
                    <p className="state-body">Paste a store address above to run your first one. Results stay in this browser.</p>
                  </div>
                </Specimen>
                <Specimen label="Running" note="Real phases, each with its own state, plus a way out.">
                  <div className="ds-running"><Steps current={2} /><button type="button" className="button button-secondary button-compact">Cancel</button></div>
                </Specimen>
                <Specimen label="Error" note="What happened and how to fix it. Errors don’t apologize.">
                  <UnreachableState />
                </Specimen>
                <Specimen label="Invalid input" note="Said under the field, tied to it with aria-describedby.">
                  <div className="run-field">
                    <div className="run-row"><input className="run-input" defaultValue="shop example" aria-invalid="true" aria-label="Store address (invalid example)" /><span className="button">Run audit</span></div>
                    <div className="run-foot"><p className="field-message"><WarningCircle size={16} aria-hidden="true" />Enter a store address, like shop.example.com.</p></div>
                  </div>
                </Specimen>
              </div>
            </Section>

            <Section id="motion" title="Motion" intro="Motion answers a person’s action or marks one moment. Nothing loops for decoration, nothing drifts, and reduced motion removes all of it.">
              <ul className="ds-rules">
                <li>Answer the hand. Presses compress 3% in 160ms; hovers change color, not position.</li>
                <li>One orchestrated moment per view: the mark’s arrival, the cobalt wash, the plate opening or the ruler’s measure.</li>
                <li>Report, don’t perform. A confirmation settles once. Progress shows only while real work is running.</li>
                <li>Scroll belongs to the reader. Nothing intercepts, snaps or drives scrolling.</li>
              </ul>
              <div className="ds-grid-2">
                <Specimen label="Curves" note="Each easing token over its paired duration."><EasingLab /></Specimen>
                <Specimen label="The measure" note="The ruler marker travels to its value once, over --motion-measure. The number never counts up."><RulerReplay /></Specimen>
              </div>
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Motion durations">
                <table className="data-table ds-table">
                  <thead><tr><th>Token</th><th>Use</th><th className="num">Value</th></tr></thead>
                  <tbody>{MOTION_TOKENS.map(([token, use]) => <tr key={token}><td><code>{token}</code></td><td>{use}</td><td className="num">{SYSTEM[token.slice(2)]}</td></tr>)}</tbody>
                </table>
              </div>
            </Section>

            <Section id="awe" title="Color and awe" intro="The pages are quiet so that a few moments can be loud. These are the only places color and spectacle are allowed, and each one is earned by something the person did or reached.">
              <div className="table-scroll" tabIndex={0} role="region" aria-label="Allowed moments">
                <table className="data-table ds-table">
                  <thead><tr><th>Moment</th><th>Where</th><th>Earned by</th></tr></thead>
                  <tbody>
                    <tr><td>The mark is drawn and printed</td><td>Home, once per visit, and on request</td><td>Arriving</td></tr>
                    <tr><td>The cobalt wash</td><td>The menu</td><td>Opening it</td></tr>
                    <tr><td>The plate opens</td><td>The end of a piece, where reading turns into a tool</td><td>Reading to the end</td></tr>
                    <tr><td>The measure</td><td>A result</td><td>Running the tool</td></tr>
                    <tr><td>A tool’s pigment</td><td>Its tile, page header and tool block</td><td>Choosing that tool</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="ds-rules">
                <li>Never two at once. A page with a plate does not also run a page arrival over the tool.</li>
                <li>Never on a timer. Nothing starts by itself after the page has settled.</li>
                <li>Never instead of content. If the moment were removed, nothing would be lost but delight.</li>
              </ul>
              <p className="ds-note">Two live examples on this page: open the menu from the header, and scroll to the end of the sample piece below to watch the plate open.</p>
            </Section>

            <Section id="access" title="Accessibility" intro="The quality floor, built in rather than added.">
              <div className="ds-grid-2">
                <Specimen label="Focus" note="2px accent ring, offset from the shape. Plate ink on plates.">
                  <div className="ds-row ds-focus-row">
                    <button type="button" className="button" data-force="focus" tabIndex={-1}>Run audit</button>
                    <a className="link" href="#access" data-force="focus" tabIndex={-1}>Inline link</a>
                    <span className="plate plate-cobalt ds-focus-plate"><button type="button" className="button plate-button" data-force="focus" tabIndex={-1}>On a plate</button></span>
                  </div>
                </Specimen>
                <Specimen label="Hit areas" note="Every target is at least 48 by 48, even when it looks smaller.">
                  <div className="ds-row ds-hit-row">
                    <span className="ds-hit"><span className="icon-btn" aria-hidden="true"><DotsThree size={28} weight="bold" /></span></span>
                    <span className="ds-hit"><span className="button button-compact">Compact</span></span>
                    <span className="ds-hit"><span className="icon-btn" aria-hidden="true"><DirectionCue /></span></span>
                  </div>
                </Specimen>
              </div>
              <ul className="ds-rules">
                <li>Contrast: text 4.5:1 and field edges 3:1 in both themes, checked in the table above.</li>
                <li>Color is never alone: status has a shape and a word, links are underlined in prose.</li>
                <li>Live results: each phase is announced politely, the form is aria-busy while running, and focus moves to the result or the error when it arrives.</li>
                <li>The ruler is an image with a text label, so it is never mistaken for a slider.</li>
                <li>Reduced motion: no arrivals, no mark animation, no plate opening, no ruler travel, no spinning. The menu becomes an ordinary list.</li>
                <li>Fields are 16px so phones don’t zoom. URLs use the URL keyboard, with no autocapitalize or spellcheck.</li>
              </ul>
            </Section>

            <Section id="brand-kit" title="Brand kit" intro="Generated by pnpm brand:build from the mark outlines and the color tokens. SVG is the master; PNGs are 1024px wide unless noted.">
              <div className="ds-kit-previews">
                <figure className="ds-kit-preview"><img src="/brand/channel47-avatar.png" alt="The 47 mark in paper on an ink square." width={160} height={160} /><figcaption>Avatar</figcaption></figure>
                <figure className="ds-kit-preview"><img src="/brand/channel47-avatar-cobalt.png" alt="The 47 mark in plate ink on the cobalt plate." width={160} height={160} /><figcaption>Avatar, cobalt plate</figcaption></figure>
                <figure className="ds-kit-preview ds-kit-card"><img src="/brand/channel47-card.png" alt="Social card base: paper with the 47 on a cobalt plate at the right." width={305} height={160} /><figcaption>Social card base</figcaption></figure>
              </div>
              <ul className="ds-downloads">
                {BRAND_FILES.map(([path, label]) => {
                  const file = brandFile(path);
                  return (
                    <li key={path}>
                      <a className="ds-download" href={`/${path}`} download>
                        <span className="ds-download-name">{label}<span className="tag tag-outline">{path.split(".").pop()?.toUpperCase() === "SVG" ? "SVG" : "PNG"}</span></span>
                        <span className="meta"><span>{path.split("/").pop()}</span>{file.dimensions ? <span>{file.dimensions}</span> : null}<span>{file.size}</span></span>
                        <ArrowLineDown size={20} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className="ds-note">Fonts: Instrument Serif and Instrument Sans, both under the SIL Open Font License. Live social previews are rendered by lib/og-image.tsx with the same treatment as the card base.</p>
                          </Section>

            <Section id="compositions" title="Compositions" intro="Built only from the system above. Copy is sample copy.">
              <h3 className="ds-h3">Homepage, tools first</h3>
              <div className="ds-frame">
                <div className="ds-mini-header">
                  <Mark width={48} height={24} />
                  <span className="ds-mini-nav"><a className="link-quiet" href="#compositions">Tools</a><span className="icon-btn" aria-hidden="true"><DotsThree size={28} weight="bold" /></span></span>
                </div>
                <div className="ds-hero">
                  <h4 className="ds-hero-title">Free tools for marketing on a web that AI agents read.</h4>
                  <p className="ds-hero-lede">Start with the store audit. See how AI shopping agents read your store, and what to fix first.</p>
                  <div className="ds-hero-run">
                    <div className="run-field run-large">
                      <div className="run-row"><input className="run-input" placeholder="yourstore.com" aria-label="Store address (composition)" /><span className="button">Run audit</span></div>
                      <div className="run-foot"><p>Free. No account needed.</p></div>
                    </div>
                  </div>
                  <ol className="contents ds-hero-contents">
                    <li><a className="contents-entry" href="#compositions"><span className="contents-name">Store audit</span><span className="contents-leader" /><span className="contents-status">Free</span><span className="contents-desc">How discoverable your store is to AI shopping agents.</span></a></li>
                    <li><div className="contents-entry ds-contents-next"><span className="contents-name">More tools are in progress</span><span className="contents-leader" /><span className="contents-status">Soon</span></div></li>
                  </ol>
                </div>
              </div>

              <h3 className="ds-h3">Tool page header</h3>
              <div className="ds-frame">
                <div className="ds-toolhead plate-viridian">
                  <span className="tool-tile"><ToolGlyph name="audit" /></span>
                  <div>
                    <p className="meta"><a className="link-quiet" href="#compositions">Tools</a></p>
                    <h4 className="ds-toolhead-title">Store audit</h4>
                    <p className="ds-toolhead-desc">Paste a store address and see it the way AI shopping agents read it: what they can reach, what they can read, and what to fix first.</p>
                    <div className="ds-row" style={{ marginTop: "var(--space-4)" }}><span className="tag">Free</span><span className="tag">In development</span><span className="tag tag-outline">Any store address</span></div>
                  </div>
                </div>
                <div className="ds-toolhead-run">
                  <div className="run-field">
                    <div className="run-row"><input className="run-input" placeholder="yourstore.com" aria-label="Store address (tool header composition)" /><span className="button">Run audit</span></div>
                    <div className="run-foot"><p>Takes about 30 seconds. Nothing is stored.</p></div>
                  </div>
                  <dl className="ds-areas">
                    {[["Access", "Can agents reach and load the store?"], ["Products", "Can they read prices, stock and details?"], ["Trust", "Can they find policies and contact details?"], ["Checkout", "Could they complete a purchase?"]].map(([name, q]) => (
                      <div key={name}><dt>{name}</dt><dd>{q}</dd></div>
                    ))}
                  </dl>
                </div>
              </div>

            </Section>

          </div>
        </div>

        <section id="piece" className="ds-finale" aria-labelledby="piece-title">
          <header className="ds-section-head">
            <h2 id="piece-title" className="ds-h2">A piece that ends in a tool</h2>
            <p className="ds-intro">The core format: careful long-form writing that ends in a working tool. The reading column is quiet paper. When the reader reaches the end, the tool’s plate opens from a card around the tool to the full width of the window, and the piece becomes something they can use. Scroll down to see it.</p>
          </header>
              <article className="ds-piece">
                <header className="ds-piece-head">
                  <p className="meta"><span>Sample piece</span><span>Sample copy</span></p>
                  <h3 className="ds-piece-title">What a shopping agent sees</h3>
                  <p className="ds-piece-dek">A store can look complete to a person and still be thin to an agent.</p>
                </header>
                <div className="st-prose ds-piece-prose">
                  <p>When a shopper asks an AI assistant for a linen shirt under fifty dollars, the assistant does not browse the way a person does. In most cases it requests a few pages, reads what the HTML and structured data say, and decides which products it can describe with confidence.</p>
                  <p>That reading is literal. A price drawn by JavaScript after the page loads may not exist for it. A return policy set inside an image is a blank. A crawler blocked in robots.txt never arrives at all.</p>
                  <blockquote><p>An agent can only recommend what it can read.</p></blockquote>
                  <p>None of this is new. Printed catalogs, phone directories and search engines each rewarded the stores that described themselves plainly. Agents are the newest reader in a long line, and they are the most literal one yet.</p>
                  <figure className="ds-piece-figure">
                    <div className="ds-seen">
                      <div className="ds-seen-person">
                        <span className="ds-seen-image" aria-hidden="true" />
                        <p className="ds-seen-name">Linen shirt</p>
                        <p className="ds-seen-price">$48</p>
                        <p className="ds-seen-small">Free returns within 30 days</p>
                      </div>
                      <dl className="ds-seen-agent">
                        {([["name", "Linen shirt", "pass"], ["price", "Not found", "fail"], ["availability", "In stock", "pass"], ["returns", "Not found", "fail"]] as [string, string, Status][]).map(([k, v, s]) => (
                          <div key={k}><dt><code>{k}</code></dt><dd><StatusGlyph status={s} /><span>{v}</span></dd></div>
                        ))}
                      </dl>
                    </div>
                    <figcaption>The same product as a person sees it and as an agent reads it. Illustration.</figcaption>
                  </figure>
                  <p>The audit below does the same kind of reading against a store you choose, then lists what to fix first.</p>
                </div>
              </article>
              <div className="ds-tool-block">
                <ToolBlock plate="viridian" labelledBy="ds-block-title">
                  <div className="tool-block-head">
                    <span className="tool-tile"><ToolGlyph name="audit" /></span>
                    <div>
                      <h3 id="ds-block-title" className="tool-block-title">Try it on a store you know</h3>
                      <p className="tool-block-desc">Store audit. Free, and nothing is stored.</p>
                    </div>
                  </div>
                  <AuditDemo large />
                </ToolBlock>
              </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
