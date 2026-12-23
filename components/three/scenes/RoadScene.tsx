"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE, STILL_TIME } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import {
  BOX,
  Barrier,
  Booth,
  Box,
  Building,
  Container,
  Crate,
  DocumentBoard,
  LampPost,
  Plane,
  Platform,
  SHIP_DECK,
  Ship,
  Tree,
  Truck,
  Warehouse,
  Worker,
} from "@/components/three/parts";
import { Stage, type Bounds, type SceneProps } from "@/components/three/Stage";

/*
 * Homepage "Door to door": one shipment's trip along a road, left to right. Pickup
 * warehouse, customs gate out, port basin with a ship and a plane overhead, customs
 * gate in, the consignee's building. The truck stops for two seconds at each of the
 * five steps, then turns round and drives back without stopping. At a customs gate a
 * stamp pops up on the document board and the barrier lifts. The step columns under the
 * scene are not linked to it (nor are they on the reference).
 *
 * Positions and timings were measured on the reference, by mapping the four corners of
 * its platform onto this rectangle.
 */

const { orange, green, red, craneBlue } = PALETTE;

const WIDTH = 26;
const DEPTH = 7.6;
const BOUNDS: Bounds = [
  [-WIDTH / 2, -0.6, -DEPTH / 2],
  [WIDTH / 2, 0, DEPTH / 2],
];
// Lower and nearly straight-on, with a slow drift: this scene has its own camera angle.
const VIEW = { elevationDeg: 32, azimuthDeg: -8.6 };
const FIT = { side: 0.04, drop: 0.05, shift: -0.015 };
const SWAY = { deg: 2.5, period: 42 };

const ROAD = { z: 2, depth: 1.28, width: 25 };
const LANE_DASHES = Array.from({ length: 15 }, (_, i) => -11.6 + i * 1.66);
const GATES = [-4.25, 6.25];

const TRUCK_SCALE = 0.85;
const TRUCK_LENGTH = 3.7 * TRUCK_SCALE;
const TRUCK_CENTRE = 1.3; // from the truck's origin (its cab) back to its middle

/** The truck's trip as [seconds, x of its middle]; it drives at an even speed between them. */
const SPEED = 2.05;
const PAUSE = 2;
const END = 11.3;
const TURN = 0.6;
// Pickup, gate out (nose just short of the barrier), port, gate in, delivery.
const STOPS = [-10.15, GATES[0] - 0.3 - TRUCK_LENGTH / 2, 0.35, GATES[1] - 0.3 - TRUCK_LENGTH / 2, 10.1];
const TRIP: [number, number][] = [[0, -END]];
const ARRIVALS: number[] = [];
for (const x of STOPS) {
  const [t, from] = TRIP[TRIP.length - 1];
  const arrive = t + (x - from) / SPEED;
  ARRIVALS.push(arrive);
  TRIP.push([arrive, x], [arrive + PAUSE, x]);
}
const AT_END = TRIP[TRIP.length - 1][0] + (END - STOPS[4]) / SPEED;
const HEAD_BACK = AT_END + TURN;
const BACK_HOME = HEAD_BACK + (2 * END) / SPEED;
TRIP.push([AT_END, END], [HEAD_BACK, END], [BACK_HOME, -END]);
const TRIP_PERIOD = BACK_HOME + TURN;
// Start (and hold, for reduced motion) at the first gate: papers stamped, barrier up.
const TRIP_OFFSET = ARRIVALS[1] + 1.9 - STILL_TIME;

function truckAt(t: number) {
  const i = TRIP.findIndex(([at]) => at > t);
  if (i < 0) return -END;
  const [t0, x0] = TRIP[i - 1];
  const [t1, x1] = TRIP[i];
  return x0 + ((x1 - x0) * (t - t0)) / (t1 - t0);
}

/** 0 (down) to 1 (up) for a gate's barrier: after the papers are stamped, and again for the drive home. */
function barrierAt(t: number, x: number, gate: number, arrival: number) {
  if (t < AT_END) return ease(t, arrival + 1.2, arrival + 1.6) - ease(t, arrival + 3.95, arrival + 4.4);
  const ahead = x - TRUCK_LENGTH / 2 - gate; // nose to gate, driving left
  return ease(-ahead, -1.6, -0.5) - ease(-ahead, TRUCK_LENGTH + 0.2, TRUCK_LENGTH + 1.2);
}

const PLANE_PERIOD = 14;
const SHIP_PERIOD = 25;

