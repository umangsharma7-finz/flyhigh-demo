"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect, type ReactNode } from "react";
import { CAMERA, LIGHTS } from "@/components/three/look";
import { SceneClock } from "@/components/three/motion";

/** What SceneCanvas passes to every scene. */
export type SceneProps = {
  /** On screen: animate. Off screen: draw nothing until it comes back. */
  active: boolean;
  /** prefers-reduced-motion: draw one still frame, no animation. */
  reducedMotion: boolean;
  /** Called once the first frame is on screen, so the placeholder can fade out. */
  onReady: () => void;
};

type Vec3 = [number, number, number];

function cameraPosition(target: Vec3): Vec3 {
  const el = (CAMERA.elevationDeg * Math.PI) / 180;
  const az = (CAMERA.azimuthDeg * Math.PI) / 180;
  return [
    target[0] + Math.sin(az) * Math.cos(el) * CAMERA.distance,
    target[1] + Math.sin(el) * CAMERA.distance,
    target[2] + Math.cos(az) * Math.cos(el) * CAMERA.distance,
  ];
}

/** Keeps the orthographic camera aimed at `target`, with `viewWidth` world units across the canvas. */
function CameraRig({ target, viewWidth }: { target: Vec3; viewWidth: number }) {
  const get = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const [x, y, z] = target;
  useLayoutEffect(() => {
    const { camera, invalidate } = get();
    camera.position.set(...cameraPosition([x, y, z]));
    camera.lookAt(x, y, z);
    camera.zoom = width / viewWidth;
    camera.updateProjectionMatrix();
    invalidate();
  }, [get, width, x, y, z, viewWidth]);
  return null;
}

function Lights() {
  const { sun, hemisphere } = LIGHTS;
  const s = sun.shadowSize;
  return (
    <>
      <ambientLight intensity={LIGHTS.ambient} />
      <hemisphereLight args={[hemisphere.sky, hemisphere.ground, hemisphere.intensity]} />
      <directionalLight
        position={sun.position}
        intensity={sun.intensity}
        castShadow
        shadow-mapSize={[sun.shadowMapSize, sun.shadowMapSize]}
        shadow-camera-left={-s}
        shadow-camera-right={s}
        shadow-camera-top={s}
        shadow-camera-bottom={-s}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
        shadow-radius={3}
      />
    </>
  );
}

/**
 * The shared canvas every scene renders into: transparent background, flat colours
 * (no tone mapping), soft shadows, pixel ratio capped at 2, and the isometric camera.
 * It only runs the render loop while active and motion is allowed; otherwise it
 * draws on demand (once when shown, again on resize).
 */
export function Stage({
  active,
  reducedMotion,
  onReady,
  target = [0, 0, 0],
  viewWidth = CAMERA.viewWidth,
  children,
}: SceneProps & { target?: Vec3; viewWidth?: number; children: ReactNode }) {
  return (
    <Canvas
      orthographic
      flat
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: cameraPosition(target), near: 0.1, far: 200, zoom: 1 }}
      onCreated={() => {
        // Two frames later the first picture is on screen.
        requestAnimationFrame(() => requestAnimationFrame(onReady));
      }}
      fallback={null}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0 }}
    >
      <CameraRig target={target} viewWidth={viewWidth} />
      <Lights />
      <SceneClock still={reducedMotion}>{children}</SceneClock>
    </Canvas>
  );
}
