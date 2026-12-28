import { hullRadius } from "./weapons";
import { worldOf } from "./worlds";
import { cover } from "./combat";
import { formation, order, alive, center, type Squad } from "./units";
import {
  dist,
  inside,
  pt,
  type Point,
  type Block,
  type Reservation,
} from "./map";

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
// Reconstruct from live orders so stopping, losses and loading cannot leave stale slots.
export function reservations(selected: Squad[], army: Squad[]): Reservation[] {
  const result: Reservation[] = [];
  for (const s of army) {
    if (
      s.team !== selected[0]?.team ||
      selected.includes(s) ||
      s.inside ||
      s.carrier != null
    )
      continue;
    if (s.vehicle) {
      const m = s.men[0],
        p = m.hp > 0 ? (m.route.at(-1) ?? m) : m;
      const clearance = Math.max(2, hullRadius(s.vehicle.kind) + 0.5);
      result.push({ ...pt(p.x, p.z), clearance });
      if (p !== m) result.push({ ...pt(m.x, m.z), clearance });
    } else
      for (const m of alive(s)) {
        const p = m.route.at(-1) ?? m;
        result.push({ ...pt(p.x, p.z), clearance: p === m ? 0.82 : 0.95 });
      }
  }
  return result;
}
export function placement(
  units: Squad | Squad[],
  target: Point,
  blocks: Block[],
  enemies: Point[],
  army: Squad[] = [],
) {
  const squads = Array.isArray(units) ? units : [units];
  if (
    !canPlace(squads) ||
    Math.max(Math.abs(target.x), Math.abs(target.z)) > worldOf(blocks).bound ||
    blocks.some((b) => b.hp > 0 && b.kind === "house" && inside(target, b))
  )
    return;
  const reserved = reservations(squads, army);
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
  return Math.abs(z) <= worldOf(blocks).bound
    ? pt(target.x, z)
    : pt(target.x, target.z - sign * depth * index);
}
export function moveGroup(
  squads: Squad[],
  target: Point,
  blocks: Block[],
  army: Squad[] = [],
) {
  const reserved = reservations(squads, army);
  squads.forEach((s, i) =>
    order(s, anchor(s, target, i, blocks), blocks, s.byRush, reserved),
  );
}
