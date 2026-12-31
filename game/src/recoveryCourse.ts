import { recruitEngineer } from "./engineer";
import type { Battle } from "./combat";
import { pt, dist } from "./map";
import { alive, center, type Squad } from "./units";
import { connected } from "./supply";
export type RecoveryCourse = {
  step: number;
  infantry: number;
  armor: number;
  replacements: number;
  repairStarted: boolean;
};
export function recoveryPoint(g: Battle, kind: "infantry" | "armor") {
  const sign = g.player ? -1 : 1;
  return kind === "infantry" ? pt(-sign, 15 * sign) : pt(4 * sign, 14 * sign);
}
export function beginRecoveryCourse(g: Battle) {
  const infantry = g.squads[g.player * 2],
    armor = g.squads[4 + g.player],
    sign = g.player ? -1 : 1;
  infantry.men.forEach((m) => {
    m.z += 3 * sign;
  });
  infantry.men[0].hp = 0;
  infantry.strength = 4;
  infantry.goal = center(infantry);
  armor.men[0].hp = 60;
  armor.vehicle!.engine = true;
  g.squads.push(
    recruitEngineer(
      g.player,
      8 * sign,
      14 * sign,
      g.squads.length,
      g.armies[g.player],
    ),
  );
  g.recoveryCourse = {
    step: 0,
    infantry: infantry.id,
    armor: armor.id,
    replacements: g.supply!.teams[g.player].replaced,
    repairStarted: false,
  };
  g.tutorial = 0;
  g.level = 0;
}
function arrived(g: Battle, s: Squad, kind: "infantry" | "armor") {
  return (
    connected(g.supply!, g.player, g.player) &&
    s.carrier == null &&
    s.house == null &&
    !alive(s).some((m) => m.route.length) &&
    Math.abs(s.vehicle?.speed ?? 0) < 0.05 &&
    dist(center(s), recoveryPoint(g, kind)) < (kind === "infantry" ? 1.8 : 0.8)
  );
}
export function recoveryCourseStep(g: Battle) {
  const c = g.recoveryCourse;
  if (!c || !g.supply || c.step === 9) return;
  const inf = g.squads[c.infantry],
    car = g.squads[c.armor],
    v = car.vehicle!;
  if (!inf.men.some((m) => m.hp > 0) || !alive(car).length) return;
  if (v.repair) c.repairStarted = true;
  if (c.step === 1 && dist(inf.goal, recoveryPoint(g, "infantry")) < 1)
    c.step = 2;
  if (c.step === 2) {
    if (arrived(g, inf, "infantry")) c.step = 3;
    else if (!alive(inf).some((m) => m.route.length)) c.step = 1;
  }
  if (c.step === 3) {
    if (!arrived(g, inf, "infantry")) c.step = 1;
    else if (
      alive(inf).length === inf.men.length &&
      g.supply.teams[g.player].replaced > c.replacements
    )
      c.step = 4;
  }
  if (c.step === 5 && dist(car.goal, recoveryPoint(g, "armor")) < 1) c.step = 6;
  if (c.step === 6) {
    if (arrived(g, car, "armor")) c.step = 7;
    else if (!car.men[0].route.length && Math.abs(v.speed) < 0.05) c.step = 5;
  }
  if (c.step === 7 || c.step === 8) {
    if (!arrived(g, car, "armor")) {
      c.step = 5;
      return;
    }
    if (
      c.repairStarted &&
      car.men[0].hp >= 100 &&
      !v.engine &&
      !v.tracks &&
      !v.gun
    ) {
      c.step = 9;
      g.tutorial = 2;
      return;
    }
    c.step = v.repair ? 8 : 7;
  }
}
