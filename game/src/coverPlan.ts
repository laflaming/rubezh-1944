import { cover } from "./combat";
import { formation, order, alive, center, type Squad } from "./units";
import { dist, inside, pt, type Point, type Block } from "./map";

export function protectionAt(
  p: Point,
  team: number,
  enemies: Point[],
  blocks: Block[],
) {
  const threat = enemies.length
    ? enemies.reduce((a, b) => (dist(a, p) <= dist(b, p) ? a : b))
    : pt(p.x, p.z + (team ? 5 : -5));
  return cover(p, threat, blocks);
}
export function placement(
  units: Squad | Squad[],
  target: Point,
  blocks: Block[],
  enemies: Point[],
) {
  const squads = Array.isArray(units) ? units : [units];
  if (
    !canPlace(squads) ||
    Math.max(Math.abs(target.x), Math.abs(target.z)) > 35 ||
    blocks.some((b) => b.hp > 0 && b.kind === "house" && inside(target, b))
  )
    return;
  const reserved: Point[] = [];
  return squads.flatMap((s, i) =>
    formation(s, anchor(s, target, i, blocks), blocks, reserved).map(
      ({ dest }) => ({
        squad: s.id,
        dest,
        quality: protectionAt(dest, s.team, enemies, blocks),
      }),
    ),
  );
}

export function canPlace(squads: Squad[]) {
  return (
    squads.length > 0 &&
    squads.every(
      (s) =>
        !s.vehicle &&
        s.house == null &&
        s.carrier == null &&
        s.boarding == null &&
        alive(s).length > 0,
    )
  );
}
function anchor(s: Squad, target: Point, index: number, blocks: Block[]) {
  if (
    index === 0 ||
    blocks.some((b) => b.kind === "wall" && b.hp > 0 && dist(b, target) < 3.8)
  )
    return target;
  // Keep successive squads on the approach side of a narrow crossing.
  const approach = center(s).z - target.z;
  const sign = Math.abs(approach) > 1 ? Math.sign(approach) : s.team ? -1 : 1;
  const depth = Math.abs(target.z) < 3 ? 3 : 2;
  const z = target.z + sign * depth * index;
  return Math.abs(z) <= 35
    ? pt(target.x, z)
    : pt(target.x, target.z - sign * depth * index);
}
export function moveGroup(squads: Squad[], target: Point, blocks: Block[]) {
  const reserved: Point[] = [];
  squads.forEach((s, i) =>
    order(s, anchor(s, target, i, blocks), blocks, s.byRush, reserved),
  );
}
