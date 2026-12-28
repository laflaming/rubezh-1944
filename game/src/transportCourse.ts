import type { Battle } from "./combat";
import { tank } from "./armor";
import { pt, dist } from "./map";
import { alive, center } from "./units";
export type TransportCourse = {
  step: number;
  infantry: number;
  carrier: number;
};
export function transportPoint(g: Battle) {
  return pt(0, g.player ? -12 : 12);
}
export function beginTransportCourse(g: Battle) {
  const carrier = tank(
    g.player,
    g.squads.length,
    0,
    g.player ? -30 : 30,
    "carrier",
    g.armies[g.player],
  );
  g.squads.push(carrier);
  g.transportCourse = { step: 0, infantry: g.player * 2, carrier: carrier.id };
  g.tutorial = 0;
  g.level = 0;
}
export function transportCourseStep(g: Battle) {
  const c = g.transportCourse;
  if (!c || c.step === 0 || c.step === 6) return;
  const inf = g.squads[c.infantry],
    car = g.squads[c.carrier],
    v = car.vehicle!;
  if (!alive(car).length || !inf.men.some((m) => m.hp > 0)) return;
  if (c.step === 1 && inf.boarding === car.id) c.step = 2;
  if (c.step === 2) {
    if (inf.carrier === car.id) c.step = 3;
    else if (inf.boarding == null) c.step = 1;
  }
  const target = transportPoint(g);
  if (c.step === 3 || c.step === 4) {
    if (v.passenger !== inf.id) {
      c.step = 1;
      return;
    }
    if (c.step === 3 && dist(car.goal, target) < 1) c.step = 4;
    if (c.step === 4 && !car.men[0].route.length && Math.abs(v.speed) < 0.05)
      c.step = dist(car.men[0], target) < 0.8 ? 5 : 3;
  }
  if (
    c.step === 5 &&
    v.passenger === inf.id &&
    (car.men[0].route.length ||
      Math.abs(v.speed) > 0.05 ||
      dist(car.men[0], target) >= 0.8)
  )
    c.step = 3;
  if (
    c.step === 5 &&
    inf.carrier == null &&
    v.passenger == null &&
    dist(center(inf), target) < 8
  ) {
    c.step = 6;
    g.tutorial = 2;
  }
}
