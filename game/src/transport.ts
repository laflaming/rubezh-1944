import type { Battle } from "./combat";
import { dist, free, pt, type Point } from "./map";
import { alive, center, order, type Squad } from "./units";
import { L } from "./lang";
import { hullRadius } from "./weapons";

// Crossing a low fence is legal for a sight line but not for a passenger.
// Samples closer than the diameter of the swept clearance catch thin barriers.
function accessible(a: Point, b: Point, blocks: Battle["blocks"]) {
  const steps = Math.ceil(dist(a, b) / 0.24);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (!free(pt(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t), blocks, 0.18))
      return false;
  }
  return true;
}
export function pickup(g: Battle, car: Squad, inf: Squad) {
  const v = car.vehicle;
  if (
    v?.kind !== "carrier" ||
    car.team !== inf.team ||
    !alive(car).length ||
    inf.house != null ||
    inf.vehicle ||
    !alive(inf).length ||
    v.passenger != null ||
    v.repair
  )
    return L("Посадка недоступна", "Cannot board");
  if (g.squads.some((u) => u !== inf && u.boarding === car.id))
    return L("Уже идёт посадка", "Already boarding");
  if (inf.stress > 0.75) return L("Отряд подавлен", "Squad pinned");
  const m = car.men[0];
  m.route = [];
  car.goal = pt(m.x, m.z);
  v.reverse = false;
  order(inf, pt(m.x, m.z), g.blocks);
  inf.boarding = car.id;
  inf.deadline = g.time + 24;
  return "";
}
export function drop(g: Battle, car: Squad) {
  const v = car.vehicle;
  if (v?.passenger == null) return L("Нет пассажиров", "No passengers");
  const m = car.men[0],
    wreck = m.hp <= 0,
    s = g.squads[v.passenger];
  if (!wreck && (Math.abs(v.speed) > 0.1 || m.route.length))
    return L("Сначала остановитесь", "Stop first");
  const men = s.men.filter((n) => n.hp > 0);
  const places: Point[] = [];
  const others = g.squads.filter((u) => u !== car && u !== s);
  // Start at the rear ramp. Reject cells occupied by troops, wrecks, buildings or water.
  for (let r = 2.7; r <= 6.5 && places.length < men.length; r += 0.9) {
    for (let j = 0; j < 20 && places.length < men.length; j++) {
      const a =
        m.angle +
        Math.PI +
        ((j % 2 ? 1 : -1) * Math.ceil(j / 2) * Math.PI) / 10;
      const p = pt(m.x + r * Math.sin(a), m.z + r * Math.cos(a));
      if (
        !free(p, g.blocks, 0.32) ||
        !accessible(m, p, g.blocks) ||
        places.some((q) => dist(q, p) < 0.96)
      )
        continue;
      if (
        others.some((u) =>
          u.vehicle
            ? dist(u.men[0], p) < hullRadius(u.vehicle.kind) + 0.45
            : alive(u).some((n) => dist(n, p) < 0.88),
        )
      )
        continue;
      places.push(p);
    }
  }
  if (!wreck && places.length < men.length)
    return L("Нет места для высадки", "No room to unload");
  delete v.passenger;
  delete v.riders;
  s.carrier = undefined;
  s.stress = wreck ? 1 : Math.max(s.stress, 0.15);
  men.forEach((n, i) => {
    if (wreck) n.hp = places[i] ? Math.max(0, n.hp - 45) : 0;
    if (places[i]) Object.assign(n, places[i]);
    n.route = [];
    n.walk = 0;
    n.cool = Math.max(n.cool, wreck ? 3 : 1);
  });
  s.goal = center(s);
  return "";
}
export function transport(g: Battle) {
  for (const s of g.squads) {
    if (s.boarding != null) {
      const car = g.squads[s.boarding],
        v = car?.vehicle;
      if (
        !v ||
        !alive(car).length ||
        !alive(s).length ||
        v.passenger != null ||
        v.repair ||
        g.time >= s.deadline ||
        car.men[0].route.length
      ) {
        s.boarding = undefined;
        for (const m of alive(s)) m.route = [];
        continue;
      }
      const c = car.men[0];
      if (
        Math.abs(v.speed) > 0.1 ||
        s.stress > 0.75 ||
        !alive(s).every((n) => dist(n, c) < 4.3 && accessible(n, c, g.blocks))
      )
        continue;
      v.riders = alive(s).length;
      v.passenger = s.id;
      s.carrier = car.id;
      s.boarding = undefined;
      s.target = -1;
    }
    if (s.carrier == null) continue;
    const car = g.squads[s.carrier],
      m = car.men[0];
    for (const n of s.men)
      if (n.hp > 0) {
        n.x = m.x;
        n.z = m.z;
        n.route.length = 0;
        n.walk = 0;
      }
    if (m.hp <= 0) drop(g, car);
  }
}
