import { recruitEngineer } from "../src/engineer";
import { pt } from "../src/map";
import { slot } from "../src/map";
import { alive, type Squad } from "../src/units";
import type { Battle } from "../src/combat";
export function addRepairCrew(g: Battle, car: Squad) {
  const p = slot(
    pt(car.men[0].x + 3.5, car.men[0].z),
    g.blocks,
    g.squads.flatMap(alive),
    0.5,
  );
  const s = recruitEngineer(
    car.team,
    p.x,
    p.z,
    g.squads.length,
    g.armies[car.team],
  );
  for (const m of s.men) m.cool = 999;
  g.squads.push(s);
  return s;
}
