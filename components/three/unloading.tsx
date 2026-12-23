"use client";

import { useRef } from "react";
import type { Group } from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";
import { ease, loop, pop, track, useSceneFrame } from "@/components/three/motion";
import { BOX, Container, Crane, GANTRY } from "@/components/three/parts";
import { yardTime } from "@/components/three/yard";

const PERIOD = 10.8;
const RAISED = -0.9;

type UnloadingCraneProps = {
  /** Middle of the crane on the quay. */
  position: [number, number, number];
  scale?: number;
  /** Where the trolley stops, along the boom in the crane's own units. */
  overShip: number;
  overQuay: number;
  /** Height of the stack it takes from, above the quay, in world units. */
  shipFloor: number;
};

/** A gantry crane taking one box after another off a ship and setting it on the quay, where it fades out. */
export function UnloadingCrane({ position, scale = 1, overShip, overQuay, shipFloor }: UnloadingCraneProps) {
  const trolley = useRef<Group>(null);
  const hoist = useRef<Group>(null);
  const load = useRef<Group>(null);
  const cable = useRef<Group>(null);
  const dropped = useRef<Group>(null);
  const hoistFor = (floor: number) => floor / scale - GANTRY.height + BOX.h;
  const onShip = hoistFor(shipFloor);
  const onQuay = hoistFor(0);

  useSceneFrame((time) => {
    const c = loop(yardTime(time), PERIOD) * PERIOD;
    const y = track(c, [[0, onQuay], [0.4, onQuay], [1.8, RAISED], [3.4, RAISED], [4.6, onShip], [5.2, onShip], [6.4, RAISED], [8.6, RAISED], [10.4, onQuay], [10.8, onQuay]]);
    if (trolley.current) trolley.current.position.z = track(c, [[0, overQuay], [1.6, overQuay], [3.6, overShip], [6.4, overShip], [8.6, overQuay], [10.8, overQuay]]);
    if (hoist.current) hoist.current.position.y = y;
    if (cable.current) cable.current.scale.y = -y;
    if (load.current) load.current.visible = c > 4.9 && c < 10.6;
    pop(dropped.current, c >= 10.6 ? 1 : 1 - ease(c, 1.9, 2.6));
  });

  return (
    <group position={position} scale={scale}>
      <Static>
        <Crane position={[0, 0, 0]} trolleyRef={trolley} hoistRef={hoist} loadRef={load} loadColor={PALETTE.orange} cableRef={cable} />
      </Static>
      <group ref={dropped} position={[0, 0, overQuay]}>
        <Static single>
          <Container color={PALETTE.orange} length={BOX.short} />
        </Static>
      </group>
    </group>
  );
}
