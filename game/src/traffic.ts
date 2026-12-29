import { localTraffic, trafficPoint, type TrafficFrame } from "./localTraffic";
import { type Point, type Block, pt, dist, free } from "./map";
import { inheritWorld, worldOf } from "./worlds";
import { hullRadius } from "./weapons";
import { vehicleObstacles, vehiclePath } from "./mobility";
import type { Squad } from "./units";

export type YieldState = {
  frame?: TrafficFrame;
  other: number;
  lane: number;
  goal: Point;
  bay: Point;
  sign: number;
  reverse: boolean;
  phase: "back" | "wait";
  elapsed: number;
  retry?: number;
};
export function cancelYield(s: Squad) {
  const v = s.vehicle;
  if (v) {
    v.trafficDelay = 0;
    v.recovery = undefined;
  }
  if (v?.traffic) {
    v.reverse = v.traffic.reverse;
    v.traffic = undefined;
  }
}
function detour(s: Squad, blocks: Block[], squads: Squad[]) {
  return inheritWorld(blocks, [
    ...blocks,
    ...squads
      .filter((u) => u !== s && u.team === s.team && u.vehicle)
      .map((u) => {
        const m = u.men[0],
          r = hullRadius(u.vehicle!.kind);
        return { x: m.x, z: m.z, w: r * 2, d: r * 2, kind: "hull", hp: 1 };
      }),
  ]);
}
function resume(s: Squad, blocks: Block[], route?: Point[]) {
  cancelYield(s);
  s.vehicle!.recovery = { ...s.goal };
  s.men[0].route =
    route ??
    vehiclePath(
      s.men[0],
      s.goal,
      blocks,
      s.vehicle!.kind,
      hullRadius(s.vehicle!.kind),
    );
}
function begin(
  s: Squad,
  other: Squad,
  blocks: Block[],
  lane: number,
  squads: Squad[],
) {
  const v = s.vehicle!,
    m = s.men[0],
    radius = hullRadius(v.kind);
  const sign = m.z >= 0 ? 1 : -1;
  const offset = Math.ceil(radius + hullRadius(other.vehicle!.kind) + 0.7);
  const neighbours = squads.filter(
    (u) => u !== s && u !== other && u.team === s.team && u.vehicle,
  );
  const routeBlocks = inheritWorld(blocks, [
    ...blocks,
    ...neighbours.map((u) => ({
      x: u.men[0].x,
      z: u.men[0].z,
      w: 2 * hullRadius(u.vehicle!.kind),
      d: 2 * hullRadius(u.vehicle!.kind),
      kind: "hull",
      hp: 1,
    })),
  ]);
  const taken = (point: Point) =>
    neighbours.some((u) => {
      const space = radius + hullRadius(u.vehicle!.kind) + 0.3;
      return (
        dist(point, u.men[0]) < space ||
        (u.vehicle!.traffic && dist(point, u.vehicle!.traffic.bay) < space)
      );
    });
  let chosen: Point | undefined,
    route: Point[] = [],
    cost = Infinity;
  for (const side of [-1, 1])
    for (const depth of [5, 7, 9, 11]) {
      const bay = pt(lane + side * offset, sign * depth);
      if (taken(bay) || !free(bay, vehicleObstacles(blocks, v.kind), radius))
        continue;
      const candidate = vehiclePath(m, bay, routeBlocks, v.kind, radius);
      if (dist(candidate.at(-1) ?? m, bay) > 0.5) continue;
      if (candidate.some((p) => p.z * sign < 0)) continue;
      const score = candidate.length + dist(m, bay);
      if (score < cost) {
        cost = score;
        chosen = bay;
        route = candidate;
      }
    }
  if (!chosen) return false;
  v.traffic = {
    other: other.id,
    lane,
    goal: { ...s.goal },
    bay: chosen,
    sign,
    reverse: v.reverse,
    phase: "back",
    elapsed: 0,
  };
  m.route = route;
  const first = route[0] ?? chosen;
  v.reverse =
    (first.x - m.x) * Math.sin(m.angle) + (first.z - m.z) * Math.cos(m.angle) <
    0;
  return true;
}
// Local cooperation uses only a nearby moving ally. The original order remains the goal.
export function traffic(
  s: Squad,
  squads: Squad[],
  blocks: Block[],
  dt: number,
) {
  const v = s.vehicle!,
    m = s.men[0],
    radius = hullRadius(v.kind);
  v.trafficDelay = Math.max(0, (v.trafficDelay ?? 0) - dt);
  if (v.recovery && !v.traffic) {
    if (dist(v.recovery, s.goal) > 0.1 || dist(m, s.goal) < 0.75)
      v.recovery = undefined;
    else if (
      !m.route.length &&
      !s.marchContact &&
      !v.repair &&
      v.trafficDelay <= 0
    ) {
      m.route = vehiclePath(
        m,
        s.goal,
        detour(s, blocks, squads),
        v.kind,
        radius,
      );
      v.trafficDelay = 1;
    }
  }
  const y = v.traffic;
  if (y) {
    const other = squads.find((u) => u.id === y.other && u.vehicle);
    y.elapsed += dt;
    y.retry = (y.retry ?? 0) - dt;
    if (
      dist(s.goal, y.goal) > 0.1 ||
      !other ||
      other.men[0].hp <= 0 ||
      v.repair ||
      y.elapsed > 28
    ) {
      resume(s, blocks);
      v.trafficDelay = 2;
      return false;
    }
    if (y.phase === "back" && dist(m, y.bay) < 0.4) {
      y.phase = "wait";
      m.route = [];
    }
    if (y.phase === "wait") {
      const passed =
        trafficPoint(other.men[0], y.frame).z * y.sign >=
        trafficPoint(y.bay, y.frame).z * y.sign +
          hullRadius(other.vehicle!.kind) -
          0.1;
      if (
        y.retry <= 0 &&
        (passed || !other.men[0].route.length) &&
        dist(m, other.men[0]) > radius + hullRadius(other.vehicle!.kind) + 0.3
      ) {
        y.retry = 0.35;
        const route = vehiclePath(
          m,
          s.goal,
          detour(s, blocks, squads),
          v.kind,
          radius,
        );
        const crossing = route.find(
          (p) => Math.abs(trafficPoint(p, y.frame).z) < 3,
        );
        if (
          crossing &&
          (y.frame || Math.abs(crossing.x - y.lane) < 3) &&
          dist(route.at(-1) ?? m, s.goal) < 0.75
        ) {
          resume(s, blocks, route);
          return false;
        }
      }
      return true;
    }
    return false;
  }
  const yielding = squads.find(
    (u) =>
      u.men[0].hp > 0 &&
      u.vehicle?.traffic?.other === s.id &&
      u.vehicle.traffic.phase === "back",
  );
  if (yielding) return true;
  if (!m.route.length || v.repair || v.trafficDelay > 0) return false;
  if (Math.abs(m.z) > 7) return localTraffic(s, squads, blocks);
  const lane = worldOf(blocks).crossings.find((x) => Math.abs(m.x - x) < 2);
  if (lane == null) return localTraffic(s, squads, blocks);
  const other = squads.find(
    (u) =>
      u !== s &&
      u.team === s.team &&
      u.vehicle &&
      !u.vehicle.traffic &&
      (u.vehicle.trafficDelay ?? 0) <= 0 &&
      !u.vehicle.repair &&
      u.men[0].hp > 0 &&
      u.men[0].route.length &&
      Math.abs(u.men[0].x - lane) < 2 &&
      u.men[0].z * m.z < 0 &&
      m.z * s.goal.z < 0 &&
      u.men[0].z * u.goal.z < 0 &&
      (s.goal.z - m.z) * (u.goal.z - u.men[0].z) < 0 &&
      dist(m, u.men[0]) < radius + hullRadius(u.vehicle.kind) + 3,
  );
  if (!other) return localTraffic(s, squads, blocks);
  const back = s.id > other.id ? s : other,
    front = back === s ? other : s;
  if (!begin(back, front, blocks, lane, squads)) {
    back.vehicle!.trafficDelay = 1;
    return false;
  }
  return s === front;
}
