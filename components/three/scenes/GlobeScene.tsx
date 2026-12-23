"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  CatmullRomCurve3,
  Color,
  Matrix4,
  Quaternion,
  RingGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type Group,
  type InstancedMesh,
  type Mesh,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { landDots } from "@/components/three/landDots";
import { PALETTE, STILL_TIME } from "@/components/three/look";
import { ease, loop, useSceneFrame } from "@/components/three/motion";
import { Stage, type Bounds, type SceneProps } from "@/components/three/Stage";
import { MUMBAI, lanes, otherPlaces, type Place } from "@/lib/lanes";

/*
 * Where we ship: a blue globe with the land drawn in dots, Mumbai marked by a pulsing
 * ring, and an arc from it to every place in lib/lanes.ts with a bead travelling along.
 * The two direct lanes (China and Ajman) have orange beads. The globe turns slowly from
 * side to side. Everything is merged or instanced, so it takes six draw calls.
 */

const BOUNDS: Bounds = [
  [-1, -1, -1],
  [1, 1, 1],
];
const VIEW = { elevationDeg: 24, azimuthDeg: 0 };
const FIT = { side: 0.175, drop: -0.046, shift: 0.022, maxHeight: 1 };

const SEA = "#3E7CA9";
const LAND = "#EEF6FA";
/** The globe turns about the middle of these longitudes, `deg` either way. */
const TURN = { lon: 62.5, deg: 23, period: 29, peak: 5.3 };
const PULSE = 2.4; // seconds per ring

/** Point on the unit globe (times `r`); longitude 0 faces +z. */
function onGlobe({ lat, lon }: { lat: number; lon: number }, r = 1) {
  const a = (lat * Math.PI) / 180;
  const b = (lon * Math.PI) / 180;
  return new Vector3(Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)).multiplyScalar(r);
}

/** Great-circle arc from Mumbai, rising higher the further it goes. */
function arcTo(place: Place) {
  const from = onGlobe(MUMBAI);
  const to = onGlobe(place);
  const angle = from.angleTo(to);
  const points = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    const p = from.clone().multiplyScalar(Math.sin((1 - t) * angle)).addScaledVector(to, Math.sin(t * angle));
    return p.normalize().multiplyScalar(1.008 + 0.36 * (angle / Math.PI) * Math.sin(Math.PI * t));
  });
  return new CatmullRomCurve3(points);
}

const ROUTES = [
  ...lanes.flatMap(({ places, direct }) => places.map((place) => ({ place, direct }))),
  ...otherPlaces.map((place) => ({ place, direct: undefined })),
].map(({ place, direct }, i) => ({
  place,
  arc: arcTo(place),
  inbound: direct === "import",
  color: direct ? PALETTE.orange : PALETTE.tan,
  // Each bead has a pace and a start of its own, so they never move in step.
  period: 6 + ((i * 7) % 5) * 0.8,
  offset: i * 2.3,
}));

function paint(geometry: BufferGeometry, color: string) {
  const { r, g, b } = new Color(color);
  const n = geometry.getAttribute("position").count;
  const colours = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colours.set([r, g, b], i * 3);
  return geometry.setAttribute("color", new BufferAttribute(colours, 3));
}

function dotAt(place: Place, radius: number, color: string) {
  const p = onGlobe(place, 1.008);
  return paint(new SphereGeometry(radius, 12, 8).translate(p.x, p.y, p.z), color);
}

/** All arcs, their end dots and the Mumbai marker, as one geometry. */
function routeGeometry() {
  return mergeGeometries([
    ...ROUTES.map(({ arc }) => paint(new TubeGeometry(arc, 48, 0.0045, 5), PALETTE.white)),
    ...ROUTES.map(({ place }) => dotAt(place, 0.02, PALETTE.tan)),
    dotAt(MUMBAI, 0.032, PALETTE.orange),
  ]);
}

/** Flat shadow under the globe: an ellipse whose rim fades out. */
function shadowGeometry() {
  const g = new RingGeometry(0, 1, 48, 12);
  const p = g.getAttribute("position");
  const colours = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) colours[i * 4 + 3] = 0.15 * (1 - ease(Math.hypot(p.getX(i), p.getY(i)), 0.9, 1));
  g.setAttribute("color", new BufferAttribute(colours, 4));
  return g;
}

const TILT_TO_CAMERA = (-VIEW.elevationDeg * Math.PI) / 180;

function Land() {
  const mesh = useRef<InstancedMesh>(null);
  const dots = useMemo(() => landDots(), []);
  useLayoutEffect(() => {
    const m = new Matrix4();
    dots.forEach(([lat, lon], i) => mesh.current?.setMatrixAt(i, m.setPosition(onGlobe({ lat, lon }, 1.002))));
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [dots]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, dots.length]} frustumCulled={false}>
      <sphereGeometry args={[0.0145, 7, 5]} />
      <meshLambertMaterial color={LAND} />
    </instancedMesh>
  );
}

function Beads() {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const c = new Color();
    ROUTES.forEach(({ color }, i) => mesh.current?.setColorAt(i, c.set(color)));
  }, []);
  const m = useMemo(() => ({ matrix: new Matrix4(), point: new Vector3() }), []);
  useSceneFrame((t) => {
    if (!mesh.current) return;
    ROUTES.forEach(({ arc, inbound, period, offset }, i) => {
      const p = loop(t, period, offset);
      arc.getPoint(inbound ? 1 - p : p, m.point);
      mesh.current?.setMatrixAt(i, m.matrix.setPosition(m.point));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, ROUTES.length]} frustumCulled={false}>
      <sphereGeometry args={[0.027, 14, 10]} />
      <meshBasicMaterial />
    </instancedMesh>
  );
}

function Globe() {
  const globe = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const routes = useMemo(() => routeGeometry(), []);
  const facing = useMemo(() => new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), onGlobe(MUMBAI)), []);
  useSceneFrame((time) => {
    const t = time - STILL_TIME; // the reference's first frame
    const swing = TURN.deg * Math.cos((2 * Math.PI * (t - TURN.peak)) / TURN.period);
    if (globe.current) globe.current.rotation.y = ((swing - TURN.lon) * Math.PI) / 180;
    if (ring.current) ring.current.scale.setScalar(0.045 + 0.12 * loop(t, PULSE, 1));
  });
  return (
    <group ref={globe}>
      <mesh>
        <sphereGeometry args={[1, 64, 40]} />
        <meshLambertMaterial color={SEA} />
      </mesh>
      <Land />
      <mesh geometry={routes}>
        <meshBasicMaterial vertexColors />
      </mesh>
      <Beads />
      <mesh ref={ring} position={onGlobe(MUMBAI, 1.022)} quaternion={facing}>
        <ringGeometry args={[0.9, 1, 40]} />
        <meshBasicMaterial color={PALETTE.orange} />
      </mesh>
    </group>
  );
}

function Shadow() {
  const geometry = useMemo(() => shadowGeometry(), []);
  // Drawn flat towards the camera, behind the globe, at the reference's place and size.
  return (
    <group rotation={[TILT_TO_CAMERA, 0, 0]}>
      <mesh geometry={geometry} position={[0.57, -1.1, -3]} scale={[0.97, 0.265, 1]}>
        <meshBasicMaterial vertexColors transparent />
      </mesh>
    </group>
  );
}

export default function GlobeScene(props: SceneProps) {
  return (
    <Stage {...props} bounds={BOUNDS} view={VIEW} fit={FIT}>
      <Shadow />
      <Globe />
    </Stage>
  );
}
