import { armorCover } from "./armorCover";
import type { Battle } from "./combat";
import { armyOf } from "./armies";
import { armorSide } from "./armor";
import { type Squad, alive, order } from "./units";
import { clear, dist, free, pt, type Point } from "./map";
import { vehicleObstacles } from "./mobility";
import { hullRadius, penetrationSpread, spec, dangerRadius } from "./weapons";

// Operates only on contacts already supplied by the AI. No remembered enemy
// position is followed after it disappears into fog.
export function engageArmor(g: Battle, s: Squad, contacts: Squad[]) {
  const v = s.vehicle,
    m = alive(s)[0];
  if (!g.level || !v || v.kind !== "armor" || !m || v.repair) {
    if (v) v.coverMove = undefined;
    return false;
  }
  if (v.traffic) return !!v.coverMove;
  const impaired = m.hp < 45 || v.engine || v.tracks || v.gun;
  if (impaired && !v.coverMove) return false;
  const cfg = spec(armyOf(s), v.kind);
  const r = hullRadius(v.kind),
    obstacles = vehicleObstacles(g.blocks, v.kind);
  const zones = g.shells
    .filter((f) => f.kind === "barrage" && f.age > 0)
    .map((f) => f.from);
  const endpoint = (to: Point) =>
    free(to, obstacles, r) &&
    !zones.some((z) => dist(to, z) < dangerRadius + 1) &&
    !g.squads.some(
      (u) =>
        u !== s &&
        (u.vehicle
          ? dist(to, u.men[0]) < r + hullRadius(u.vehicle.kind) + 0.3
          : alive(u).some((p) => dist(to, p) < r + 0.5)),
    );
  const corridor = (to: Point) => {
    if (!endpoint(to)) return false;
    const n = Math.ceil(dist(m, to) * 2);
    for (let i = 1; i <= n; i++) {
      const p = pt(m.x + ((to.x - m.x) * i) / n, m.z + ((to.z - m.z) * i) / n);
      if (
        !free(p, obstacles, r) ||
        zones.some((z) => dist(p, z) < dangerRadius + 1)
      )
        return false;
    }
    return true;
  };
  if (armorCover(g, s, contacts, corridor, !impaired, endpoint)) return true;
  if (impaired) return false;
  const prey = contacts
    .filter((f) => {
      const enemy = alive(f)[0];
      if (
        !f.vehicle ||
        !enemy ||
        !clear(m, enemy, g.blocks) ||
        dist(m, enemy) > cfg.range + 3
      )
        return false;
      const armor = spec(armyOf(f), f.vehicle.kind);
      return (
        armor.penetration > 0 &&
        armor.armor[armorSide(enemy, m)] <=
          cfg.penetration * (penetrationSpread.min + penetrationSpread.width)
      );
    })
    .sort((a, b) => dist(m, a.men[0]) - dist(m, b.men[0]))[0];
  if (!prey) return false;
  const enemy = prey.men[0],
    gap = dist(m, enemy),
    stand = cfg.range - 1;
  if (gap < 0.1) return false;
  let destination: Point | undefined,
    reverse = false;
  if (gap < stand - 2) {
    const back = Math.min(6, stand - gap);
    destination = pt(
      m.x + ((m.x - enemy.x) * back) / gap,
      m.z + ((m.z - enemy.z) * back) / gap,
    );
    reverse = true;
  } else if (gap > cfg.range - 0.8) {
    destination = pt(
      enemy.x + ((m.x - enemy.x) * stand) / gap,
      enemy.z + ((m.z - enemy.z) * stand) / gap,
    );
  }
  if (destination && corridor(destination)) {
    if (dist(s.goal, destination) > 1.3 || !m.route.length)
      order(s, destination, g.blocks);
    v.reverse = reverse;
  } else {
    // Outside firing range, an obstacle must be handled by the normal navigator.
    if (gap > cfg.range) return false;
    m.route = [];
    s.goal = pt(m.x, m.z);
    v.reverse = false;
  }
  v.facing = Math.atan2(enemy.x - m.x, enemy.z - m.z);
  s.target = prey.id;
  return true;
}
