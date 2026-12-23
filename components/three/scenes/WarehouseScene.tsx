"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Crate, Forklift, LampPost, Lorry, Worker } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Warehousing (and the Industries overview): a warehouse with its front and roof left
 * off, so its racks show. A forklift keeps bringing cartons to them.
 */

const { white, grey, steel, craneBlue, orange, crate, pallet, pane } = PALETTE;

const VIEW = { elevationDeg: 30.7, azimuthDeg: 20.4 };
const FIT = { side: 0.054, dropWidth: 0.058, shift: 0.004 };

const HALL = { left: -6.75, right: 5.75, front: 0.58, back: -3.9, height: 2.65 };
const HALL_WIDTH = HALL.right - HALL.left;
const HALL_DEPTH = HALL.front - HALL.back;
const POSTS = [-5.68, -2.84, 0, 2.84, 5.68];

const RACK = { left: -5.95, bay: 1.67, bays: 5, z: -3.15, depth: 0.72, height: 1.85 };
const SHELVES = [0.12, 0.74, 1.36];
/** Cartons on each shelf from the bottom up, two per bay: w(hite), l(ight), d(ark), - for a gap. */
const CARTONS = ["-lwl-wl--l", "dldlwdlwwl", "wdlwl-dllw"];
const CARTON = { w: white, l: crate, d: pallet, "-": "" };

const PERIOD = 9;

function Rack() {
  const uprights = Array.from({ length: RACK.bays + 1 }, (_, i) => RACK.left + i * RACK.bay);
  const middle = RACK.left + (RACK.bays * RACK.bay) / 2;
  return (
    <>
      {uprights.map((x) =>
        [-0.5, 0.5].map((s) => (
          <Box key={`${x}${s}`} size={[0.09, RACK.height, 0.08]} position={[x, RACK.height / 2, RACK.z + s * RACK.depth]} color={craneBlue} />
        )),
      )}
      {SHELVES.map((y, level) => (
        <group key={y}>
          <Box size={[RACK.bays * RACK.bay, 0.07, RACK.depth]} position={[middle, y, RACK.z]} color={orange} />
          {[...CARTONS[level]].map((c, i) => {
            const color = CARTON[c as keyof typeof CARTON];
            const size = 0.4 + 0.05 * ((i * 7 + level) % 3);
            return color ? (
              <Box
                key={i}
                size={[size + 0.08, size, 0.52]}
                position={[RACK.left + (i / 2 + 0.25) * RACK.bay, y + 0.035 + size / 2, RACK.z]}
                color={color}
              />
            ) : null;
          })}
        </group>
      ))}
    </>
  );
}

function Animated() {
  const forklift = useRef<Group>(null);
  const load = useRef<Group>(null);
  useSceneFrame((time) => {
    const t = loop(yardTime(time), PERIOD) * PERIOD;
    if (forklift.current) forklift.current.position.z = track(t, [[-2, 0.05], [1.3, -1.85], [3.9, -1.85], [6.4, 0.05], [7, 0.05], [10.3, -1.85]]);
    pop(load.current, 1 - ease(t, 2.4, 3) + ease(t, 6.3, 6.9));
  });
  return (
    <group ref={forklift} position={[-1.32, 0, -1.1]} rotation={[0, Math.PI / 2, 0]} scale={0.85}>
      <Static single>
        <Forklift loadRef={load}>
          <Crate position={[0, 0, 0]} size={0.4} />
        </Forklift>
      </Static>
    </group>
  );
}

export default function WarehouseScene(props: SceneProps) {
  const { left, right, front, back, height } = HALL;
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround road={false} />

        {/* The hall: two walls, a steel frame (without shadows, like the reference), no roof */}
        <Box size={[0.14, height, HALL_DEPTH]} position={[left, height / 2, (front + back) / 2]} color={white} />
        <Box size={[HALL_WIDTH, height, 0.14]} position={[(left + right) / 2, height / 2, back]} color={white} />
        <Box size={[HALL_WIDTH - 0.1, 0.2, 0.03]} position={[(left + right) / 2, height - 0.24, back + 0.08]} color={craneBlue} shadow={false} />
        {POSTS.map((x) => (
          <group key={x}>
            <Box size={[0.13, height, 0.13]} position={[x, height / 2, front]} color={steel} shadow={false} />
            <Box size={[0.12, 0.12, HALL_DEPTH]} position={[x, height + 0.02, (front + back) / 2]} color={grey} shadow={false} />
          </group>
        ))}
        <Box size={[HALL_WIDTH + 0.2, 0.14, 0.14]} position={[(left + right) / 2, height + 0.02, front]} color={grey} shadow={false} />

        <Rack />

        {/* Office */}
        <group position={[4.62, 0, -1.4]}>
          <Box size={[2.75, 1.75, 2.2]} position={[0, 0.875, -1.1]} color={white} />
          <Box size={[0.92, 1.35, 0.04]} position={[-0.32, 0.675, 0.01]} color={craneBlue} shadow={false} />
          <Box size={[0.42, 0.26, 0.04]} position={[0.85, 1.1, 0.01]} color={pane} shadow={false} />
        </group>

        <Lorry cab={craneBlue} box={white} stripe={craneBlue} length={2.2} position={[-3.75, 0, 2.6]} rotation={[0, Math.PI, 0]} />
        {[[-0.55, 1.95], [-0.02, 1.9], [-0.35, 2.45]].map(([x, z]) => (
          <Crate key={x} position={[x, 0, z]} size={0.4} />
        ))}
        <Worker position={[0.69, 0, 1.83]} />
        <LampPost position={[7, 0, 3.58]} height={3.65} />
      </Static>
      <Animated />
    </Yard>
  );
}
