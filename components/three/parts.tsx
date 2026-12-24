"use client";

import { forwardRef, type ReactNode, type Ref } from "react";
import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  IcosahedronGeometry,
  MeshLambertMaterial,
  Shape,
  type BufferGeometry,
  type Group,
} from "three";
import { PALETTE } from "@/components/three/look";
import { Static } from "@/components/three/merge";

/*
 * Low-poly building blocks shared by every scene. Units: x runs along the quay,
 * y is up, z points towards the viewer. One unit is roughly 4.4 m, so a 40 ft
 * container is 2.8 long. Everything is flat-shaded boxes and few-sided cylinders;
 * wrap whatever does not move in <Static> (merge.tsx) to draw it in one go.
 */

type Vec3 = [number, number, number];

/**
 * Container sizes, set so that on screen they match the reference: a 40 ft box reads
 * about 4 : 1 (length : height) from the hero camera.
 */
export const BOX = { long: 2.8, short: 1.4, h: 0.8, w: 0.55, gap: 0.06 } as const;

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
const geometries = new Map<string, BufferGeometry>();
/** A geometry made once per `key` and shared by every scene (merge.tsx needs that to reuse its work). */
export function shared(key: string, make: () => BufferGeometry) {
  let g = geometries.get(key);
  if (!g) {
    g = make();
    geometries.set(key, g);
  }
  return g;
}
function cylinder(top: number, bottom: number, height: number, segments: number) {
  return shared(`cylinder/${top}/${bottom}/${height}/${segments}`, () => new CylinderGeometry(top, bottom, height, segments));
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
  const geometry = shared(`slab/${width}/${depth}/${height}/${radius}`, () => roundedSlab(width, depth, height, radius));
  return (
    <group>
      <mesh geometry={geometry} material={material(color)} position={[0, -height, 0]} receiveShadow />
      {children}
    </group>
  );
}

/** Container. `length` BOX.long is a 40 ft box, BOX.short a 20 ft one. Ribs are optional. */
export function Container({
  color,
  length = BOX.long,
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
  const { h, w } = BOX;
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
  length = BOX.long,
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
            <Container key={`${level}-${i}`} color={color} length={length} position={[0, level * BOX.h, i * (BOX.w + BOX.gap)]} />
          ) : null,
        ),
      )}
    </group>
  );
}

/** How far behind a Truck's origin (its cab) its middle is. */
export const truckCentre = (containerLength: number) => (containerLength - 0.35) / 2;

/**
 * Lorry facing +x: cab, chassis, wheels and a container on the trailer. The body is
 * baked into one mesh; pass `cargoRef` to keep the cargo separate, to show or hide it.
 * `stripe` draws a plain box with a coloured band. Leave `containerColor` out for a
 * flatbed; `children` are then its load, standing on the bed's middle.
 */
export const Truck = forwardRef<
  Group,
  {
    cabColor?: string;
    containerColor?: string;
    containerLength?: number;
    stripe?: string;
    position?: Vec3;
    rotation?: Vec3;
    cargoRef?: Ref<Group>;
    children?: ReactNode;
  }
>(function Truck(
  { cabColor = PALETTE.white, containerColor, containerLength = BOX.long, stripe, position, rotation, cargoRef, children },
  ref,
) {
  const trailer = containerLength + 0.2;
  const wheelX = [-trailer + 0.35, -trailer + 0.65, 0.3];
  return (
    <group ref={ref} position={position} rotation={rotation}>
      <Static>
        {/* Cab */}
        <Box size={[0.6, 0.78, 0.56]} position={[0.3, 0.59, 0]} color={cabColor} />
        <Box size={[0.03, 0.26, 0.46]} position={[0.61, 0.78, 0]} color={PALETTE.glass} shadow={false} />
        {/* Chassis */}
        <Box size={[trailer + 0.6, 0.1, 0.5]} position={[-trailer / 2 + 0.25, 0.19, 0]} color={PALETTE.rubber} />
        {wheelX.map((x) =>
          [-0.23, 0.23].map((z) => (
            <Cyl
              key={`${x}${z}`}
              radius={0.12}
              height={0.08}
              position={[x, 0.12, z]}
              rotation={[Math.PI / 2, 0, 0]}
              color={PALETTE.rubber}
            />
          )),
        )}
      </Static>
      <group ref={cargoRef} userData={{ dynamic: !!cargoRef }} position={[-trailer / 2 - 0.05, 0.24, 0]}>
        <Static>
          {containerColor && <Container color={containerColor} length={containerLength} ribbed={!stripe} />}
          {stripe && <Box size={[containerLength + 0.02, 0.11, BOX.w + 0.02]} position={[0, 0.2, 0]} color={stripe} shadow={false} />}
          {children}
        </Static>
      </group>
    </group>
  );
});

