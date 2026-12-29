import { Battle } from "../src/combat";
import { bindWorld, type WorldId } from "../src/worlds";
import { pt } from "../src/map";
import { order } from "../src/units";

export function resourceGuardScene(
  team = 0,
  world: WorldId = "railway",
  index = team ? 7 : 5,
) {
  const sign = team ? -1 : 1;
  const g = new Battle(
    bindWorld([{ x: 95, z: 90, w: 5, d: 5, hp: 300, kind: "house" }], world),
    1 - team,
    2,
    Math.random,
    true,
    true,
    false,
    [2, 1],
  );
  g.next = Infinity;
  g.time = 30;
  g.seed = 19440804;
  const s = g.squads[2 * team],
    enemy = g.squads[5 - team],
    support = g.squads[4 + team],
    node = g.supply!.nodes[index];
  for (const u of g.squads) for (const m of u.men) m.cool = 999;
  for (const u of g.squads.slice(0, 4))
    if (u !== s) for (const m of u.men) m.hp = 0;
  s.men.forEach((m, i) =>
    Object.assign(
      m,
      pt(
        node.x + ((i % 3) - 1) * 0.7,
        node.z + sign * (6 + Math.floor(i / 3) * 0.5),
      ),
    ),
  );
  Object.assign(enemy.men[0], pt(node.x, node.z - sign * 12), {
    angle: team ? Math.PI : 0,
  });
  enemy.vehicle!.kind = "heavy";
  Object.assign(support.men[0], pt(node.x, node.z + sign * 18), {
    angle: team ? 0 : Math.PI,
  });
  support.vehicle!.kind = "armor";
  for (const n of g.supply!.nodes) n.owner = 1 - team;
  g.supply!.nodes[team].owner = team;
  const bank = g.supply!.teams[team];
  bank.men = bank.ammo = bank.fuel = 0;
  order(s, node, g.blocks);
  return { g, s, enemy, support, node, index, sign, team };
}
