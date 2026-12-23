"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, track, useSceneFrame } from "@/components/three/motion";
import { Box, Cyl, EdgedCase, LampPost, Tree, Truck, Worker, truckCentre } from "@/components/three/parts";
import type { SceneProps } from "@/components/three/Stage";
import { RoadTrip, Yard, YardGround, yardTime } from "@/components/three/yard";

/*
 * Film and entertainment: a backlot. A crane swings a set front onto a flatbed, a crew
 * member wheels flight cases to and fro, a camera boom sweeps over the director's
 * chair, and two lorries drive past, one carrying another set front.
 */

const { tan, green, red, white, pane, steel, amber, flightCase, craneBlue, orange, crate, navy, skin } = PALETTE;
type Vec3 = [number, number, number];

/** A stage-set house front: a flat with windows, a door, an awning and a white cornice. */
function SetFront({ position, width, height, color }: { position?: Vec3; width: number; height: number; color: string }) {
  const window = [width * 0.14, height * 0.2, 0.02] as Vec3;
  const front = 0.13;
  return (
    <group position={position}>
      <Box size={[width, height, 0.24]} position={[0, height / 2, 0]} color={color} />
      <Box size={[width + 0.06, height * 0.07, 0.32]} position={[0, height * 1.01, 0]} color={white} />
      <Box size={[width + 0.02, height * 0.045, 0.05]} position={[0, height * 0.5, front]} color={white} shadow={false} />
      {[-0.25, 0.01, 0.27].map((x) => (
        <Box key={x} size={window} position={[x * width, height * 0.74, front]} color={pane} shadow={false} />
      ))}
      {[0.03, 0.28].map((x) => (
        <Box key={x} size={window} position={[x * width, height * 0.23, front]} color={pane} shadow={false} />
      ))}
      <Box size={[width * 0.16, height * 0.36, 0.03]} position={[-0.24 * width, height * 0.18, front]} color={red} shadow={false} />
      <Box size={[width * 0.35, 0.05, 0.34]} position={[0.16 * width, height * 0.38, 0.27]} rotation={[0.35, 0, 0]} color={white} />
    </group>
  );
}

const CRANE = { x: 1.6, z: -3.4, height: 3.95, hook: 1.8 };
const FLATBED_Z = -1.65;
const CRANE_PERIOD = 14;
/** Turn that brings the hook over the flatbed. */
const OVER_BED = -1.36;
const SET_HEIGHT = 1.5;
const REST = -0.22;
const SWING = [[0, REST], [1, REST], [4, OVER_BED], [10.4, OVER_BED], [12, REST], [14, REST]] as const;
/** Height of the hanging set front's foot; at 12 to 13 s the next one is hooked up on the ground. */
const HOOK = [[0, 1.05], [4.2, 1.05], [6.4, 0.3], [8.4, 0.3], [9.4, 1.4], [10.4, 1.4], [12, 0.05], [12.6, 0.05], [14, 1.05]] as const;

const CART_PERIOD = 11;
const BOOM_PERIOD = 15;