/** A lorry for a scene that drives it about or parks it: one mesh, centred on its group, at yard scale. */
export function Lorry({
  ref,
  cab,
  box,
  length,
  stripe,
  position,
  rotation,
}: {
  ref?: Ref<Group>;
  cab: string;
  box: string;
  length: number;
  stripe?: string;
  position?: Vec3;
  rotation?: Vec3;
}) {
  return (
    <group ref={ref} position={position} rotation={rotation}>
      <Static single>
        <group scale={0.9} position={[truckCentre(length) * 0.9, 0, 0]}>
          <Truck cabColor={cab} containerColor={box} containerLength={length} stripe={stripe} />
        </group>
      </Static>
    </group>
  );
}

/** Air cargo: a white box with a blue band on a metal base. */
export function Parcel({ position }: { position?: Vec3 }) {
  return (
    <group position={position}>
      <Box size={[0.62, 0.05, 0.56]} position={[0, 0.025, 0]} color={PALETTE.steel} />
      <Box size={[0.58, 0.5, 0.52]} position={[0, 0.3, 0]} color={PALETTE.white} />
      <Box size={[0.59, 0.08, 0.53]} position={[0, 0.4, 0]} color={PALETTE.craneBlue} shadow={false} />
    </group>
  );
}

/** Clapperboard on a stand, facing the viewer. Turn `armRef` by z to open it. */
export function Clapperboard({ position, stand = 0.4, armRef }: { position: Vec3; stand?: number; armRef?: Ref<Group> }) {
  return (
    <group position={position}>
      <Cyl radius={0.025} height={stand} position={[0, stand / 2, -0.03]} color={PALETTE.steel} segments={6} />
      <group position={[0, stand - 0.4, 0]}>
        <Box size={[0.75, 0.46, 0.06]} position={[0, 0.6, 0]} color={PALETTE.flightCase} />
        {[0.68, 0.55].map((y, i) => (
          <Box key={y} size={[i ? 0.52 : 0.3, 0.035, 0.02]} position={[i ? -0.02 : -0.13, y, 0.035]} color={PALETTE.white} shadow={false} />
        ))}
        <group ref={armRef} position={[-0.36, 0.86, 0]} rotation={[0, 0, 0.62]} userData={{ dynamic: !!armRef }}>
          <Static single>
            {Array.from({ length: 8 }, (_, i) => (
              <Box key={i} size={[0.1, 0.1, 0.06]} position={[0.05 + i * 0.1, 0, 0]} color={i % 2 ? PALETTE.white : PALETTE.flightCase} />
            ))}
          </Static>
        </group>
      </group>
    </group>
  );
}

/** Twin-engine airliner, nose towards +x. */
export const Plane = forwardRef<Group, { position?: Vec3; rotation?: Vec3; scale?: number }>(function Plane(
  { position, rotation, scale = 1 },
  ref,
) {
  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <Static>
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
      </Static>
    </group>
  );
});

/** Street light: thin pole with a dark head. */
export function LampPost({ position, height = 4.6, facing = 0 }: { position: Vec3; height?: number; facing?: number }) {
  return (
    <group position={position} rotation={[0, facing, 0]}>
      <Cyl radius={0.045} height={height} position={[0, height / 2, 0]} color={PALETTE.steel} segments={6} />
      <Box size={[0.5, 0.07, 0.16]} position={[0.18, height, 0]} color={PALETTE.navy} />
    </group>
  );
}

