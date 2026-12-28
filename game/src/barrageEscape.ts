import type { Battle } from "./combat";
import { reservations } from "./coverPlan";
import { vehicleObstacles } from "./mobility";
import { alive, center, order, type Squad } from "./units";
import { dangerRadius, hullRadius } from "./weapons";
import { pt, dist, free, occupied, path, type Point } from "./map";

export function warnedZones(g: Battle) {
  const zones = new Map<string, Point>();
  for (const f of g.shells)
    if (f.kind === "barrage" && f.age > 0)
      zones.set(`${f.from.x}/${f.from.z}`, f.from);
  return [...zones.values()];
}

// Only announced areas are used; scattered impact points remain unknown.
export function escapeBarrage(g: Battle, s: Squad, zones: Point[]) {
  const c = center(s),
    // Leave room for the rear-ramp disembarkation, not just the carrier hull.
    distanceToSafety = dangerRadius + (s.vehicle?.passenger != null ? 6.5 : 0),
    nearest = zones.reduce<Point | undefined>(
      (a, b) => (!a || dist(c, b) < dist(c, a) ? b : a),
      undefined,
    );
  if (!g.level || !nearest || dist(c, nearest) >= distanceToSafety)
    return false;
  const safe = (p: Point) => zones.every((z) => dist(p, z) > distanceToSafety),
    radius = s.vehicle ? hullRadius(s.vehicle.kind) : 0.32,
    blocks = s.vehicle ? vehicleObstacles(g.blocks, s.vehicle.kind) : g.blocks;
  if (
    !s.vehicle?.repair &&
    alive(s).every((m) => {
      const end = m.route.at(-1) ?? m;
      return safe(end) && free(end, blocks, radius);
    })
  )
    return true;
  const reserved = reservations([s], g.squads),
    clearance = reserved.map((p) => ({
      ...p,
      clearance: (p.clearance ?? 0.95) + (s.vehicle ? radius : 0),
    })),
    angle = Math.atan2(c.x - nearest.x, c.z - nearest.z),
    candidates: Point[] = [];
  for (const distance of s.vehicle?.passenger != null
    ? [16, 19, 22]
    : [9, 12, 15])
    for (let i = 0; i < 16; i++) {
      const a = angle + (i * Math.PI) / 8,
        p = pt(
          Math.round(nearest.x + distance * Math.sin(a)),
          Math.round(nearest.z + distance * Math.cos(a)),
        );
      if (safe(p) && free(p, blocks, radius) && !occupied(p, clearance))
        candidates.push(p);
    }
  candidates.sort((a, b) => dist(c, a) - dist(c, b));
  // Bound full path searches at each AI decision, even in a blocked village.
  for (const p of candidates.slice(0, 8)) {
    const route = path(c, p, blocks, radius);
    if (!route.length || dist(route.at(-1)!, p) > 0.01) continue;
    order(s, p, g.blocks, false, [
      ...reserved,
      ...zones.map((z) => ({ ...z, clearance: dangerRadius + 0.25 })),
    ]);
    return true;
  }
  // Do not continue into the barrage or unload passengers when no exit fits.
  if (s.vehicle) {
    order(s, c, g.blocks);
    s.men[0].route = [];
  }
  return true;
}
