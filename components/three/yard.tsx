"use client";

import { useRef, type ReactNode } from "react";
import type { Group } from "three";
import { PALETTE, STILL_TIME, type Fit, type View } from "@/components/three/look";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import { Box, Platform } from "@/components/three/parts";
import { Stage, type Bounds, type SceneProps } from "@/components/three/Stage";

/*
 * What the industry scenes and the service heroes share: the same 16 x 10 slab, the same
 * slowly drifting camera (from the left, the right or an angle of its own), and a road along the front with lorries
 * driving up and down it. Measured on the reference. All of a scene's times count from
 * its first frame, which is also the still frame for reduced motion: use yardTime().
 */

const WIDTH = 16;
const DEPTH = 10;
const BOUNDS: Bounds = [
  [-WIDTH / 2, -0.6, -DEPTH / 2],
  [WIDTH / 2, 0, DEPTH / 2],
];
// The slab's rounded corners just touch both sides of the box, and it hangs a tenth of the
// box's width below its middle, whatever the box's shape (4:3 hero, 16:10 card, tall block).
const FIT = { side: -0.028, drop: 0, dropWidth: 0.09, shift: 0.006 };
const ELEVATION = 29.5;
const AZIMUTH = { left: -23, right: 22 };
const SWAY = { deg: 6, period: 42, offset: 2.5 };

const ROAD = { z: 3.19, depth: 1.62, width: 14.9 };
/** Lane centres: lorries going right drive nearest the viewer. */
const LANE = { right: 3.6, left: 2.8 };
const TURN = 0.8;

/** Seconds since the scene's first frame. */
export const yardTime = (t: number) => t - STILL_TIME;

type YardProps = SceneProps & {
  /** The side it is filmed from, or an exact camera angle. */
  from: "left" | "right" | View;
  /** Other margins than the industry scenes' (FIT above). */
  fit?: Partial<Fit>;
  children: ReactNode;
};

/** The canvas for a yard scene. */
export function Yard({ from, fit, children, ...props }: YardProps) {
  const view = typeof from === "string" ? { elevationDeg: ELEVATION, azimuthDeg: AZIMUTH[from] } : from;
  return (
    <Stage {...props} bounds={BOUNDS} view={view} fit={{ ...FIT, ...fit }} sway={SWAY}>
      {children}
    </Stage>
  );
}

type YardGroundProps = {
  road?: boolean;
  dashes?: boolean;
  /** Moves the road forwards or back. */
  roadShift?: number;
  depth?: number;
  /** Slab colour: concrete, or water. */
  color?: string;
};

/** The slab, with a road along the front unless `road` is false. Goes inside <Static>. */
export function YardGround({ road = true, dashes = true, roadShift = 0, depth = DEPTH, color = PALETTE.concrete }: YardGroundProps) {
  return (
    <>
      <Platform width={WIDTH} depth={depth} color={color} radius={1.3} />
      {road && <Box size={[ROAD.width, 0.02, ROAD.depth]} position={[0, 0.01, ROAD.z + roadShift]} color={PALETTE.road} shadow={false} />}
      {road &&
        dashes &&
        Array.from({ length: 7 }, (_, i) => (
          <Box key={i} size={[0.74, 0.02, 0.06]} position={[-5.63 + i * 1.877, 0.025, ROAD.z + roadShift]} color={PALETTE.marking} shadow={false} />
        ))}
    </>
  );
}

/**
 * Drives its children (a Truck facing +x, centred on 0) to the right end of the road,
 * turns, drives back and turns again. The first frame has it at `start`, heading `to`.
 */
export function RoadTrip({
  start,
  to,
  period = 18,
  end = 6.2,
  children,
}: {
  start: number;
  to: "left" | "right";
  period?: number;
  end?: number;
  children: ReactNode;
}) {
  const group = useRef<Group>(null);
  const leg = period / 2; // one way, turn included
  const drive = leg - TURN;
  const begin = to === "right" ? ((start + end) / (2 * end)) * drive : leg + ((end - start) / (2 * end)) * drive;
  useSceneFrame((time) => {
    if (!group.current) return;
    const t = loop(yardTime(time), period, begin) * period;
    const back = t >= leg;
    const along = Math.min(1, (back ? t - leg : t) / drive);
    const turned = ease(back ? t - leg : t, drive, leg);
    const across = back ? 1 - turned : turned; // 0 in the right-going lane, 1 in the other
    group.current.position.set((back ? 1 - 2 * along : 2 * along - 1) * end, 0.02, LANE.right + (LANE.left - LANE.right) * across);
    group.current.rotation.y = Math.PI * ((back ? 1 : 0) + turned);
  });
  return <group ref={group}>{children}</group>;
}
