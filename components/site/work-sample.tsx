"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import styles from "./work-sample.module.css";

const LAMELLA_COUNT = 47;
const WAVE_DURATION_MS = 4100;
const ARRIVAL_DELAY_MS = 180;
const MIN_REPLAY_INTERVAL_MS = 240;
const MAX_CONCURRENT_WAVES = 2;

const VIEW_WIDTH = 600;
const VIEW_HEIGHT = 600;
const ORIGIN_X = 288;
const ORIGIN_Y = 262;
const PROJECTION_SCALE = 1.18;
const CAMERA_DISTANCE = 1450;
const GROUND_Y = -175;

const SPINE_LENGTH = 444;
const HALF_BLADE_WIDTH = 3.25;
const HALF_BLADE_THICKNESS = 1.3;
const MAX_BLADE_LENGTH = 258;
const WING_POS_RATIO = 0.565;
const WING_NEG_RATIO = 0.435;

interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface Vec2 {
  readonly x: number;
  readonly y: number;
}

interface LamellaGeometry {
  readonly shadowPoints: string;
  readonly shadowOpacity: string;
  readonly broadPoints: string;
  readonly broadFill: string;
  readonly broadVisible: boolean;
  readonly sidePoints: string;
  readonly sideFill: string;
  readonly capPoints: string;
  readonly capFill: string;
  readonly capVisible: boolean;
  readonly edgeX1: string;
  readonly edgeY1: string;
  readonly edgeX2: string;
  readonly edgeY2: string;
  readonly edgeOpacity: string;
}

interface SpineSegment {
  readonly x1: string;
  readonly y1: string;
  readonly x2: string;
  readonly y2: string;
}

