"use client";

import { useRef } from "react";
import { BoxGeometry, type Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Cyl, EdgedCase, Forklift, LampPost, Truck, Warehouse, Worker, material, shared, truckCentre } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { RoadTrip, Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Engineering goods: a factory with a saw-tooth roof. A yellow gantry crane carries
 * machines from its door onto a flatbed, a forklift ferries crates across the yard, and
 * a lorry with a long crate drives up and down the road.
 */

const { grey, steel, amber, flightCase, craneBlue, blueDeep, orange, crate, pallet, white, red } = PALETTE;

const FACTORY = { x: -4.75, front: -1.6, width: 4.5, depth: 2.4, height: 2.05 };

/** Saw-tooth roof: a flat roof with three plates on it, each lifted at its back right corner. */
function SawRoof() {
  const width = FACTORY.width + 0.24;
  const depth = FACTORY.depth + 0.24;
  const plate = shared("saw-roof plate", () => {
    const g = new BoxGeometry(1, 0.06, 1);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.48 * (p.getX(i) + 0.5) * (0.5 - p.getZ(i)));
    return g;
  });
  const middle: [number, number, number] = [FACTORY.x, FACTORY.height + 0.05, FACTORY.front + 0.12 - depth / 2];
  return (
    <group position={middle}>
      <Box size={[width, 0.1, depth]} color={grey} />
      {[-1, 0, 1].map((i) => (
        <mesh
          key={i}
          geometry={plate}
          material={material(grey)}
          scale={[width / 3, 1, depth]}
          position={[(i * width) / 3, 0.06, 0]}
          castShadow
          receiveShadow
        />
      ))}
    </group>
  );
}

const GANTRY = { x: [-2.0, 4.02], z: [-0.9, -2.75], height: 3.3 };
const GANTRY_Z = -1.85;

function Gantry() {
  const [x0, x1] = GANTRY.x;
  const [near, far] = GANTRY.z;
  return (
    <>
      {[x0, x1].map((x) => (
        <group key={x}>
          {[near, far].map((z) => (
            <Box key={z} size={[0.15, GANTRY.height, 0.15]} position={[x, GANTRY.height / 2, z]} color={amber} />
          ))}
          <Box size={[0.15, 0.15, near - far + 0.15]} position={[x, GANTRY.height, (near + far) / 2]} color={amber} />
        </group>
      ))}
      <Box size={[x1 - x0 + 0.3, 0.22, 0.2]} position={[(x0 + x1) / 2, GANTRY.height + 0.14, GANTRY_Z]} color={amber} />
    </>
  );
}

