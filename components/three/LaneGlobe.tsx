"use client";

import dynamic from "next/dynamic";
import { SceneCanvas } from "@/components/three/SceneCanvas";

// Lazy loaded like the hero: nothing 3D is fetched until the box nears the viewport.
const GlobeScene = dynamic(() => import("@/components/three/scenes/GlobeScene"), { ssr: false });

/** The globe with our lanes, on the homepage (Where we ship) and /routes. */
export function LaneGlobe({ className }: { className?: string }) {
  return <SceneCanvas label="3D: globe" className={className} scene={GlobeScene} />;
}
