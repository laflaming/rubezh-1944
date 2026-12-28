import { type Block, type Point, path } from "./map";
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
  return path(from, to, vehicleObstacles(blocks, kind), radius, maxCost);
}
