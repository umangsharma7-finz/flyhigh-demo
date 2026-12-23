"use client";

import { PALETTE } from "@/components/three/look";
import { SeaView } from "@/components/three/scenes/SeaScene";
import type { SceneProps } from "@/components/three/Stage";

const { orange, red, navy, craneBlue, green } = PALETTE;

/** Track a shipment: the sea freight scene with another ship's containers. */
export default function TrackScene(props: SceneProps) {
  return (
    <SeaView
      {...props}
      cargo={[
        [[[navy, navy, orange], 3], [red, 2], [[craneBlue, navy], 2]],
        [[[green, green, orange], 3], [green, 2], [[craneBlue, green], 2]],
        [[[navy, craneBlue], 2], [craneBlue, 2], [[green, navy], 2]],
      ]}
    />
  );
}
