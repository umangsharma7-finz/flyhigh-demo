"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Crate, Cyl, Forklift, LampPost, Tree, Truck, Warehouse, Worker, truckCentre } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Auto parts: big cartons roll out of the warehouse on a conveyor and into a waiting
 * lorry, while a forklift takes parts from a rack of body panels to the outgoing pile.
 * Tyres and an engine on a pallet stand in front. No road in this one.
 */

const { steel, grey, rubber, flightCase, craneBlue, orange, crate, pallet, white } = PALETTE;

function Tyres({ position: [x, z], count }: { position: [number, number]; count: number }) {
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: count }, (_, i) => (
        <group key={i} position={[0, i * 0.24, 0]}>
          <Cyl radius={0.3} height={0.16} position={[0, 0.12, 0]} color={rubber} segments={16} />
          <Cyl radius={0.27} height={0.23} position={[0, 0.12, 0]} color={rubber} segments={16} />
        </group>
      ))}
      <Cyl radius={0.14} height={0.02} position={[0, count * 0.24 + 0.005, 0]} color={grey} segments={14} shadow={false} />
    </group>
  );
}

function Engine() {
  return (
    <group position={[-2.02, 0, 0.62]}>
      <Box size={[1.05, 0.08, 0.85]} position={[0, 0.04, 0]} color={pallet} />
      <Box size={[0.72, 0.42, 0.46]} position={[0, 0.29, 0]} color={steel} />
      <Box size={[0.6, 0.18, 0.34]} position={[0, 0.58, 0]} color={flightCase} />
      {[-0.21, -0.07, 0.07, 0.21].map((x) => (
        <Cyl key={x} radius={0.045} height={0.14} position={[x, 0.72, 0]} color={grey} />
      ))}
      <Cyl radius={0.17} height={0.08} position={[0.4, 0.32, 0]} rotation={[0, 0, Math.PI / 2]} color={orange} segments={16} />
    </group>
  );
}

/** Car body panels standing in a steel rack. */
function PanelRack() {
  return (
    <group position={[0.9, 0, 0.82]}>
      <Box size={[2.15, 0.08, 0.9]} position={[0, 0.04, 0]} color={steel} />
      {[-1.05, 1.05].map((x) => (
        <Box key={x} size={[0.06, 1.3, 0.9]} position={[x, 0.65, 0]} color={steel} />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <Box key={i} size={[0.05, 0.95, 0.74]} position={[-0.68 + i * 0.34, 0.55, 0]} rotation={[0, 0, -0.08]} color={craneBlue} />
      ))}
    </group>
  );
}

const BELT = { z: -2.95, y: 0.34, from: -2.75, to: 3.0 };
const PITCH = 1.42;
const BOXES = 4; // an even number, so the two carton colours alternate
const SECONDS_PER_BOX = 2.1;
const FORK_PERIOD = 9;

function Animated() {
  const boxes = useRef<(Group | null)[]>([]);
  const forklift = useRef<Group>(null);
  const load = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    const length = BOXES * PITCH;
    boxes.current.forEach((box, i) => {
      if (!box) return;
      const along = loop(u, BOXES * SECONDS_PER_BOX, i * SECONDS_PER_BOX + 0.9) * length;
      box.position.x = BELT.from + 0.35 + along;
      box.scale.setScalar(Math.max(0.001, ease(along, 0, 0.75) * (1 - ease(along, length - 0.55, length))));
    });

    const f = loop(u, FORK_PERIOD) * FORK_PERIOD;
    if (forklift.current) forklift.current.position.x = track(f, [[0, 3.2], [1, 2.65], [2, 2.65], [5, 5.3], [6.2, 5.3], [9, 3.2]]);
    if (load.current) load.current.scale.setScalar(Math.max(0.001, ease(f, 1.1, 1.8) - ease(f, 5.2, 6)));
  });

  return (
    <>
      {Array.from({ length: BOXES }, (_, i) => (
        <group
          key={i}
          ref={(g) => {
            boxes.current[i] = g;
          }}
          position={[0, BELT.y, BELT.z]}
        >
          <Static>
            <Box size={[1.3, 1.08, 1.1]} position={[0, 0.54, 0]} color={i % 2 ? crate : pallet} />
          </Static>
        </group>
      ))}
      <group ref={forklift} position={[3.2, 0, 1.5]} scale={0.9}>
        <Static>
          <Forklift loadRef={load}>
            <Crate position={[0, 0, 0]} />
          </Forklift>
        </Static>
      </group>
    </>
  );
}

export default function AutoPartsScene(props: SceneProps) {
  return (
    <Yard {...props} from="right">
      <Static>
        <YardGround road={false} />
        <Warehouse position={[-4.72, 0, -1.75]} width={4.5} depth={2.4} height={2} door="right" />
        {/* Conveyor from the side door to the lorry's tail */}
        <Box size={[BELT.to - BELT.from, 0.07, 0.75]} position={[(BELT.from + BELT.to) / 2, 0.24, BELT.z]} color={steel} />
        {Array.from({ length: 19 }, (_, i) => (
          <Box key={i} size={[0.12, 0.05, 0.66]} position={[-2.35 + i * 0.29, 0.29, BELT.z]} color={grey} shadow={false} />
        ))}
        {[-2, -0.3, 1.3, 2.8].map((x) =>
          [-0.3, 0.3].map((z) => <Box key={`${x}${z}`} size={[0.07, 0.24, 0.07]} position={[x, 0.12, BELT.z + z]} color={flightCase} />),
        )}
        <group position={[4.78, 0, -3.0]} rotation={[0, Math.PI, 0]} scale={0.9}>
          <Truck cabColor={craneBlue} containerColor={white} stripe={craneBlue} containerLength={2.15} position={[truckCentre(2.15), 0, 0]} />
        </group>

        <Tyres position={[-6.3, -0.2]} count={3} />
        <Tyres position={[-5.6, 1.05]} count={2} />
        <Tyres position={[-5.25, 0.3]} count={3} />
        <Tyres position={[-4.38, 0.65]} count={2} />
        <Engine />
        <PanelRack />
        <Worker position={[-0.54, 0, -1.6]} />
        {[[6.55, 1.75], [6.45, 1.2], [7.05, 1.4]].map(([x, z]) => (
          <Crate key={x} position={[x, 0, z]} size={0.42} />
        ))}
        <Tree position={[-7.0, 0, 3.4]} radius={0.62} />
        <LampPost position={[7.24, 0, -4.1]} height={3.7} />
      </Static>
      <Animated />
    </Yard>
  );
}
