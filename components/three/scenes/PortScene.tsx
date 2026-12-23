"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import {
  BOX,
  Bollard,
  Box,
  Container,
  ContainerStack,
  Crane,
  GANTRY,
  LampPost,
  Plane,
  Platform,
  SHIP_DECK,
  Ship,
  Truck,
  Worker,
  shipRowX,
} from "@/components/three/parts";
import { Stage, type Bounds, type SceneProps } from "@/components/three/Stage";

/*
 * Homepage hero: a container port on a rounded water slab. A ship lies along the far
 * edge, a gantry crane straddles the quay road, containers are stacked on the quay and
 * lamp posts stand round the edge. Positions were taken from the reference by projecting
 * its pixels back onto this ground plane. What moves: the crane lifts a box off the ship
 * and sets it on a blue tractor, which drives off with it; a red lorry runs along the
 * front road; a plane climbs away high over the top right.
 *
 * Everything that does not move is baked into one mesh by <Static>.
 */

const Q = 0.25; // quay surface height
const { navy, orange, green, grey, red, craneBlue, yellow } = PALETTE;

/**
 * The ground the camera fits: the slab from its underside to the quay top, pulled in
 * by what the rounded corners cut off, so the slab's real outline fills the width.
 */
const BOUNDS: Bounds = [
  [-9.65, -0.6, -4.35],
  [9.65, Q, 4.35],
];

const QUAY = { back: -1.6, front: 4.2, halfWidth: 9.6 };
const CRANE_AT: [number, number, number] = [0.33, Q, -0.6];
const TRACTOR_Z = CRANE_AT[2]; // quay road between the crane legs
const LORRY_Z = 3.7; // front road
const SHIP_LENGTH = 10.6;
const SHIP_Z = -3.1;
const PICK_ROW = 3; // the deck row under the crane
const SHIP_AT: [number, number, number] = [CRANE_AT[0] - shipRowX(SHIP_LENGTH, PICK_ROW), 0, SHIP_Z];
const PICK_Y = SHIP_DECK + BOX.h; // top of the one-high stack the crane takes from
const TRAILER_Y = Q + 0.24; // floor of the tractor's trailer
const TRAILER_OFFSET = (BOX.short + 0.2) / 2 + 0.05; // trailer centre behind the cab
const TRACTOR_STOP = CRANE_AT[0] - TRAILER_OFFSET; // facing -x, so its trailer is at +x
const TRACTOR_IN = 8.4;
const TRACTOR_OUT = -8.4;
const LANE_DASHES = Array.from({ length: 12 }, (_, i) => -8.8 + i * 1.6);
const BOLLARDS = [-8, -5.5, -3, 2.5, 5, 7.5];

// Plane: climbs away from the viewer across the top-right sky (from the right edge to
// above the back-right lamp), never over the ship.
const PLANE_FROM: [number, number, number] = [10.9, 5.5, 5.15];
const PLANE_TO: [number, number, number] = [6.3, 7, -3.1];
const PLANE_YAW = Math.atan2(-(PLANE_TO[2] - PLANE_FROM[2]), PLANE_TO[0] - PLANE_FROM[0]);

/** x along a road from `from` to `to`; the vehicle grows in at the start and shrinks out at the end. */
function drive(p: number, from: number, to: number) {
  const x = from + (to - from) * p;
  const s = Math.min(1, p / 0.06, (1 - p) / 0.06);
  return { x, s: Math.max(0.001, s) };
}

