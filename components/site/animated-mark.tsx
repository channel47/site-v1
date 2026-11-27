"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { MARK_HEIGHT, MARK_PATH, MARK_VIEWBOX, MARK_WIDTH } from "./mark";

// The master cut into six exact sub-shapes (not clipped windows, whose edges
// leak hairlines mid-flight). Each travels along its own axis, the bridge along
// its 45°, in drawing order. Inner joints overlap by 0.3 units so abutting
// pieces show no antialiasing seam; the complete outline prints over them at rest.
export const MARK_PIECES = [
  { d: "M0 0H7V18H0Z", dx: -7, dy: 0, delay: 0 },
  { d: "M6.7 11H14.3V18H6.7Z", dx: 0, dy: 8, delay: 0.05 },
  { d: "M14 0H21V24H14Z", dx: 0, dy: -8, delay: 0.1 },
  { d: "M27 0H48V7H27Z", dx: 7, dy: 0, delay: 0.15 },
  { d: "M41.3 6.7H48V10L41 17H34V14Z", dx: 6, dy: -6, delay: 0.2 },
  { d: "M34 16.7H41V24H34Z", dx: 0, dy: 8, delay: 0.25 },
] as const;
const PIECES = MARK_PIECES;

export type MarkMotion = "arrival" | "hover" | "still";

/** Finish each hover cycle even after the pointer leaves. Rapid re-entry
 * cannot interrupt it; reduced motion and touch never start a hover replay. */
export function useMarkReplay(initial: MarkMotion = "still") {
  const [motion, setMotion] = useState({ mode: initial, play: 0 });
  const replay = () => setMotion(({ play }) => ({ mode: "arrival", play: play + 1 }));
  const hover = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" ||
      !matchMedia("(hover: hover) and (pointer: fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mark = event.currentTarget.querySelector(".c47-mark");
    if (mark?.getAnimations({ subtree: true }).some(animation => animation.playState === "running")) return;
    setMotion(({ play }) => ({ mode: "hover", play: play + 1 }));
  };
  return { motion, replay, hover };
}

export function AnimatedMark({ play = 0, mode = "arrival", className }: { play?: number; mode?: MarkMotion; className?: string }) {
  return (
    <svg className={className ? `c47-mark ${className}` : "c47-mark"} data-motion={mode} aria-hidden="true" viewBox={MARK_VIEWBOX} width={MARK_WIDTH} height={MARK_HEIGHT} fill="currentColor">
      <g key={play}>
        <g className="c47-pieces">
          {PIECES.map(({ d, dx, dy, delay }, index) => (
            <g key={index} className="c47-piece" style={{
              "--piece-x": `${dx}px`,
              "--piece-y": `${dy}px`,
              "--piece-delay": delay,
            } as CSSProperties}>
              <path d={d} />
            </g>
          ))}
        </g>
        {mode === "hover" ? <path className="c47-under" d={MARK_PATH} /> : null}
        <path className="c47-complete" d={MARK_PATH} />
      </g>
    </svg>
  );
}
