"use client";

import { useState, type CSSProperties } from "react";
import { Ruler } from "./audit-parts";

const CURVES = [
  ["--ease-out", "--motion-ui", "Color and opacity"],
  ["--ease-settle", "--motion-disclosure", "Objects, disclosures, presses"],
  ["--ease-arrival", "--motion-reveal", "Page arrival"],
  ["--ease-impression", "--motion-logo", "The mark's ink impression"],
  ["--ease-menu", "--motion-menu-open", "The cobalt menu wash"],
] as const;

/** Each curve runs over its paired duration token when played. */
export function EasingLab() {
  const [played, setPlayed] = useState(false);
  return (
    <div className="easing-lab">
      <button type="button" className="button button-compact" onClick={() => setPlayed((value) => !value)} aria-pressed={played}>
        {played ? "Return" : "Play the curves"}
      </button>
      <ul className="easing-rows">
        {CURVES.map(([ease, duration, use]) => (
          <li key={ease} className="easing-row">
            <span className="easing-name"><code>{ease}</code><span>{use}</span></span>
            <span className="easing-track" data-played={played ? "" : undefined}>
              <span className="easing-dot" style={{ transitionTimingFunction: `var(${ease})`, transitionDuration: `var(${duration})` } as CSSProperties} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The result's one orchestrated motion: the marker travels to its value once. */
export function RulerReplay({ score = 62 }: { score?: number }) {
  const [key, setKey] = useState(0);
  return (
    <div className="ruler-replay">
      <Ruler key={key} score={score} />
      <button type="button" className="button button-secondary button-compact" onClick={() => setKey((value) => value + 1)}>Replay the measure</button>
    </div>
  );
}
