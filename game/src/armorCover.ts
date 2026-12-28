import type { Battle } from "./combat";
import { armyOf } from "./armies";
import { armorSide, wrap } from "./armor";
import { type Squad, alive, order } from "./units";
import { type Point, pt, dist, clear } from "./map";
import {
  spec,
  hullRadius,
  penetrationSpread,
  rocketRange,
  dangerRadius,
} from "./weapons";
import { vehiclePath } from "./mobility";

export function armorCover(
  g: Battle,
  s: Squad,
  contacts: Squad[],
  safe: (p: Point) => boolean,
  search = true,
  endpoint = safe,
) {
  const v = s.vehicle!,
    m = s.men[0];
  if (g.level !== 2) {
    v.coverMove = undefined;
    return false;
  }
  const threats = contacts.filter(
    (f) => f.vehicle && spec(armyOf(f), f.vehicle.kind).penetration > 0,
  );
  const exposed = (point: Point) =>
    threats.some((f) => {
      const enemy = f.men[0];
      const r = hullRadius(v.kind) + 0.4;
      return [
        point,
        pt(point.x + r, point.z),
        pt(point.x - r, point.z),
        pt(point.x, point.z + r),
        pt(point.x, point.z - r),
      ].some((p) => clear(p, enemy, g.blocks));
    });
  const plan = v.coverMove;
  if (plan) {
    if (
      !plan.service &&
      plan.until > g.time &&
      g.blocks[plan.block]?.hp > 0 &&
      dist(s.goal, plan.point) < 1.3 &&
      endpoint(plan.point) &&
      !m.route.some((p) =>
        g.shells.some(
          (f) =>
            f.kind === "barrage" &&
            f.age > 0 &&
            dist(p, f.from) < dangerRadius + 1,
        ),
      ) &&
      !exposed(plan.point) &&
      (m.route.length || dist(m, plan.point) < 1.5)
    ) {
      s.target = -1;
      return true;
    }
    v.coverMove = undefined;
  }
  if (!search || g.time < (v.coverAfter ?? 0)) return false;
  const cfg = spec(armyOf(s), v.kind),
    median =
      cfg.penetration * (penetrationSpread.min + penetrationSpread.width * 0.5);
  const enemy = threats
    .filter((f) => {
      const p = f.men[0],
        gun = spec(armyOf(f), f.vehicle!.kind);
      return (
        p.hp > cfg.damage &&
        dist(m, p) < gun.range + 2 &&
        clear(m, p, g.blocks) &&
        gun.armor[armorSide(p, m)] > median
      );
    })
    .sort((a, b) => dist(m, a.men[0]) - dist(m, b.men[0]))[0];
  if (!enemy) return false;
  v.coverAfter = g.time + 5;
  const houses = g.blocks
    .map((b, index) => ({ b, index }))
    .filter(({ b }) => b.kind === "house" && b.hp > 0 && dist(m, b) < 24)
    .sort((a, b) => dist(m, a.b) - dist(m, b.b))
    .slice(0, 6);
  const candidates: { point: Point; block: number; cost: number }[] = [];
  for (const { b, index } of houses) {
    const points: Point[] = [];
    for (const margin of [hullRadius(v.kind) + 1.5, hullRadius(v.kind) + 4])
      for (const x of [-1, 0, 1])
        for (const z of [-1, 0, 1])
          if (x || z)
            points.push(
              pt(b.x + x * (b.w / 2 + margin), b.z + z * (b.d / 2 + margin)),
            );
    const d = dist(b, enemy.men[0]);
    if (d > 0.1)
      for (const margin of [1.5, 4, 7]) {
        const step = Math.hypot(b.w, b.d) * 0.5 + hullRadius(v.kind) + margin;
        points.push(
          pt(
            b.x + ((b.x - enemy.men[0].x) * step) / d,
            b.z + ((b.z - enemy.men[0].z) * step) / d,
          ),
        );
      }
    for (const p of points) {
      const q = pt(Math.round(p.x), Math.round(p.z)),
        travel = dist(m, q);
      if (
        travel < 2 ||
        travel > 22 ||
        dist(q, enemy.men[0]) < 8 ||
        exposed(q) ||
        !endpoint(q)
      )
        continue;
      if (
        contacts.some(
          (f) =>
            !f.vehicle && alive(f).some((n) => dist(q, n) < rocketRange + 1.5),
        )
      )
        continue;
      candidates.push({
        point: q,
        block: index,
        cost: travel + dist(q, s.goal) * 0.15,
      });
    }
  }
  candidates.sort((a, b) => a.cost - b.cost);
  let duration = 0,
    selectedReverse = false;
  const chosen = candidates.slice(0, 3).find((c) => {
    const route = vehiclePath(
      m,
      c.point,
      g.blocks,
      v.kind,
      hullRadius(v.kind),
      24,
    );
    if (!route.length || dist(route.at(-1)!, c.point) > 0.1) return false;
    let length = 0,
      turns = 0,
      turnTime = 0,
      heading = m.angle,
      previous: Point = m;
    const reverse =
      Math.cos(Math.atan2(route[0].x - m.x, route[0].z - m.z) - m.angle) < -0.5;
    for (const p of route) {
      const desired =
          Math.atan2(p.x - previous.x, p.z - previous.z) +
          (reverse ? Math.PI : 0),
        angle = Math.abs(wrap(desired - heading));
      heading = desired;
      turnTime += angle / cfg.turn;
      if (angle > 0.1) turns++;
      length += dist(previous, p);
      previous = p;
      if (dist(p, enemy.men[0]) < Math.min(dist(m, enemy.men[0]), 8) - 0.25)
        return false;
      if (
        g.shells.some(
          (f) =>
            f.kind === "barrage" &&
            f.age > 0 &&
            dist(p, f.from) < dangerRadius + 1,
        )
      )
        return false;
    }
    duration = Math.max(
      8,
      4 + length / (cfg.speed * (reverse ? 0.53 : 1)) + turnTime + turns * 0.6,
    );
    selectedReverse = reverse;
    return length <= 24 && duration <= 22;
  });
  if (!chosen) return false;
  order(s, chosen.point, g.blocks);
  v.reverse = selectedReverse;
  v.coverMove = {
    point: { ...s.goal },
    block: chosen.block,
    until: g.time + duration,
  };
  v.coverAfter = g.time + duration + 10;
  return true;
}
