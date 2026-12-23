"use client";

import dynamic from "next/dynamic";
import { SceneCanvas } from "@/components/three/SceneCanvas";

// Lazy loaded like the hero: nothing 3D is fetched until the box nears the viewport.
const FooterScene = dynamic(() => import("@/components/three/scenes/FooterScene"), { ssr: false });

/** The 3D panorama in the footer's "Everything we do" band, on every page. */
export function FooterBand({ className }: { className?: string }) {
  return <SceneCanvas label="3D: footer scene" className={className} scene={FooterScene} />;
}