function Animated() {
  const trolley = useRef<Group>(null);
  const hoist = useRef<Group>(null);
  const load = useRef<Group>(null);
  const onDeck = useRef<Group>(null);
  const tractor = useRef<Group>(null);
  const cargo = useRef<Group>(null);
  const lorry = useRef<Group>(null);
  const plane = useRef<Group>(null);

  useSceneFrame((t) => {
    const c = loop(t, 12);

    // Crane: lower onto the ship, lift a box, run out over the quay, set it on the tractor, return.
    const overShip = SHIP_Z - CRANE_AT[2];
    const overQuay = TRACTOR_Z - CRANE_AT[2];
    const z = overShip + (overQuay - overShip) * (ease(c, 0.34, 0.54) - ease(c, 0.78, 0.96));
    // Hoist heights (relative to the trolley) that put the load's floor on the ship stack / the trailer.
    const hoistFor = (floorY: number) => floorY - Q - GANTRY.height + BOX.h;
    const raised = -0.5;
    const atShip = hoistFor(PICK_Y);
    const atQuay = hoistFor(TRAILER_Y);
    const y =
      c < 0.34
        ? raised + (atShip - raised) * (ease(c, 0.04, 0.14) - ease(c, 0.2, 0.3))
        : raised + (atQuay - raised) * (ease(c, 0.56, 0.66) - ease(c, 0.7, 0.78));
    if (trolley.current) trolley.current.position.z = z;
    if (hoist.current) hoist.current.position.y = y;
    if (load.current) load.current.visible = c >= 0.15 && c < 0.68;
    if (onDeck.current) onDeck.current.visible = c < 0.15 || c > 0.97;

    // Tractor: drives in empty, waits under the crane, leaves with the box.
    if (tractor.current) {
      let x = TRACTOR_IN;
      let s = 0.001;
      if (c >= 0.28 && c < 0.56) {
        x = TRACTOR_IN + (TRACTOR_STOP - TRACTOR_IN) * ease(c, 0.28, 0.56);
        s = Math.min(1, (c - 0.28) / 0.03);
      } else if (c >= 0.56 && c < 0.72) {
        x = TRACTOR_STOP;
        s = 1;
      } else if (c >= 0.72 && c < 0.97) {
        x = TRACTOR_STOP + (TRACTOR_OUT - TRACTOR_STOP) * ease(c, 0.72, 0.97);
        s = Math.min(1, (0.97 - c) / 0.03);
      }
      tractor.current.position.x = x;
      tractor.current.scale.setScalar(Math.max(0.001, s));
    }
    if (cargo.current) cargo.current.visible = c >= 0.68;

    // Lorry along the front road, left to right, every 13 s.
    if (lorry.current) {
      const { x, s } = drive(loop(t, 13, 1.5), -9, 9.2);
      lorry.current.position.x = x;
      lorry.current.scale.setScalar(s);
    }
    // Plane: a 9 s climb out over the top right, every 11 s.
    if (plane.current) {
      const p = Math.min(1, loop(t, 11, 6) / (9 / 11));
      plane.current.position.set(
        PLANE_FROM[0] + (PLANE_TO[0] - PLANE_FROM[0]) * p,
        PLANE_FROM[1] + (PLANE_TO[1] - PLANE_FROM[1]) * p,
        PLANE_FROM[2] + (PLANE_TO[2] - PLANE_FROM[2]) * p,
      );
      plane.current.visible = p < 1;
    }
  });

  return (
    <>
      {/* The crane's frame is baked; its trolley is marked dynamic and moves on its own */}
      <Static>
        <Crane position={CRANE_AT} trolleyRef={trolley} hoistRef={hoist} loadRef={load} loadColor={orange} />
      </Static>
      {/* The box waiting on deck; it becomes the crane's load when picked */}
      <group ref={onDeck}>
        <Static>
          <Container color={orange} length={BOX.short} position={[CRANE_AT[0], PICK_Y, SHIP_Z]} />
        </Static>
      </group>
      <Truck
        ref={tractor}
        cargoRef={cargo}
        cabColor={craneBlue}
        containerColor={orange}
        containerLength={BOX.short}
        position={[TRACTOR_IN, Q, TRACTOR_Z]}
        rotation={[0, Math.PI, 0]}
      />
      <Truck ref={lorry} containerColor={red} position={[-9, Q, LORRY_Z]} />
      <group ref={plane} position={PLANE_FROM}>
        <Plane rotation={[0, PLANE_YAW, 0.12]} scale={0.75} />
      </group>
    </>
  );
}

export default function PortScene(props: SceneProps) {
  const quayDepth = QUAY.front - QUAY.back;
  return (
    <Stage {...props} bounds={BOUNDS}>
      <Static>
        <Platform width={20} depth={9} color={PALETTE.water}>
          {/* Quay slab with its road markings, kerb and bollards */}
          <Box
            size={[QUAY.halfWidth * 2, Q, quayDepth]}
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
        <group position={[-8.6, Q, 0.5]} rotation={[0, Math.PI / 2, 0]}>
          <Container color={craneBlue} length={BOX.short} />
          <Container color={green} length={BOX.short} position={[0, BOX.h, 0]} />
        </group>
        <group position={[6.9, Q, 0.6]} rotation={[0, Math.PI / 2, 0]}>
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

      <Animated />
    </Stage>
  );
}
