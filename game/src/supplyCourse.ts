import type { Battle } from "./combat";
import { connected } from "./supply";
import { dist } from "./map";
import { alive } from "./units";
export type SupplyCourse = {
  step: number;
  firstNew: number;
  unit: number;
  enemyScore: number;
};
export function beginSupplyCourse(g: Battle) {
  g.supplyCourse = {
    step: 0,
    firstNew: g.squads.length,
    unit: -1,
    enemyScore: g.score[1 - g.player],
  };
  g.tutorial = 0;
  g.level = 0;
}
export function supplyCourseStep(g: Battle) {
  const c = g.supplyCourse,
    supply = g.supply;
  if (!c || !supply || c.step === 7) return;
  const bank = supply.teams[g.player];
  if (c.step === 1 && bank.queue?.unit === "infantry") c.step = 2;
  if (c.step === 2) {
    const unit = g.squads.find(
      (s) =>
        s.id >= c.firstNew &&
        s.team === g.player &&
        !s.vehicle &&
        !s.mg &&
        alive(s).length,
    );
    if (unit) {
      c.unit = unit.id;
      c.step = 3;
    }
  }
  const unit = g.squads[c.unit],
    bridge = supply.nodes[3];
  if (!unit || !alive(unit).length) return;
  if (c.step === 4 && dist(unit.goal, bridge) < 2) c.step = 5;
  if (
    c.step === 5 &&
    connected(supply, g.player, 3) &&
    alive(unit).some((m) => dist(m, bridge) <= 4.4)
  ) {
    c.enemyScore = g.score[1 - g.player];
    c.step = 6;
  }
  if (c.step === 6) {
    if (!connected(supply, g.player, 3)) c.step = 5;
    else if (g.score[1 - g.player] < c.enemyScore - 1) {
      c.step = 7;
      g.tutorial = 2;
    }
  }
}
