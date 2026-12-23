"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/Stage";
import type { IndustrySceneKey } from "@/lib/industries";

/** Every industry scene, lazy loaded like the hero's. lib/industries.ts says which industry shows which. */
const SCENES: Record<IndustrySceneKey, { label: string; scene: ComponentType<SceneProps> }> = {
  film: { label: "3D: film set", scene: dynamic(() => import("@/components/three/scenes/FilmScene"), { ssr: false }) },
  factory: { label: "3D: factory", scene: dynamic(() => import("@/components/three/scenes/FactoryScene"), { ssr: false }) },
  chemicals: { label: "3D: chemical plant", scene: dynamic(() => import("@/components/three/scenes/ChemicalScene"), { ssr: false }) },
  autoParts: { label: "3D: auto parts", scene: dynamic(() => import("@/components/three/scenes/AutoPartsScene"), { ssr: false }) },
  garments: { label: "3D: garments", scene: dynamic(() => import("@/components/three/scenes/GarmentScene"), { ssr: false }) },
};

type IndustrySceneProps = { scene: IndustrySceneKey; className?: string; bleed?: boolean };

/** An industry's 3D scene, in the same box its placeholder used. */
export function IndustryScene({ scene, className, bleed }: IndustrySceneProps) {
  return <SceneCanvas {...SCENES[scene]} className={className} bleed={bleed} />;
}
