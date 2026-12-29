import { armyOf } from "./armies";
import { defender, resourceDefenders, type LastSighting } from "./fordMemory";
import type { Battle } from "./combat";
import { clear, dist, pt } from "./map";
import { alive, center, type Squad } from "./units";
import { connected } from "./supply";
import { guardFord } from "./tactics";
import { spec } from "./weapons";
import { guardResource, resourceApproach } from "./resourceGuard";

export type FordTask = {
  index: 2 | 4 | 5 | 6 | 7 | 8;
  until: number;
  last?: LastSighting;
};

export function relief(
  g: Battle,
  s: Squad,
  inf: Squad[],
  contacts: Squad[],
  covered: Set<number>,
) {
  const map = g.supply!,
    t = s.team,
    sign = t ? -1 : 1;
  if (!g.level || !connected(map, t, t)) return;
  if (!s.vehicle && !s.fordTask) return;
  const eligible = (u: Squad) =>
    u.fordTask &&
    u.fordTask.until > g.time &&
    u.house == null &&
    u.boarding == null &&
    alive(u).length >= 3 &&
    map.nodes[u.fordTask.index].owner !== t;
  const car = s.vehicle;
  const caller = car
    ? inf
        .filter((u) => eligible(u) && !covered.has(u.fordTask!.index))
        .sort(
          (a, b) =>
            dist(center(s), map.nodes[a.fordTask!.index]) -
            dist(center(s), map.nodes[b.fordTask!.index]),
        )[0]
    : eligible(s)
      ? s
      : undefined;
  if (!caller) return;
  const index = caller.fordTask!.index,
    ford = map.nodes[index];
  const threat =
    index >= 5
      ? resourceDefenders(g, ford, contacts, alive(caller))[0]
      : defender(g, ford, contacts);
  const uncertain = caller.fordTask!.last;
  if (car) {
    if (
      !["armor", "heavy", "destroyer"].includes(car.kind ?? "armor") ||
      s.men[0].hp < 45 ||
      dist(center(s), ford) > 25
    )
      return;
    covered.add(index);
    if (threat) {
      const p = center(threat);
      if (
        dist(p, center(s)) < spec(armyOf(s), car.kind).range - 0.4 &&
        clear(p, center(s), g.blocks)
      ) {
        s.men[0].route = [];
        s.goal = center(s);
        return { index, target: threat.id };
      }
      return {
        index,
        point:
          index >= 5 ? resourceApproach(g, index, t, 6) : pt(ford.x, sign * 6),
        target: threat.id,
      };
    }
    return {
      index,
      point:
        index >= 5
          ? resourceApproach(g, index, t, uncertain ? 8 : 1.5)
          : pt(ford.x, sign * (uncertain ? 8 : 1.5)),
    };
  }
  if (threat) {
    if (index >= 5) {
      if (!guardResource(g, s, contacts, index) && dist(s.goal, ford) < 5) {
        for (const m of alive(s)) m.route = [];
        s.goal = center(s);
      }
      return { index };
    }
    // A newly spotted vehicle can interrupt a return already under way.
    if (dist(s.goal, ford) < 5 && !guardFord(g, s, contacts, ford)) {
      for (const m of alive(s)) m.route = [];
      s.goal = center(s);
    }
    return { index };
  }
  if (uncertain) return { index };
  if (s.stress > 0.55) return { index };
  return {
    index,
    point:
      index >= 5 ? resourceApproach(g, index, t, 1.1) : pt(ford.x, sign * 1.1),
  };
}