/** Person: a dock worker in a hi-vis vest and helmet, or anyone else with other colours. */
export function Worker({
  position,
  top = PALETTE.hiVis,
  hat = PALETTE.yellow,
}: {
  position: Vec3;
  top?: string;
  hat?: string;
}) {
  return (
    <group position={position} scale={1.35}>
      <Box size={[0.16, 0.26, 0.14]} position={[0, 0.13, 0]} color={PALETTE.navy} />
      <Box size={[0.2, 0.2, 0.16]} position={[0, 0.36, 0]} color={top} />
      <Box size={[0.12, 0.11, 0.12]} position={[0, 0.52, 0]} color={hat} />
    </group>
  );
}

/** Mooring bollard on the quay edge. */
export function Bollard({ position }: { position: Vec3 }) {
  return <Cyl radius={0.07} height={0.16} position={[position[0], position[1] + 0.08, position[2]]} color={PALETTE.rubber} segments={6} />;
}

/**
 * Ship-to-shore gantry crane, legs straddling the quay road. Its boom runs back over
 * the water to `reach` (negative z), held by a cable from a post above the water-side
 * legs. The trolley, hoist and load refs let a scene animate the moving parts; the
 * trolley is marked dynamic so <Static> leaves it alone.
 */
export const GANTRY = { height: 4.4, span: 1.9, depth: 1.7, reach: -3.3, front: 0.9 };

export function Crane({
  position,
  trolleyRef,
  hoistRef,
  loadRef,
  loadColor = PALETTE.orange,
  cableRef,
}: {
  position: Vec3;
  trolleyRef?: Ref<Group>;
  hoistRef?: Ref<Group>;
  loadRef?: Ref<Group>;
  loadColor?: string;
  /** One unit of cable below the trolley: set its scale.y to follow the hoist (instead of the short fixed ones). */
  cableRef?: Ref<Group>;
}) {
  const { height: H, span, depth, reach, front } = GANTRY;
  const blue = PALETTE.craneBlue;
  const leg = 0.13;
  const girderLength = front - reach;
  const post = 1.4;
  const back = -depth / 2;
  const cable = Math.hypot(post, front - back);
  return (
    <group position={position}>
      {/* Four legs on dark feet */}
      {[-span / 2, span / 2].map((x) =>
        [-depth / 2, depth / 2].map((z) => (
          <group key={`${x}${z}`}>
            <Box size={[leg, H, leg]} position={[x, H / 2, z]} color={blue} />
            <Box size={[0.28, 0.12, 0.28]} position={[x, 0.06, z]} color={PALETTE.rubber} />
          </group>
        )),
      )}
      {/* Portal beams */}
      {[-depth / 2, depth / 2].map((z) => (
        <Box key={`p${z}`} size={[span + leg, 0.16, leg]} position={[0, H * 0.5, z]} color={blue} />
      ))}
      {/* Boom: two girders from the land side out over the ship, with cross beams */}
      {[-span / 2, span / 2].map((x) => (
        <Box key={`g${x}`} size={[leg, 0.18, girderLength]} position={[x, H, (front + reach) / 2]} color={blue} />
      ))}
      {[front, -depth / 2, depth / 2, reach + 0.08].map((z) => (
        <Box key={`c${z}`} size={[span + leg, 0.14, leg]} position={[0, H, z]} color={blue} />
      ))}
      {/* Post above the water-side legs and the cable down to the boom's land end */}
      <Box size={[leg, post, leg]} position={[0, H + post / 2, back]} color={blue} />
      <Cyl
        radius={0.022}
        height={cable}
        position={[0, H + post / 2, (back + front) / 2]}
        rotation={[-Math.atan2(front - back, post), 0, 0]}
        color={PALETTE.steel}
        segments={4}
        shadow={false}
      />
      {/* Trolley runs along the boom; the hoist (spreader + load) hangs below it */}
      <group ref={trolleyRef} position={[0, H, 0]} userData={{ dynamic: true }}>
        <Static>
          <Box size={[span + 0.1, 0.3, 0.55]} position={[0, -0.2, 0]} color={PALETTE.white} />
        </Static>
        {cableRef && (
          <group ref={cableRef}>
            <Static>
              {[-0.3, 0.3].map((x) => (
                <Box key={x} size={[0.02, 1, 0.02]} position={[x, -0.5, 0]} color={PALETTE.steel} shadow={false} />
              ))}
            </Static>
          </group>
        )}
        <group ref={hoistRef} position={[0, -1.2, 0]}>
          <Static>
            {!cableRef &&
              [-0.3, 0.3].map((x) => (
                <Box key={x} size={[0.02, 1, 0.02]} position={[x, 0.55, 0]} color={PALETTE.steel} shadow={false} />
              ))}
            <Box size={[BOX.short - 0.1, 0.07, BOX.w + 0.06]} position={[0, 0.04, 0]} color={PALETTE.yellow} />
          </Static>
          <group ref={loadRef}>
            <Static>
              <Container color={loadColor} length={BOX.short} position={[0, -BOX.h, 0]} />
            </Static>
          </group>
        </group>
      </group>
    </group>
  );
}

