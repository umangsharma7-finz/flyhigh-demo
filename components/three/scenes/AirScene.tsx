"use client";

import { useRef } from "react";
import type { Group } from "three";
import { circuit } from "@/components/three/circuit";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Cone, Cyl, Freighter, LampPost, Parcel, Warehouse, Worker } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Air freight (and the About page): a freighter on its stand. A scissor lift raises
 * parcels to the cargo door and a tug tows three trolleys of them round the apron.
 */

const { amber, steel, rubber, orange, white } = PALETTE;

const VIEW = { elevationDeg: 30.2, azimuthDeg: 26 };
const FIT = { side: 0.028, dropWidth: 0.066, shift: -0.008 };

const TAXI_Z = -0.94;
const LIFT = { x: 1.3, z: 0.6, period: 8 };
const LOW = 0.36;
const HIGH = 1.08;

const TRACK = circuit({ left: -6.35, right: 6.4, front: 4.45, rear: 2.41, corner: 1.02 });
const TUG_SPEED = 1.12;
const TUG_START = 12.8;
/** How far behind the tug each trolley's middle is. */
const TROLLEYS = [1.02, 1.95, 2.88];

function Wheels({ x, z, radius = 0.09 }: { x: number; z: number; radius?: number }) {
  return [-x, x].map((wx) =>
    [-z, z].map((wz) => (
      <Cyl key={`${wx}${wz}`} radius={radius} height={0.07} position={[wx, radius, wz]} rotation={[Math.PI / 2, 0, 0]} color={rubber} />
    )),
  );
}

function Animated() {
  const train = useRef<(Group | null)[]>([]);
  const platform = useRef<Group>(null);
  const posts = useRef<Group>(null);
  const parcel = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    [0, ...TROLLEYS].forEach((behind, i) => {
      const wagon = train.current[i];
      if (!wagon) return;
      const { x, z, heading } = TRACK.at(TUG_START + u * TUG_SPEED - behind);
      wagon.position.set(x, 0, z);
      wagon.rotation.y = heading;
    });

    // Up with a parcel, which slides into the hold; down empty for the next one.
    const t = loop(u, LIFT.period) * LIFT.period;
    const y = track(t, [[-1, LOW], [1.3, HIGH], [4.1, HIGH], [5.9, LOW], [7, LOW], [9.3, HIGH]]);
    if (platform.current) platform.current.position.y = y;
    if (posts.current) posts.current.scale.y = y - 0.24;
    if (parcel.current) parcel.current.position.z = -1.25 * ease(t, 1.9, 3.3);
    pop(parcel.current, t < 5 ? 1 - ease(t, 3.1, 3.5) : ease(t, 6.2, 6.8));
  });

  return (
    <>
      <group position={[LIFT.x, 0, LIFT.z]}>
        <group ref={posts} position={[0, 0.24, 0]}>
          <Static single>
            {[-0.45, 0.45].map((x) =>
              [-0.36, 0.36].map((z) => <Box key={`${x}${z}`} size={[0.08, 1, 0.08]} position={[x, 0.5, z]} color={steel} />),
            )}
          </Static>
        </group>
        <group ref={platform}>
          <Static single>
            <Box size={[1.3, 0.1, 1.05]} color={amber} />
          </Static>
          <group ref={parcel} position={[0, 0.05, 0]}>
            <Static single>
              <Parcel />
            </Static>
          </group>
        </group>
      </group>

      {[0, ...TROLLEYS].map((behind, i) => (
        <group
          key={behind}
          ref={(g) => {
            train.current[i] = g;
          }}
        >
          <Static single>
            {i === 0 ? (
              <>
                <Box size={[0.68, 0.24, 0.44]} position={[0, 0.24, 0]} color={orange} />
                <Box size={[0.3, 0.2, 0.36]} position={[-0.16, 0.45, 0]} color={rubber} />
                <Box size={[0.15, 0.2, 0.18]} position={[0.12, 0.46, 0]} color={orange} />
                <Box size={[0.12, 0.11, 0.12]} position={[0.12, 0.61, 0]} color={amber} />
                <Wheels x={0.21} z={0.2} />
              </>
            ) : (
              <>
                <Box size={[0.76, 0.07, 0.62]} position={[0, 0.2, 0]} color={steel} />
                <Box size={[0.34, 0.03, 0.04]} position={[0.46, 0.18, 0]} color={steel} shadow={false} />
                <group position={[0, 0.23, 0]}>
                  <Parcel />
                </group>
                <Wheels x={0.26} z={0.24} radius={0.08} />
              </>
            )}
          </Static>
        </group>
      ))}
    </>
  );
}

export default function AirScene(props: SceneProps) {
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround road={false} />
        <Box size={[11.5, 0.02, 0.05]} position={[0, 0.01, TAXI_Z]} color={amber} shadow={false} />
        <Freighter position={[-0.35, 0, TAXI_Z]} />

        {/* The lift's base inside its marked bay */}
        <Box size={[1.2, 0.26, 0.95]} position={[LIFT.x, 0.15, LIFT.z]} color={rubber} />
        {[-0.63, 0.63].map((z) => (
          <Box key={z} size={[1.6, 0.02, 0.04]} position={[LIFT.x, 0.01, LIFT.z + z]} color={amber} shadow={false} />
        ))}
        {[-0.8, 0.8].map((x) => (
          <Box key={x} size={[0.04, 0.02, 1.3]} position={[LIFT.x + x, 0.01, LIFT.z]} color={amber} shadow={false} />
        ))}

        <Warehouse position={[5.2, 0, -2.6]} width={3.7} depth={1.8} height={1.6} />
        {[3.95, 5.2, 6.4].map((x) => (
          <Parcel key={x} position={[x, 0, -2.2]} />
        ))}
        <Worker position={[2.8, 0, 1.26]} hat={white} />
        <Cone position={[-4.1, 0, 0.91]} />
        <Cone position={[3.53, 0, -0.06]} />
        <Cone position={[3.77, 0, 0.78]} />
        <LampPost position={[7.16, 0, 0.63]} height={3.7} />
        <LampPost position={[-7, 0, -3.55]} height={3.75} />
      </Static>
      <Animated />
    </Yard>
  );
}
