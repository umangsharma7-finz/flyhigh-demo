"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  BufferAttribute,
  Matrix4,
  Mesh,
  MeshLambertMaterial,
  type BufferGeometry,
  type Group,
  type Object3D,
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
 */

function bake(root: Group, single: boolean) {
  root.updateWorldMatrix(true, true);
  const toRoot = new Matrix4().copy(root.matrixWorld).invert();
  const buckets: Record<"cast" | "plain", BufferGeometry[]> = { cast: [], plain: [] };
  const hidden: Object3D[] = [];
  const local = new Matrix4();

  const walk = (o: Object3D) => {
    if (o.userData.dynamic || !o.visible) return;
    if (o instanceof Mesh && o.material instanceof MeshLambertMaterial) {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.deleteAttribute("uv");
      g.applyMatrix4(local.multiplyMatrices(toRoot, o.matrixWorld));
      // A mesh baked by a <Static> further in (a parked Truck's, say) has its colours already.
      if (!o.userData.baked) {
        const { r, g: gr, b } = o.material.color;
        const n = g.getAttribute("position").count;
        const colours = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) colours.set([r, gr, b], i * 3);
        g.setAttribute("color", new BufferAttribute(colours, 3));
      }
      buckets[single || o.castShadow ? "cast" : "plain"].push(g);
      o.visible = false;
      hidden.push(o);
    }
    o.children.forEach(walk);
  };
  root.children.forEach(walk);

  // One material per bake, not a shared one: a shared material would keep every closed
  // scene's renderer in memory through its listeners.
  const baked = new MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const added: Mesh[] = [];
  for (const [kind, parts] of Object.entries(buckets)) {
    if (!parts.length) continue;
    const mesh = new Mesh(mergeGeometries(parts), baked);
    mesh.castShadow = kind === "cast";
    mesh.receiveShadow = true;
    mesh.userData.baked = true;
    parts.forEach((p) => p.dispose());
    root.add(mesh);
    added.push(mesh);
  }
  return () => {
    added.forEach((m) => {
      root.remove(m);
      m.geometry.dispose();
    });
    baked.dispose();
    hidden.forEach((o) => (o.visible = true));
  };
}

export function Static({ single = false, children }: { single?: boolean; children: ReactNode }) {
  const root = useRef<Group>(null);
  useLayoutEffect(() => {
    if (!root.current) return;
    return bake(root.current, single);
  }, [single]);
  return <group ref={root}>{children}</group>;
}
