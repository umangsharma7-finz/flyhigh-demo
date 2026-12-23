/*
 * A rounded-rectangle track on the ground for lorries and tugs: to the right along the
 * front, up the right side, back along the rear and down the left side.
 */

export type CircuitShape = { left: number; right: number; front: number; rear: number; corner: number };

export function circuit({ left, right, front, rear, corner }: CircuitShape) {
  const legs = [right - left - 2 * corner, front - rear - 2 * corner];
  const bend = (Math.PI / 2) * corner;
  const length = 2 * (legs[0] + legs[1] + 2 * bend);

  /** Turning left from (x, z): `angle` radians into the bend. */
  function turn(x: number, z: number, heading: number, angle: number) {
    const [cx, cz] = [x - Math.sin(heading) * corner, z - Math.cos(heading) * corner];
    const h = heading + angle;
    return { x: cx + Math.sin(h) * corner, z: cz + Math.cos(h) * corner, heading: h };
  }

  /** Place and heading `distance` along the track, from the start of the front straight. */
  function at(distance: number) {
    let d = ((distance % length) + length) % length;
    let x = left + corner;
    let z = front;
    for (let side = 0; ; side++) {
      const heading = (side * Math.PI) / 2; // 0 is +x, a quarter turn is -z
      const leg = legs[side % 2];
      const [dx, dz] = [Math.cos(heading), -Math.sin(heading)];
      if (d <= leg) return { x: x + dx * d, z: z + dz * d, heading };
      d -= leg;
      const start = { x: x + dx * leg, z: z + dz * leg };
      if (d <= bend || side === 3) return turn(start.x, start.z, heading, Math.min(d, bend) / corner);
      d -= bend;
      ({ x, z } = turn(start.x, start.z, heading, Math.PI / 2));
    }
  }

  return { length, at };
}
