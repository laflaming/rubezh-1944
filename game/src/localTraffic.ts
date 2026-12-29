import { type Point, type Block, pt, dist, free } from "./map";
import { inheritWorld } from "./worlds";
import { hullRadius } from "./weapons";
import { vehicleObstacles, vehiclePath } from "./mobility";
import type { Squad } from "./units";

export type TrafficFrame = { origin: Point; forward: Point };
export function trafficPoint(p: Point, frame?: TrafficFrame): Point {
  if (!frame) return p;
  const x = p.x - frame.origin.x,
    z = p.z - frame.origin.z;
  return pt(
    x * frame.forward.z - z * frame.forward.x,
    x * frame.forward.x + z * frame.forward.z,
  );
}
function worldPoint(p: Point, frame: TrafficFrame): Point {
  return pt(
    frame.origin.x + p.x * frame.forward.z + p.z * frame.forward.x,
    frame.origin.z - p.x * frame.forward.x + p.z * frame.forward.z,
  );
}
function direction(s: Squad) {
  const m = s.men[0],
    p = m.route.find((p) => dist(m, p) > 1) ?? m.route.at(-1);
  if (!p) return;
  const length = dist(m, p);
  return length > 0.1
    ? pt((p.x - m.x) / length, (p.z - m.z) / length)
    : undefined;
}
// Only cooperating, nearby moving allies participate. No enemy intent or
// global path information is read. At most ten short bay searches are made.
export function localTraffic(s: Squad, squads: Squad[], blocks: Block[]) {
  const m = s.men[0],
    heading = direction(s),
    v = s.vehicle!;
  if (!heading) return false;
  const other = squads.find((u) => {
    if (
      u === s ||
      u.team !== s.team ||
      !u.vehicle ||
      u.vehicle.traffic ||
      u.vehicle.repair ||
      (u.vehicle.trafficDelay ?? 0) > 0 ||
      u.men[0].hp <= 0
    )
      return false;
    const q = u.men[0],
      forward = direction(u),
      gap = dist(m, q),
      radius = hullRadius(v.kind) + hullRadius(u.vehicle.kind);
    return (
      !!forward &&
      gap < radius + 3 &&
      gap > 0.1 &&
      heading.x * forward.x + heading.z * forward.z < -0.85 &&
      ((q.x - m.x) * heading.x + (q.z - m.z) * heading.z) / gap > 0.85 &&
      Math.abs((q.x - m.x) * heading.z - (q.z - m.z) * heading.x) <
        Math.min(hullRadius(v.kind), hullRadius(u.vehicle.kind)) &&
      (s.goal.x - q.x) * heading.x + (s.goal.z - q.z) * heading.z > 1
    );
  });
  if (!other) return false;
  const back = s.id > other.id ? s : other,
    front = back === s ? other : s,
    b = back.men[0],
    f = front.men[0],
    radius = hullRadius(back.vehicle!.kind),
    length = dist(b, f);
  const frame: TrafficFrame = {
    origin: pt((b.x + f.x) / 2, (b.z + f.z) / 2),
    forward: pt((b.x - f.x) / length, (b.z - f.z) / length),
  };
  const neighbours = squads.filter(
    (u) => u !== back && u !== front && u.team === s.team && u.vehicle,
  );
  const routeBlocks = inheritWorld(blocks, [
    ...blocks,
    ...neighbours.map((u) => ({
      x: u.men[0].x,
      z: u.men[0].z,
      w: 2 * (hullRadius(u.vehicle!.kind) + 0.24),
      d: 2 * (hullRadius(u.vehicle!.kind) + 0.24),
      kind: "hull",
      hp: 1,
    })),
  ]);
  const offset = Math.ceil(radius + hullRadius(front.vehicle!.kind) + 0.7);
  let chosen: Point | undefined,
    route: Point[] = [],
    cost = Infinity;
  const available = (bay: Point) =>
    free(bay, vehicleObstacles(blocks, back.vehicle!.kind), radius) &&
    !squads.some(
      (u) =>
        u.team === s.team &&
        !u.vehicle &&
        u.carrier == null &&
        u.men.some((m) => m.hp > 0 && dist(m, bay) < radius + 0.5),
    ) &&
    !neighbours.some(
      (u) =>
        dist(bay, u.men[0]) < radius + hullRadius(u.vehicle!.kind) + 0.3 ||
        (u.vehicle!.traffic &&
          dist(bay, u.vehicle!.traffic.bay) <
            radius + hullRadius(u.vehicle!.kind) + 0.3),
    );
  for (const side of [-1, 1])
    for (const depth of [4, 8, 12, 16, 20]) {
      const bay = worldPoint(pt(side * offset, depth), frame);
      if (!available(bay)) continue;
      const candidate = vehiclePath(
        b,
        bay,
        routeBlocks,
        back.vehicle!.kind,
        radius,
        28,
      );
      const end = candidate.at(-1);
      if (
        !end ||
        !available(end) ||
        dist(end, bay) > 0.5 ||
        candidate.some((p) => trafficPoint(p, frame).z < -0.1)
      )
        continue;
      const score = candidate.length + dist(b, bay);
      if (score < cost) {
        chosen = { ...end };
        route = candidate;
        cost = score;
      }
    }
  if (!chosen) {
    back.vehicle!.trafficDelay = 1;
    return false;
  }
  back.vehicle!.traffic = {
    other: front.id,
    lane: 0,
    goal: { ...back.goal },
    bay: chosen,
    sign: 1,
    reverse: back.vehicle!.reverse,
    phase: "back",
    elapsed: 0,
    frame,
  };
  b.route = route;
  const first = route[0] ?? chosen;
  back.vehicle!.reverse =
    (first.x - b.x) * Math.sin(b.angle) + (first.z - b.z) * Math.cos(b.angle) <
    0;
  return s === front;
}
