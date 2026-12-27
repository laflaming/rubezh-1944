import type { Battle } from "./combat";
import { pt, dist, type Point } from "./map";
import { wrap } from "./armor";
export type ArmorCourse = { step: number; unit: number };
export function coursePoint(
  g: Battle,
  action: "hull" | "reverse" | "fire",
): Point {
  const sign = g.player ? -1 : 1;
  const p =
    action === "hull"
      ? pt(-6, 9)
      : action === "reverse"
        ? pt(5, 18)
        : pt(-2, 11);
  return pt(p.x * sign, p.z * sign);
}
export function beginCourse(g: Battle) {
  const unit = g.squads.find((s) => s.team === g.player && s.vehicle)!;
  const m = unit.men[0];
  m.x = 0;
  m.z = g.player ? -14 : 14;
  unit.goal = pt(m.x, m.z);
  g.armorCourse = { step: 0, unit: unit.id };
  g.tutorial = 0;
  g.level = 0;
}
// Record only commands issued to the lesson's tank and its marked location.
export function courseCommand(
  g: Battle,
  id: number,
  action: "hull" | "reverse" | "fire",
  p: Point,
) {
  const c = g.armorCourse;
  const expected = action === "hull" ? 1 : action === "reverse" ? 3 : 5;
  if (
    c?.unit === id &&
    c.step === expected &&
    dist(p, coursePoint(g, action)) < 2
  )
    c.step++;
}
export function courseStep(g: Battle) {
  const c = g.armorCourse;
  if (!c || c.step === 0 || c.step === 7) return;
  const s = g.squads[c.unit],
    v = s.vehicle!,
    m = s.men[0];
  if (m.hp <= 0) return;
  if (c.step === 2 && v.facing == null) {
    const p = coursePoint(g, "hull");
    c.step =
      Math.abs(wrap(Math.atan2(p.x - m.x, p.z - m.z) - m.angle)) < 0.25 &&
      Math.abs(v.speed) < 0.05
        ? 3
        : 1;
  }
  if (c.step === 4) {
    if (!v.reverse) c.step = 3;
    else if (!m.route.length && Math.abs(v.speed) < 0.05)
      c.step = dist(m, coursePoint(g, "reverse")) < 0.8 ? 5 : 3;
  }
  if (c.step === 6 && !v.aim) {
    if (
      g.shells.some(
        (f) =>
          f.team === g.player &&
          dist(f.from, m) < 1 &&
          dist(f.to, coursePoint(g, "fire")) < 2,
      )
    ) {
      c.step = 7;
      g.tutorial = 2;
    } else c.step = 5;
  }
}
