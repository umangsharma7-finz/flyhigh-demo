"use client";

import { useRef } from "react";
import type { Group } from "three";
import { circuit } from "@/components/three/circuit";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, track, useSceneFrame } from "@/components/three/motion";
import {
  Barrier,
  Booth,
  Box,
  ContainerStack,
  Crate,
  Cyl,
  DocumentBoard,
  EdgedCase,
  Forklift,
  LampPost,
  Lorry,
  Parcel,
  Plane,
  Platform,
  SHIP_DECK,
  Ship,
  Tree,
  Truck,
  Warehouse,
  Worker,
  BOX,
  truckCentre,
} from "@/components/three/parts";
import { PinLinks, PinTracker, type Pin } from "@/components/three/pins";
import { Stage, type Bounds, type SceneProps } from "@/components/three/Stage";
import { UnloadingCrane } from "@/components/three/unloading";
import { yardTime } from "@/components/three/yard";
import { serviceHref, services } from "@/lib/services";

/*
 * Footer panorama, one corner per service: a freighter being loaded, a port with ship
 * and crane, a warehouse, a customs gate, flight cases on a carnet and a transport depot.
 * Three lorries drive round it, stopping at the customs barrier; a plane circles over it.
 * The service pins are HTML links (pins.tsx). It is on every page, so whatever moves is
 * baked into one mesh each.
 */

const { white, craneBlue, orange, red, green, navy, grey, steel, amber, rubber, flightCase, skin } = PALETTE;

const WIDTH = 25.5;
const DEPTH = 13.2;
const BOUNDS: Bounds = [
  [-WIDTH / 2, -0.6, -DEPTH / 2],
  [WIDTH / 2, 0, DEPTH / 2],
];
const VIEW = { elevationDeg: 31.5, azimuthDeg: -12 };
// Wide boxes are limited by the height, the narrow ones by the width.
const FIT = { side: 0.065, drop: 0.14, shift: 0.02, maxHeight: 0.58 };
const SWAY = { deg: 2.5, period: 42, offset: 1.5 };

/** Where each service's pin stands. */
const PIN_AT: Record<string, Pin["at"]> = {
  air: [-6.5, 2.4, -4.4],
  sea: [7.6, 3.2, -4.8],
  customs: [-0.55, 1.85, 3.85],
  warehouse: [-7.5, 1.95, 1.1],
  carnet: [4.5, 1.55, 1.5],
  road: [8.7, 1.95, 1.3],
};
const PINS: Pin[] = services
  .filter((s) => PIN_AT[s.slug])
  .map((s) => ({ label: s.name, href: serviceHref(s.slug), at: PIN_AT[s.slug] }));

/* ---- The lorries' circuit: right along the front, up the side, back along the rear. ---- */
const ROAD = { left: -11, right: 11.3, front: 5.1, rear: -0.75, corner: 1.3 };
const TRACK = circuit(ROAD);
const LAP_SECONDS = 35.5;
const STOP = { x: -1.9, seconds: 1.8 };
const SPEED = TRACK.length / (LAP_SECONDS - STOP.seconds);
const STOP_AT = (STOP.x - ROAD.left - ROAD.corner) / SPEED; // seconds into the lap

/** Seconds into its lap of each lorry in the first frame. */
const LORRIES = [-0.5, 26.5, 16.3];

const PLANE = { period: 46, x: 8.3, z: 4.4, height: 4.4 };

/* ---- The crane and its ship. ---- */
const CRANE = { x: 8.2, z: -2.6, scale: 0.75 };
const OVER_SHIP = -3;
const OVER_QUAY = 1.35;
const SHIP = { x: 7.7, z: CRANE.z + OVER_SHIP * CRANE.scale, scale: 0.62 };

const LIFT_PERIOD = 9;
const FORK_PERIOD = 8;

