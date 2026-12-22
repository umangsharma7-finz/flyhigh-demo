"use client";

import dynamic from "next/dynamic";
import { SceneCanvas } from "@/components/three/SceneCanvas";

// three.js and the scene load in their own chunk, only when the hero box nears the viewport.
const PortScene = dynamic(() => import("@/components/three/scenes/PortScene"), { ssr: false });

/** Homepage hero 3D scene, in the same box the placeholder used. */
export function HeroPortScene({ className }: { className?: string }) {
  return <SceneCanvas label="3D: port scene" className={className} scene={PortScene} />;
}
