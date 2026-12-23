"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, useSceneFrame } from "@/components/three/motion";
import { Box, Clapperboard, Cyl, EdgedCase, Lorry, Worker } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * ATA Carnet: a film shoot abroad. A camera dolly runs along its rails, a crew member
 * wheels flight cases to and fro and the green carnet gets its stamps.
 */

const { white, green, tan, steel, rubber, craneBlue, flightCase, navy, skin } = PALETTE;
const LIGHT = "#FCE6A8";

const VIEW = { elevationDeg: 29.1, azimuthDeg: -20.9 };
const FIT = { side: 0.022, dropWidth: 0.044, shift: 0.005 };

const RAILS = { from: -2.25, to: 3.55, z: [-2.72, -2.06] };
const RAIL_Z = (RAILS.z[0] + RAILS.z[1]) / 2;
const DOLLY = { middle: 1.1, reach: 1.5, period: 12 };
const CART = { middle: -1.6, reach: 3.45, period: 10 };
const STAMP_PERIOD = 6;

function Animated() {
  const dolly = useRef<Group>(null);
  const camera = useRef<Group>(null);
  const cart = useRef<Group>(null);
  const clap = useRef<Group>(null);
  const lamp = useRef<Group>(null);
  const whiteStamp = useRef<Group>(null);
  const goldStamp = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    const a = (2 * Math.PI * (u - 1.5)) / DOLLY.period;
    if (dolly.current) dolly.current.position.x = DOLLY.middle + DOLLY.reach * Math.cos(a);
    if (camera.current) camera.current.rotation.y = -0.45 - 0.35 * Math.cos(a);
    if (cart.current) cart.current.position.x = CART.middle + CART.reach * Math.sin((2 * Math.PI * u) / CART.period);
    if (lamp.current) lamp.current.rotation.y = 0.35 * Math.sin((2 * Math.PI * (u + 3)) / 16);

    // The clapperboard snaps shut once every six seconds.
    const c = loop(u, 6) * 6;
    if (clap.current) clap.current.rotation.z = 0.62 * (1 - ease(c, 3.6, 3.8) + ease(c, 4.3, 5));

    const s = loop(u, STAMP_PERIOD, 1) * STAMP_PERIOD;
    pop(whiteStamp.current, ease(s, 0, 0.4) - ease(s, 4.4, 4.8));
    pop(goldStamp.current, ease(s, 1.6, 2) - ease(s, 4.4, 4.8));
  });

  return (
    <>
      <group ref={dolly} position={[2.2, 0, RAIL_Z]}>
        <Static single>
          <Box size={[1.25, 0.1, 0.86]} position={[0, 0.13, 0]} color={flightCase} />
          <Cyl radius={0.05} height={0.85} position={[0.1, 0.6, 0]} color={steel} segments={8} />
          <Worker position={[-0.38, 0.18, 0.05]} top={navy} hat={skin} />
        </Static>
        <group ref={camera} position={[0.1, 1.12, 0]}>
          <Static single>
            <Box size={[0.55, 0.32, 0.26]} position={[0, 0, 0]} color={flightCase} />
            <Cyl radius={0.1} height={0.18} position={[0.34, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} color={steel} segments={12} />
            <Box size={[0.05, 0.3, 0.34]} position={[0.45, -0.02, 0]} color={flightCase} />
            <Box size={[0.3, 0.16, 0.12]} position={[-0.04, 0.23, 0]} color={tan} />
          </Static>
        </group>
      </group>

      <group ref={cart} position={[CART.middle, 0, 2.85]}>
        <Static single>
          <Box size={[1.12, 0.07, 0.72]} position={[0, 0.17, 0]} color={steel} />
          {[-0.45, 0.45].map((x) => (
            <Cyl key={x} radius={0.06} height={0.66} position={[x, 0.07, 0]} rotation={[Math.PI / 2, 0, 0]} color={rubber} />
          ))}
          <EdgedCase size={[0.95, 0.5, 0.62]} position={[0, 0.2, 0]} />
          <EdgedCase size={[0.62, 0.32, 0.46]} position={[0, 0.7, 0]} />
          <Worker position={[-0.92, 0, 0.05]} hat={skin} />
        </Static>
      </group>

      <Static>
        <Clapperboard position={[2.5, 0, 0.3]} stand={0.7} armRef={clap} />
      </Static>
      <group ref={lamp} position={[4.79, 2.25, -1.6]}>
        <Static single>
          <Box size={[0.52, 0.46, 0.34]} position={[0, 0.04, 0]} rotation={[0.18, 0, 0]} color={flightCase} />
          <Box size={[0.42, 0.34, 0.03]} position={[0, 0.01, 0.18]} rotation={[0.18, 0, 0]} color={LIGHT} shadow={false} />
        </Static>
      </group>

      {[
        { ref: whiteStamp, x: -0.2, color: white },
        { ref: goldStamp, x: 0.2, color: tan },
      ].map(({ ref, x, color }) => (
        <group key={x} ref={ref} position={[-1.2 + x, 0.92, 1.15]}>
          <Static single>
            <Cyl radius={0.14} height={0.04} rotation={[Math.PI / 2, 0, 0]} color={color} segments={20} shadow={false} />
          </Static>
        </group>
      ))}
    </>
  );
}

