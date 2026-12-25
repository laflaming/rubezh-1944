import { type Battle, cover } from "./combat";
import { type Squad, alive, center, order } from "./units";
import { type Point, dist, pt, clear, free } from "./map";
import { impactPoint } from "./destruction";
import { rifles } from "./weapons";

// Search only the visible part of a contact. A wall is useful only if
// firing across it is possible and it is on the way to the assigned sector.
export function position(g: Battle, s: Squad, enemy: Point, objective: Point) {
  const start = center(s);
  let best: Point | undefined,
    cost = Infinity;
  for (const w of g.blocks) {
    if (
      w.kind !== "wall" ||
      w.hp <= 0 ||
      dist(start, w) > 8 ||
      dist(w, objective) > 12
    )
      continue;
    const point =
      w.w > w.d
        ? pt(w.x, w.z + Math.sign(start.z - w.z))
        : pt(w.x + Math.sign(start.x - w.x), w.z);
    if (
      !free(point, g.blocks) ||
      !clear(point, enemy, g.blocks) ||
      dist(point, enemy) > rifles[s.team].range - 1 ||
      cover(point, enemy, g.blocks) < 0.35
    )
      continue;
    const value = dist(start, point) + dist(point, objective) * 0.4;
    if (value < cost) {
      best = w;
      cost = value;
    }
  }
  return best;
}
export function react(
  g: Battle,
  s: Squad,
  contacts: Squad[],
  objective: Point,
) {
  if (!g.level || !contacts.length || s.vehicle) return false;
  const c = center(s);
  let target: Squad | undefined,
    cost = Infinity;
  for (const f of contacts) {
    const pos = center(f),
      r = dist(c, pos);
    if (
      r > (f.vehicle ? 8 : 15) ||
      !alive(s).some((m) => clear(m, pos, g.blocks))
    )
      continue;
    const rank = r + (f.vehicle ? -5 : alive(f).length);
    if (rank < cost) {
      cost = rank;
      target = f;
    }
  }
  if (!target) return false;
  const enemy = center(target);
  if (g.time < s.holdUntil) {
    s.target = target.id;
    return true;
  }
  if (g.time < s.nextHold || dist(c, objective) < 3.4) return false;
  const wall = target.vehicle ? undefined : position(g, s, enemy, objective);
  if (wall) {
    order(s, wall, g.blocks);
  } else {
    if (target.vehicle && dist(enemy, c) > 7) return false;
    for (const m of alive(s)) m.route = [];
    s.goal = c;
  }
  s.target = target.id;
  s.holdUntil = g.time + (wall ? 6 : 3);
  s.nextHold = s.holdUntil + 4;
  return true;
}
export function avoidFriendlyFire(g: Battle, s: Squad, to: Point) {
  const impact = impactPoint(s.men[0], to, g.blocks);
  return g
    .side(s.team)
    .some(
      (other) =>
        other !== s &&
        !other.vehicle &&
        alive(other).some((m) => dist(m, impact) < 3.4),
    );
}
