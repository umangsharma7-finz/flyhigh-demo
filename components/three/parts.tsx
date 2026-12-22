"use client";

import { forwardRef, useMemo, type ReactNode, type Ref } from "react";
import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  MeshLambertMaterial,
  Shape,
  type Group,
} from "three";
import { PALETTE } from "@/components/three/look";

/*
 * Low-poly building blocks shared by every scene. Units: x runs along the quay,
 * y is up, z points towards the viewer. One unit is roughly 2.5 m, so a 40 ft
 * container is 2.6 long. Everything is flat-shaded boxes and few-sided cylinders.
 */

type Vec3 = [number, number, number];

// One shared box and one material per colour keep draw setup cheap.
const unitBox = new BoxGeometry(1, 1, 1);
const materials = new Map<string, MeshLambertMaterial>();
export function material(color: string) {
  let m = materials.get(color);
  if (!m) {
    m = new MeshLambertMaterial({ color, flatShading: true });
    materials.set(color, m);
  }
  return m;
}
const cylinders = new Map<string, CylinderGeometry>();
function cylinder(top: number, bottom: number, height: number, segments: number) {
  const key = `${top}/${bottom}/${height}/${segments}`;
  let g = cylinders.get(key);
  if (!g) {
    g = new CylinderGeometry(top, bottom, height, segments);
    cylinders.set(key, g);
  }
  return g;
}

