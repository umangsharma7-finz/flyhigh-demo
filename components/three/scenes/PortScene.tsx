"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import {
  Bollard,
  Box,
  Container,
  ContainerStack,
  Crane,
  GANTRY,
  LampPost,
  Plane,
  Platform,
  Ship,
  Truck,
  Worker,
} from "@/components/three/parts";
import { Stage, type SceneProps } from "@/components/three/Stage";

/*
 * Homepage hero: a container port on a rounded water slab. A ship lies along the
 * back, a gantry crane straddles the quay road, containers are stacked on the quay,
 * and lamp posts stand round the edge. What moves (as on the reference): the crane
 * lifts a container off the ship and sets it down on the quay, a blue terminal
 * tractor runs along the quay road, a red lorry along the front road, and a plane
 * passes low overhead.
 */

const Q = 0.25; // quay surface height
const { navy, orange, green, grey, red, craneBlue, yellow } = PALETTE;

const CRANE_AT: [number, number, number] = [0.4, Q, 0];
const SHIP_Z = -2.85; // ship centre line
const TRACTOR_Z = -0.45; // quay road under the crane
const LORRY_Z = 3.35; // front road
const GANTRY_H = GANTRY.height;
const LANE_DASHES = Array.from({ length: 12 }, (_, i) => -8.8 + i * 1.6);
const BOLLARDS = [-7.5, -5, -2.5, 2, 4.5, 7];

/** x along a road that runs from `from` to `to`; the vehicle grows in at the start and shrinks out at the end. */
function drive(p: number, from: number, to: number) {
  const x = from + (to - from) * p;
  const s = Math.min(1, p / 0.06, (1 - p) / 0.06);
  return { x, s: Math.max(0.001, s) };
}

// The crane works ship-to-tractor on a 12 s cycle (fractions of it below).
const CYCLE = 12;
const SHIP_AT: [number, number, number] = [0.43, 0, SHIP_Z]; // puts deck row 3 right under the crane
const PICK_Y = 1.51; // top of the one-high stack the crane takes from
const TRAILER_Y = Q + 0.25; // floor of the tractor's trailer
const TRACTOR_STOP = CRANE_AT[0] - 0.8; // trailer right under the spreader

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
    const c = loop(t, CYCLE);

    // Crane: lower onto the ship, lift a box, run out over the quay, set it on the tractor, return.
    const overShip = SHIP_Z - CRANE_AT[2];
    const overQuay = TRACTOR_Z - CRANE_AT[2];
    const z = overShip + (overQuay - overShip) * (ease(c, 0.34, 0.54) - ease(c, 0.78, 0.96));
    // Hoist heights (relative to the trolley) that put the load's floor on the ship stack / the trailer.
    const hoistFor = (floorY: number) => floorY - Q - GANTRY_H + 0.64;
    const raised = -0.5;
    const atShip = hoistFor(PICK_Y);
    const atQuay = hoistFor(TRAILER_Y);
    const y =
      c < 0.34
        ? raised + (atShip - raised) * (ease(c, 0.04, 0.14) - ease(c, 0.2, 0.3))
        : raised + (atQuay - raised) * (ease(c, 0.56, 0.66) - ease(c, 0.7, 0.78));
    if (trolley.current) trolley.current.position.z = z;
    if (hoist.current) hoist.current.position.y = y;
    const carrying = c >= 0.15 && c < 0.68;
    if (load.current) load.current.visible = carrying;
    if (onDeck.current) onDeck.current.visible = c < 0.15 || c > 0.97;

    // Tractor: drives in empty, waits under the crane, leaves with the box.
    if (tractor.current) {
      let x = 8.2;
      let s = 0.001;
      if (c >= 0.28 && c < 0.56) {
        x = 8.2 + (TRACTOR_STOP - 8.2) * ease(c, 0.28, 0.56);
        s = Math.min(1, (c - 0.28) / 0.03);
      } else if (c >= 0.56 && c < 0.72) {
        x = TRACTOR_STOP;
        s = 1;
      } else if (c >= 0.72 && c < 0.97) {
        x = TRACTOR_STOP + (-9.2 - TRACTOR_STOP) * ease(c, 0.72, 0.97);
        s = Math.min(1, (0.97 - c) / 0.03);
      }
      tractor.current.position.x = x;
      tractor.current.scale.setScalar(Math.max(0.001, s));
    }
    if (cargo.current) cargo.current.visible = c >= 0.68;

    // Lorry along the front road, left to right, every 13 s.
    if (lorry.current) {
      const { x, s } = drive(loop(t, 13, 1.5), -8.4, 9.4);
      lorry.current.position.x = x;
      lorry.current.scale.setScalar(s);
    }
    // Plane passes low from back right to front left, every 10 s.
    if (plane.current) {
      const p = loop(t, 10, 1);
      plane.current.position.set(14 - 30 * p, 5.6 - 2.6 * p, -6.5 + 12 * p);
    }
  });

  return (
    <>
      <Crane position={CRANE_AT} trolleyRef={trolley} hoistRef={hoist} loadRef={load} loadColor={orange} />
      {/* The box waiting on deck; it becomes the crane's load when picked */}
      <group ref={onDeck}>
        <Container color={orange} length={1.3} position={[CRANE_AT[0], PICK_Y, SHIP_Z]} />
      </group>
      <Truck
        ref={tractor}
        cargoRef={cargo}
        cabColor={craneBlue}
        containerColor={orange}
        containerLength={1.3}
        position={[8.2, Q, TRACTOR_Z]}
        rotation={[0, Math.PI, 0]}
      />
      <Truck ref={lorry} containerColor={red} position={[-8, Q, LORRY_Z]} />
      {/* Heading from back right to front left, nose slightly down */}
      <group ref={plane}>
        <Plane rotation={[0, Math.atan2(12, 30) + Math.PI, -0.08]} scale={0.6} />
      </group>
    </>
  );
}

