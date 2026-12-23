"use client";

import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { BOX, Bollard, Box, Container, ContainerStack, LampPost, Platform, Ship, Worker, shipRowX } from "@/components/three/parts";
import type { Bounds } from "@/components/three/Stage";

/*
 * The container port the homepage hero and the services overview share: a rounded water
 * slab with a quay, a ship along the far edge, container stacks, workers and lamp posts.
 * Everything here stands still; each scene adds its own crane, lorries and plane.
 */

export const Q = 0.25; // quay surface height
const { navy, orange, green, grey, red, craneBlue, yellow } = PALETTE;

/**
 * The ground the camera fits: the slab from its underside to the quay top, pulled in
 * by what the rounded corners cut off, so the slab's real outline fills the width.
 */
export const PORT_BOUNDS: Bounds = [
  [-9.65, -0.6, -4.35],
  [9.65, Q, 4.35],
];

const QUAY = { back: -1.6, front: 4.2, halfWidth: 9.6 };
export const CRANE_AT: [number, number, number] = [0.33, Q, -0.6];
const SHIP_LENGTH = 10.6;
export const SHIP_Z = -3.1;
const PICK_ROW = 3; // the deck row under the crane
const SHIP_AT: [number, number, number] = [CRANE_AT[0] - shipRowX(SHIP_LENGTH, PICK_ROW), 0, SHIP_Z];
const LANE_DASHES = Array.from({ length: 12 }, (_, i) => -8.8 + i * 1.6);
const BOLLARDS = [-8, -5.5, -3, 2.5, 5, 7.5];

/** The port without its moving parts, baked. `endStackZ` moves the end-on stacks clear of a road. */
export function PortGround({ endStackZ = 0.5 }: { endStackZ?: number }) {
  return (
    <Static>
      <Platform width={20} depth={9} color={PALETTE.water}>
        {/* Quay slab with its road markings, kerb and bollards */}
        <Box
          size={[QUAY.halfWidth * 2, Q, QUAY.front - QUAY.back]}
          position={[0, Q / 2, (QUAY.front + QUAY.back) / 2]}
          color={PALETTE.concrete}
        />
        <Box
          size={[QUAY.halfWidth * 2, 0.05, 0.08]}
          position={[0, Q + 0.02, QUAY.back + 0.04]}
          color={PALETTE.steel}
          shadow={false}
        />
        {LANE_DASHES.map((x) => (
          <group key={x}>
            <Box size={[0.55, 0.02, 0.06]} position={[x, Q + 0.01, 0.75]} color={PALETTE.marking} shadow={false} />
            <Box size={[0.55, 0.02, 0.06]} position={[x, Q + 0.01, 3.15]} color={PALETTE.marking} shadow={false} />
          </group>
        ))}
        {BOLLARDS.map((x) => (
          <Bollard key={x} position={[x, Q, QUAY.back + 0.15]} />
        ))}
      </Platform>

      {/* Ship along the far edge; deck row 3 sits under the crane, its middle box waits in <Animated> */}
      <Ship
        position={SHIP_AT}
        length={SHIP_LENGTH}
        deckRows={[
          [[craneBlue, 1], [red, 1], [grey, 1]],
          [[grey, 1], [grey, 1], [grey, 1]],
          [[orange, 1], [grey, 2], [red, 1]],
          [[orange, 1], [grey, 1], [red, 1]],
          [[red, 1], [yellow, 1], [grey, 1]],
        ]}
      />

      {/* Container stacks on the quay: two at the front left, two on the right */}
      <ContainerStack position={[-6.9, Q, 1.8]} layout={[[green, orange], [navy, navy]]} />
      <ContainerStack position={[-3.6, Q, 1.8]} layout={[[grey, grey], [green, navy]]} />
      <ContainerStack position={[3.4, Q, 1.7]} layout={[[red, navy], [green, null]]} />
      <ContainerStack position={[6.1, Q, 1.9]} layout={[[navy, orange], [navy, green]]} />
      {/* Short two-high stacks at both ends, end-on to the road */}
      <group position={[-8.6, Q, endStackZ]} rotation={[0, Math.PI / 2, 0]}>
        <Container color={craneBlue} length={BOX.short} />
        <Container color={green} length={BOX.short} position={[0, BOX.h, 0]} />
      </group>
      <group position={[6.9, Q, endStackZ + 0.1]} rotation={[0, Math.PI / 2, 0]}>
        <Container color={green} length={BOX.short} />
        <Container color={craneBlue} length={BOX.short} position={[0, BOX.h, 0]} />
      </group>

      <Worker position={[-1.7, Q, 0.4]} />
      <Worker position={[2.0, Q, -0.05]} />

      <LampPost position={[-9.4, Q, -1.2]} />
      <LampPost position={[-9.5, Q, 3.6]} />
      <LampPost position={[8.3, Q, -1.4]} />
      <LampPost position={[9.5, Q, 3.9]} />
    </Static>
  );
}
