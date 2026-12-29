import { driveCorridor } from "./vehicleSteering";
import { type Block, type Point, path, slot, dist, pt } from "./map";
import { inheritWorld } from "./worlds";
import { type Chassis, mobility, maxCrushTreeSize } from "./weapons";

export function canCrush(kind: Chassis = "armor", b: Block) {
  const strength = mobility[kind];
  return (
    (b.kind === "fence" && strength >= 1) ||
    (b.kind === "tree" &&
      strength >= 2 &&
      Math.max(b.w, b.d) <= maxCrushTreeSize)
  );
}
const filters = new WeakMap<
  Block[],
  { length: number; types: Map<Chassis, Block[]> }
>();
export function vehicleObstacles(blocks: Block[], kind: Chassis = "armor") {
  let cache = filters.get(blocks);
  if (!cache || cache.length !== blocks.length) {
    cache = { length: blocks.length, types: new Map() };
    filters.set(blocks, cache);
  }
  let filtered = cache.types.get(kind);
  if (!filtered) {
    filtered = inheritWorld(
      blocks,
      blocks.filter((b) => !canCrush(kind, b)),
    );
    cache.types.set(kind, filtered);
  }
  return filtered;
}
export function vehiclePath(
  from: Point,
  to: Point,
  blocks: Block[],
  kind: Chassis | undefined,
  radius: number,
  maxCost = Infinity,
) {
  const obstacles = vehicleObstacles(blocks, kind);
  const route = path(from, to, obstacles, radius, maxCost);
  const entry = slot(from, obstacles, [], radius);
  // The infantry planner may omit a grid entry closer than 0.42 m. A hull
  // near a corner still needs that entry before it can follow the next edge.
  if (
    dist(from, entry) > 0.19 &&
    (!route.length || dist(route[0], entry) > 0.001) &&
    dist(from, entry) <= maxCost
  )
    route.unshift(entry);
  if (
    route.length &&
    !driveCorridor(from, route[0], obstacles, radius - 0.12)
  ) {
    const first = route[0];
    const corners = [pt(from.x, first.z), pt(first.x, from.z)];
    const join = corners.find(
      (p) =>
        dist(from, p) > 0.001 &&
        driveCorridor(from, p, obstacles, radius - 0.12) &&
        driveCorridor(p, first, obstacles, radius - 0.12),
    );
    if (join) route.unshift(join);
  }
  if (maxCost !== Infinity) {
    let previous = from,
      length = 0;
    for (const p of route) {
      length += dist(previous, p);
      previous = p;
    }
    if (length > maxCost + 1e-8) return [];
  }
  return route;
}