export default function PortScene(props: SceneProps) {
  return (
    <Stage {...props} target={[0.56, 2.84, 0.61]} viewWidth={19}>
      <Platform width={20} depth={9} color={PALETTE.water}>
        {/* Quay slab with its road markings, kerb and bollards */}
        <Box size={[19.2, Q, 5.5]} position={[0, Q / 2, 1.45]} color={PALETTE.concrete} />
        <Box size={[19.2, 0.05, 0.08]} position={[0, Q + 0.02, -1.26]} color={PALETTE.steel} shadow={false} />
        {LANE_DASHES.map((x) => (
          <group key={x}>
            <Box size={[0.55, 0.02, 0.07]} position={[x, Q + 0.01, 0.65]} color={PALETTE.marking} shadow={false} />
            <Box size={[0.55, 0.02, 0.07]} position={[x, Q + 0.01, 2.75]} color={PALETTE.marking} shadow={false} />
          </group>
        ))}
        {BOLLARDS.map((x) => (
          <Bollard key={x} position={[x, Q, -1.1]} />
        ))}
      </Platform>

      <Ship
        position={SHIP_AT}
        length={9.4}
        deckRows={[
          [[craneBlue, 1], [red, 1], [grey, 1]],
          [[grey, 1], [grey, 2], [grey, 1]],
          [[orange, 2], [grey, 1], [red, 2]],
          [[orange, 1], [yellow, 1], [red, 2]],
          [[red, 1], [orange, 1], [grey, 1]],
        ]}
      />

      {/* Container stacks on the quay */}
      <ContainerStack position={[-5.3, Q, 1.5]} layout={[[navy, navy, orange], [navy, navy]]} />
      <ContainerStack position={[-2.45, Q, 1.6]} layout={[[grey, grey], [green, navy]]} />
      <ContainerStack position={[3.6, Q, 0.75]} layout={[[craneBlue, red, navy], [green, navy, null]]} />
      <ContainerStack position={[6.4, Q, 0.55]} layout={[[orange, orange, navy], [green, navy, green]]} />
      {/* Short reefer stacks at both ends */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <Container color={craneBlue} length={1.3} position={[-0.1, Q, -8.4]} />
        <Container color={green} length={1.3} position={[-0.1, Q + 0.62, -8.4]} />
        <Container color={green} length={1.3} position={[0.2, Q, 8.6]} />
        <Container color={craneBlue} length={1.3} position={[0.2, Q + 0.62, 8.6]} />
      </group>

      <Worker position={[1.9, Q, 0.95]} />
      <Worker position={[-0.9, Q, 1.9]} />

      <LampPost position={[-9.1, Q, 0.1]} />
      <LampPost position={[-6.9, Q, 3.9]} />
      <LampPost position={[7.9, Q, -0.95]} />
      <LampPost position={[9.4, Q, 3.2]} />

      <Animated />
    </Stage>
  );
}
