import { dist, pt, nearby, type Block, type Point } from "./map";
import { worldOf } from "./worlds";

// Open rectangle intersection: touching a footprint's boundary is allowed,
// crossing even a tiny corner is not. Sampling misses those short crossings.
function interval(
  a: number,
  b: number,
  low: number,
  high: number,
): [number, number] {
  const d = b - a;
  if (Math.abs(d) < 1e-12)
    return a > low && a < high ? [-Infinity, Infinity] : [1, 0];
  const u = (low - a) / d,
    v = (high - a) / d;
  return [Math.min(u, v), Math.max(u, v)];
}
export function driveCorridor(
  from: Point,
  to: Point,
  blocks: Block[],
  radius: number,
  occupied: (from: Point, to: Point) => boolean = () => false,
) {
  const world = worldOf(blocks);
  if (Math.max(Math.abs(to.x), Math.abs(to.z)) > world.bound) return false;
  if (world.river) {
    const [enter, leave] = interval(from.z, to.z, -2.7 - radius, 2.7 + radius);
    const a = Math.max(0, enter),
      b = Math.min(1, leave);
    if (b > a + 1e-10) {
      const x = from.x + (to.x - from.x) * a,
        y = from.x + (to.x - from.x) * b;
      if (
        !world.crossings.some((cx) => {
          const width = (world.bridges.includes(cx) ? 3.4 : 3) - radius;
          return Math.abs(x - cx) <= width && Math.abs(y - cx) <= width;
        })
      )
        return false;
    }
  }
  const minX = Math.min(from.x, to.x),
    maxX = Math.max(from.x, to.x),
    minZ = Math.min(from.z, to.z),
    maxZ = Math.max(from.z, to.z);
  const candidates = nearby(
    pt((from.x + to.x) / 2, (from.z + to.z) / 2),
    blocks,
    radius + dist(from, to) / 2,
  );
  for (const block of candidates) {
    if (
      block.hp <= 0 ||
      maxX <= block.x - block.w / 2 - radius ||
      minX >= block.x + block.w / 2 + radius ||
      maxZ <= block.z - block.d / 2 - radius ||
      minZ >= block.z + block.d / 2 + radius
    )
      continue;
    const [x0, x1] = interval(
      from.x,
      to.x,
      block.x - block.w / 2 - radius,
      block.x + block.w / 2 + radius,
    );
    const [z0, z1] = interval(
      from.z,
      to.z,
      block.z - block.d / 2 - radius,
      block.z + block.d / 2 + radius,
    );
    if (Math.min(1, x1, z1) > Math.max(0, x0, z0) + 1e-10) return false;
  }
  return !occupied(from, to);
}
export function advanceDriveRoute(
  from: Point,
  route: Point[],
  speed: number,
  blocks: Block[],
  radius: number,
  occupied: (from: Point, to: Point) => boolean = () => false,
) {
  while (
    route.length &&
    dist(from, route[0]) < 0.19 &&
    (!route[1] || driveCorridor(from, route[1], blocks, radius))
  )
    route.shift();
  const look = Math.min(5, 2.2 + Math.abs(speed) * 0.45);
  let last = 0;
  for (let i = 1; i < Math.min(route.length, 7); i++) {
    if (dist(from, route[i]) > look) break;
    last = i;
  }
  for (let i = last; i > 0; i--) {
    if (driveCorridor(from, route[i], blocks, radius, occupied)) {
      route.splice(0, i);
      break;
    }
  }
  return route[0];
}
// Limit the turning radius as well as braking distance; an intermediate node
// must not be passed at full speed and then pursued behind the vehicle.
export function driveSpeed(
  limit: number,
  turn: number,
  delta: number,
  distance: number,
  stoppingDistance = distance,
) {
  const angle = Math.abs(delta);
  if (angle >= 1.4) return 0;
  return Math.min(
    limit * Math.cos(angle) ** 2,
    Math.sqrt(8 * Math.max(0, stoppingDistance - 0.02)),
    (turn * distance) / (2 * Math.max(0.05, Math.sin(angle))),
  );
}

export function straightDriveDistance(from: Point, route: Point[]) {
  if (!route.length) return 0;
  let previous = from,
    distance = 0;
  const dx = route[0].x - from.x,
    dz = route[0].z - from.z;
  const length = Math.hypot(dx, dz);
  for (const q of route) {
    const x = q.x - previous.x,
      z = q.z - previous.z,
      step = Math.hypot(x, z);
    if (
      distance &&
      (x * dx + z * dz <= 0 || Math.abs(x * dz - z * dx) > 0.06 * step * length)
    )
      break;
    distance += step;
    previous = q;
  }
  return distance;
}

export function distanceToDriveSegment(p: Point, from: Point, to: Point) {
  const x = to.x - from.x,
    z = to.z - from.z;
  const t = Math.max(
    0,
    Math.min(
      1,
      ((p.x - from.x) * x + (p.z - from.z) * z) / (x * x + z * z || 1),
    ),
  );
  return Math.hypot(p.x - from.x - x * t, p.z - from.z - z * t);
}
