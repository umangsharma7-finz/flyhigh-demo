"use client";

import dynamic from "next/dynamic";
import { SceneCanvas } from "@/components/three/SceneCanvas";

// Same lazy loading as the hero: nothing 3D is fetched until the box nears the viewport.
const RoadScene = dynamic(() => import("@/components/three/scenes/RoadScene"), { ssr: false });

/** Homepage "Door to door" 3D scene, in the same box the placeholder used. */
export function DoorToDoorScene({ className }: { className?: string }) {
  return <SceneCanvas label="3D: road with 5 steps" className={className} scene={RoadScene} />;
}
