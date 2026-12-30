import { reservations } from "./coverPlan";
import { worldOf } from "./worlds";
import { type Squad, order, alive, center } from "./units";
import { vehicleObstacles } from "./mobility";
import { hullRadius } from "./weapons";
import { type Point, type Block, pt, slot, free, occupied } from "./map";

// Rebuilt for each player order: stop, losses and loading leave no cached slots.
export function moveMixed(
  squads: Squad[],
  target: Point,
  blocks: Block[],
  army: Squad[] = [],
  retreat = false,
) {
  const reserved = reservations(squads, army);
  // Infantry leads; vehicles halt behind it instead of driving through its
  // final formation. Selection order must not reverse this marching column.
  const infantry = squads.filter((s) => !s.vehicle),
    vehicles = squads.filter((s) => s.vehicle),
    column = [...infantry, ...vehicles],
    approach = column.length ? center(column[0]).z - target.z : 0,
    sign = retreat
      ? squads[0]?.team
        ? 1
        : -1
      : Math.abs(approach) > 1
        ? Math.sign(approach)
        : squads[0]?.team
          ? -1
          : 1;
  let blocked = 0;
  for (const [i, s] of column.entries()) {
    if (!alive(s).length) continue;
    const depth = s.vehicle
        ? (infantry.length ? (infantry.length - 1) * 3 + 5 : 0) +
          (i - infantry.length) * 4.5
        : i * 3,
      z = target.z + sign * depth,
      p = pt(
        target.x,
        Math.abs(z) <= worldOf(blocks).bound ? z : target.z - sign * depth,
      );
    if (!s.vehicle) {
      order(s, p, blocks, !retreat && s.byRush, reserved);
      if (retreat) s.forceMarch = true;
      continue;
    }
    const radius = hullRadius(s.vehicle.kind),
      obstacles = vehicleObstacles(blocks, s.vehicle.kind),
      clearance = Math.max(2, radius + 0.5),
      expanded = reserved.map((r) => ({
        ...r,
        clearance: (r.clearance ?? 0.95) + radius,
      })),
      dest = slot(p, obstacles, expanded, radius, center(s));
    if (free(dest, obstacles, radius) && !occupied(dest, expanded)) {
      order(s, dest, blocks);
      if (retreat) s.forceMarch = true;
      reserved.push({ ...dest, clearance });
    } else {
      // Keep the previous order when the bounded search cannot find parking.
      blocked++;
      const m = s.men[0];
      reserved.push({ ...pt(m.x, m.z), clearance });
      const end = m.route.at(-1);
      if (end) reserved.push({ ...end, clearance });
    }
  }
  return blocked;
}
