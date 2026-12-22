"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import type { SceneProps } from "@/components/three/Stage";

/*
 * Client-only wrapper for a 3D scene. It imports no three.js itself: `scene` is a
 * next/dynamic component (ssr: false), so the three.js chunk is only fetched when the
 * box first comes near the viewport. Until the first frame is drawn, the usual
 * placeholder panel fills the same box, so nothing moves when the scene appears.
 * If WebGL is missing or the scene fails, the placeholder simply stays.
 */

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Live prefers-reduced-motion value (false on the server). */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Keeps the placeholder if the scene chunk fails to load or WebGL errors out. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type SceneCanvasProps = {
  /** Placeholder label, e.g. "3D: port scene". */
  label: string;
  /** Size classes for the box (aspect ratio etc.), same as the placeholder had. */
  className?: string;
  /** The scene, loaded with next/dynamic and ssr: false. */
  scene: ComponentType<SceneProps>;
};

export function SceneCanvas({ label, className = "", scene: Scene }: SceneCanvasProps) {
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false); // near the viewport at least once
  const [supported, setSupported] = useState(true);
  const [visible, setVisible] = useState(false); // on screen right now
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Mount a little before the box scrolls in, so the scene is ready when it arrives.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const ok = webglAvailable();
        setSupported(ok);
        setMounted(ok);
        near.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    // Animate only while some of it is actually visible.
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    near.observe(el);
    onScreen.observe(el);
    return () => {
      near.disconnect();
      onScreen.disconnect();
    };
  }, []);

  return (
    <div ref={box} className={`relative w-full ${className}`}>
      <ScenePlaceholder
        label={label}
        className={`absolute inset-0 h-full transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      {mounted && supported && (
        <SceneBoundary>
          <Scene active={visible} reducedMotion={reducedMotion} onReady={() => setReady(true)} />
        </SceneBoundary>
      )}
    </div>
  );
}
