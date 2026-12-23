"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, track, useSceneFrame } from "@/components/three/motion";
import { Box, ClothesRail, Cyl, LampPost, Tree, Truck, Worker, truckCentre } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { RoadTrip, Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Garments and merchandise: a garment store. One worker wheels rails of clothes up a
 * ramp into a blue container, another packs cartons at a table, and a white lorry
 * drives up and down the road.
 */

const { white, craneBlue, green, red, tan, navy, steel, crate, pallet, flightCase, skin } = PALETTE;
const ROLLS = [green, red, tan, navy];

/** Shelves with rolls of cloth: tall ones standing on top, short ones below. */
function FabricShelf() {
  return (
    <group position={[-0.4, 0, -2.75]}>
      {[-0.98, 0.98].map((x) => (
        <Box key={x} size={[0.06, 1.7, 0.7]} position={[x, 0.85, 0]} color={steel} />
      ))}
      {[0.15, 0.65, 1.15].map((y) => (
        <Box key={y} size={[1.95, 0.06, 0.7]} position={[0, y, 0]} color={steel} />
      ))}
      {ROLLS.map((color, i) => {
        const x = -0.66 + i * 0.44;
        return (
          <group key={color}>
            <Cyl radius={0.17} height={0.75} position={[x, 1.55, 0]} color={color} segments={14} />
            <Cyl radius={0.16} height={0.36} position={[x, 0.86, 0.05]} color={ROLLS[(i + 2) % 4]} segments={14} />
            <Cyl radius={0.16} height={0.36} position={[x, 0.36, 0.05]} color={ROLLS[(i + 1) % 4]} segments={14} />
          </group>
        );
      })}
    </group>
  );
}

/** Three stacks of cartons, two deep, in mixed browns. */
const CARTONS = [1.35, 0.68].flatMap((z) => [
  { x: 3.5, z, levels: 3 },
  { x: 4.17, z, levels: 2 },
  { x: 4.84, z, levels: 3 },
]);

const PACK_PERIOD = 5;
const RAIL_PERIOD = 9.7;
const RAIL_Z = -1.55;

function Animated() {
  const carton = useRef<Group>(null);
  const pusher = useRef<Group>(null);
  const rail = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    // Packing: a carton pops up on the table, slides off to the right and is gone.
    const p = loop(u, PACK_PERIOD) * PACK_PERIOD;
    if (carton.current) {
      carton.current.position.x = -1.1 + (p < 3.4 ? 1.9 * ease(p, 1.2, 2.7) : 0);
      carton.current.scale.setScalar(Math.max(0.001, p < 3.4 ? 1 - ease(p, 2.7, 3.2) : ease(p, 3.5, 4)));
    }
    // Rails: pushed behind the table and up the ramp; the worker walks back for the next.
    const t = loop(u, RAIL_PERIOD) * RAIL_PERIOD;
    const walk = track(t, [[0, -0.4], [2.6, 1.75], [3.4, 1.75], [7, -2.9], [7.6, -2.9], [9.7, -0.4]]);
    if (pusher.current) pusher.current.position.x = walk;
    if (rail.current) {
      const into = ease(t, 2.0, 3.0);
      rail.current.position.x = 0.85 + into * 0.5;
      rail.current.scale.setScalar(Math.max(0.001, 1 - ease(t, 2.4, 3.1) + ease(t, 7, 7.6)));
    }
  });

  return (
    <>
      <group ref={carton} position={[-1.1, 0.02, -0.3]}>
        <Static>
          <Box size={[1.25, 1.18, 1.15]} position={[0, 0.59, 0]} color={crate} />
        </Static>
      </group>
      <group ref={pusher} position={[-0.4, 0, RAIL_Z]}>
        <Static>
          <Worker position={[0, 0, 0]} hat={flightCase} />
        </Static>
        <group ref={rail} position={[0.85, 0, 0]}>
          <Static>
            <group scale={0.72}>
              <ClothesRail count={6} length={1.4} />
            </group>
          </Static>
        </group>
      </group>
      <RoadTrip start={-6.15} to="left" period={18}>
        <group scale={0.9} position={[truckCentre(2.3) * 0.9, 0, 0]}>
          <Truck containerColor={white} stripe={white} containerLength={2.3} />
        </group>
      </RoadTrip>
    </>
  );
}

export default function GarmentScene(props: SceneProps) {
  return (
    <Yard {...props} from="left">
      <Static>
        <YardGround dashes={false} />
        {/* Back wall with the blue band */}
        <Box size={[9.3, 2.5, 0.15]} position={[-2.7, 1.25, -3.98]} color={white} />
        <Box size={[9.32, 0.2, 0.17]} position={[-2.7, 2.22, -3.98]} color={craneBlue} shadow={false} />
        <ClothesRail position={[-5.87, 0, -3.15]} />
        <ClothesRail position={[-3.48, 0, -3.15]} />
        <FabricShelf />

        {/* Packing table, folded clothes and the packer behind it */}
        <Box size={[2.2, 0.07, 0.8]} position={[-1.63, 0.62, -0.32]} color={white} />
        {[-2.65, -0.62].map((x) =>
          [-0.66, 0.02].map((z) => <Box key={`${x}${z}`} size={[0.06, 0.6, 0.06]} position={[x, 0.3, z]} color={steel} />),
        )}
        <Box size={[0.45, 0.1, 0.42]} position={[-2.3, 0.7, -0.3]} color={green} />
        <Box size={[0.45, 0.11, 0.42]} position={[-2.3, 0.8, -0.3]} color={red} />
        <Worker position={[-1.85, 0, -1.02]} top={white} hat={skin} />

        {/* Container on its base, ramp up to it */}
        <Box size={[3.75, 0.32, 0.9]} position={[4.5, 0.16, -2.7]} color={flightCase} />
        <Box size={[3.55, 0.62, 0.72]} position={[4.52, 0.62, -2.7]} color={craneBlue} />
        <Box size={[1.0, 0.05, 0.62]} position={[2.2, 0.16, -2.7]} rotation={[0, 0, 0.12]} color={steel} />

        {CARTONS.map(({ x, z, levels }, i) =>
          Array.from({ length: levels }, (_, level) => (
            <Box
              key={`${i}${level}`}
              size={[0.64, 0.45, 0.62]}
              position={[x + 0.02 * ((i + level) % 2), 0.225 + level * 0.46, z]}
              color={(i * 2 + level) % 3 === 1 ? pallet : crate}
            />
          )),
        )}
        {[[6.1, 1.1], [6.3, 1.85]].map(([x, z]) => (
          <group key={x} position={[x, 0, z]}>
            <Box size={[0.76, 0.05, 0.66]} position={[0, 0.025, 0]} color={steel} />
            <Box size={[0.7, 0.44, 0.6]} position={[0, 0.27, 0]} color={white} />
            <Box size={[0.71, 0.08, 0.61]} position={[0, 0.37, 0]} color={craneBlue} shadow={false} />
          </group>
        ))}

        <Tree position={[-7.0, 0, 1.35]} radius={0.66} />
        <LampPost position={[7.2, 0, -4.15]} height={3.7} />
      </Static>
      <Animated />
    </Yard>
  );
}