/** The machine being shipped, on its pallet: a blue skid with a motor, a shaft and a flywheel. */
function Machine() {
  return (
    <>
      <Box size={[1.7, 0.07, 1.05]} position={[0, 0.035, 0]} color={pallet} />
      <Box size={[1.6, 0.38, 0.9]} position={[0, 0.26, 0]} color={blueDeep} />
      <Box size={[1.62, 0.05, 0.92]} position={[0, 0.3, 0]} color={amber} shadow={false} />
      <Box size={[0.62, 0.55, 0.62]} position={[-0.42, 0.72, 0]} color={grey} />
      <Cyl radius={0.08} height={0.3} position={[-0.42, 1.14, 0]} color={steel} />
      <Cyl radius={0.13} height={0.62} position={[0.2, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} color={steel} />
      <Cyl radius={0.25} height={0.08} position={[0.55, 0.7, 0]} rotation={[0, 0, Math.PI / 2]} color={orange} segments={16} />
      <Box size={[0.28, 0.28, 0.04]} position={[0.2, 0.6, 0.38]} color={white} />
    </>
  );
}

const CRANE_PERIOD = 14;
const BED = { x: 3.1, y: 0.32 };
const PICK_X = -1.6;
const TROLLEY = [[0, PICK_X], [4, BED.x], [8, BED.x], [11, PICK_X], [14, PICK_X]] as const;
/** Height of the machine's foot. */
const LIFT = [[0, 1.45], [4.2, 1.45], [6.2, BED.y], [7, BED.y], [8, 1.45], [11, 1.45], [12, 0.06], [12.6, 0.06], [14, 1.45]] as const;
const SPREADER = 1.45; // height above the foot

const FORK_PERIOD = 10;

function Animated() {
  const trolley = useRef<Group>(null);
  const cables = useRef<Group>(null);
  const hoist = useRef<Group>(null);
  const load = useRef<Group>(null);
  const placed = useRef<Group>(null);
  const forklift = useRef<Group>(null);
  const forkLoad = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    const t = loop(u, CRANE_PERIOD) * CRANE_PERIOD;
    const foot = track(t, LIFT);
    if (trolley.current) trolley.current.position.x = track(t, TROLLEY);
    if (hoist.current) hoist.current.position.y = foot;
    if (cables.current) cables.current.scale.y = GANTRY.height - 0.1 - foot - SPREADER;
    if (load.current) {
      load.current.visible = t < 6.6 || t > 11.6;
      load.current.scale.setScalar(t > 11 ? Math.max(0.001, ease(t, 11.6, 12.4)) : 1);
    }
    if (placed.current) {
      placed.current.visible = t >= 6.6 && t < 10;
      placed.current.scale.setScalar(Math.max(0.001, 1 - ease(t, 9.2, 10)));
    }

    // Forklift: crate to the left, set down, back in reverse for the next one.
    const f = loop(u, FORK_PERIOD) * FORK_PERIOD;
    if (forklift.current) forklift.current.position.x = track(f, [[0, 5.2], [4.4, 2.6], [5.6, 2.6], [9.2, 5.4], [10, 5.2]]);
    if (forkLoad.current) forkLoad.current.scale.setScalar(Math.max(0.001, 1 - ease(f, 4.7, 5.3) + ease(f, 9, 9.7)));
  });

  return (
    <>
      <group ref={trolley} position={[PICK_X, 0, GANTRY_Z]}>
        <Static>
          <Box size={[0.52, 0.2, 0.4]} position={[0, GANTRY.height - 0.06, 0]} color={flightCase} />
        </Static>
        <group ref={cables} position={[0, GANTRY.height - 0.1, 0]}>
          <Static>
            {[-0.5, 0.5].map((x) => (
              <Box key={x} size={[0.02, 1, 0.02]} position={[x, -0.5, 0]} color={flightCase} shadow={false} />
            ))}
          </Static>
        </group>
        <group ref={hoist} position={[0, 1.2, 0]}>
          <Static>
            <Box size={[1.15, 0.06, 0.08]} position={[0, SPREADER, 0]} color={steel} />
          </Static>
          <group ref={load}>
            <Static>
              <Machine />
            </Static>
          </group>
        </group>
      </group>
      <group ref={placed} position={[BED.x, BED.y, GANTRY_Z]}>
        <Static>
          <Machine />
        </Static>
      </group>
      <group ref={forklift} position={[5.2, 0, 0.35]} rotation={[0, Math.PI, 0]} scale={0.9}>
        <Static>
          <Forklift loadRef={forkLoad}>
            <EdgedCase size={[0.42, 0.34, 0.42]} color={pallet} edge={crate} />
          </Forklift>
        </Static>
      </group>
      <RoadTrip start={-2.75} to="left" period={19}>
        <group scale={0.9} position={[truckCentre(3.1) * 0.9, 0, 0]}>
          <Truck cabColor={orange} containerLength={3.1}>
            <EdgedCase size={[2.2, 0.66, 0.6]} position={[-0.05, 0, 0]} color={pallet} edge={crate} />
          </Truck>
        </group>
      </RoadTrip>
    </>
  );
}

export default function FactoryScene(props: SceneProps) {
  const { x, front, width, depth, height } = FACTORY;
  return (
    <Yard {...props} from="right">
      <Static>
        <YardGround />
        <Warehouse position={[x, 0, front]} width={width} depth={depth} height={height} roof={false} door="right" />
        <SawRoof />
        <Cyl radius={0.16} height={1.3} position={[-5.9, height + 0.65, -3.6]} color={grey} segments={12} />
        <Cyl radius={0.17} height={0.24} position={[-5.9, height + 0.95, -3.6]} color={red} segments={12} />
        <Gantry />
        <group position={[3.6, 0, GANTRY_Z]} scale={0.9}>
          <Truck cabColor={craneBlue} containerLength={3.5} position={[truckCentre(3.5), 0, 0]} />
        </group>

        {/* Steel coils and pipes */}
        {[[-1.68, 0.35], [-0.97, 0.35], [-1.33, 0.95]].map(([cx, cy]) => (
          <Cyl key={cx} radius={0.35} height={0.65} position={[cx, cy, 0.1]} rotation={[Math.PI / 2, 0, 0]} color={steel} segments={20} />
        ))}
        {[[1.14, 0.1], [1.36, 0.1], [1.25, 0.29]].map(([pz, py]) => (
          <Cyl key={pz} radius={0.1} height={3} position={[2, py, pz]} rotation={[0, 0, Math.PI / 2]} color={grey} segments={10} />
        ))}

        {/* Wooden crates */}
        <EdgedCase size={[1.25, 0.8, 1.0]} position={[6.4, 0, -2.6]} color={pallet} edge={crate} />
        <EdgedCase size={[1.1, 0.75, 0.9]} position={[6.25, 0, -3.75]} color={pallet} edge={crate} />
        <EdgedCase size={[0.95, 0.65, 0.85]} position={[6.4, 0.8, -2.65]} color={pallet} edge={crate} />
        <EdgedCase size={[0.8, 0.6, 0.75]} position={[6.4, 1.45, -2.7]} color={pallet} edge={crate} />

        <Worker position={[-2.48, 0, -0.67]} />
        <Worker position={[1.15, 0, -0.18]} top={white} />
        <LampPost position={[-7.1, 0, 1.17]} height={3.5} facing={Math.PI} />
        <LampPost position={[7.15, 0, 1.15]} height={3.5} />
      </Static>
      <Animated />
    </Yard>
  );
}
