import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { tank } from "../src/armor";
import { recruit, order } from "../src/units";
import { pt } from "../src/map";

// The normal driver discovers the blocking hull; no recovery flag is injected.
export function contactRecoveryScene(east = false, team = 0) {
  const local = (x: number, z: number) =>
      east ? pt(25 + z, 35 - x) : pt(25 + x, 35 + z),
    g = new Battle(
      bindWorld(
        [{ x: -70, z: 70, w: 2, d: 2, hp: 300, kind: "house" }],
        "forest",
      ),
      team,
      0,
      Math.random,
      true,
      false,
      false,
      team === 0 ? [2, 1] : [1, 2],
    );
  g.next = 1e6;
  g.seed = 19440623;
  for (const s of g.squads)
    for (const m of s.men) {
      m.hp = 0;
      m.cool = 999;
    }
  const enemyId = (1 - team) * 2;
  Object.assign(g.squads[enemyId + 1].men[0], pt(-60, -60), { hp: 100 });
  const from = local(0, -20),
    obstruction = local(0, 0),
    goal = local(0, 30),
    s = tank(team, 4 + team, from.x, from.z, "destroyer", 2),
    hull = tank(team, 6, obstruction.x, obstruction.z, "armor", 2);
  hull.men[0].hp = 0;
  s.men[0].angle = east ? Math.PI / 2 : 0;
  s.vehicle!.turret = s.men[0].angle;
  g.squads[s.id] = s;
  g.squads[6] = hull;
  order(s, goal, g.blocks);
  const spawn = () => {
    const at = local(10, -5),
      enemy = recruit(1 - team, at.x, at.z, enemyId, false, 1);
    for (const m of enemy.men) m.cool = 999;
    g.squads[enemyId] = enemy;
  };
  return { g, s, hull, goal, spawn, enemyId };
}
