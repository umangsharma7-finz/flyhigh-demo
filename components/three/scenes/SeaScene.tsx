"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import { Box, Cyl, Rock, Ship } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Sea freight (and, with other containers on deck, the Track page): a container ship
 * under way past a lighthouse. It rolls gently while the waves drift by, the buoy bobs
 * and the light turns.
 */

const { white, red, navy, orange, grey, craneBlue, green, steel } = PALETTE;
const LIGHT = "#FCE6A8";
const GRASS = "#E9F7D4";

const VIEW = { elevationDeg: 27, azimuthDeg: -24 };
const FIT = { side: 0.024, dropWidth: 0.034, shift: -0.002 };

const SHIP = { x: -0.35, z: 0.3, scale: 0.62, length: 16.6, beam: 2.35 };
type DeckRows = Parameters<typeof Ship>[0]["deckRows"];

const CARGO: DeckRows = [
  [[[red, craneBlue], 2], [red, 2], [grey, 2]],
  [[grey, 4], [grey, 2], [[orange, grey, green], 3]],
  [[orange, 3], [grey, 3], [[red, navy], 2]],
];

/** Waves: [x in the first frame, z, length]. They drift towards the stern, growing in and out at the edges. */
const WAVES = [
  [-2.5, 3.75, 1], [0.95, 4.2, 1.3], [1.5, 1.75, 0.8], [5.0, 2.4, 0.7], [-6.2, 3.1, 0.4],
  [6.3, 0.4, 0.6], [5.6, -3.1, 0.6], [-1.2, -3.4, 0.9], [2.4, -2.6, 0.8], [-4.4, 2.3, 0.7],
] as const;
const REACH = 7.1;
const DRIFT = 0.45;

function Animated({ cargo }: { cargo: DeckRows }) {
  const ship = useRef<Group>(null);
  const buoy = useRef<Group>(null);
  const beam = useRef<Group>(null);
  const wake = useRef<Group>(null);
  const waves = useRef<(Group | null)[]>([]);

  useSceneFrame((time) => {
    const u = yardTime(time);
    if (ship.current) {
      ship.current.position.y = 0.025 * Math.sin(u * 1.1);
      ship.current.rotation.x = 0.012 * Math.sin(u * 0.8);
    }
    buoy.current?.rotation.set(0.1 * Math.sin(u * 1.3), 0, 0.12 * Math.sin(u * 1.7 + 0.6));
    if (beam.current) beam.current.rotation.y = u * 0.9;
    if (wake.current) wake.current.scale.x = 1 + 0.08 * Math.sin(u * 1.6);
    waves.current.forEach((wave, i) => {
      if (!wave) return;
      const p = loop(REACH - WAVES[i][0] + u * DRIFT, 2 * REACH);
      wave.position.x = REACH - 2 * REACH * p;
      wave.scale.x = Math.max(0.001, WAVES[i][2] * ease(p, 0, 0.08) * (1 - ease(p, 0.92, 1)));
    });
  });

  return (
    <>
      <group ref={ship} position={[SHIP.x, 0, SHIP.z]}>
        <Static>
          <group scale={SHIP.scale}>
            <Ship position={[0, 0, 0]} length={SHIP.length} beam={SHIP.beam} boxLength={3.75} bridge={{ length: 1.85, height: 2.3 }} deckRows={cargo} />
            <Cyl radius={0.04} height={1} position={[SHIP.length / 2 - 1, 1.4, 0]} color={steel} segments={5} />
          </group>
        </Static>
      </group>
      <group ref={wake} position={[-5.45, 0, 0.3]}>
        <Static single>
          <Box size={[1.5, 0.02, 0.62]} position={[-0.75, 0.012, 0]} color={white} shadow={false} />
          <Box size={[1.4, 0.02, 0.5]} position={[-1.15, 0.014, -0.18]} color={white} shadow={false} />
          <Box size={[0.9, 0.02, 0.26]} position={[-1.95, 0.016, 0.05]} color={white} shadow={false} />
        </Static>
      </group>
      <group ref={buoy} position={[5.45, 0, 3.1]}>
        <Static single>
          <Cyl radius={0.17} height={0.2} position={[0, 0.1, 0]} color={red} segments={14} />
          <Cyl radius={0.09} radiusBottom={0.11} height={0.34} position={[0, 0.37, 0]} color={white} segments={12} />
          <Cyl radius={0.06} height={0.1} position={[0, 0.59, 0]} color={LIGHT} segments={10} />
        </Static>
      </group>
      <group ref={beam} position={[-6.05, 1.84, -2.6]}>
        <Static single>
          <Box size={[0.84, 0.07, 0.13]} color={LIGHT} shadow={false} />
        </Static>
      </group>
      {WAVES.map(([x, z], i) => (
        <group
          key={`${x}${z}`}
          ref={(g) => {
            waves.current[i] = g;
          }}
          position={[x, 0.012, z]}
        >
          <Static single>
            <Box size={[1, 0.02, 0.045]} color={white} shadow={false} />
          </Static>
        </group>
      ))}
    </>
  );
}

/** The scene with any deck cargo; TrackScene has its own. */
export function SeaView({ cargo, ...props }: SceneProps & { cargo: DeckRows }) {
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround road={false} depth={9.2} color={PALETTE.water} />
        {/* Lighthouse on its rock (the turning lamp is in Animated) */}
        <Rock position={[-6.15, 0, -2.45]} size={[1.25, 0.36, 0.95]} color={grey} />
        <group position={[-6.05, 0.3, -2.6]}>
          <Cyl radius={0.62} height={0.08} position={[0, 0.05, 0]} color={GRASS} segments={20} />
          <Cyl radius={0.21} radiusBottom={0.23} height={0.42} position={[0, 0.28, 0]} color={white} segments={16} />
          <Cyl radius={0.195} radiusBottom={0.21} height={0.32} position={[0, 0.65, 0]} color={red} segments={16} />
          <Cyl radius={0.17} radiusBottom={0.195} height={0.5} position={[0, 1.06, 0]} color={white} segments={16} />
          <Cyl radius={0.28} height={0.1} position={[0, 1.36, 0]} color={navy} segments={16} />
          <Cyl radius={0.13} height={0.22} position={[0, 1.52, 0]} color={LIGHT} segments={12} />
          <Cyl radius={0.01} radiusBottom={0.24} height={0.26} position={[0, 1.76, 0]} color={red} segments={12} />
        </group>
        {/* Bow waves */}
        {[1, -1].map((side) => (
          <Box key={side} size={[1, 0.02, 0.05]} position={[4.4, 0.012, 0.3 + side * 0.8]} rotation={[0, side * 0.42, 0]} color={white} shadow={false} />
        ))}
      </Static>
      <Animated cargo={cargo} />
    </Yard>
  );
}

export default function SeaScene(props: SceneProps) {
  return <SeaView {...props} cargo={CARGO} />;
}
