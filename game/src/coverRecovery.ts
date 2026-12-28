import type { Battle } from "./combat";
import { armyOf } from "./armies";
import { wrap } from "./armor";
import { alive, order, type Squad } from "./units";
import { pt, dist, free, clear, type Point } from "./map";
import { vehicleObstacles, vehiclePath } from "./mobility";
import { basesOf, connected, supplied, costs } from "./supply";
import { spec, hullRadius, rocketRange, dangerRadius } from "./weapons";

// Only a completed covered withdrawal can start this short supply journey.
export function recoverCoveredArmor(g: Battle, s: Squad, contacts: Squad[]) {
  const v = s.vehicle,
    m = alive(s)[0],
    plan = v?.coverMove,
    map = g.supply;
  if (!v || !plan) return false;
  const needs =
    m && (m.hp < 64 || (m.hp < 100 && (v.engine || v.tracks || v.gun)));
  if (
    g.level !== 2 ||
    v.kind !== "armor" ||
    !map ||
    !needs ||
    v.repair ||
    map.teams[s.team].fuel < costs.repair.fuel
  ) {
    if (plan.service) v.coverMove = undefined;
    return false;
  }
  if (supplied(map, s.team, m)) {
    if (plan.service) v.coverMove = undefined;
    return false; // The normal paid repair request owns arrival and completion.
  }
  const r = hullRadius(v.kind),
    blocks = vehicleObstacles(g.blocks, v.kind);
  const known = [
    ...g.squads.filter((u) => u !== s && u.team === s.team),
    ...contacts,
  ];
  const safe = (p: Point) => {
    if (
      !free(p, blocks, r) ||
      g.shells.some(
        (f) =>
          f.kind === "barrage" &&
          f.age > 0 &&
          dist(p, f.from) < dangerRadius + 1,
      )
    )
      return false;
    if (
      known.some(
        (u) =>
          u.vehicle && dist(p, u.men[0]) < r + hullRadius(u.vehicle.kind) + 0.3,
      )
    )
      return false;
    const edge = [
      p,
      pt(p.x + r + 0.4, p.z),
      pt(p.x - r - 0.4, p.z),
      pt(p.x, p.z + r + 0.4),
      pt(p.x, p.z - r - 0.4),
    ];
    return !contacts.some((u) => {
      const gun = u.vehicle && spec(armyOf(u), u.vehicle.kind);
      if (gun && gun.penetration <= 0) return false;
      return alive(u).some(
        (n) =>
          dist(p, n) < (gun ? gun.range + 2 : rocketRange + 1.5) &&
          edge.some((q) => clear(q, n, g.blocks)),
      );
    });
  };
  const routeSafe = (route: Point[]) => {
    let previous: Point = m;
    let distance = 0;
    if (!safe(previous)) return false;
    for (const p of route) {
      distance += dist(previous, p);
      if (distance > 40) return false;
      const count = Math.ceil(dist(previous, p) * 2);
      for (let i = 1; i <= count; i++)
        if (
          !safe(
            pt(
              previous.x + ((p.x - previous.x) * i) / count,
              previous.z + ((p.z - previous.z) * i) / count,
            ),
          )
        )
          return false;
      previous = p;
    }
    return true;
  };
  const endpoint = (p: Point) =>
    safe(p) &&
    !known.some(
      (u) => !u.vehicle && alive(u).some((n) => dist(p, n) < r + 0.5),
    );
  if (plan.service) {
    if (
      plan.until > g.time &&
      dist(s.goal, plan.point) < 1.3 &&
      supplied(map, s.team, plan.point) &&
      endpoint(plan.point) &&
      routeSafe(m.route) &&
      (m.route.length || v.traffic || dist(m, plan.point) < 1.5)
    ) {
      s.target = -1;
      return true;
    }
    v.coverMove = undefined;
    return false;
  }
  if (
    plan.until <= g.time ||
    dist(m, plan.point) > 1.5 ||
    dist(s.goal, plan.point) > 1.3 ||
    (plan.serviceAfter ?? 0) > g.time
  )
    return false;
  plan.serviceAfter = g.time + 5;
  const sites = [
    basesOf(map)[s.team],
    ...map.nodes.filter((_, i) => connected(map, s.team, i)),
  ];
  const candidates = sites
    .flatMap((c) =>
      [
        [0, 0],
        [3, 0],
        [-3, 0],
        [0, 3],
        [0, -3],
        [2, 2],
        [-2, 2],
        [2, -2],
        [-2, -2],
      ].map(([x, z]) => pt(c.x + x, c.z + z)),
    )
    .filter((p) => dist(m, p) <= 40 && supplied(map, s.team, p) && endpoint(p))
    .sort((a, b) => dist(m, a) - dist(m, b));
  const cfg = spec(armyOf(s), v.kind);
  for (const p of candidates.slice(0, 4)) {
    const route = vehiclePath(m, p, g.blocks, v.kind, r, 40);
    if (!route.length || dist(route.at(-1)!, p) > 0.1 || !routeSafe(route))
      continue;
    const reverse =
      Math.cos(Math.atan2(route[0].x - m.x, route[0].z - m.z) - m.angle) < -0.5;
    let length = 0,
      turns = 0,
      heading = m.angle,
      previous: Point = m;
    for (const q of route) {
      length += dist(previous, q);
      const angle =
        Math.atan2(q.x - previous.x, q.z - previous.z) +
        (reverse ? Math.PI : 0);
      turns +=
        Math.abs(wrap(angle - heading)) / (cfg.turn * (v.tracks ? 0.42 : 1));
      heading = angle;
      previous = q;
    }
    const duration = Math.max(
      8,
      6 +
        length /
          (cfg.speed *
            (v.engine ? 0.43 : 1) *
            (v.tracks ? 0.52 : 1) *
            (reverse ? 0.53 : 1)) +
        turns,
    );
    if (length > 40 || duration > 40) continue;
    order(s, p, g.blocks);
    v.reverse = reverse;
    v.coverMove = {
      ...plan,
      point: { ...s.goal },
      until: g.time + duration,
      service: true,
    };
    return true;
  }
  return false;
}