function Animated() {
  const orangeLorry = useRef<Group>(null);
  const greenLorry = useRef<Group>(null);
  const blueLorry = useRef<Group>(null);
  const arm = useRef<Group>(null);
  const plane = useRef<Group>(null);
  const lift = useRef<Group>(null);
  const liftLoad = useRef<Group>(null);
  const forklift = useRef<Group>(null);
  const forkLoad = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    let open = 0;
    [orangeLorry, greenLorry, blueLorry].forEach((lorry, i) => {
      const t = loop(u, LAP_SECONDS, LORRIES[i]) * LAP_SECONDS;
      const driving = t < STOP_AT ? t : Math.max(STOP_AT, t - STOP.seconds);
      const { x, z, heading } = TRACK.at(driving * SPEED);
      lorry.current?.position.set(x, 0, z);
      if (lorry.current) lorry.current.rotation.y = heading;
      open += ease(t, STOP_AT + 0.9, STOP_AT + 1.6) - ease(t, STOP_AT + 4.4, STOP_AT + 5.2);
    });
    if (arm.current) arm.current.rotation.x = -1.4 * open;

    // Plane: an oval round the whole scene, nearest the viewer halfway, banking inwards.
    if (plane.current) {
      const a = 2 * Math.PI * loop(u, PLANE.period, 2.2);
      plane.current.position.set(PLANE.x * Math.cos(a), PLANE.height, -3.9 + PLANE.z * Math.sin(a));
      plane.current.rotation.set(0.18, Math.atan2(-PLANE.z * Math.cos(a), -PLANE.x * Math.sin(a)), 0, "YXZ");
    }

    // Scissor lift: a parcel up to the freighter's cargo door.
    const l = loop(u, LIFT_PERIOD) * LIFT_PERIOD;
    if (lift.current) lift.current.position.y = track(l, [[0, 0.34], [2.2, 0.34], [4.2, 0.95], [6, 0.95], [8, 0.34]]);
    pop(liftLoad.current, ease(l, 1.2, 1.8) - ease(l, 4.6, 5.3));

    const f = loop(u, FORK_PERIOD) * FORK_PERIOD;
    if (forklift.current) forklift.current.position.x = track(f, [[0, -6.6], [1.4, -7.1], [2.4, -7.1], [5, -5.2], [6, -5.2], [8, -6.6]]);
    pop(forkLoad.current, 1 - ease(f, 1.6, 2.2) + ease(f, 5.2, 5.8));
  });

  return (
    <>
      <Lorry ref={orangeLorry} cab={orange} box={white} stripe={orange} length={2.2} />
      <Lorry ref={greenLorry} cab={craneBlue} box={green} length={2.7} />
      <Lorry ref={blueLorry} cab={white} box={craneBlue} length={2.7} />
      <Static>
        <Barrier position={[-0.09, 0, 4.2]} length={1.1} armRef={arm} />
      </Static>
      <UnloadingCrane
        position={[CRANE.x, 0, CRANE.z]}
        scale={CRANE.scale}
        overShip={OVER_SHIP}
        overQuay={OVER_QUAY}
        shipFloor={(SHIP_DECK + BOX.h) * SHIP.scale}
      />
      <group ref={plane}>
        <Static single>
          <Plane scale={0.62} />
        </Static>
      </group>
      <group ref={lift} position={[-5.1, 0.34, -2.75]}>
        <Static single>
          <Box size={[1.05, 0.26, 0.7]} position={[0, 0, 0]} color={amber} />
        </Static>
        <group ref={liftLoad} position={[0, 0.13, 0]}>
          <Static single>
            <Parcel position={[0, 0, 0]} />
          </Static>
        </group>
      </group>
      <group ref={forklift} position={[-6.6, 0, 3.75]} rotation={[0, Math.PI, 0]} scale={0.88}>
        <Static single>
          <Forklift loadRef={forkLoad}>
            <Crate position={[0, 0, 0]} size={0.42} />
          </Forklift>
        </Static>
      </group>
    </>
  );
}

