"use client";

import { useThree } from "@react-three/fiber";
import Link from "next/link";
import type { RefObject } from "react";
import { Vector3 } from "three";
import { useSceneFrame } from "@/components/three/motion";

/*
 * Labels pinned to points in a scene: normal HTML links laid over the canvas, moved with
 * the camera. Render <PinLinks> next to the Stage and <PinTracker> as its last child,
 * with the same `pins` and `links` ref.
 */

export type Pin = { label: string; href: string; at: [number, number, number] };
type Links = RefObject<(HTMLAnchorElement | null)[]>;

const point = new Vector3();

/** Inside the canvas: puts every link at its pin's place on screen, and shows it. */
export function PinTracker({ pins, links }: { pins: Pin[]; links: Links }) {
  const get = useThree((s) => s.get);
  useSceneFrame(() => {
    const { camera, size } = get();
    camera.updateMatrixWorld();
    pins.forEach(({ at }, i) => {
      const link = links.current[i];
      if (!link) return;
      point.set(...at).project(camera);
      const x = ((point.x + 1) / 2) * size.width;
      const y = ((1 - point.y) / 2) * size.height;
      link.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(-50%, -100%)`;
      link.style.opacity = "1";
    });
  });
  return null;
}

/** Outside the canvas: the links, invisible until the first frame has placed them. From md up only. */
export function PinLinks({ pins, links }: { pins: Pin[]; links: Links }) {
  return pins.map(({ label, href }, i) => (
    <Link
      key={href}
      href={href}
      ref={(a) => {
        links.current[i] = a;
      }}
      style={{ opacity: 0 }}
      className="absolute left-0 top-0 hidden whitespace-nowrap rounded-full bg-navy px-3 py-[7px] text-[13px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(12,27,46,0.7)] transition-[opacity,background-color] duration-200 before:absolute before:inset-x-0 before:-inset-y-[5px] before:content-[''] after:absolute after:left-1/2 after:top-full after:h-4 after:w-[1.5px] after:bg-navy after:content-[''] hover:bg-blue-deep md:block"
    >
      {label}
    </Link>
  ));
}