/** Default size of a ship's bridge. */
const BRIDGE = { length: 1.05, height: 1.9 };

/** x of deck row `r` (stern first) relative to the ship's centre. */
export function shipRowX(length: number, r: number, box: number = BOX.short, bridge = BRIDGE.length) {
  return -length / 2 + 0.25 + bridge + box / 2 + r * (box + 0.1);
}

/** Height of the deck the containers stand on, relative to the ship's position. */
export const SHIP_DECK = 0.94;

/** Container ship, bow towards +x, floating with its waterline at y = 0. */
export function Ship({
  position,
  length = 10.6,
  beam = 1.6,
  boxLength = BOX.short,
  bridge = BRIDGE,
  deckRows,
}: {
  position: Vec3;
  length?: number;
  beam?: number;
  /** Length of the containers on deck. */
  boxLength?: number;
  bridge?: { length: number; height: number };
  /** Container rows on deck, stern to bow: each an array of [colour (or one per level), height in boxes]. */
  deckRows: [string | string[], number][][];
}) {
  const hull = shared(`hull/${length}/${beam}`, () => {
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
  });
  const l = length / 2;
  const hullHeight = 0.8;
  return (
    <group position={position}>
      {/* Hull: red below the waterline band, navy above, grey deck */}
      <mesh geometry={hull} material={material(PALETTE.hullStripe)} scale={[1.0, 0.25, 1.0]} position={[0, -0.12, 0]} />
      <mesh geometry={hull} material={material(PALETTE.hull)} scale={[1, hullHeight, 1]} position={[0, 0.1, 0]} castShadow receiveShadow />
      <mesh geometry={hull} material={material(PALETTE.deck)} scale={[0.985, 0.04, 0.95]} position={[0, 0.1 + hullHeight, 0]} receiveShadow />
      {/* Bridge, funnel and mast at the stern */}
      <Box size={[bridge.length, bridge.height, beam * 0.86]} position={[-l + 0.225 + bridge.length / 2, hullHeight + 0.1 + bridge.height / 2, 0]} color={PALETTE.white} />
      <Box size={[0.03, 0.18, beam * 0.7]} position={[-l + 0.23 + bridge.length, bridge.height + 0.55, 0]} color={PALETTE.glass} shadow={false} />
      <Cyl radius={0.22} height={0.6} position={[-l + 0.45, bridge.height + 1.2, -0.2]} color={PALETTE.navy} segments={10} />
      <Cyl radius={0.225} height={0.12} position={[-l + 0.45, bridge.height + 1.3, -0.2]} color={PALETTE.craneBlue} segments={10} />
      <Cyl radius={0.03} height={0.8} position={[-l - 0.05 + bridge.length, bridge.height + 1.2, 0.35]} color={PALETTE.steel} segments={4} />
      {/* Containers on deck */}
      {deckRows.map((row, r) => {
        const x = shipRowX(length, r, boxLength, bridge.length);
        return row.map(([color, count], i) =>
          Array.from({ length: count }, (_, level) => (
            <Container
              key={`${r}-${i}-${level}`}
              color={typeof color === "string" ? color : color[level]}
              length={boxLength}
              position={[x, SHIP_DECK + level * BOX.h, (i - (row.length - 1) / 2) * (BOX.w + BOX.gap)]}
            />
          )),
        );
      })}
    </group>
  );
}

const crown = new IcosahedronGeometry(1, 4);

