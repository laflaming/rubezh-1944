import type { Battle } from "./combat";
import { worldOf, bindWorld } from "./worlds";
import { type Point, pt, dist, clear, free, path } from "./map";
import { alive, center, formation, type Squad } from "./units";
import { resetBounds } from "./cohesion";
import { connected } from "./supply";
import { rememberFord, resourceDefenders } from "./fordMemory";
import { armyOf } from "./armies";
import {
  spec,
  dangerRadius,
  rocketRange,
  rocketPower,
  penetrationSpread,
} from "./weapons";
import { armorSide } from "./armor";

export function resourceApproach(
  g: Battle,
  index: number,
  team: number,
  distance: number,
) {
  const node = g.supply!.nodes[index],
    own = g.supply!.nodes[team],
    dx = own.x - node.x,
    dz = own.z - node.z,
    length = Math.hypot(dx, dz);
  return length > 0.1
    ? pt(node.x + (dx * distance) / length, node.z + (dz * distance) / length)
    : pt(node.x, node.z);
}

// Resource sectors are far from z=0. Seek a short local withdrawal, not the
// fixed river-bank positions used by the original three-lane battlefield.
export function guardResource(
  g: Battle,
  s: Squad,
  contacts: Squad[],
  index: number,
) {
  const map = g.supply,
    world = worldOf(g.blocks),
    men = alive(s),
    node = map?.nodes[index];
  if (
    g.level !== 2 ||
    !map ||
    !world.links ||
    index < 5 ||
    index > 8 ||
    !node ||
    node.owner === s.team ||
    s.vehicle ||
    s.mg ||
    s.house != null ||
    s.carrier != null ||
    s.boarding != null ||
    men.length < 3 ||
    s.stress > 0.65 ||
    s.morale < 0.35 ||
    !connected(map, s.team, s.team)
  )
    return false;
  const c = center(s);
  if (dist(c, node) > (s.fordTask?.index === index ? 30 : 13)) return false;
  const threats = resourceDefenders(g, node, contacts, men);
  if (!threats.length) return false;
  const leader = men[0],
    shot = threats.find(
      (u) =>
        dist(leader, u.men[0]) <= rocketRange &&
        leader.cool <= 0.5 &&
        clear(leader, u.men[0], g.blocks) &&
        spec(armyOf(u), u.vehicle!.kind).armor[armorSide(u.men[0], leader)] <
          rocketPower * (penetrationSpread.min + penetrationSpread.width),
    );
  if (shot) {
    resetBounds(s);
    for (const m of men) m.route = [];
    s.goal = c;
    s.target = shot.id;
    return true;
  }
  const known = [
    ...g.squads.filter((u) => u !== s && u.team === s.team),
    ...contacts,
  ];
  const obstacles = bindWorld(
    [
      ...g.blocks,
      ...known
        .filter((u) => u.vehicle && (u.team !== s.team || u.men[0].walk < 0.1))
        .map((u) => ({
          x: u.men[0].x,
          z: u.men[0].z,
          w: 2.96,
          d: 2.96,
          hp: 100,
          kind: "vehicle",
        })),
    ],
    world.id,
  );
  const zones = g.shells
    .filter((f) => f.kind === "barrage" && f.age > 0)
    .map((f) => f.from);
  const clearOfZones = (p: Point) =>
    !zones.some((z) => dist(z, p) < dangerRadius + 1);
  const safe = (p: Point) =>
    clearOfZones(p) &&
    threats.every(
      (u) =>
        dist(p, u.men[0]) > spec(armyOf(u), u.vehicle!.kind).range + 1 ||
        !clear(p, u.men[0], g.blocks),
    );
  const hub = map.nodes[s.team],
    heading = Math.atan2(hub.x - c.x, hub.z - c.z);
  const candidates = [c];
  for (const offset of [0, -0.6, 0.6, -1.2, 1.2])
    for (const length of [6, 10, 14, 18])
      candidates.push(
        pt(
          c.x + Math.sin(heading + offset) * length,
          c.z + Math.cos(heading + offset) * length,
        ),
      );
  const ranked = candidates
    .filter((p) => free(p, obstacles, 1.7) && safe(p))
    .sort((a, b) => dist(c, a) - dist(c, b));
  for (const p of ranked.slice(0, 2)) {
    const reserved = known
      .filter((u) => !u.vehicle)
      .flatMap(alive)
      .map((m) => ({ ...pt(m.x, m.z), clearance: 0.9 }));
    const slots = formation(s, p, g.blocks, reserved);
    const routes: { m: typeof leader; route: Point[] }[] = [];
    for (const { m, dest } of slots) {
      if (!safe(dest) || !free(dest, obstacles)) break;
      const route = path(m, dest, obstacles, 0.32, 28),
        end = route.at(-1) ?? m;
      if (dist(end, dest) > 0.75 || !safe(end)) break;
      let previous: Point = m,
        valid = true;
      for (const q of route) {
        const steps = Math.max(1, Math.ceil(dist(previous, q) * 2));
        for (let i = 1; i <= steps; i++) {
          const a = pt(
            previous.x + ((q.x - previous.x) * i) / steps,
            previous.z + ((q.z - previous.z) * i) / steps,
          );
          if (
            !free(a, obstacles) ||
            !clearOfZones(a) ||
            threats.some(
              (u) =>
                clear(a, u.men[0], g.blocks) &&
                dist(a, u.men[0]) < dist(m, u.men[0]) - 1.5,
            )
          ) {
            valid = false;
            break;
          }
        }
        if (!valid) break;
        previous = q;
      }
      if (!valid) break;
      routes.push({ m, route });
    }
    if (routes.length !== men.length) continue;
    resetBounds(s);
    s.goal = pt(p.x, p.z);
    s.target = -1;
    for (const { m, route } of routes) m.route = route;
    s.regroupUntil = g.time + 5;
    if (s.fordTask?.index !== index)
      s.fordTask = { index: index as 5 | 6 | 7 | 8, until: g.time + 22 };
    rememberFord(g, s, contacts);
    return true;
  }
  return false;
}