export default function FooterScene(props: SceneProps) {
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  return (
    <>
      <Stage {...props} bounds={BOUNDS} view={VIEW} fit={FIT} sway={SWAY}>
        <Static>
          <Platform width={WIDTH} depth={DEPTH} color={PALETTE.concrete} radius={1.5} />
          {Array.from({ length: 8 }, (_, i) =>
            [ROAD.front, ROAD.rear].map((z) => (
              <Box key={`${i}${z}`} size={[0.62, 0.02, 0.06]} position={[-8.45 + i * 2.41, 0.01, z]} color={white} shadow={false} />
            )),
          )}

          {/* Air: a parked freighter on its taxi line */}
          <Box size={[10.4, 0.02, 0.05]} position={[-6.7, 0.01, -4.45]} color={amber} shadow={false} />
          <group position={[-6.3, 1.1, -4.4]}>
            <Plane scale={1.9} />
            <Box size={[1.05, 0.34, 0.06]} position={[1.05, 0.2, 0.49]} rotation={[-0.3, 0, 0]} color={flightCase} shadow={false} />
          </group>
          {[[-3.9, -4.4], [-6.6, -3.9], [-6.6, -4.9]].map(([x, z]) => (
            <group key={z} position={[x, 0, z]}>
              <Cyl radius={0.04} height={0.6} position={[0, 0.45, 0]} color={steel} segments={6} />
              <Cyl radius={0.15} height={0.14} position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} color={rubber} segments={12} />
            </group>
          ))}
          <Box size={[1.05, 0.2, 0.7]} position={[-5.1, 0.12, -2.75]} color={rubber} />
          <Parcel position={[-3.05, 0, -2.75]} />
          <Parcel position={[-2.3, 0, -2.75]} />

          {/* Sea: the basin, the ship (its crane is in Animated) and stacks on the quay */}
          <Box size={[9.6, 0.02, 3.1]} position={[7.15, 0.01, -4.87]} color={PALETTE.water} shadow={false} />
          <group position={[SHIP.x, 0, SHIP.z]} scale={SHIP.scale}>
            <Ship
              position={[0, 0, 0]}
              length={10}
              beam={1.7}
              deckRows={[
                [[craneBlue, 2], [grey, 2]],
                [[red, 2], [grey, 1]],
                [[green, 1], [orange, 1]],
                [[red, 2], [orange, 2]],
              ]}
            />
          </group>
          <group position={[4.15, 0, -2.2]} scale={0.8}>
            <ContainerStack layout={[[green, orange], [navy, red]]} length={3.1} />
          </group>
          <group position={[11.2, 0, -2.5]} scale={0.72}>
            <ContainerStack layout={[[craneBlue, orange], [red, null]]} length={BOX.short} />
          </group>

          {/* Warehousing */}
          <Warehouse position={[-7.44, 0, 3.27]} width={4.1} depth={4.2} height={1.75} />
          <Crate position={[-4.75, 0, 1.75]} size={0.5} />
          <Crate position={[-4.35, 0, 1.2]} size={0.46} />
          <Worker position={[-3.8, 0, 2.7]} />

          {/* Customs: booth and papers (the barrier is in Animated) */}
          <Booth position={[-1.05, 0, 3.85]} />
          <DocumentBoard position={[0.76, 0, 2.88]} />

          {/* ATA Carnet: a film crew's flight cases, with a softbox */}
          <EdgedCase size={[1.15, 0.5, 0.75]} position={[3.75, 0, 1.4]} />
          <EdgedCase size={[0.8, 0.4, 0.6]} position={[3.8, 0.5, 1.35]} />
          <EdgedCase size={[0.7, 0.48, 0.65]} position={[4.85, 0, 1.35]} />
          <Worker position={[4.36, 0, 3.2]} top={navy} hat={skin} />
          <Cyl radius={0.035} height={1} position={[4.85, 0.5, 3.0]} color={steel} segments={6} />
          <Box size={[0.32, 0.4, 0.2]} position={[4.85, 1.15, 3.0]} color={flightCase} />

          {/* Transport: the depot and a parked lorry */}
          <Warehouse position={[8.55, 0, 2.9]} width={3.2} depth={3.1} height={1.7} />
          <group position={[8.75, 0, 3.75]} scale={0.88}>
            <Truck cabColor={craneBlue} containerColor={white} stripe={craneBlue} containerLength={2.1} position={[truckCentre(2.1), 0, 0]} />
          </group>

          <Tree position={[-10.1, 0, 1.7]} radius={0.55} />
          <Tree position={[2.32, 0, 1.83]} radius={0.5} />
          <Tree position={[6.5, 0, 2.35]} radius={0.45} />
          {[[-11.56, 5.7], [-11.56, -0.3], [-0.09, 0.84], [11.95, -0.4], [11.95, 5.7]].map(([x, z]) => (
            <LampPost key={`${x}${z}`} position={[x, 0, z]} height={3.3} />
          ))}
        </Static>
        <Animated />
        <PinTracker pins={PINS} links={links} />
      </Stage>
      <PinLinks pins={PINS} links={links} />
    </>
  );
}
