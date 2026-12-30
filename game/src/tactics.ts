import { armyOf } from "./armies";
import { rememberFord } from "./fordMemory";
import { armorSide } from "./armor";
import { resetBounds } from "./cohesion";
import { type Battle, cover } from "./combat";
import { type Squad, alive, center, order } from "./units";
import { type Point, dist, pt, clear, free } from "./map";
import { impactPoint } from "./destruction";
import {
  rifles,
  spec,
  rocketRange,
  rocketPower,
  penetrationSpread,
} from "./weapons";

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
      dist(point, enemy) > rifles[armyOf(s)].range - 1 ||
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
  disembarked = false,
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
  if (!disembarked && g.time < s.holdUntil) {
    s.target = target.id;
    return true;
  }
  if (!disembarked && (g.time < s.nextHold || dist(c, objective) < 3.4))
    return false;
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

// Consider only contacts passed by strategy, including a tank spotted by a friendly scout.
export function guardFord(g: Battle, s: Squad, contacts: Squad[], ford: Point) {
  if (!g.level || s.vehicle || s.mg || s.house != null) return false;
  const c = center(s),
    sign = s.team ? -1 : 1;
  if (dist(c, ford) > 13 || c.z * sign < -2) return false;
  const men = alive(s),
    leader = men[0];
  const threats = contacts.filter((f) => {
    if (!f.vehicle) return false;
    const enemy = f.men[0],
      range = spec(armyOf(f), f.vehicle.kind).range;
    return (
      (dist(enemy, ford) < range && clear(enemy, ford, g.blocks)) ||
      men.some((m) => dist(m, enemy) < range && clear(m, enemy, g.blocks))
    );
  });
  if (!threats.length) return false;
  const vulnerable = threats.filter(
    (f) =>
      spec(armyOf(f), f.vehicle!.kind).armor[armorSide(f.men[0], leader)] <
      rocketPower * (penetrationSpread.min + penetrationSpread.width),
  );
  const close = vulnerable.find(
    (f) =>
      dist(leader, f.men[0]) <= rocketRange &&
      clear(leader, f.men[0], g.blocks),
  );
  if (close && leader.cool <= 0.5) {
    resetBounds(s);
    for (const m of men) m.route = [];
    s.goal = c;
    s.target = close.id;
    return true;
  }
  // Finish a short approach against light armour if a shot is ready on arrival.
  if (
    threats.length === 1 &&
    vulnerable.length &&
    !close &&
    leader.cool <= 0.5 &&
    s.stress < 0.3 &&
    dist(leader, vulnerable[0].men[0]) < rocketRange + 4 &&
    dist(ford, vulnerable[0].men[0]) < rocketRange - 1
  )
    return false;
  // Seek a position behind solid cover on our bank. If the house is
  // gone, prefer distance over the extra walk to a useless corner.
  let best: Point | undefined,
    score = -Infinity;
  for (const x of [
    Math.abs(ford.x),
    Math.abs(ford.x) + 5,
    Math.abs(ford.x) - 5,
    Math.abs(ford.x) - 11,
    Math.abs(ford.x) + 9,
  ]) {
    for (const z of [14, 18, 22]) {
      const p = pt(Math.sign(ford.x) * x, sign * z);
      if (!free(p, g.blocks, 1.5)) continue;
      const safety = Math.min(
        ...threats.map((f) => {
          const m = f.men[0],
            d = dist(m, p);
          return (
            d +
            (!clear(m, p, g.blocks)
              ? 30
              : d > spec(armyOf(f), f.vehicle!.kind).range
                ? 12
                : 0)
          );
        }),
      );
      const value = safety - dist(p, c) * 1.1;
      if (value > score) {
        best = p;
        score = value;
      }
    }
  }
  if (!best) return false;
  order(s, best, g.blocks);
  s.regroupUntil = g.time + 5;
  const index = ford.x < 0 ? 2 : 4;
  const hub = g.supply?.nodes[s.team];
  if (
    hub?.owner === s.team &&
    !hub.contested &&
    g.supply?.nodes[index].owner !== s.team &&
    men.length >= 3 &&
    s.fordTask?.index !== index
  )
    s.fordTask = { index, until: g.time + 22 };
  rememberFord(g, s, contacts);
  return true;
}
