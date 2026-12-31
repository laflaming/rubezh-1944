import { armyOf } from "./armies";
import { worldOf } from "./worlds";
import { cancelYield } from "./traffic";
import { type Block, type Point, dist, pt, inside, height, water } from "./map";
import type { Battle } from "./combat";
import { spec, automaticWeapon } from "./weapons";
import type { Squad } from "./units";
export function stage(o: Block) {
  if (o.hp <= 0) return 0;
  if (o.kind === "factory") return o.unfinished ? 1 : 2;
  if ((o.kind === "house" && o.hp <= 130) || (o.kind === "wall" && o.hp <= 60))
    return 1;
  return 2;
}
export function blast(game: Battle, p: Point, power = 108) {
  for (const b of game.blocks) {
    if (b.hp <= 0) continue;
    const d = Math.hypot(
      Math.max(0, Math.abs(p.x - b.x) - b.w / 2),
      Math.max(0, Math.abs(p.z - b.z) - b.d / 2),
    );
    if (d > 3.3) continue;
    const before = stage(b);
    b.hp = Math.max(0, b.hp - power * (1 - d / 3.4));
    if (before !== stage(b)) game.revision++;
  }
  if (
    !water(p.x, p.z, 0, worldOf(game.blocks)) &&
    (!worldOf(game.blocks).river || Math.abs(p.z) > 3.6) &&
    !game.craters.some((c) => dist(p, c) < 1.45)
  ) {
    game.craters.push(pt(p.x, p.z));
    if (game.craters.length > 96) game.craters.shift();
  }
}
export function impactPoint(from: Point, to: Point, blocks: Block[]) {
  const n = Math.ceil(dist(from, to) * 6);
  for (let i = 1; i <= n; i++) {
    let t = i / n,
      q = pt(from.x + t * (to.x - from.x), from.z + t * (to.z - from.z));
    if (
      blocks.some(
        (b) => b.hp > 0 && b.kind !== "fence" && inside(q, b, 0.06),
      ) ||
      height(q.x, q.z) >
        height(from.x, from.z) * (1 - t) + height(to.x, to.z) * t + 1.4
    )
      return q;
  }
  return pt(to.x, to.z);
}
export function shotPlan(s: Squad, p: Point, blocks: Block[]) {
  const v = s.vehicle,
    m = s.men[0];
  if (
    !v ||
    automaticWeapon(armyOf(s), v.kind) ||
    !m.hp ||
    Math.max(Math.abs(p.x), Math.abs(p.z)) > worldOf(blocks).bound
  )
    return;
  const hit = impactPoint(m, p, blocks),
    distance = dist(m, hit);
  return {
    hit,
    distance,
    blocked: dist(hit, p) > 0.01,
    valid: distance >= 3 && distance <= spec(armyOf(s), v.kind).range,
  };
}
export function bombard(s: Squad, p: Point, blocks: Block[]) {
  const v = s.vehicle,
    m = s.men[0],
    plan = shotPlan(s, p, blocks);
  if (!v || !plan?.valid) return false;
  const { hit } = plan;
  s.marchContact = undefined;
  cancelYield(s);
  v.facing = undefined;
  v.coverMove = undefined;
  v.aim = hit;
  v.repair = v.reverse = false;
  s.target = -1;
  m.route = [];
  return true;
}