function Animated() {
  const jib = useRef<Group>(null);
  const hook = useRef<Group>(null);
  const cable = useRef<Group>(null);
  const hung = useRef<Group>(null);
  const placed = useRef<Group>(null);
  const cart = useRef<Group>(null);
  const cartLoad = useRef<Group>(null);
  const boom = useRef<Group>(null);

  useSceneFrame((time) => {
    const u = yardTime(time);
    const t = loop(u, CRANE_PERIOD) * CRANE_PERIOD;
    const turn = track(t, SWING);
    const foot = track(t, HOOK);
    if (jib.current) jib.current.rotation.y = turn;
    if (hook.current) {
      hook.current.position.y = foot;
      hook.current.rotation.y = -turn; // the set front keeps facing the viewer
    }
    if (cable.current) cable.current.scale.y = CRANE.height - foot - SET_HEIGHT;
    // Set down on the flatbed, it stays there until it shrinks away; a new one grows on the ground.
    if (hung.current) {
      hung.current.visible = t < 7 || t > 11.9;
      hung.current.scale.setScalar(t > 11 ? Math.max(0.001, ease(t, 11.9, 12.6)) : 1);
    }
    if (placed.current) {
      placed.current.visible = t >= 7 && t < 9.4;
      placed.current.scale.setScalar(Math.max(0.001, 1 - ease(t, 8.7, 9.4)));
    }

    // Flight cases: wheeled behind the stack from left to right, then the empty cart comes back.
    const c = loop(u, CART_PERIOD) * CART_PERIOD;
    if (cart.current) cart.current.position.x = track(c, [[0, -1.95], [1.2, -2.2], [5, 1.3], [6.4, 1.3], [10.2, -2.2], [11, -1.95]]);
    if (cartLoad.current) cartLoad.current.scale.setScalar(Math.max(0.001, 1 - ease(c, 5.3, 5.9) + ease(c, 10.2, 10.8)));

    if (boom.current) {
      const s = Math.sin((2 * Math.PI * (u + 1.5)) / BOOM_PERIOD);
      boom.current.rotation.set(0, 0.32 * s - 0.05, 0.08 + 0.07 * s);
    }
  });

  return (
    <>
      <group ref={jib} position={[CRANE.x, 0, CRANE.z]}>
        <Static>
          <Box size={[2.6, 0.13, 0.13]} position={[0.75, CRANE.height, 0]} color={amber} />
          <Box size={[0.36, 0.45, 0.4]} position={[-0.42, CRANE.height - 0.05, 0]} color={flightCase} />
        </Static>
        <group ref={cable} position={[CRANE.hook, CRANE.height, 0]}>
          <Static>
            <Box size={[0.025, 1, 0.025]} position={[0, -0.5, 0]} color={flightCase} shadow={false} />
          </Static>
        </group>
        <group ref={hook} position={[CRANE.hook, 1, 0]}>
          <group ref={hung}>
            <Static>
              <SetFront width={1.95} height={SET_HEIGHT} color={red} />
            </Static>
          </group>
        </group>
      </group>
      <group ref={placed} position={[CRANE.x + CRANE.hook * Math.cos(OVER_BED), 0.3, FLATBED_Z]}>
        <Static>
          <SetFront width={1.95} height={SET_HEIGHT} color={red} />
        </Static>
      </group>

      <group ref={cart} position={[-1.95, 0, 0.15]}>
        <Static>
          <Box size={[0.85, 0.06, 0.6]} position={[0, 0.14, 0]} color={steel} />
          {[-0.3, 0.3].map((x) => (
            <Cyl key={x} radius={0.06} height={0.62} position={[x, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]} color={PALETTE.rubber} />
          ))}
          <Worker position={[-0.6, 0, 0]} />
        </Static>
        <group ref={cartLoad} position={[0, 0.17, 0]}>
          <Static>
            <EdgedCase size={[0.7, 0.45, 0.52]} />
          </Static>
        </group>
      </group>

      {/* Camera boom on its tripod: counterweight on the right, camera on the left */}
      <group ref={boom} position={[4.94, 1.6, -0.57]}>
        <Static>
          <Box size={[3.1, 0.1, 0.1]} position={[-0.55, 0, 0]} color={flightCase} />
          <Box size={[0.28, 0.24, 0.24]} position={[1.05, 0, 0]} color={steel} />
          <Box size={[0.42, 0.24, 0.24]} position={[-2.1, -0.12, 0]} color={flightCase} />
          <Cyl radius={0.09} height={0.16} position={[-2.38, -0.12, 0]} rotation={[0, 0, Math.PI / 2]} color={tan} />
        </Static>
      </group>

      <RoadTrip start={-1.7} to="right">
        <group scale={0.9} position={[truckCentre(2.1) * 0.9, 0, 0]}>
          <Truck cabColor={craneBlue} containerColor={white} stripe={craneBlue} containerLength={2.1} />
        </group>
      </RoadTrip>
      <RoadTrip start={1.65} to="left">
        {/* The set front faces the viewer on the way left, so its back shows on the way right */}
        <group scale={0.9} position={[truckCentre(3) * 0.9, 0, 0]}>
          <Truck cabColor={orange} containerLength={3}>
            <group rotation={[0, Math.PI, 0]}>
              <SetFront width={2.5} height={1.5} color={green} />
            </group>
          </Truck>
        </group>
      </RoadTrip>
    </>
  );
}