/** Round tree on a short trunk; `radius` is the crown's. */
export function Tree({ position, radius = 0.5 }: { position: Vec3; radius?: number }) {
  const trunk = radius * 1.3;
  return (
    <group position={position}>
      <Cyl radius={radius * 0.13} height={trunk} position={[0, trunk / 2, 0]} color={PALETTE.trunk} segments={6} />
      <mesh
        geometry={crown}
        material={material(PALETTE.leaf)}
        scale={radius}
        position={[0, radius * 1.95, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

/** A smooth boulder, half in the ground: `size` is its half-width, height and half-depth. */
export function Rock({ position, size, color }: { position: Vec3; size: Vec3; color: string }) {
  return <mesh geometry={crown} material={material(color)} scale={size} position={position} castShadow receiveShadow />;
}

const nose = new IcosahedronGeometry(1, 11); // fine enough to look round when flat-shaded

/** Parked cargo plane, nose towards +x, dark cargo door on its near side. `position` is on the ground, mid-fuselage. */
export function Freighter({ position }: { position: Vec3 }) {
  const { white, steel, rubber, pane, craneBlue, flightCase } = PALETTE;
  const y = 1.25;
  const r = 0.6;
  return (
    <group position={position}>
      <Cyl radius={r} height={6.3} position={[0.15, y, 0]} rotation={[0, 0, Math.PI / 2]} color={white} segments={56} />
      <mesh geometry={nose} material={material(white)} scale={[1.05, r, r]} position={[3.3, y, 0]} castShadow receiveShadow />
      <Cyl radius={0.16} radiusBottom={r} height={2.1} position={[-4.03, y + 0.18, 0]} rotation={[0, 0, Math.PI / 2 - 0.16]} color={white} segments={56} />
      {/* Cockpit windows and cargo door */}
      {[1, -1].map((side) => (
        <Box key={side} size={[0.42, 0.18, 0.05]} position={[3.78, y + 0.25, side * 0.47]} rotation={[-side * 0.45, side * 0.42, 0]} color={pane} shadow={false} />
      ))}
      <Box size={[1.4, 0.36, 0.05]} position={[1.27, y + 0.2, 0.56]} rotation={[-0.35, 0, 0]} color={flightCase} shadow={false} />
      {/* Wings with their engines, tailplane */}
      {[1, -1].map((side) => (
        <group key={side}>
          <Box size={[1.6, 0.1, 4.7]} position={[-0.6, y - 0.28, side * 2.3]} rotation={[0, -side * 0.36, 0]} color={white} />
          <Cyl radius={0.25} height={1.05} position={[0.35, 0.62, side * 1.6]} rotation={[0, 0, Math.PI / 2]} color={PALETTE.grey} segments={18} />
          <Cyl radius={0.2} height={0.03} position={[0.88, 0.62, side * 1.6]} rotation={[0, 0, Math.PI / 2]} color={rubber} segments={18} shadow={false} />
          <Box size={[0.8, 0.07, 1.6]} position={[-4.6, y + 0.3, side * 0.9]} rotation={[0, -side * 0.36, 0]} color={white} />
        </group>
      ))}
      <Box size={[0.85, 1.65, 0.09]} position={[-4.55, y + 1.15, 0]} rotation={[0, 0, 0.45]} color={craneBlue} />
      {/* Landing gear */}
      {[[2.95, 0], [-0.7, 0.6], [-0.7, -0.6]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <Cyl radius={0.05} height={0.6} position={[0, 0.5, 0]} color={steel} segments={6} />
          <Cyl radius={0.17} height={0.16} position={[0, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]} color={rubber} segments={14} />
        </group>
      ))}
    </group>
  );
}

/** Carton on a pallet. */
export function Crate({ position, size = 0.36 }: { position: Vec3; size?: number }) {
  return (
    <group position={position}>
      <Box size={[size * 1.12, 0.06, size * 1.12]} position={[0, 0.03, 0]} color={PALETTE.pallet} />
      <Box size={[size, size * 0.85, size]} position={[0, 0.06 + size * 0.425, 0]} color={PALETTE.crate} />
    </group>
  );
}

/** Warehouse: white shed, grey roof, blue band and a dark door in front or on its right side. `position` is the middle of its front, at ground level. */
export function Warehouse({
  position,
  width = 2.75,
  depth = 2.3,
  height = 1.65,
  roof = true,
  door = "front",
}: {
  position: Vec3;
  width?: number;
  depth?: number;
  height?: number;
  /** The flat grey roof; turn it off to add another kind. */
  roof?: boolean;
  door?: "front" | "right" | "none";
}) {
  return (
    <group position={position}>
      <Box size={[width, height, depth]} position={[0, height / 2, -depth / 2]} color={PALETTE.white} />
      <Box size={[width + 0.03, 0.2, depth + 0.03]} position={[0, height - 0.24, -depth / 2]} color={PALETTE.craneBlue} />
      {roof && <Box size={[width + 0.24, 0.12, depth + 0.24]} position={[0, height + 0.06, -depth / 2]} color={PALETTE.grey} />}
      {door === "front" && (
        <Box size={[width * 0.38, height * 0.56, 0.04]} position={[width * 0.03, height * 0.28, 0.01]} color={PALETTE.rubber} shadow={false} />
      )}
      {door === "right" && (
        <Box size={[0.04, height * 0.64, depth * 0.5]} position={[width / 2, height * 0.32, -depth * 0.52]} color={PALETTE.rubber} shadow={false} />
      )}
    </group>
  );
}

/** Two-storey office or shop: navy roof, tan band, windows and a door. `position` as for Warehouse. */
export function Building({
  position,
  width = 2.57,
  depth = 2.1,
  height = 2.35,
}: {
  position: Vec3;
  width?: number;
  depth?: number;
  height?: number;
}) {
  const upper = height * 0.8;
  const lower = height * 0.29;
  return (
    <group position={position}>
      <Box size={[width, height, depth]} position={[0, height / 2, -depth / 2]} color={PALETTE.white} />
      <Box size={[width + 0.24, 0.13, depth + 0.24]} position={[0, height + 0.065, -depth / 2]} color={PALETTE.hull} />
      <Box size={[width + 0.08, 0.3, 0.16]} position={[0, height * 0.57, 0.04]} color={PALETTE.tan} />
      {[-0.31, 0, 0.31].map((x) => (
        <Box key={x} size={[width * 0.23, height * 0.2, 0.03]} position={[x * width, upper, 0.01]} color={PALETTE.pane} shadow={false} />
      ))}
      {[-0.33, 0.33].map((x) => (
        <Box key={x} size={[width * 0.24, height * 0.24, 0.03]} position={[x * width, lower, 0.01]} color={PALETTE.pane} shadow={false} />
      ))}
      <Box size={[width * 0.28, height * 0.4, 0.04]} position={[0, height * 0.2, 0.01]} color={PALETTE.rubber} shadow={false} />
    </group>
  );
}

/** Customs booth: white base, glass all round, navy roof. */
export function Booth({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <Box size={[0.82, 0.5, 0.75]} position={[0, 0.25, 0]} color={PALETTE.white} />
      <Box size={[0.76, 0.34, 0.69]} position={[0, 0.67, 0]} color={PALETTE.pane} />
      <Box size={[1.02, 0.14, 0.95]} position={[0, 0.91, 0]} color={PALETTE.hull} />
    </group>
  );
}

/**
 * Document board on two legs. The stamp (hidden until a scene scales `stampRef` up)
 * shows the papers have been cleared.
 */
export function DocumentBoard({
  position,
  stampRef,
  stampColor = PALETTE.green,
}: {
  position: Vec3;
  stampRef?: Ref<Group>;
  stampColor?: string;
}) {
  const lines = [0.58, 0.7, 0.52, 0.7];
  return (
    <group position={position}>
      {[-0.34, 0.34].map((x) => (
        <Cyl key={x} radius={0.03} height={0.5} position={[x, 0.25, 0]} color={PALETTE.steel} segments={6} />
      ))}
      <Box size={[1, 1.05, 0.06]} position={[0, 0.94, 0]} color={PALETTE.white} />
      {lines.map((w, i) => (
        <Box key={i} size={[w, 0.05, 0.02]} position={[-0.36 + w / 2, 1.27 - i * 0.155, 0.035]} color={PALETTE.grey} shadow={false} />
      ))}
      <Box size={[0.7, 0.08, 0.02]} position={[-0.01, 0.6, 0.035]} color={PALETTE.craneBlue} shadow={false} />
      <group ref={stampRef} position={[0.27, 0.72, 0.07]} scale={0.001} userData={{ dynamic: true }}>
        <Static>
          <Cyl radius={0.17} height={0.04} rotation={[Math.PI / 2, 0, 0]} color={stampColor} segments={20} shadow={false} />
        </Static>
      </group>
    </group>
  );
}

/** Gate barrier: a post with a red and white arm reaching towards +z. Turn `armRef` by -x to lift it. */
export function Barrier({ position, length = 1.25, armRef }: { position: Vec3; length?: number; armRef?: Ref<Group> }) {
  const bands = 8;
  const band = length / bands;
  return (
    <group position={position}>
      <Box size={[0.15, 0.62, 0.15]} position={[0, 0.31, 0]} color={PALETTE.rubber} />
      <group ref={armRef} position={[0, 0.54, 0]} userData={{ dynamic: true }}>
        <Static>
          {Array.from({ length: bands }, (_, i) => (
            <Box
              key={i}
              size={[0.08, 0.08, band]}
              position={[0, 0, 0.1 + band * (i + 0.5)]}
              color={i % 2 ? PALETTE.white : PALETTE.red}
            />
          ))}
        </Static>
      </group>
    </group>
  );
}

/** Forklift with its driver, facing +x, forks at ground level. `children` stand on the forks; `loadRef` can hide them. */
export function Forklift({
  position = [0, 0, 0],
  rotation,
  loadRef,
  children,
}: {
  position?: Vec3;
  rotation?: Vec3;
  loadRef?: Ref<Group>;
  children?: ReactNode;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Body, counterweight and seat */}
      <Box size={[0.62, 0.26, 0.42]} position={[0, 0.25, 0]} color={PALETTE.amber} />
      <Box size={[0.2, 0.16, 0.42]} position={[-0.21, 0.45, 0]} color={PALETTE.rubber} />
      {/* Driver */}
      <Box size={[0.16, 0.24, 0.2]} position={[0.02, 0.5, 0]} color={PALETTE.hiVis} />
      <Box size={[0.13, 0.11, 0.13]} position={[0.02, 0.68, 0]} color={PALETTE.skin} />
      <Box size={[0.15, 0.06, 0.15]} position={[0.02, 0.76, 0]} color={PALETTE.amber} />
      {/* Roof on four posts */}
      {[-0.27, 0.25].map((x) =>
        [-0.18, 0.18].map((z) => (
          <Box key={`${x}${z}`} size={[0.03, 0.55, 0.03]} position={[x, 0.64, z]} color={PALETTE.rubber} />
        )),
      )}
      <Box size={[0.6, 0.04, 0.42]} position={[-0.01, 0.93, 0]} color={PALETTE.rubber} />
      {/* Mast and forks */}
      {[-0.13, 0.13].map((z) => (
        <group key={z}>
          <Box size={[0.04, 1.0, 0.04]} position={[0.36, 0.54, z]} color={PALETTE.steel} />
          <Box size={[0.42, 0.03, 0.06]} position={[0.57, 0.06, z]} color={PALETTE.steel} />
        </group>
      ))}
      {[-0.2, 0.2].map((x) =>
        [-0.21, 0.21].map((z) => (
          <Cyl key={`${x}${z}`} radius={0.11} height={0.08} position={[x, 0.11, z]} rotation={[Math.PI / 2, 0, 0]} color={PALETTE.rubber} />
        )),
      )}
      <group ref={loadRef} position={[0.6, 0.08, 0]} userData={{ dynamic: !!loadRef }}>
        <Static>{children}</Static>
      </group>
    </group>
  );
}

/** Traffic cone. */
export function Cone({ position }: { position: Vec3 }) {
  const [x, y, z] = position;
  return <Cyl radius={0.015} radiusBottom={0.075} height={0.2} position={[x, y + 0.1, z]} color={PALETTE.orange} />;
}

/** Four oil drums on a pallet, two by two. */
export function DrumPallet({ position, color }: { position: Vec3; color: string }) {
  return (
    <group position={position}>
      <Box size={[0.68, 0.07, 0.68]} position={[0, 0.035, 0]} color={PALETTE.pallet} />
      {[-0.16, 0.16].map((x) =>
        [-0.16, 0.16].map((z) => (
          <group key={`${x}${z}`} position={[x, 0.07, z]}>
            <Cyl radius={0.15} height={0.42} position={[0, 0.21, 0]} color={color} segments={12} />
            {[0.14, 0.28].map((y) => (
              <Cyl key={y} radius={0.156} height={0.025} position={[0, y, 0]} color={PALETTE.flightCase} segments={12} shadow={false} />
            ))}
          </group>
        )),
      )}
    </group>
  );
}

/** IBC: a white liquid tank in a steel cage, blue cap on top. */
export function LiquidTank({ position }: { position: Vec3 }) {
  const half = 0.29;
  return (
    <group position={position}>
      <Box size={[0.62, 0.08, 0.62]} position={[0, 0.04, 0]} color={PALETTE.flightCase} />
      <Box size={[0.54, 0.54, 0.54]} position={[0, 0.35, 0]} color={PALETTE.white} />
      {[-half, half].map((x) =>
        [-half, half].map((z) => <Box key={`${x}${z}`} size={[0.025, 0.56, 0.025]} position={[x, 0.36, z]} color={PALETTE.steel} />),
      )}
      {[0.24, 0.44].map((y) => (
        <group key={y}>
          {[-half, half].map((s) => (
            <group key={s}>
              <Box size={[0.58, 0.025, 0.02]} position={[0, y, s]} color={PALETTE.steel} shadow={false} />
              <Box size={[0.02, 0.025, 0.58]} position={[s, y, 0]} color={PALETTE.steel} shadow={false} />
            </group>
          ))}
        </group>
      ))}
      <Cyl radius={0.08} height={0.04} position={[0, 0.64, 0]} color={PALETTE.craneBlue} segments={10} shadow={false} />
    </group>
  );
}

/** A box with thin edging: a flight case (dark, steel edges) or a wooden crate (pallet colour, light battens). */
export function EdgedCase({
  size: [w, h, d],
  position = [0, 0, 0],
  color = PALETTE.flightCase,
  edge = PALETTE.grey,
}: {
  size: Vec3;
  /** Middle of the bottom face. */
  position?: Vec3;
  color?: string;
  edge?: string;
}) {
  const e = 0.035;
  return (
    <group position={position}>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} color={color} />
      {[-w / 2, w / 2].map((x) =>
        [-d / 2, d / 2].map((z) => <Box key={`${x}${z}`} size={[e, h, e]} position={[x, h / 2, z]} color={edge} shadow={false} />),
      )}
      {[e / 2, h * 0.55, h - e / 2].map((y) => (
        <group key={y}>
          {[-1, 1].map((s) => (
            <group key={s}>
              <Box size={[w, e, e]} position={[0, y, (s * d) / 2]} color={edge} shadow={false} />
              <Box size={[e, e, d]} position={[(s * w) / 2, y, 0]} color={edge} shadow={false} />
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

const CLOTHES = [PALETTE.orange, PALETTE.craneBlue, PALETTE.green, PALETTE.red, PALETTE.tan, PALETTE.navy, PALETTE.white, PALETTE.orange];

/** Clothes rail on wheels with `count` garments, running along x. `position` is its middle on the ground. */
export function ClothesRail({ position, count = 8, length = 1.85 }: { position?: Vec3; count?: number; length?: number }) {
  const height = 1.5;
  const pitch = (length - 0.25) / count;
  return (
    <group position={position}>
      <Box size={[length, 0.06, 0.5]} position={[0, 0.12, 0]} color={PALETTE.steel} />
      {[-length / 2, length / 2].map((x) => (
        <group key={x}>
          <Cyl radius={0.025} height={height - 0.1} position={[x, height / 2 + 0.05, 0]} color={PALETTE.steel} segments={6} />
          <Cyl radius={0.05} height={0.05} position={[x, 0.05, 0.2]} rotation={[Math.PI / 2, 0, 0]} color={PALETTE.rubber} />
        </group>
      ))}
      <Cyl radius={0.025} height={length} position={[0, height, 0]} rotation={[0, 0, Math.PI / 2]} color={PALETTE.steel} segments={6} />
      {Array.from({ length: count }, (_, i) => {
        const h = [0.82, 0.94, 1.1, 0.8, 0.92, 1.12, 0.76, 0.94][i % 8];
        return (
          <Box
            key={i}
            size={[pitch * 0.42, h, 0.34]}
            position={[(i - (count - 1) / 2) * pitch, height - 0.04 - h / 2, 0]}
            color={CLOTHES[i % CLOTHES.length]}
          />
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
