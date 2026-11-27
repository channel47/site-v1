"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatedMark, type MarkMotion } from "@/components/site/animated-mark";

const ARRIVAL_MS = 1400;
const HOVER_MS = 960;

/** The construction the outlines are drawn on: module edges and the bridge's 45°. */
export function ConstructionLines() {
  const xs = [0, 7, 14, 21, 27, 34, 41, 48];
  const ys = [0, 7, 11, 14, 17, 18, 24];
  return (
    <svg className="mark-construction" viewBox="-4 -4 56 32" aria-hidden="true">
      {xs.map((x) => <line key={`x${x}`} x1={x} x2={x} y1={-4} y2={28} />)}
      {ys.map((y) => <line key={`y${y}`} x1={-4} x2={52} y1={y} y2={y} />)}
      <line className="mark-construction-diagonal" x1={30} y1={28} x2={52} y2={6} />
      <line className="mark-construction-diagonal" x1={20} y1={28} x2={52} y2={-4} />
    </svg>
  );
}

/** A live, replayable and scrubbable stage for the 47 in motion. */
export function MarkLab() {
  const [motion, setMotion] = useState<{ mode: MarkMotion; play: number }>({ mode: "arrival", play: 0 });
  const [slow, setSlow] = useState(false);
  const [construction, setConstruction] = useState(false);
  const [position, setPosition] = useState(100);
  const [scrubbing, setScrubbing] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const factor = slow ? 4 : 1;
  const total = (motion.mode === "hover" ? HOVER_MS : ARRIVAL_MS) * factor;

  const play = (mode: MarkMotion) => {
    setScrubbing(false);
    setPosition(100);
    setMotion(({ play }) => ({ mode, play: play + 1 }));
  };

  useEffect(() => {
    if (!scrubbing) return;
    const animations = stage.current?.getAnimations({ subtree: true }) ?? [];
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = (position / 100) * total;
    }
  }, [position, scrubbing, total, motion]);

  return (
    <div className="mark-lab">
      <div
        ref={stage}
        className="mark-lab-stage"
        data-construction={construction ? "" : undefined}
        style={{ "--motion-logo": `${ARRIVAL_MS * factor}ms`, "--motion-logo-hover": `${HOVER_MS * factor}ms` } as CSSProperties}
      >
        {construction ? <ConstructionLines /> : null}
        <AnimatedMark mode={motion.mode} play={motion.play} className="mark-lab-mark" />
      </div>
      <div className="mark-lab-controls">
        <button type="button" className="button button-compact" onClick={() => play("arrival")}>Play arrival</button>
        <button type="button" className="button button-secondary button-compact" onClick={() => play("hover")}>Play hover</button>
        <label className="mark-lab-toggle">
          <input type="checkbox" checked={slow} onChange={(event) => { setSlow(event.target.checked); play(motion.mode); }} />
          Quarter speed
        </label>
        <label className="mark-lab-toggle">
          <input type="checkbox" checked={construction} onChange={(event) => setConstruction(event.target.checked)} />
          Construction
        </label>
        <label className="mark-lab-scrub">
          <span>Scrub the {motion.mode === "hover" ? "hover" : "arrival"}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(event) => { setScrubbing(true); setPosition(Number(event.target.value)); }}
          />
          <output>{Math.round((position / 100) * total / factor)}ms</output>
        </label>
      </div>
    </div>
  );
}
