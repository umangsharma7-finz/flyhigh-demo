"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/Stage";
import type { ServiceSceneKey } from "@/lib/services";

// Some pages share a scene, as on the reference.
const Air = dynamic(() => import("@/components/three/scenes/AirScene"), { ssr: false });
const Warehouse = dynamic(() => import("@/components/three/scenes/WarehouseScene"), { ssr: false });
const Depot = dynamic(() => import("@/components/three/scenes/DepotScene"), { ssr: false });

type HeroSceneKey = ServiceSceneKey | "services" | "industries" | "about" | "contact" | "track";

/** The hero scene of the service pages and of the five overview pages, lazy loaded like the homepage's. */
const SCENES: Record<HeroSceneKey, { label: string; scene: ComponentType<SceneProps> }> = {
  air: { label: "3D: air freight", scene: Air },
  sea: { label: "3D: sea freight", scene: dynamic(() => import("@/components/three/scenes/SeaScene"), { ssr: false }) },
  customs: { label: "3D: customs clearance", scene: dynamic(() => import("@/components/three/scenes/CustomsScene"), { ssr: false }) },
  warehouse: { label: "3D: warehouse", scene: Warehouse },
  carnet: { label: "3D: ATA Carnet", scene: dynamic(() => import("@/components/three/scenes/CarnetScene"), { ssr: false }) },
  road: { label: "3D: road transport", scene: Depot },
  services: { label: "3D: services overview", scene: dynamic(() => import("@/components/three/scenes/ServicesScene"), { ssr: false }) },
  industries: { label: "3D: industries overview", scene: Warehouse },
  about: { label: "3D: about", scene: Air },
  contact: { label: "3D: contact", scene: Depot },
  track: { label: "3D: tracking", scene: dynamic(() => import("@/components/three/scenes/TrackScene"), { ssr: false }) },
};

/** A page hero's 3D scene, in the 4:3 box its placeholder used. */
export function HeroScene({ scene }: { scene: HeroSceneKey }) {
  return <SceneCanvas {...SCENES[scene]} className="aspect-[4/3]" />;
}