export default function CarnetScene(props: SceneProps) {
  return (
    <Yard {...props} from={VIEW} fit={FIT}>
      <Static>
        <YardGround road={false} />

        {/* Flight cases */}
        <EdgedCase size={[1.5, 0.62, 0.95]} position={[-4.75, 0, -2.45]} />
        <EdgedCase size={[1.5, 0.6, 0.95]} position={[-4.75, 0.62, -2.45]} />
        <EdgedCase size={[1.05, 0.62, 0.8]} position={[-3.4, 0, -2.35]} />
        <EdgedCase size={[0.8, 0.38, 0.6]} position={[-3.45, 0.62, -2.4]} />
        <EdgedCase size={[1.85, 0.52, 0.6]} position={[-4.4, 0, -1.2]} />

        {/* Camera rails */}
        {RAILS.z.map((z) => (
          <Box key={z} size={[RAILS.to - RAILS.from, 0.05, 0.06]} position={[(RAILS.from + RAILS.to) / 2, 0.05, z]} color={steel} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <Box key={i} size={[0.07, 0.03, 0.72]} position={[RAILS.from + 0.3 + i * 1.04, 0.02, RAIL_Z]} color={steel} shadow={false} />
        ))}

        {/* The carnet (its stamps are in Animated) and the customs officer */}
        <group position={[-1.2, 0, 1.1]}>
          {[-0.33, 0.33].map((x) => (
            <Cyl key={x} radius={0.03} height={0.6} position={[x, 0.3, 0]} color={steel} segments={6} />
          ))}
          <Box size={[1.02, 1.35, 0.06]} position={[0, 1.2, 0]} color={green} />
          <Box size={[0.66, 0.22, 0.02]} position={[0, 1.6, 0.035]} color={white} shadow={false} />
          <Box size={[0.42, 0.06, 0.02]} position={[0, 1.34, 0.035]} color={white} shadow={false} />
        </group>
        <Worker position={[-2.31, 0, 1.28]} top={white} hat={navy} />

        {/* Film light's tripod */}
        <Cyl radius={0.035} height={2.1} position={[4.79, 1.05, -1.6]} color={steel} segments={6} />
        {[0.2, 1.25, 2.3].map((a) => (
          <Box key={a} size={[0.8, 0.05, 0.06]} position={[4.79, 0.04, -1.6]} rotation={[0, a, 0]} color={steel} />
        ))}

        <Lorry cab={craneBlue} box={white} stripe={craneBlue} length={2.2} position={[4.95, 0, 2.7]} />
      </Static>
      <Animated />
    </Yard>
  );
}