/** A box sized [w, h, d], centred on `position`. */
export function Box({
  size,
  position = [0, 0, 0],
  rotation,
  color,
  shadow = true,
}: {
  size: Vec3;
  position?: Vec3;
  rotation?: Vec3;
  color: string;
  shadow?: boolean;
}) {
  return (
    <mesh
      geometry={unitBox}
      material={material(color)}
      scale={size}
      position={position}
      rotation={rotation}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** A cylinder standing on the y axis (rotate it to lie down). */
export function Cyl({
  radius,
  radiusBottom = radius,
  height,
  position = [0, 0, 0],
  rotation,
  color,
  segments = 8,
  shadow = true,
}: {
  radius: number;
  radiusBottom?: number;
  height: number;
  position?: Vec3;
  rotation?: Vec3;
  color: string;
  segments?: number;
  shadow?: boolean;
}) {
  return (
    <mesh
      geometry={cylinder(radius, radiusBottom, height, segments)}
      material={material(color)}
      position={position}
      rotation={rotation}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** A rounded-rectangle slab, extruded upwards from y = 0. */
function roundedSlab(width: number, depth: number, height: number, radius: number) {
  const s = new Shape();
  const w = width / 2;
  const d = depth / 2;
  s.moveTo(-w + radius, -d);
  s.lineTo(w - radius, -d);
  s.quadraticCurveTo(w, -d, w, -d + radius);
  s.lineTo(w, d - radius);
  s.quadraticCurveTo(w, d, w - radius, d);
  s.lineTo(-w + radius, d);
  s.quadraticCurveTo(-w, d, -w, d - radius);
  s.lineTo(-w, -d + radius);
  s.quadraticCurveTo(-w, -d, -w + radius, -d);
  const g = new ExtrudeGeometry(s, { depth: height, bevelEnabled: false, curveSegments: 6 });
  g.rotateX(-Math.PI / 2); // extrude along +y; the shape's y becomes -z
  return g;
}

/**
 * Base platform with a rounded edge: the diorama's slab. `top` is drawn on it
 * (for the port: the quay); the slab's own colour shows round the rim.
 */
export function Platform({
  width,
  depth,
  height = 0.6,
  radius = 1.1,
  color,
  children,
}: {
  width: number;
  depth: number;
  height?: number;
  radius?: number;
  color: string;
  children?: ReactNode;
}) {
  const geometry = useMemo(() => roundedSlab(width, depth, height, radius), [width, depth, height, radius]);
  return (
    <group>
      <mesh geometry={geometry} material={material(color)} position={[0, -height, 0]} receiveShadow />
      {children}
    </group>
  );
}

/** Container. `length` 2.6 is a 40 ft box, 1.3 a 20 ft one. Ribs are optional (they cost meshes). */
export function Container({
  color,
  length = 2.6,
  position = [0, 0, 0],
  rotation,
  ribbed = false,
}: {
  color: string;
  length?: number;
  position?: Vec3;
  rotation?: Vec3;
  ribbed?: boolean;
}) {
  const h = 0.62;
  const w = 0.58;
  const ribs = ribbed ? Math.floor(length / 0.16) : 0;
  return (
    <group position={position} rotation={rotation}>
      <Box size={[length, h, w]} position={[0, h / 2, 0]} color={color} />
      {Array.from({ length: ribs }, (_, i) => (
        <Box
          key={i}
          size={[0.035, h * 0.86, w + 0.02]}
          position={[-length / 2 + 0.12 + i * 0.16, h / 2, 0]}
          color={shade(color, -0.12)}
          shadow={false}
        />
      ))}
    </group>
  );
}

/** Stack containers in rows: `layout[level][row]` is a colour (or null for a gap). */
export function ContainerStack({
  layout,
  length = 2.6,
  position = [0, 0, 0],
  rotation,
}: {
  layout: (string | null)[][];
  length?: number;
  position?: Vec3;
  rotation?: Vec3;
}) {
  return (
    <group position={position} rotation={rotation}>
      {layout.map((row, level) =>
        row.map((color, i) =>
          color ? (
            <Container key={`${level}-${i}`} color={color} length={length} position={[0, level * 0.62, i * 0.6]} />
          ) : null,
        ),
      )}
    </group>
  );
}

/** Lorry facing +x: cab, chassis, wheels and a container on the trailer (`cargoRef` lets a scene show or hide it). */
export const Truck = forwardRef<
  Group,
  {
    cabColor?: string;
    containerColor: string;
    containerLength?: number;
    position?: Vec3;
    rotation?: Vec3;
    cargoRef?: Ref<Group>;
  }
>(function Truck({ cabColor = PALETTE.white, containerColor, containerLength = 2.6, position, rotation, cargoRef }, ref) {
  const trailer = containerLength + 0.2;
  const wheelX = [-trailer + 0.35, -trailer + 0.65, 0.3];
  return (
    <group ref={ref} position={position} rotation={rotation}>
      {/* Cab */}
      <Box size={[0.62, 0.62, 0.6]} position={[0.31, 0.5, 0]} color={cabColor} />
      <Box size={[0.03, 0.24, 0.48]} position={[0.63, 0.62, 0]} color={PALETTE.glass} shadow={false} />
      {/* Chassis and trailer bed */}
      <Box size={[trailer + 0.7, 0.1, 0.5]} position={[-trailer / 2 + 0.25, 0.2, 0]} color={PALETTE.rubber} />
      <group ref={cargoRef}>
        <Container color={containerColor} length={containerLength} position={[-trailer / 2 - 0.05, 0.25, 0]} ribbed />
      </group>
      {/* Wheels */}
      {wheelX.map((x) =>
        [-0.26, 0.26].map((z) => (
          <Cyl
            key={`${x}${z}`}
            radius={0.13}
            height={0.1}
            position={[x, 0.13, z]}
            rotation={[Math.PI / 2, 0, 0]}
            color={PALETTE.rubber}
          />
        )),
      )}
    </group>
  );
});

/** Twin-engine airliner, nose towards +x. */
export const Plane = forwardRef<Group, { position?: Vec3; rotation?: Vec3; scale?: number }>(function Plane(
  { position, rotation, scale = 1 },
  ref,
) {
  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {/* Fuselage, nose and tail cone */}
      <Cyl radius={0.26} height={2.6} rotation={[0, 0, Math.PI / 2]} color={PALETTE.white} segments={10} />
      <Cyl radius={0.02} radiusBottom={0.26} height={0.45} position={[1.52, 0, 0]} rotation={[0, 0, -Math.PI / 2]} color={PALETTE.white} segments={10} />
      <Cyl radius={0.06} radiusBottom={0.26} height={0.7} position={[-1.65, 0.06, 0]} rotation={[0, 0, Math.PI / 2]} color={PALETTE.white} segments={10} />
      <Box size={[0.28, 0.07, 0.42]} position={[1.25, 0.1, 0]} color={PALETTE.glass} shadow={false} />
      {/* Wings, swept back */}
      {[1, -1].map((side) => (
        <group key={side}>
          <Box size={[0.62, 0.05, 1.9]} position={[0.05, -0.08, side * 1.12]} rotation={[0, -side * 0.32, 0]} color={PALETTE.white} />
          <Cyl
            radius={0.11}
            height={0.48}
            position={[0.42, -0.2, side * 0.78]}
            rotation={[0, 0, Math.PI / 2]}
            color={PALETTE.steel}
            segments={8}
          />
          <Box size={[0.3, 0.04, 0.7]} position={[-1.75, 0.12, side * 0.42]} rotation={[0, -side * 0.35, 0]} color={PALETTE.white} />
        </group>
      ))}
      {/* Tail fin in brand blue */}
      <Box size={[0.55, 0.7, 0.05]} position={[-1.7, 0.5, 0]} rotation={[0, 0, -0.45]} color={PALETTE.craneBlue} />
    </group>
  );
});

/** Street light: thin pole with a dark head. */
export function LampPost({ position, height = 3.4, facing = 0 }: { position: Vec3; height?: number; facing?: number }) {
  return (
    <group position={position} rotation={[0, facing, 0]}>
      <Cyl radius={0.045} height={height} position={[0, height / 2, 0]} color={PALETTE.steel} segments={6} />
      <Box size={[0.5, 0.07, 0.16]} position={[0.18, height, 0]} color={PALETTE.navy} />
    </group>
  );
}

/** Dock worker in a hi-vis vest. */
export function Worker({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <Box size={[0.16, 0.26, 0.14]} position={[0, 0.13, 0]} color={PALETTE.navy} />
      <Box size={[0.2, 0.2, 0.16]} position={[0, 0.36, 0]} color={PALETTE.hiVis} />
      <Box size={[0.12, 0.11, 0.12]} position={[0, 0.52, 0]} color={PALETTE.yellow} />
    </group>
  );
}

/** Mooring bollard on the quay edge. */
export function Bollard({ position }: { position: Vec3 }) {
  return <Cyl radius={0.07} height={0.16} position={[position[0], position[1] + 0.08, position[2]]} color={PALETTE.rubber} segments={6} />;
}

/**
 * Ship-to-shore gantry crane, legs straddling the quay road. Its boom reaches back
 * over the water to `reach` (negative z). The trolley, hoist and load refs let a
 * scene animate the moving parts (see the port scene).
 */
export const GANTRY = { height: 3.8, span: 1.6, depth: 2.5, reach: -4.3, front: 1.5 };

export function Crane({
  position,
  trolleyRef,
  hoistRef,
  loadRef,
  loadColor = PALETTE.orange,
}: {
  position: Vec3;
  trolleyRef?: Ref<Group>;
  hoistRef?: Ref<Group>;
  loadRef?: Ref<Group>;
  loadColor?: string;
}) {
  const { height: H, span, depth, reach, front } = GANTRY;
  const blue = PALETTE.craneBlue;
  const leg = 0.16;
  const girderLength = front - reach;
  return (
    <group position={position}>
      {/* Four legs on dark feet */}
      {[-span / 2, span / 2].map((x) =>
        [-depth / 2, depth / 2].map((z) => (
          <group key={`${x}${z}`}>
            <Box size={[leg, H, leg]} position={[x, H / 2, z]} color={blue} />
            <Box size={[0.34, 0.14, 0.34]} position={[x, 0.07, z]} color={PALETTE.rubber} />
          </group>
        )),
      )}
      {/* Portal beams */}
      {[-depth / 2, depth / 2].map((z) => (
        <Box key={`p${z}`} size={[span + leg, 0.2, leg]} position={[0, H * 0.55, z]} color={blue} />
      ))}
      {[-span / 2, span / 2].map((x) => (
        <Box key={`s${x}`} size={[leg, 0.16, depth]} position={[x, H * 0.55, 0]} color={blue} />
      ))}
      {/* Boom: two girders from the land side out over the ship */}
      {[-span / 2, span / 2].map((x) => (
        <Box key={`g${x}`} size={[leg, 0.22, girderLength]} position={[x, H, (front + reach) / 2]} color={blue} />
      ))}
      {[front, -depth / 2, depth / 2, reach + 0.1].map((z) => (
        <Box key={`c${z}`} size={[span + leg, 0.16, leg]} position={[0, H, z]} color={blue} />
      ))}
      {/* Apex post, raised back-stay and its cable */}
      <Box size={[leg, 1.5, leg]} position={[0, H + 0.75, depth / 2]} color={blue} />
      <Box size={[leg, leg, 3.1]} position={[0, H + 1.2, depth / 2 + 1.0]} rotation={[0.55, 0, 0]} color={blue} />
      <Cyl
        radius={0.025}
        height={Math.hypot(1.5, depth / 2 - reach)}
        position={[0, H + 0.75, (depth / 2 + reach) / 2]}
        rotation={[Math.atan2(depth / 2 - reach, 1.5) - Math.PI, 0, 0]}
        color={PALETTE.steel}
        segments={4}
        shadow={false}
      />
      {/* Machinery house */}
      <Box size={[1.0, 0.55, 0.9]} position={[0, H + 0.4, depth / 2 + 0.35]} color={PALETTE.white} />
      {/* Trolley runs along the boom; the hoist (spreader + load) hangs below it */}
      <group ref={trolleyRef} position={[0, H, 0]}>
        <Box size={[span + 0.1, 0.22, 0.6]} position={[0, -0.18, 0]} color={PALETTE.white} />
        <group ref={hoistRef} position={[0, -1.4, 0]}>
          <Box size={[0.02, 1, 0.02]} position={[-0.3, 0.6, 0]} color={PALETTE.steel} shadow={false} />
          <Box size={[0.02, 1, 0.02]} position={[0.3, 0.6, 0]} color={PALETTE.steel} shadow={false} />
          <Box size={[1.0, 0.08, 0.66]} position={[0, 0.06, 0]} color={PALETTE.yellow} />
          <group ref={loadRef}>
            <Container color={loadColor} length={1.3} position={[0, -0.64, 0]} />
          </group>
        </group>
      </group>
    </group>
  );
}

/** Container ship, bow towards +x, floating with its waterline at y = 0. */
export function Ship({
  position,
  length = 9,
  beam = 1.6,
  deckRows,
}: {
  position: Vec3;
  length?: number;
  beam?: number;
  /** Container rows on deck, stern to bow: each an array of [colour, height in boxes]. */
  deckRows: [string, number][][];
}) {
  const hull = useMemo(() => {
    const s = new Shape();
    const l = length / 2;
    const b = beam / 2;
    s.moveTo(-l, -b);
    s.lineTo(l - 1.3, -b);
    s.quadraticCurveTo(l, -b * 0.6, l, 0);
    s.quadraticCurveTo(l, b * 0.6, l - 1.3, b);
    s.lineTo(-l, b);
    s.lineTo(-l, -b);
    const g = new ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 });
    g.rotateX(-Math.PI / 2);
    return g;
  }, [length, beam]);
  const l = length / 2;
  const hullHeight = 0.65;
  return (
    <group position={position}>
      {/* Hull: red below the waterline band, navy above, grey deck */}
      <mesh geometry={hull} material={material(PALETTE.hullStripe)} scale={[1.0, 0.25, 1.0]} position={[0, -0.12, 0]} />
      <mesh geometry={hull} material={material(PALETTE.hull)} scale={[1, hullHeight, 1]} position={[0, 0.1, 0]} castShadow receiveShadow />
      <mesh geometry={hull} material={material(PALETTE.deck)} scale={[0.985, 0.04, 0.95]} position={[0, 0.1 + hullHeight, 0]} receiveShadow />
      {/* Bridge, funnel and mast at the stern */}
      <Box size={[1.05, 1.3, beam * 0.86]} position={[-l + 0.75, hullHeight + 0.75, 0]} color={PALETTE.white} />
      <Box size={[0.03, 0.14, beam * 0.7]} position={[-l + 1.28, hullHeight + 1.15, 0]} color={PALETTE.glass} shadow={false} />
      <Cyl radius={0.2} height={0.55} position={[-l + 0.45, hullHeight + 1.65, -0.2]} color={PALETTE.navy} segments={10} />
      <Cyl radius={0.205} height={0.1} position={[-l + 0.45, hullHeight + 1.75, -0.2]} color={PALETTE.craneBlue} segments={10} />
      <Cyl radius={0.03} height={0.7} position={[-l + 1.0, hullHeight + 1.75, 0.35]} color={PALETTE.steel} segments={4} />
      {/* Containers on deck */}
      {deckRows.map((row, r) => {
        const x = -l + 1.95 + r * 1.36;
        return row.map(([color, count], i) =>
          Array.from({ length: count }, (_, level) => (
            <Container
              key={`${r}-${i}-${level}`}
              color={color}
              length={1.3}
              position={[x, hullHeight + 0.14 + level * 0.62, (i - (row.length - 1) / 2) * 0.6]}
            />
          )),
        );
      })}
    </group>
  );
}

/** Lighten (amount > 0) or darken (amount < 0) a #rrggbb colour. */
export function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) =>
    Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount),
  );
  return `#${ch.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}
