"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Vector3 } from "three";
import { CAMERA, FIT, LIGHTS, STILL_TIME, type Fit, type View } from "@/components/three/look";
import { SceneClock, useSceneFrame } from "@/components/three/motion";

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
/** A scene's ground as [min corner, max corner] in world units: what the camera fits to. */
export type Bounds = [Vec3, Vec3];

const UP = new Vector3(0, 1, 0);

/** Unit vector from the look-at point towards the camera. */
function viewDirection({ elevationDeg, azimuthDeg }: View) {
  const el = (elevationDeg * Math.PI) / 180;
  const az = (azimuthDeg * Math.PI) / 180;
  return new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
}

/**
 * Fit the camera to `bounds` in a `width` x `height` box (CSS pixels): project the
 * box's 8 corners onto the screen axes, zoom so they fill the width (or 90% of the
 * height if that is tighter), then aim so their centre sits fit.drop below the middle.
 */
export function fitCamera([min, max]: Bounds, width: number, height: number, view: View = CAMERA, fit: Fit = FIT) {
  const toCamera = viewDirection(view);
  const right = new Vector3().crossVectors(toCamera.clone().negate(), UP).normalize();
  const up = new Vector3().crossVectors(right, toCamera.clone().negate()).normalize();
  let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const x of [min[0], max[0]])
    for (const y of [min[1], max[1]])
      for (const z of [min[2], max[2]]) {
        const p = new Vector3(x, y, z);
        const sx = p.dot(right);
        const sy = p.dot(up);
        [x0, x1, y0, y1] = [Math.min(x0, sx), Math.max(x1, sx), Math.min(y0, sy), Math.max(y1, sy)];
      }
  const zoom = Math.min((width * (1 - 2 * fit.side)) / (x1 - x0), (height * fit.maxHeight) / (y1 - y0));
  const target = right
    .multiplyScalar((x0 + x1) / 2 - (fit.shift * width) / zoom)
    .add(up.multiplyScalar((y0 + y1) / 2 + (fit.drop * height) / zoom));
  return { target, position: target.clone().add(toCamera.multiplyScalar(CAMERA.distance)), zoom };
}

/** A slow side-to-side turn of the camera: `deg` either way, once per `period` seconds. */
export type Sway = { deg: number; period: number };

type RigProps = { bounds: Bounds; view: View; fit: Fit; sway?: Sway };

/** Keeps the orthographic camera fitted to `bounds` whenever the box changes size, and sways it if asked. */
function CameraRig({ bounds, view, fit, sway }: RigProps) {
  const get = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const target = useRef(new Vector3());
  const key = JSON.stringify([bounds, view, fit]);
  useLayoutEffect(() => {
    const { camera, invalidate } = get();
    const fitted = fitCamera(bounds, width, height, view, fit);
    target.current.copy(fitted.target);
    camera.position.copy(fitted.position);
    camera.lookAt(fitted.target);
    camera.zoom = fitted.zoom;
    camera.updateProjectionMatrix();
    invalidate();
    // `key` stands in for the objects, so new ones with the same numbers do not refit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [get, width, height, key]);
  useSceneFrame((t) => {
    if (!sway) return;
    const { camera } = get();
    const turn = sway.deg * Math.sin((2 * Math.PI * (t - STILL_TIME)) / sway.period);
    const direction = viewDirection({ ...view, azimuthDeg: view.azimuthDeg + turn });
    camera.position.copy(target.current).addScaledVector(direction, CAMERA.distance);
    camera.lookAt(target.current);
  });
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
 * (no tone mapping), soft shadows, pixel ratio capped at 2, and the isometric camera
 * fitted to the scene's `bounds` (see FIT in look.ts). `view`, `fit` and `sway` are for
 * scenes the reference films from another angle, with other margins or a drifting camera.
 * It only runs the render loop while active and motion is allowed; otherwise it
 * draws on demand (once when shown, again on resize).
 */
export function Stage({
  active,
  reducedMotion,
  onReady,
  bounds,
  view = CAMERA,
  fit,
  sway,
  children,
}: SceneProps & { bounds: Bounds; view?: View; fit?: Partial<Fit>; sway?: Sway; children: ReactNode }) {
  return (
    <Canvas
      orthographic
      flat
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, CAMERA.distance, CAMERA.distance], near: 0.1, far: 200, zoom: 1 }}
      onCreated={() => {
        // Two frames later the first picture is on screen.
        requestAnimationFrame(() => requestAnimationFrame(onReady));
      }}
      fallback={null}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0 }}
    >
      <Lights />
      <SceneClock still={reducedMotion}>
        <CameraRig bounds={bounds} view={view} fit={{ ...FIT, ...fit }} sway={sway} />
        {children}
      </SceneClock>
    </Canvas>
  );
}
