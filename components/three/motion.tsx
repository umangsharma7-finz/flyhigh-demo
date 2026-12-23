"use client";

import { useFrame } from "@react-three/fiber";
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react";
import type { Group } from "three";
import { STILL_TIME } from "@/components/three/look";

/*
 * One clock per scene. It only advances while frames are being drawn, so a scene that
 * scrolls away and comes back carries on where it stopped instead of jumping ahead.
 * With reduced motion it stays at STILL_TIME, so the single frame drawn is a nice one.
 */

const SceneTime = createContext<RefObject<number> | null>(null);

export function SceneClock({ still, children }: { still: boolean; children: ReactNode }) {
  const time = useRef(STILL_TIME);
  // Negative priority: runs before every animation callback in the same frame.
  useFrame((_, delta) => {
    if (!still) time.current += Math.min(delta, 1 / 20);
    else time.current = STILL_TIME;
  }, -1);
  return <SceneTime value={time}>{children}</SceneTime>;
}

/** Runs `animate(t)` every drawn frame with the scene time in seconds. */
export function useSceneFrame(animate: (t: number) => void) {
  const time = useContext(SceneTime);
  useFrame(() => animate(time?.current ?? STILL_TIME));
}

/** 0..1 progress through a loop of `period` seconds, starting `offset` seconds in. */
export function loop(t: number, period: number, offset = 0) {
  return (((t + offset) % period) + period) % period / period;
}

/** Smooth 0..1 ease for the part of `p` between `from` and `to`. */
export function ease(p: number, from: number, to: number) {
  const x = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

/** Grow or shrink a load; at nothing it is hidden, which also saves its draw calls. */
export function pop(group: Group | null, size: number) {
  if (!group) return;
  group.visible = size > 0.01;
  group.scale.setScalar(Math.max(0.01, size));
}

/** Value at time `t` along [time, value] keyframes, easing in and out of each one. */
export function track(t: number, keys: readonly (readonly [number, number])[]) {
  const i = keys.findIndex(([at]) => at > t);
  if (i < 0) return keys[keys.length - 1][1];
  if (i === 0) return keys[0][1];
  const [t0, v0] = keys[i - 1];
  const [t1, v1] = keys[i];
  return v0 + (v1 - v0) * ease(t, t0, t1);
}
