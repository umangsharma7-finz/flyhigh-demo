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
import { queueOpening } from "@/components/three/openQueue";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import type { SceneProps } from "@/components/three/Stage";

/*
 * Client-only wrapper for a 3D scene. It imports no three.js itself: `scene` is a
 * next/dynamic component (ssr: false), so the three.js chunk is only fetched when the
 * box first comes near the viewport. Until the first frame is drawn, the usual
 * placeholder panel fills the same box, so nothing moves when the scene appears.
 * If WebGL is missing or the scene fails, the placeholder simply stays.
 *
 * Each scene has a WebGL context of its own, and browsers only allow so many at once
 * (about 16, fewer on phones). So a scene also closes again, freeing its context and
 * memory, once it is well away from the viewport or its page is left, and reopens if it
 * comes back.
 */

/** Queue a scene to open (see openQueue.ts) this close to the viewport... */
const OPEN_MARGIN = "900px 0px";
/** ...and close it only when it is this far away, so small scrolls never reopen it. */
const CLOSE_MARGIN = "1300px 0px";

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

let webgl: boolean | undefined;
/** Tested once per page load; the test's own context is released straight away. */
function webglAvailable() {
  if (webgl === undefined) {
    try {
      const context = document.createElement("canvas").getContext("webgl2");
      context?.getExtension("WEBGL_lose_context")?.loseContext();
      webgl = !!context;
    } catch {
      webgl = false;
    }
  }
  return webgl;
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
  /** Fill the edge of a card: the placeholder has no own border or rounding. */
  bleed?: boolean;
};

export function SceneCanvas({ label, className = "", scene: Scene, bleed }: SceneCanvasProps) {
  const box = useRef<HTMLDivElement>(null);
  // Which opening of the scene is on: 0 while closed, a new number each time it opens. The
  // scene is keyed by it and `ready` belongs to one number, so the placeholder always fades
  // out for the scene that is really there, even when closing and reopening come so close
  // together that React handles them as one update.
  const [session, setSession] = useState(0);
  const [readySession, setReadySession] = useState(0);
  const openings = useRef(0);
  const [visible, setVisible] = useState(false); // on screen right now
  const endTurn = useRef<(() => void) | null>(null); // set from joining the queue until it closes
  const reducedMotion = useReducedMotion();
  const ready = session !== 0 && readySession === session;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Mount a little before the box scrolls in, so the scene is ready when it arrives.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!webglAvailable()) return; // the placeholder stays
        endTurn.current ??= queueOpening(() => setSession(++openings.current));
      },
      { rootMargin: OPEN_MARGIN },
    );
    const close = () => {
      endTurn.current?.();
      endTurn.current = null;
      setSession(0);
    };
    const far = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) close();
      },
      { rootMargin: CLOSE_MARGIN },
    );
    // Animate only while some of it is actually visible.
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    near.observe(el);
    far.observe(el);
    onScreen.observe(el);
    return () => {
      near.disconnect();
      far.disconnect();
      onScreen.disconnect();
      // Next keeps the page you just left hidden, and runs this when it hides it: close the
      // scene, or contexts would pile up while browsing. Coming back opens it again.
      close();
      setVisible(false);
    };
  }, []);

  return (
    <div ref={box} className={`relative w-full ${className}`}>
      <ScenePlaceholder
        label={label}
        bleed={bleed}
        className={`absolute inset-0 h-full transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      {session !== 0 && (
        <SceneBoundary key={session}>
          <Scene
            active={visible}
            reducedMotion={reducedMotion}
            onMounted={() => endTurn.current?.()} // the next scene may open
            onReady={() => setReadySession(session)}
          />
        </SceneBoundary>
      )}
    </div>
  );
}