interface BladeNodeRefs {
  shadow: SVGPolygonElement | null;
  broad: SVGPolygonElement | null;
  side: SVGPolygonElement | null;
  cap: SVGPolygonElement | null;
  edge: SVGLineElement | null;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function scale(v: Vec3, s: number): Vec3 {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function formatCoordinate(n: number): string {
  const clean = Math.abs(n) < 0.005 ? 0 : n;
  return clean.toFixed(2);
}

function quadPoints(a: Vec2, b: Vec2, c: Vec2, d: Vec2): string {
  return `${formatCoordinate(a.x)},${formatCoordinate(a.y)} ${formatCoordinate(b.x)},${formatCoordinate(b.y)} ${formatCoordinate(c.x)},${formatCoordinate(c.y)} ${formatCoordinate(d.x)},${formatCoordinate(d.y)}`;
}

// Inclined architectural spine (24 deg elevation) and orthonormal parallel blade plane basis
const SPINE_TILT = (24 * Math.PI) / 180;
const AXIS_SPINE: Vec3 = {
  x: Math.cos(SPINE_TILT),
  y: Math.sin(SPINE_TILT),
  z: 0,
};
const AXIS_UP_PLANE: Vec3 = {
  x: -Math.sin(SPINE_TILT),
  y: Math.cos(SPINE_TILT),
  z: 0,
};
const AXIS_DEPTH: Vec3 = { x: 0, y: 0, z: 1 };

// Elevated 3/4 architectural camera
const CAM_YAW = (32 * Math.PI) / 180;
const CAM_PITCH = (16 * Math.PI) / 180;
const VIEW_DIR: Vec3 = normalize({
  x: Math.cos(CAM_PITCH) * Math.sin(CAM_YAW),
  y: Math.sin(CAM_PITCH),
  z: Math.cos(CAM_PITCH) * Math.cos(CAM_YAW),
});
const CAMERA_POS: Vec3 = scale(VIEW_DIR, CAMERA_DISTANCE);
const CAM_RIGHT: Vec3 = normalize(cross({ x: 0, y: 1, z: 0 }, VIEW_DIR));
const CAM_UP: Vec3 = cross(VIEW_DIR, CAM_RIGHT);

// Studio light rig: primary grazing key, cool rear sapphire rim, mineral ground bounce
const KEY_LIGHT: Vec3 = normalize({ x: -0.55, y: 0.64, z: 0.54 });
const RIM_LIGHT: Vec3 = normalize({ x: 0.66, y: 0.54, z: -0.52 });
const HALF_KEY: Vec3 = normalize(add(KEY_LIGHT, VIEW_DIR));
const HALF_RIM: Vec3 = normalize(add(RIM_LIGHT, VIEW_DIR));

// Overhead directional shadow projection slope onto the mineral ground plane
const SHADOW_SLOPE_X = 0.15;
const SHADOW_SLOPE_Z = 0.16;

function projectPoint(p: Vec3): Vec2 {
  const depth = dot(p, VIEW_DIR);
  const perspective = CAMERA_DISTANCE / (CAMERA_DISTANCE - depth);
  const s = PROJECTION_SCALE * perspective;
  return {
    x: ORIGIN_X + dot(p, CAM_RIGHT) * s,
    y: ORIGIN_Y - dot(p, CAM_UP) * s,
  };
}

function projectToGround(p: Vec3): Vec2 {
  const height = Math.max(8, p.y - GROUND_Y);
  return projectPoint({
    x: p.x + height * SHADOW_SLOPE_X,
    y: GROUND_Y,
    z: p.z + height * SHADOW_SLOPE_Z,
  });
}

function shadeUltramarine(
  normal: Vec3,
  isSideFace: boolean,
  bladeTangent: Vec3
): string {
  const diffKey = Math.max(0, dot(normal, KEY_LIGHT));
  const diffRim = Math.max(0, dot(normal, RIM_LIGHT));
  const specKey = Math.pow(Math.max(0, dot(normal, HALF_KEY)), 22);
  const specRim = Math.pow(Math.max(0, dot(normal, HALF_RIM)), 20);
  const bounce = Math.max(0, -normal.y) * 0.12;
  const fresnel = Math.pow(1 - Math.min(1, Math.abs(dot(normal, VIEW_DIR))), 2.6);

  if (isSideFace) {
    // Subtle brushed-metal anisotropy along the machined side thickness
    const tangentAlign = Math.abs(dot(bladeTangent, HALF_KEY));
    const brushed = 0.48 + 0.52 * Math.pow(1 - tangentAlign, 2);
    const lum = clamp(0.24 + 0.36 * diffKey + 0.44 * diffRim + 0.16 * brushed, 0, 1.15);
    const spec = clamp(0.24 * specRim + 0.24 * brushed * fresnel + 0.18 * specKey, 0, 1);

    const r = Math.round(clamp(18 + 38 * Math.pow(lum, 1.35) + 92 * spec, 0, 255));
    const g = Math.round(clamp(38 + 78 * Math.pow(lum, 1.2) + 124 * spec, 0, 255));
    const b = Math.round(clamp(108 + 132 * Math.pow(lum, 0.85) + 46 * spec, 0, 255));
    return `rgb(${r},${g},${b})`;
  }

  const lum = clamp(0.14 + 0.72 * diffKey + 0.26 * diffRim + bounce, 0, 1.15);
  const spec = clamp(
    0.42 * specKey + 0.16 * specRim + 0.1 * fresnel * (0.3 + 0.7 * diffKey),
    0,
    1
  );

  const r = Math.round(clamp(9 + 28 * Math.pow(lum, 1.55) + 88 * spec, 0, 255));
  const g = Math.round(clamp(21 + 66 * Math.pow(lum, 1.38) + 122 * spec, 0, 255));
  const b = Math.round(clamp(86 + 172 * Math.pow(lum, 0.78) + 52 * spec, 0, 255));
  return `rgb(${r},${g},${b})`;
}

function restTwistAngle(u: number): number {
  // Smooth 210 deg helical progression (-55 deg to +155 deg) with gentle sculptural S-weighting
  const eased = u - 0.045 * Math.sin(2 * Math.PI * u);
  return ((-55 + 210 * eased) * Math.PI) / 180;
}

function bladeLength(u: number): number {
  const envelope = 0.66 + 0.34 * Math.pow(Math.sin(Math.PI * u), 0.72);
  return MAX_BLADE_LENGTH * envelope;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function evaluateWaveDelta(u: number, progress: number): number {
  if (progress <= 0 || progress >= 1) return 0;

  const travel = progress - (0.06 * Math.sin(2 * Math.PI * progress)) / (2 * Math.PI);
  const crest = -0.26 + 1.56 * travel;
  const dist = u - crest;

  // Primary travelling torsion swell with a weighted, damped mechanical settle
  const primary = Math.exp(-Math.pow(dist / 0.125, 2));
  const rebound = -0.18 * Math.exp(-Math.pow((dist + 0.2) / 0.135, 2));
  const settle = 0.04 * Math.exp(-Math.pow((dist + 0.37) / 0.14, 2));

  const boundary =
    smoothstep(0, 0.06, progress) * (1 - smoothstep(0.92, 1, progress));

  return 1.08 * boundary * (primary + rebound + settle);
}

function computeLamellaGeometry(index: number, deltaTheta: number): LamellaGeometry {
  const u = index / (LAMELLA_COUNT - 1);
  const station = (u - 0.5) * SPINE_LENGTH;
  const center = scale(AXIS_SPINE, station);

  const theta = restTwistAngle(u) + deltaTheta;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const dirU: Vec3 = {
    x: cosT * AXIS_UP_PLANE.x + sinT * AXIS_DEPTH.x,
    y: cosT * AXIS_UP_PLANE.y + sinT * AXIS_DEPTH.y,
    z: cosT * AXIS_UP_PLANE.z + sinT * AXIS_DEPTH.z,
  };
  const dirN: Vec3 = {
    x: -sinT * AXIS_UP_PLANE.x + cosT * AXIS_DEPTH.x,
    y: -sinT * AXIS_UP_PLANE.y + cosT * AXIS_DEPTH.y,
    z: -sinT * AXIS_UP_PLANE.z + cosT * AXIS_DEPTH.z,
  };

  const len = bladeLength(u);
  const uPos = len * WING_POS_RATIO;
  const uNeg = -len * WING_NEG_RATIO;

  const frontA = scale(AXIS_SPINE, HALF_BLADE_WIDTH);
  const backA = scale(AXIS_SPINE, -HALF_BLADE_WIDTH);
  const posU = scale(dirU, uPos);
  const negU = scale(dirU, uNeg);
  const topN = scale(dirN, HALF_BLADE_THICKNESS);
  const botN = scale(dirN, -HALF_BLADE_THICKNESS);

  const frontPosMid = add(add(center, frontA), posU);
  const frontNegMid = add(add(center, frontA), negU);
  const backNegMid = add(add(center, backA), negU);
  const backPosMid = add(add(center, backA), posU);

  // Grounded shadow quad projected onto mineral plane
  const shA = projectToGround(frontPosMid);
  const shB = projectToGround(frontNegMid);
  const shC = projectToGround(backNegMid);
  const shD = projectToGround(backPosMid);
  const centerHeight = Math.max(20, center.y - GROUND_Y);
  const shadowAlpha = clamp(1.02 - (centerHeight - 75) / 360, 0.38, 0.88);

  // 8 box corners projected to 2D
  const fpt = projectPoint(add(frontPosMid, topN));
  const fmt = projectPoint(add(frontNegMid, topN));
  const kmt = projectPoint(add(backNegMid, topN));
  const kpt = projectPoint(add(backPosMid, topN));

  const fpb = projectPoint(add(frontPosMid, botN));
  const fmb = projectPoint(add(frontNegMid, botN));
  const kmb = projectPoint(add(backNegMid, botN));
  const kpb = projectPoint(add(backPosMid, botN));

  const toCamera: Vec3 = {
    x: CAMERA_POS.x - center.x,
    y: CAMERA_POS.y - center.y,
    z: CAMERA_POS.z - center.z,
  };

  // Exact perspective backface culling for the broad faces
  const nDotCam = dot(dirN, toCamera);
  let broadVisible = true;
  let broadPoints = "";
  let broadFill = "rgb(20,49,192)";
  let visibleBroadNormal: Vec3 = dirN;

  if (nDotCam > HALF_BLADE_THICKNESS) {
    broadPoints = quadPoints(fpt, fmt, kmt, kpt);
    broadFill = shadeUltramarine(dirN, false, dirU);
    visibleBroadNormal = dirN;
  } else if (nDotCam < -HALF_BLADE_THICKNESS) {
    const negN: Vec3 = { x: -dirN.x, y: -dirN.y, z: -dirN.z };
    broadPoints = quadPoints(fpb, kpb, kmb, fmb);
    broadFill = shadeUltramarine(negN, false, dirU);
    visibleBroadNormal = negN;
  } else {
    broadVisible = false;
    visibleBroadNormal = nDotCam >= 0 ? dirN : { x: -dirN.x, y: -dirN.y, z: -dirN.z };
  }

  // Front machined side face (+AXIS_SPINE) is always camera-facing
  const sidePoints = quadPoints(fpt, fpb, fmb, fmt);
  const sideFill = shadeUltramarine(AXIS_SPINE, true, dirU);

  // End-cap culling
  const uDotCam = dot(dirU, toCamera);
  let capVisible = false;
  let capPoints = "0,0";
  let capFill = broadFill;

  if (uDotCam > uPos) {
    capVisible = true;
    capPoints = quadPoints(fpt, kpt, kpb, fpb);
    capFill = shadeUltramarine(dirU, false, AXIS_SPINE);
  } else if (uDotCam < uNeg) {
    capVisible = true;
    const negUAxis: Vec3 = { x: -dirU.x, y: -dirU.y, z: -dirU.z };
    capPoints = quadPoints(fmt, fmb, kmb, kmt);
    capFill = shadeUltramarine(negUAxis, false, AXIS_SPINE);
  }

  // Fine specular highlight along the leading chamfer arris between broad and side faces
  const edgeStart = nDotCam >= 0 ? fpt : fpb;
  const edgeEnd = nDotCam >= 0 ? fmt : fmb;
  const chamferNormal = normalize(add(visibleBroadNormal, AXIS_SPINE));
  const edgeGlintKey = Math.pow(Math.max(0, dot(chamferNormal, HALF_KEY)), 8);
  const edgeGlintRim = Math.pow(Math.max(0, dot(chamferNormal, HALF_RIM)), 8);
  const edgeIntensity = clamp(
    0.22 + 0.7 * Math.max(edgeGlintKey, 0.74 * edgeGlintRim),
    0.2,
    0.92
  );

  return {
    shadowPoints: quadPoints(shA, shB, shC, shD),
    shadowOpacity: formatCoordinate(shadowAlpha),
    broadPoints: broadVisible ? broadPoints : "0,0",
    broadFill,
    broadVisible,
    sidePoints,
    sideFill,
    capPoints,
    capFill,
    capVisible,
    edgeX1: formatCoordinate(edgeStart.x),
    edgeY1: formatCoordinate(edgeStart.y),
    edgeX2: formatCoordinate(edgeEnd.x),
    edgeY2: formatCoordinate(edgeEnd.y),
    edgeOpacity: formatCoordinate(edgeIntensity),
  };
}

// Precomputed deterministic resting sculpture and structural spine segments (SSR & no-JS ready)
const REST_LAMELLAE: readonly LamellaGeometry[] = Array.from(
  { length: LAMELLA_COUNT },
  (_, index) => computeLamellaGeometry(index, 0)
);

const SPINE_SEGMENTS: readonly SpineSegment[] = Array.from(
  { length: LAMELLA_COUNT - 1 },
  (_, index) => {
    const s0 = (index / (LAMELLA_COUNT - 1) - 0.5) * SPINE_LENGTH + HALF_BLADE_WIDTH - 0.3;
    const s1 =
      ((index + 1) / (LAMELLA_COUNT - 1) - 0.5) * SPINE_LENGTH - HALF_BLADE_WIDTH + 0.3;
    const p0 = projectPoint(scale(AXIS_SPINE, s0));
    const p1 = projectPoint(scale(AXIS_SPINE, s1));
    return {
      x1: formatCoordinate(p0.x),
      y1: formatCoordinate(p0.y),
      x2: formatCoordinate(p1.x),
      y2: formatCoordinate(p1.y),
    };
  }
);

function applyGeometryToNodes(nodes: BladeNodeRefs, geom: LamellaGeometry): void {
  if (nodes.shadow) {
    nodes.shadow.setAttribute("points", geom.shadowPoints);
    nodes.shadow.setAttribute("opacity", geom.shadowOpacity);
  }
  if (nodes.broad) {
    nodes.broad.setAttribute("visibility", geom.broadVisible ? "visible" : "hidden");
    if (geom.broadVisible) {
      nodes.broad.setAttribute("points", geom.broadPoints);
      nodes.broad.setAttribute("fill", geom.broadFill);
      nodes.broad.setAttribute("stroke", geom.broadFill);
    }
  }
  if (nodes.side) {
    nodes.side.setAttribute("points", geom.sidePoints);
    nodes.side.setAttribute("fill", geom.sideFill);
    nodes.side.setAttribute("stroke", geom.sideFill);
  }
  if (nodes.cap) {
    nodes.cap.setAttribute("visibility", geom.capVisible ? "visible" : "hidden");
    if (geom.capVisible) {
      nodes.cap.setAttribute("points", geom.capPoints);
      nodes.cap.setAttribute("fill", geom.capFill);
      nodes.cap.setAttribute("stroke", geom.capFill);
    }
  }
  if (nodes.edge) {
    nodes.edge.setAttribute("x1", geom.edgeX1);
    nodes.edge.setAttribute("y1", geom.edgeY1);
    nodes.edge.setAttribute("x2", geom.edgeX2);
    nodes.edge.setAttribute("y2", geom.edgeY2);
    nodes.edge.setAttribute("opacity", geom.edgeOpacity);
  }
}

export default function WorkSample() {
  const uid = useId().replace(/:/g, "");
  const shadowFilterId = `lamella-shadow-${uid}`;
  const groundPoolId = `lamella-pool-${uid}`;
  const darkBounceId = `lamella-bounce-${uid}`;

  const stageButtonRef = useRef<HTMLButtonElement | null>(null);
  const bladeRefs = useRef<BladeNodeRefs[]>(
    Array.from({ length: LAMELLA_COUNT }, () => ({
      shadow: null,
      broad: null,
      side: null,
      cap: null,
      edge: null,
    }))
  );

  const rafIdRef = useRef<number | null>(null);
  const arrivalTimerRef = useRef<number | null>(null);
  const activeWavesRef = useRef<number[]>([]);
  const lastTriggerTimeRef = useRef<number>(0);
  const hasPlayedArrivalRef = useRef<boolean>(false);
  const isInViewRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);

  // Keep the server-rendered work still until the browser reports its preference.
  const [reducedMotion, setReducedMotion] = useState(true);

  const writeRestPose = useCallback(() => {
    const refs = bladeRefs.current;
    for (let i = 0; i < LAMELLA_COUNT; i += 1) {
      applyGeometryToNodes(refs[i], REST_LAMELLAE[i]);
    }
  }, []);

  const stopMotion = useCallback(
    (resetToRest: boolean) => {
      if (arrivalTimerRef.current !== null) {
        window.clearTimeout(arrivalTimerRef.current);
        arrivalTimerRef.current = null;
      }
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      activeWavesRef.current = [];
      if (resetToRest) {
        writeRestPose();
      }
    },
    [writeRestPose]
  );

  const runAnimationFrame = useCallback(
    (now: number) => {
      if (reducedMotionRef.current || document.hidden || !isInViewRef.current) {
        stopMotion(true);
        return;
      }

      const waves = activeWavesRef.current;
      let writeIdx = 0;
      for (let w = 0; w < waves.length; w += 1) {
        if (now - waves[w] < WAVE_DURATION_MS) {
          waves[writeIdx] = waves[w];
          writeIdx += 1;
        }
      }
      waves.length = writeIdx;

      if (waves.length === 0) {
        rafIdRef.current = null;
        writeRestPose();
        return;
      }

      const refs = bladeRefs.current;
      for (let i = 0; i < LAMELLA_COUNT; i += 1) {
        const u = i / (LAMELLA_COUNT - 1);
        let delta = 0;
        for (let w = 0; w < waves.length; w += 1) {
          const progress = (now - waves[w]) / WAVE_DURATION_MS;
          delta += evaluateWaveDelta(u, progress);
        }
        applyGeometryToNodes(refs[i], computeLamellaGeometry(i, delta));
      }

      rafIdRef.current = window.requestAnimationFrame(runAnimationFrame);
    },
    [stopMotion, writeRestPose]
  );

  const launchWave = useCallback(() => {
    if (reducedMotionRef.current || document.hidden) return;

    const now = performance.now();
    if (now - lastTriggerTimeRef.current < MIN_REPLAY_INTERVAL_MS) return;
    lastTriggerTimeRef.current = now;

    const waves = activeWavesRef.current;
    if (waves.length >= MAX_CONCURRENT_WAVES) {
      waves.shift();
    }
    waves.push(now);

    if (rafIdRef.current === null) {
      rafIdRef.current = window.requestAnimationFrame(runAnimationFrame);
    }
  }, [runAnimationFrame]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncReducedMotion = (matches: boolean) => {
      reducedMotionRef.current = matches;
      setReducedMotion(matches);
      if (matches) {
        stopMotion(true);
      }
    };

    syncReducedMotion(mediaQuery.matches);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      syncReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopMotion(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const target = stageButtonRef.current;
    let observer: IntersectionObserver | null = null;

    if (target && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;

          isInViewRef.current = entry.isIntersecting;

          if (!entry.isIntersecting) {
            stopMotion(true);
            return;
          }

          if (
            entry.intersectionRatio >= 0.25 &&
            !hasPlayedArrivalRef.current &&
            !reducedMotionRef.current &&
            !document.hidden &&
            arrivalTimerRef.current === null
          ) {
            arrivalTimerRef.current = window.setTimeout(() => {
              arrivalTimerRef.current = null;
              if (
                !isInViewRef.current ||
                reducedMotionRef.current ||
                document.hidden ||
                hasPlayedArrivalRef.current
              ) {
                return;
              }
              hasPlayedArrivalRef.current = true;
              launchWave();
            }, ARRIVAL_DELAY_MS);
          }
        },
        { threshold: [0, 0.25] }
      );
      observer.observe(target);
    }

    return () => {
      stopMotion(false);
      observer?.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [launchWave, stopMotion]);

  const handleReplay = useCallback(() => {
    if (reducedMotionRef.current) return;
    isInViewRef.current = true;
    hasPlayedArrivalRef.current = true;
    launchWave();
  }, [launchWave]);

  return (
    <figure className={styles.figure}>
      <button
        ref={stageButtonRef}
        type="button"
        className={styles.stageButton}
        onClick={handleReplay}
        disabled={reducedMotion}
        aria-label={
          reducedMotion
            ? "A helix of 47 cobalt fins"
            : "Replay the wave through 47 cobalt fins"
        }
      >
        <svg
          className={styles.artwork}
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          width={VIEW_WIDTH}
          height={VIEW_HEIGHT}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter
              id={shadowFilterId}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="5.5" />
            </filter>

            <radialGradient id={groundPoolId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--lamella-shadow-core)" stopOpacity="1" />
              <stop offset="56%" stopColor="var(--lamella-shadow-mid)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--lamella-shadow-mid)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={darkBounceId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgb(44,96,238)" stopOpacity="1" />
              <stop offset="62%" stopColor="rgb(20,52,184)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="rgb(20,52,184)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft grounded mineral shadow bed and dark-mode ambient reflection */}
          <ellipse
            className={styles.ambientBounce}
            cx="308"
            cy="476"
            rx="224"
            ry="62"
            transform="rotate(11 308 476)"
            fill={`url(#${darkBounceId})`}
          />
          <ellipse
            className={styles.shadowPool}
            cx="306"
            cy="486"
            rx="216"
            ry="54"
            transform="rotate(12 306 486)"
            fill={`url(#${groundPoolId})`}
          />

          {/* Dynamic 47-lamella cast shadows on the mineral ground plane */}
          <g className={styles.shadowGroup} filter={`url(#${shadowFilterId})`}>
            {REST_LAMELLAE.map((geom, index) => (
              <polygon
                key={`sh-${index}`}
                ref={(el) => {
                  bladeRefs.current[index].shadow = el;
                }}
                points={geom.shadowPoints}
                opacity={geom.shadowOpacity}
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* 47 parallel anodized ultramarine lamellae drawn in strict back-to-front painter's order */}
          <g className={styles.bladesGroup}>
            {REST_LAMELLAE.map((geom, index) => (
              <g key={`blade-${index}`}>
                {index > 0 ? (
                  <line
                    className={styles.spinePin}
                    x1={SPINE_SEGMENTS[index - 1].x1}
                    y1={SPINE_SEGMENTS[index - 1].y1}
                    x2={SPINE_SEGMENTS[index - 1].x2}
                    y2={SPINE_SEGMENTS[index - 1].y2}
                  />
                ) : null}
                <polygon
                  ref={(el) => {
                    bladeRefs.current[index].broad = el;
                  }}
                  points={geom.broadPoints}
                  fill={geom.broadFill}
                  stroke={geom.broadFill}
                  strokeWidth="0.35"
                  strokeLinejoin="round"
                  visibility={geom.broadVisible ? "visible" : "hidden"}
                />
                <polygon
                  ref={(el) => {
                    bladeRefs.current[index].cap = el;
                  }}
                  points={geom.capPoints}
                  fill={geom.capFill}
                  stroke={geom.capFill}
                  strokeWidth="0.35"
                  strokeLinejoin="round"
                  visibility={geom.capVisible ? "visible" : "hidden"}
                />
                <polygon
                  ref={(el) => {
                    bladeRefs.current[index].side = el;
                  }}
                  points={geom.sidePoints}
                  fill={geom.sideFill}
                  stroke={geom.sideFill}
                  strokeWidth="0.35"
                  strokeLinejoin="round"
                />
                <line
                  ref={(el) => {
                    bladeRefs.current[index].edge = el;
                  }}
                  className={styles.edgeHighlight}
                  x1={geom.edgeX1}
                  y1={geom.edgeY1}
                  x2={geom.edgeX2}
                  y2={geom.edgeY2}
                  opacity={geom.edgeOpacity}
                />
              </g>
            ))}
          </g>
        </svg>

        <span className={styles.replayCue} aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13.25 8A5.25 5.25 0 1 1 11.7 4.28" />
            <path d="M12.25 1.85v2.75H9.5" />
          </svg>
        </span>
      </button>

      <figcaption className={styles.caption}>
        <details>
          <summary className={styles.summary}>
            <span>Inside my Monday report</span>
            <span className={styles.mark} aria-hidden="true" />
          </summary>

          <div className={styles.body}>
            <p>
              On Mondays, I ask an agent to pull figures from more than a dozen Google Ads
              accounts. It uses my connector in read-only mode, combines the numbers with
              our CRM data, and groups them by offer and campaign type.
            </p>
            <p>
              I check the report against what I know about the accounts. I still make the
              calls. I just get to start Monday with the numbers in front of me.
            </p>
          </div>
        </details>
      </figcaption>
    </figure>
  );
}
