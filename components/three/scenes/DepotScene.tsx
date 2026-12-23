"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Crate, Cyl, Forklift, LampPost, Lorry, Tree, Warehouse, Worker } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { RoadTrip, Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Road transport (and the Contact page): a depot. A forklift carries cartons out of the
 * warehouse to a waiting lorry while another drives up and down the road.
 */

const { white, craneBlue, navy, rubber } = PALETTE;

const VIEW = { elevationDeg: 31.2, azimuthDeg: 28 };
const FIT = { side: 0.01, dropWidth: 0.054, shift: 0.004 };

const PERIOD = 7;
/** This depot's road lies a little further back than the industry scenes'. */
const ROAD_SHIFT = -0.35;
const SHED = { right: -3.08, front: 0.03, height: 1.95 };

/** Wall clock facing +x; its hands stand still. */
function Clock({ position }: { position: [number, number, number] }) {
  const flat: [number, number, number] = [0, 0, Math.PI / 2];
  return (
    <group position={position}>
      <Cyl radius={0.36} height={0.06} rotation={flat} color={navy} segments={28} />
      <Cyl radius={0.3} height={0.08} rotation={flat} color={white} segments={28} shadow={false} />
      <Box size={[0.02, 0.22, 0.04]} position={[0.05, 0.09, 0]} color={rubber} shadow={false} />
      <Box size={[0.02, 0.04, 0.17]} position={[0.05, 0, -0.07]} color={rubber} shadow={false} />
    </group>
  );
}

function Animated() {
  const forklift = useRef<Group>(null);
  const load = useRef<Group>(null);
  useSceneFrame((time) => {
    const t = loop(yardTime(time), PERIOD) * PERIOD;
    if (forklift.current) forklift.current.position.x = track(t, [[-2, -3.2], [0.8, -0.65], [2, -0.65], [4.2, -3.2], [5, -3.2], [7.8, -0.65]]);
    pop(load.current, 1 - ease(t, 1.1, 1.7) + ease(t, 4.3, 4.9));
  });
  return (
    <>
      <group ref={forklift} position={[-0.9, 0, -1.85]} scale={0.88}>
        <Static single>
          <Forklift loadRef={load}>
            <Crate position={[0, 0, 0]} size={0.42} />
          </Forklift>
        </Static>
      </group>
      <group position={[0, 0, ROAD_SHIFT]}>
        <RoadTrip start={-1.9} to="left">
          <Lorry cab={white} box={white} stripe={white} length={2.3} />
        </RoadTrip>
      </group>
    </>
  );
}

export default function DepotScene(props: SceneProps) {
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround roadShift={ROAD_SHIFT} />
        <Warehouse position={[-5, 0, SHED.front]} width={3.84} depth={3.75} height={SHED.height} door="right" />
        <Clock position={[SHED.right + 0.03, 1.64, -3.1]} />
        {[[-1.95, -3.55], [-1.4, -3.85], [-1.45, -3.35]].map(([x, z]) => (
          <Crate key={x} position={[x, 0, z]} size={0.36} />
        ))}
        <Crate position={[-1.62, 0.36, -3.6]} size={0.36} />
        <Worker position={[-0.76, 0, -0.6]} top={white} hat={navy} />
        <Lorry cab={craneBlue} box={white} stripe={craneBlue} length={2.25} position={[1.6, 0, -1.95]} />
        <Tree position={[4.96, 0, -4.05]} radius={0.5} />
        <Tree position={[5.8, 0, -3.85]} radius={0.63} />
        <Tree position={[6.7, 0, -1.8]} radius={0.54} />
        <LampPost position={[-3.34, 0, 0.9]} height={3.3} />
        <LampPost position={[3.38, 0, 1.19]} height={3.45} />
      </Static>
      <Animated />
    </Yard>
  );
}
