import { Battle } from "../src/combat";
import { bindWorld, worlds, type WorldId } from "../src/worlds";
import { recruitMortar } from "../src/mortar";
import type { Army } from "../src/armies";
import { place } from "./repairSupplyFixture";
import { pt } from "../src/map";

export function mortarScene(
  army: Army = 2,
  team = 0,
  world: WorldId = "crossing",
) {
  const sign = team ? -1 : 1;
  const armies: [Army, Army] = team
    ? [army === 1 ? 2 : 1, army]
    : [army, army === 1 ? 2 : 1];
  const g = new Battle(
    bindWorld(
      [{ x: 0, z: sign * 2, w: 10, d: 2, hp: 300, kind: "house" }],
      world,
    ),
    team,
    1,
    Math.random,
    true,
    true,
    false,
    armies,
  );
  g.seed = 19440823;
  g.next = Infinity;
  for (const s of g.squads) {
    if (s.vehicle) s.men[0].hp = 0;
    else
      place(
        s,
        pt((s.id % 2 ? 1 : -1) * 24, sign * (s.team === team ? 26 : -26)),
      );
  }
  const s = recruitMortar(team, 0, sign * 18, g.squads.length, army);
  g.squads.push(s);
  const observer = g.squads.find((u) => u.team === team && !u.vehicle)!;
  const enemy = g.squads.find((u) => u.team !== team && !u.vehicle)!;
  place(observer, pt(12, -6 * sign));
  place(enemy, pt(0, -6 * sign));
  for (const m of s.men) m.cool = 999;
  const view = {
    x: 0,
    z: 7 * sign,
    yaw: 0.1,
    zoom: 38,
    selected: [s.id],
    fog: new Uint8Array(worlds[world].fog ** 2),
  };
  return { g, s, observer, enemy, view, sign };
}
