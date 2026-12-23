"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, track, useSceneFrame } from "@/components/three/motion";
import {
  Box,
  Cone,
  Cyl,
  DocumentBoard,
  DrumPallet,
  Forklift,
  LampPost,
  LiquidTank,
  Truck,
  Worker,
  truckCentre,
} from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { RoadTrip, Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Chemicals and pharmaceuticals: storage tanks, a cold store with a sliding door, drums
 * and liquid tanks. A forklift loads a refrigerated lorry from the store, the clearance
 * board gets its stamp, and a tanker and a reefer drive past.
 */

const { white, craneBlue, green, steel, grey, flightCase, rubber } = PALETTE;

function StorageTank({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      {[-0.34, 0.34].map((lx) =>
        [-0.34, 0.34].map((lz) => <Cyl key={`${lx}${lz}`} radius={0.03} height={0.3} position={[lx, 0.15, lz]} color={steel} segments={6} />),
      )}
      <Cyl radius={0.52} height={2.35} position={[0, 1.4, 0]} color={white} segments={20} />
      <Cyl radius={0.53} height={0.15} position={[0, 1.8, 0]} color={craneBlue} segments={20} shadow={false} />
      <Cyl radius={0.3} radiusBottom={0.52} height={0.17} position={[0, 2.65, 0]} color={white} segments={20} />
    </group>
  );
}

const STORE = { x: -1.27, front: -2.3, width: 4.05, depth: 2.4, height: 1.75 };
const DOOR_X = -0.74;
const CYCLE = 9; // one forklift trip

function Animated() {
  const forklift = useRef<Group>(null);
  const load = useRef<Group>(null);
  const door = useRef<Group>(null);
  const stamp = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    const t = loop(u, CYCLE) * CYCLE;
    // Out of the store with a box, over to the lorry's tail, back, and round to face the door.
    if (forklift.current) {
      forklift.current.position.x = track(t, [[0, DOOR_X], [0.8, DOOR_X], [3.4, 1.55], [4.6, 1.55], [6.8, DOOR_X], [9, DOOR_X]]);
      forklift.current.position.z = track(t, [[0, -1.75], [0.8, -1.55], [3.4, -1.15], [4.6, -1.15], [6.8, -1.55], [9, -1.75]]);
      forklift.current.rotation.y = track(t, [[0, 1.2], [0.8, 0], [6.4, 0], [7.4, Math.PI / 2], [8.4, Math.PI / 2], [9, 1.2]]);
    }
    if (load.current) load.current.scale.setScalar(Math.max(0.001, 1 - ease(t, 3.6, 4.2) + ease(t, 7.9, 8.5)));
    if (door.current) door.current.position.x = DOOR_X - 1.02 * track(t, [[0, 1], [1, 1], [2.4, 0], [6.6, 0], [7.6, 1], [9, 1]]);
    const s = loop(u, 6) * 6;
    if (stamp.current) stamp.current.scale.setScalar(Math.max(0.001, 1 - ease(s, 1.2, 1.7) + ease(s, 5.3, 5.6)));
  });

  return (
    <>
      <group ref={forklift} position={[DOOR_X, 0, -1.75]} scale={0.9}>
        <Static>
          <Forklift loadRef={load}>
            <Box size={[0.4, 0.32, 0.4]} position={[0, 0.16, 0]} color={white} />
          </Forklift>
        </Static>
      </group>
      <group ref={door} position={[DOOR_X, 0.65, STORE.front + 0.05]}>
        <Static>
          <Box size={[1.05, 1.3, 0.05]} color={grey} />
        </Static>
      </group>
      <Static>
        <group position={[-4.26, 0, 0.5]} scale={1.15}>
          <DocumentBoard position={[0, 0, 0]} stampRef={stamp} />
        </group>
      </Static>
      <RoadTrip start={3.9} to="right" period={20}>
        <group scale={0.9} position={[truckCentre(2.1) * 0.9, 0, 0]}>
          <Truck cabColor={craneBlue} containerColor={white} stripe={craneBlue} containerLength={2.1} />
        </group>
      </RoadTrip>
      <RoadTrip start={-3.85} to="left" period={20}>
        <group scale={0.9} position={[truckCentre(3) * 0.9, 0, 0]}>
          <Truck containerLength={3}>
            <Cyl radius={0.34} height={2.7} position={[0.05, 0.36, 0]} rotation={[0, 0, Math.PI / 2]} color={grey} segments={18} />
            {[-0.85, 0.95].map((x) => (
              <Cyl key={x} radius={0.36} height={0.07} position={[x, 0.36, 0]} rotation={[0, 0, Math.PI / 2]} color={craneBlue} segments={18} />
            ))}
          </Truck>
        </group>
      </RoadTrip>
    </>
  );
}

