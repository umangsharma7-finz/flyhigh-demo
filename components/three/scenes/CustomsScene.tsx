"use client";

import { useRef } from "react";
import type { Group } from "three";
import { circuit } from "@/components/three/circuit";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, useSceneFrame } from "@/components/three/motion";
import { Barrier, Booth, Box, Cone, ContainerStack, DocumentBoard, LampPost, Lorry, Warehouse, Worker } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Customs clearance: a lorry drives round the yard, through the scanner gate at the back
 * and up to the booth. There it waits until its papers are stamped and the barrier opens.
 */

const { white, craneBlue, red, grey, navy, hull } = PALETTE;

const VIEW = { elevationDeg: 33.4, azimuthDeg: -24.3 };
const FIT = { side: 0.019, dropWidth: 0.065, shift: 0 };

const ROAD = { left: -6.6, right: 6.6, front: 2.35, rear: -3.1, corner: 1.2 };
const TRACK = circuit(ROAD);
const SPEED = 1.3;
/** Where the lorry's middle is while it waits, just short of the barrier. */
const STOP = { x: -1.75, seconds: 4.6 };
const LAP = TRACK.length / SPEED + STOP.seconds;
const STOP_AT = (STOP.x - ROAD.left - ROAD.corner) / SPEED;
/** Seconds into the lap in the first frame: on the right, behind the warehouse. */
const START = 15.2;

function Animated() {
  const lorry = useRef<Group>(null);
  const arm = useRef<Group>(null);
  const stamp = useRef<Group>(null);

  useSceneFrame((time) => {
    const t = loop(yardTime(time), LAP, START) * LAP;
    const waited = t - STOP_AT;
    const driving = waited < 0 ? t : Math.max(STOP_AT, t - STOP.seconds);
    const { x, z, heading } = TRACK.at(driving * SPEED);
    lorry.current?.position.set(x, 0, z);
    if (lorry.current) lorry.current.rotation.y = heading;
    pop(stamp.current, ease(waited, 2.1, 2.5) - ease(waited, 6.4, 7));
    if (arm.current) arm.current.rotation.x = -1.4 * (ease(waited, 3.4, 4.4) - ease(waited, 7, 8));
  });

  return (
    <>
      <Lorry ref={lorry} cab={white} box={craneBlue} length={2.4} />
      <Static>
        <Barrier position={[-0.14, 0, 1.55]} length={1.45} armRef={arm} />
        <group position={[-3.12, 0, 0.49]} scale={1.15}>
          <DocumentBoard position={[0, 0, 0]} stampRef={stamp} />
        </group>
      </Static>
    </>
  );
}

export default function CustomsScene(props: SceneProps) {
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround road={false} />
        {Array.from({ length: 6 }, (_, i) =>
          [2.27, -3.2].map((z) => (
            <Box key={`${i}${z}`} size={[0.7, 0.02, 0.05]} position={[-5 + i * 2, 0.01, z]} color={white} shadow={false} />
          )),
        )}

        <group position={[-5.25, 0, -1.02]} scale={0.62}>
          <ContainerStack layout={[[red, red], [craneBlue, craneBlue]]} length={4} />
        </group>
        <group position={[-2.63, 0, -1.02]} scale={0.62}>
          <ContainerStack layout={[[red, red], [red, grey]]} length={4} />
        </group>

        <Worker position={[-2.39, 0, 1.05]} top={white} hat={navy} />
        <Booth position={[-1.1, 0, 1.07]} />
        <Cone position={[0.75, 0, 1.51]} />
        <Cone position={[0.74, 0, 3.11]} />

        {/* Scanner gate over the back road */}
        {[-3.72, -2.5].map((z) => (
          <Box key={z} size={[0.62, 1.6, 0.2]} position={[2, 0.8, z]} color={hull} />
        ))}
        <Box size={[0.62, 0.34, 1.42]} position={[2, 1.45, -3.11]} color={hull} />

        <Warehouse position={[4.25, 0, 0.46]} width={3.2} depth={2} height={1.25} />
        <LampPost position={[-7, 0, 3.57]} height={3.55} />
        <LampPost position={[7.1, 0, -4.2]} height={3.45} />
      </Static>
      <Animated />
    </Yard>
  );
}
