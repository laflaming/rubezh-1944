import { addRepairCrew } from "./repairCrewFixture";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { bindWorld, type WorldId } from "../src/worlds";
import type { Army } from "../src/armies";
import { pt } from "../src/map";
import { engageArmor } from "../src/engagement";
import { supplied } from "../src/supply";
export function recoveryScene(
  army: Army = 2,
  team = 0,
  world: WorldId = "forest",
) {
  const sign = team ? -1 : 1,
    foe: Army = army === 1 ? 2 : 1,
    armies: [Army, Army] = team ? [foe, army] : [army, foe];
  const g = new Battle(
    bindWorld(
      [{ x: 7 * sign, z: 15 * sign, w: 6, d: 6, hp: 300, kind: "house" }],
      world,
    ),
    1 - team,
    2,
    Math.random,
    true,
    true,
    false,
    armies,
  );
  g.next = Infinity;
  g.time = 10;
  g.seed = 19440802;
  for (const u of g.squads.slice(0, 4)) for (const m of u.men) m.hp = 0;
  const s = g.squads[4 + team],
    f = g.squads[5 - team];
  Object.assign(s.men[0], pt(0, 18 * sign), {
    angle: team ? 0 : Math.PI,
    cool: 999,
  });
  Object.assign(f.men[0], pt(0, 0), { angle: team ? Math.PI : 0, cool: 999 });
  f.vehicle!.kind = "heavy";
  s.goal = pt(20 * sign, 18 * sign);
  assert(engageArmor(g, s, [f]));
  Object.assign(s.men[0], s.vehicle!.coverMove!.point, { hp: 55, route: [] });
  const bank = g.supply!.teams[team];
  bank.men = bank.ammo = 0;
  bank.fuel = 24;
  Object.assign(g.supply!.nodes[team], pt(14 * sign, 35 * sign));
  assert(!supplied(g.supply!, team, s.men[0]));
  const crew = addRepairCrew(g, s);
  for (const [i, m] of crew.men.entries()) {
    m.x = (17 + i * 0.4) * sign;
    m.z = 35 * sign;
    m.route = [];
  }
  crew.goal = { x: 17 * sign, z: 35 * sign };
  return { g, s, f, bank, team, sign };
}