export default function ChemicalScene(props: SceneProps) {
  const { x, front, width, depth, height } = STORE;
  const middle = front - depth / 2;
  return (
    <Yard {...props} from="left">
      <Static>
        <YardGround />
        <StorageTank x={-6.0} z={-3.6} />
        <StorageTank x={-4.65} z={-3.6} />
        <Cyl radius={0.05} height={0.5} position={[-5.32, 2.2, -3.6]} rotation={[0, 0, Math.PI / 2]} color={steel} segments={6} />
        <Cyl radius={0.05} height={1.1} position={[-3.7, 0.75, -3.4]} rotation={[0, 0, Math.PI / 2]} color={steel} segments={6} />

        {/* Cold store: white, blue trim under a flat white roof, dark doorway (its door slides in Animated) */}
        <Box size={[width, height, depth]} position={[x, height / 2, middle]} color={white} />
        <Box size={[width + 0.12, 0.16, depth + 0.12]} position={[x, height + 0.02, middle]} color={craneBlue} />
        <Box size={[width + 0.1, 0.05, depth + 0.1]} position={[x, height + 0.12, middle]} color={white} />
        <Box size={[0.65, 0.34, 0.6]} position={[x + 1.05, height + 0.3, middle]} color={grey} />
        <Box size={[1, 1.3, 0.04]} position={[DOOR_X, 0.65, front + 0.005]} color={rubber} shadow={false} />
        <Box size={[0.32, 0.16, 0.04]} position={[-2.3, 1.4, front + 0.02]} color={flightCase} shadow={false} />

        {/* Drums and liquid tanks */}
        <DrumPallet position={[3.1, 0, -3.95]} color={craneBlue} />
        <group position={[0, 0.5, 0]}>
          <DrumPallet position={[3.1, 0, -3.95]} color={green} />
        </group>
        <DrumPallet position={[3.98, 0, -3.95]} color={green} />
        <DrumPallet position={[4.8, 0, -3.95]} color={craneBlue} />
        <LiquidTank position={[5.85, 0, -3.8]} />
        <LiquidTank position={[6.55, 0, -3.8]} />
        <LiquidTank position={[6.2, 0.68, -3.8]} />
        <LiquidTank position={[-6.45, 0, -0.45]} />
        <DrumPallet position={[-5.5, 0, 0.75]} color={craneBlue} />

        <Worker position={[-3.28, 0, 1.1]} top={white} hat={white} />
        <Cone position={[1.49, 0, 0.18]} />
        <Cone position={[5.74, 0, 0.14]} />
        {/* The lorry being loaded, its cooling unit above the cab */}
        <group position={[3.93, 0, -1.4]} scale={0.9}>
          <Truck cabColor={craneBlue} containerColor={white} stripe={craneBlue} containerLength={2.1} position={[truckCentre(2.1), 0, 0]} />
          <Box size={[0.22, 0.3, 0.46]} position={[truckCentre(2.1) + 0.02, 1.05, 0]} color={grey} />
        </group>
        <LampPost position={[7.11, 0, 1.18]} height={3.55} />
      </Static>
      <Animated />
    </Yard>
  );
}