function Animated() {
  const truck = useRef<Group>(null);
  const plane = useRef<Group>(null);
  const ship = useRef<Group>(null);
  const armOut = useRef<Group>(null);
  const armIn = useRef<Group>(null);
  const stampOut = useRef<Group>(null);
  const stampIn = useRef<Group>(null);

  useSceneFrame((time) => {
    const t = loop(time, TRIP_PERIOD, TRIP_OFFSET) * TRIP_PERIOD;
    const x = truckAt(t);
    if (truck.current) {
      truck.current.position.x = x;
      truck.current.rotation.y = Math.PI * (ease(t, AT_END, HEAD_BACK) + ease(t, BACK_HOME, TRIP_PERIOD));
    }
    [armOut, armIn].forEach((arm, i) => {
      if (arm.current) arm.current.rotation.x = -1.45 * barrierAt(t, x, GATES[i], ARRIVALS[i * 2 + 1]);
    });
    [stampOut, stampIn].forEach((stamp, i) => {
      if (!stamp.current) return;
      const at = ARRIVALS[i * 2 + 1];
      stamp.current.scale.setScalar(Math.max(0.001, ease(t, at + 0.65, at + 0.85) - ease(t, at + 3.4, at + 4.1)));
    });

    // Plane: a shallow arc over the port, growing in and shrinking out at the ends.
    if (plane.current) {
      const p = loop(time, PLANE_PERIOD, 3);
      plane.current.position.set(-2.9 + 6.8 * p, 4.2 - 2.2 * (p - 0.65) ** 2, -0.9);
      plane.current.rotation.z = -0.4 * (p - 0.65);
      plane.current.scale.setScalar(Math.max(0.001, 0.75 * (ease(p, 0, 0.1) - ease(p, 0.9, 1))));
    }
    // Ship: drifts gently in its basin.
    if (ship.current) ship.current.position.x = 0.5 * Math.sin((2 * Math.PI * time) / SHIP_PERIOD);
  });

  return (
    <>
      {/* The basin's ship, its boxes stacked round the bridge and forward of it */}
      <group ref={ship} position={[0, 0, -1.25]} scale={0.72}>
        <Static>
          <Ship position={[0, 0, 0]} length={5.4} deckRows={[]} />
          {[-0.5, 0.5].map((z) =>
            [craneBlue, red].map((color, level) => (
              <Container key={`${z}${level}`} color={color} length={BOX.short} position={[-1.95, SHIP_DECK + level * BOX.h, z]} />
            )),
          )}
          {[-0.31, 0.31].map((z) =>
            [orange, green].map((color, level) => (
              <Container key={`${z}${level}`} color={color} length={2.1} position={[-0.1, SHIP_DECK + level * BOX.h, z]} />
            )),
          )}
        </Static>
      </group>
      <group ref={plane}>
        <Plane />
      </group>
      <group ref={truck} position={[STOPS[1], 0.02, ROAD.z]} scale={TRUCK_SCALE}>
        <Truck cabColor={craneBlue} containerColor={orange} containerLength={2.9} position={[TRUCK_CENTRE, 0, 0]} />
      </group>
      {/* Customs gates: board and barrier frames are baked; stamp and arm move on their own */}
      <Static>
        <DocumentBoard position={[GATES[0] - 0.25, 0, -0.87]} stampRef={stampOut} stampColor={green} />
        <DocumentBoard position={[GATES[1] - 0.25, 0, -0.87]} stampRef={stampIn} stampColor={PALETTE.tan} />
        <Barrier position={[GATES[0], 0, 1.25]} armRef={armOut} />
        <Barrier position={[GATES[1], 0, 1.25]} armRef={armIn} />
      </Static>
    </>
  );
}

export default function RoadScene(props: SceneProps) {
  return (
    <Stage {...props} bounds={BOUNDS} view={VIEW} fit={FIT} sway={SWAY}>
      <Static>
        <Platform width={WIDTH} depth={DEPTH} color={PALETTE.concrete} />
        <Box size={[ROAD.width, 0.02, ROAD.depth]} position={[0, 0.01, ROAD.z]} color={PALETTE.road} shadow={false} />
        {LANE_DASHES.map((x) => (
          <Box key={x} size={[0.72, 0.02, 0.06]} position={[x, 0.02, ROAD.z]} color={PALETTE.marking} shadow={false} />
        ))}

        {/* Step 1, pickup */}
        <Warehouse position={[-10.28, 0, -0.27]} />
        <Crate position={[-10.85, 0, 0.3]} />
        <Crate position={[-10.38, 0, 0.3]} />
        <Crate position={[-9.7, 0, 0.32]} />
        <Worker position={[-9.14, 0, 0.35]} />

        {/* Steps 2 and 4, customs out and in (boards and barriers are in Animated) */}
        <Booth position={[GATES[0] - 1.88, 0, 0.42]} />
        <Booth position={[GATES[1] - 1.88, 0, 0.42]} />

        {/* Step 3, the port basin */}
        <Box size={[4.9, 0.02, 3.4]} position={[-0.07, 0.01, -1.3]} color={PALETTE.water} shadow={false} />

        {/* Step 5, delivery */}
        <Building position={[10.22, 0, -0.5]} />
        <Worker position={[10.95, 0, 0.2]} top={PALETTE.navy} hat={PALETTE.skin} />

        <Tree position={[-7.73, 0, -1.96]} radius={0.55} />
        <Tree position={[-2.8, 0, 0.75]} radius={0.38} />
        <Tree position={[2.65, 0, 0.75]} radius={0.38} />
        <Tree position={[8.3, 0, -0.2]} radius={0.5} />
        {[-7.87, -2.66, 2.5, 7.72].map((x) => (
          <LampPost key={x} position={[x, 0, 3.18]} height={3.1} />
        ))}
      </Static>
      <Animated />
    </Stage>
  );
}
