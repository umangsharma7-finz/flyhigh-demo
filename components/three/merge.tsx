"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Matrix4,
  Mesh,
  MeshLambertMaterial,
  type Group,
  type Object3D,
  type Scene,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * <Static> bakes everything inside it into at most two meshes (shadow-casting and
 * not), coloured per vertex, so a whole diorama costs a couple of draw calls instead
 * of hundreds. It works relative to its own group, so it can also sit inside something
 * that moves (a truck, the plane): the merged mesh moves with it.
 *
 * Anything that animates must stay separate: mark its group with
 * `userData={{ dynamic: true }}` and it (and everything under it) is left as is.
 *
 * `single` puts everything in one shadow-casting mesh, which saves a draw call; worth it
 * for small moving things.
 *
 * Merged geometry is kept: a scene that opens again, or another with the same parts, reuses
 * it. That relies on the parts' own geometries being shared too (see shared() in parts.tsx).
 */

type Kind = "cast" | "plain";
type Part = { mesh: Mesh; matrix: Matrix4; kind: Kind };
type Merged = { kind: Kind; id: string; geometry: BufferGeometry };

/** Merged geometry by what went into it: every part's shape, colour and place. */
const cache = new Map<string, Merged[]>();

/** One vertex-coloured material per scene. Not one for all: that would keep closed renderers in memory. */
const materials = new WeakMap<Scene, MeshLambertMaterial>();
function bakedMaterial(scene: Scene) {
  let m = materials.get(scene);
  if (!m) {
    m = new MeshLambertMaterial({ vertexColors: true, flatShading: true });
    materials.set(scene, m);
  }
  return m;
}

const colourOf = (mesh: Mesh) => (mesh.material as MeshLambertMaterial).color;

function describe({ mesh, matrix, kind }: Part) {
  const shape = mesh.userData.baked ?? `${mesh.geometry.uuid} ${colourOf(mesh).getHex()}`;
  return `${kind} ${shape} ${matrix.elements.map((v) => Math.round(v * 1e5))}`;
}

function mergeParts(parts: Part[]) {
  const geometries = parts.map(({ mesh, matrix }) => {
    const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    g.deleteAttribute("uv");
    g.applyMatrix4(matrix);
    // A mesh baked by a <Static> further in (a parked Truck's, say) has its colours already.
    if (!mesh.userData.baked) {
      const { r, g: gr, b } = colourOf(mesh);
      const n = g.getAttribute("position").count;
      const colours = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) colours.set([r, gr, b], i * 3);
      g.setAttribute("color", new BufferAttribute(colours, 3));
    }
    return g;
  });
  return mergeGeometries(geometries);
}

function bake(root: Group, single: boolean, scene: Scene) {
  root.updateWorldMatrix(true, true);
  const toRoot = new Matrix4().copy(root.matrixWorld).invert();
  const parts: Part[] = [];

  const walk = (o: Object3D) => {
    if (o.userData.dynamic || !o.visible) return;
    if (o instanceof Mesh && o.material instanceof MeshLambertMaterial) {
      const matrix = new Matrix4().multiplyMatrices(toRoot, o.matrixWorld);
      parts.push({ mesh: o, matrix, kind: single || o.castShadow ? "cast" : "plain" });
      o.visible = false;
    }
    o.children.forEach(walk);
  };
  root.children.forEach(walk);

  const key = parts.map(describe).join("|");
  let merged = cache.get(key);
  if (!merged) {
    merged = [];
    for (const kind of ["cast", "plain"] as const) {
      const ofKind = parts.filter((p) => p.kind === kind);
      if (ofKind.length) merged.push({ kind, id: `baked${cache.size}${kind}`, geometry: mergeParts(ofKind) });
    }
    cache.set(key, merged);
  }

  const added = merged.map(({ kind, id, geometry }) => {
    // A geometry of its own over the kept data, so disposing it only touches this scene.
    const mesh = new Mesh(new BufferGeometry(), bakedMaterial(scene));
    for (const [name, data] of Object.entries(geometry.attributes)) mesh.geometry.setAttribute(name, data);
    mesh.castShadow = kind === "cast";
    mesh.receiveShadow = true;
    mesh.userData.baked = id;
    root.add(mesh);
    return mesh;
  });
  return () => {
    added.forEach((m) => {
      root.remove(m);
      m.geometry.dispose();
    });
    parts.forEach(({ mesh }) => (mesh.visible = true));
  };
}

export function Static({ single = false, children }: { single?: boolean; children: ReactNode }) {
  const root = useRef<Group>(null);
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    if (!root.current) return;
    return bake(root.current, single, scene);
  }, [single, scene]);
  return <group ref={root}>{children}</group>;
}