export default function FilmScene(props: SceneProps) {
  return (
    <Yard {...props} from="left">
      <Static>
        <YardGround />
        <SetFront position={[-5.12, 0, -3.5]} width={3.2} height={2.45} color={tan} />
        <SetFront position={[-2.18, 0, -3.5]} width={2.5} height={2.2} color={green} />
        <Tree position={[-7.0, 0, -0.68]} radius={0.6} />

        {/* Street lamp and softbox */}
        <Cyl radius={0.05} height={1.6} position={[-3.65, 0.8, -2.3]} color={PALETTE.rubber} />
        <Cyl radius={0.07} radiusBottom={0.13} height={0.16} position={[-3.65, 1.75, -2.3]} color="#FCE6A8" segments={10} />
        <Cyl radius={0.13} radiusBottom={0.08} height={0.14} position={[-3.65, 1.61, -2.3]} color="#FCE6A8" segments={10} />
        <Cyl radius={0.03} height={1.7} position={[-0.52, 0.85, -1.21]} color={steel} segments={6} />
        <Box size={[0.48, 0.46, 0.3]} position={[-0.52, 1.85, -1.21]} color={flightCase} />

        {/* Parked lorry, flight cases */}
        <group position={[-4.78, 0, 0.52]} rotation={[0, Math.PI, 0]} scale={0.9}>
          <Truck containerColor={white} stripe={white} containerLength={2.3} position={[truckCentre(2.3), 0, 0]} />
        </group>
        <EdgedCase size={[1.25, 0.5, 0.75]} position={[-1.05, 0, 1.1]} />
        <EdgedCase size={[0.95, 0.42, 0.65]} position={[-1.02, 0.5, 1.05]} />
        <EdgedCase size={[0.8, 0.52, 0.65]} position={[0.2, 0, 1.1]} />

        {/* Tower crane base and the flatbed it loads */}
        <Box size={[0.75, 0.38, 0.7]} position={[CRANE.x, 0.19, CRANE.z]} color={amber} />
        <Cyl radius={0.1} height={CRANE.height} position={[CRANE.x, CRANE.height / 2, CRANE.z]} color={amber} segments={12} />
        <group position={[2.1, 0, FLATBED_Z]} scale={0.9}>
          <Truck cabColor={craneBlue} containerLength={3.5} position={[truckCentre(3.5), 0, 0]} />
        </group>

        {/* Camera boom's tripod, operator, clapperboard and director's chair */}
        <Cyl radius={0.055} height={1.6} position={[4.94, 0.8, -0.57]} color={steel} segments={6} />
        {[0, 1.05, 2.1].map((a) => (
          <Box key={a} size={[1, 0.05, 0.06]} position={[4.94, 0.05, -0.57]} rotation={[0, a, 0]} color={steel} />
        ))}
        <Worker position={[5.45, 0, -1.1]} top={navy} hat={skin} />
        <group position={[2.8, 0, 0.1]}>
          <Cyl radius={0.025} height={0.4} position={[0, 0.2, -0.03]} color={steel} segments={6} />
          <Box size={[0.75, 0.46, 0.06]} position={[0, 0.6, 0]} color={flightCase} />
          {[0.68, 0.55].map((y, i) => (
            <Box key={y} size={[i ? 0.52 : 0.3, 0.035, 0.02]} position={[i ? -0.02 : -0.13, y, 0.035]} color={white} shadow={false} />
          ))}
          <group position={[-0.36, 0.86, 0]} rotation={[0, 0, 0.62]}>
            {Array.from({ length: 8 }, (_, i) => (
              <Box key={i} size={[0.1, 0.1, 0.06]} position={[0.05 + i * 0.1, 0, 0]} color={i % 2 ? white : flightCase} />
            ))}
          </group>
        </group>
        <group position={[3.75, 0, 0]}>
          <Box size={[0.42, 0.05, 0.36]} position={[0, 0.34, 0]} color={navy} />
          {[-0.23, 0.23].map((x) => (
            <Box key={x} size={[0.06, 0.52, 0.36]} position={[x, 0.26, 0]} color={crate} />
          ))}
          <Box size={[0.46, 0.2, 0.05]} position={[0, 0.86, -0.18]} color={navy} />
          <Box size={[0.24, 0.32, 0.2]} position={[0, 0.52, 0]} color={white} />
          <Box size={[0.17, 0.16, 0.17]} position={[0, 0.76, 0]} color={skin} />
        </group>
        <LampPost position={[7.0, 0, -4.05]} height={3.6} />
      </Static>
      <Animated />
    </Yard>
  );
}
