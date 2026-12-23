"use client";

import { useRef } from "react";
import type { Group } from "three";
import { circuit } from "@/components/three/circuit";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { loop, useSceneFrame } from "@/components/three/motion";
import { BOX, Plane, SHIP_DECK, Truck, truckCentre } from "@/components/three/parts";
import { CRANE_AT, PORT_BOUNDS, PortGround, Q, SHIP_Z } from "@/components/three/port";
import { Stage, type SceneProps } from "@/components/three/Stage";
import { UnloadingCrane } from "@/components/three/unloading";
import { yardTime } from "@/components/three/yard";

/*
 * Services overview: the homepage's port at work. The crane keeps setting boxes on the
 * quay, two lorries go round the stacks and a plane circles low over it all.
 */

const VIEW = { elevationDeg: 42, azimuthDeg: -24 };
const FIT = { side: -0.012, drop: 0, dropWidth: 0.073, shift: -0.012 };
const SWAY = { deg: 6, period: 42, offset: 2.5 };

const TRACK = circuit({ left: -8.85, right: 8.7, front: 3.5, rear: 0.85, corner: 1.2 });
const LAP_SECONDS = 31;
/** Seconds into its lap of each lorry in the first frame. */
const LORRIES = [-2, 13.6];
const PLANE = { period: 46, x: 7.6, z: 4.1, height: 4.3 };
const CONTAINER = 2.6;

function Animated() {
  const red = useRef<Group>(null);
  const green = useRef<Group>(null);
  const plane = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    [red, green].forEach((lorry, i) => {
      const { x, z, heading } = TRACK.at(loop(u, LAP_SECONDS, LORRIES[i]) * TRACK.length);
      lorry.current?.position.set(x, Q, z);
      if (lorry.current) lorry.current.rotation.y = heading;
    });
    if (plane.current) {
      const a = 2 * Math.PI * loop(u, PLANE.period, 1);
      plane.current.position.set(0.6 + PLANE.x * Math.cos(a), PLANE.height, -2.2 + PLANE.z * Math.sin(a));
      plane.current.rotation.set(0.2, Math.atan2(-PLANE.z * Math.cos(a), -PLANE.x * Math.sin(a)), 0, "YXZ");
    }
  });

  return (
    <>
      <UnloadingCrane position={CRANE_AT} overShip={SHIP_Z - CRANE_AT[2]} overQuay={0} shipFloor={SHIP_DECK + BOX.h - Q} />
      {(
        [
          [red, PALETTE.white, PALETTE.red],
          [green, PALETTE.craneBlue, PALETTE.green],
        ] as const
      ).map(([ref, cab, box]) => (
        <group key={box} ref={ref}>
          <Static single>
            <Truck cabColor={cab} containerColor={box} containerLength={CONTAINER} position={[truckCentre(CONTAINER), 0, 0]} />
          </Static>
        </group>
      ))}
      <group ref={plane}>
        <Static single>
          <Plane scale={0.75} />
        </Static>
      </group>
    </>
  );
}

export default function ServicesScene(props: SceneProps) {
  return (
    <Stage {...props} bounds={PORT_BOUNDS} view={VIEW} fit={FIT} sway={SWAY}>
      <PortGround endStackZ={-0.45} />
      <Animated />
    </Stage>
  );
}
