import { Battle } from "../src/combat";
import { bindWorld, worlds, type WorldId } from "../src/worlds";
import { recruitAtGun } from "../src/atGun";
import type { Army } from "../src/armies";
import { place } from "./repairSupplyFixture";
import { pt } from "../src/map";

export function atGunScene(
  army: Army = 2,
  team = 0,
  world: WorldId = "crossing",
) {
  const sign = team ? -1 : 1;
  const armies: [Army, Army] = team
    ? [army === 1 ? 2 : 1, army]
    : [army, army === 1 ? 2 : 1];
  const g = new Battle(
    bindWorld([{ x: 27, z: 27, w: 1, d: 1, hp: 100, kind: "wall" }], world),
    team,
    1,
    Math.random,
    true,
    true,
    false,
    armies,
  );
  g.seed = 19440824;
  g.next = Infinity;
  for (const s of g.squads) {
    place(s, pt((s.id % 2 ? 1 : -1) * 24, (s.team ? -1 : 1) * 26));
    if (s.vehicle && s.team === team) s.men[0].hp = 0;
  }
  const s = recruitAtGun(team, 0, sign * 16, g.squads.length, army);
  g.squads.push(s);
  const enemy = g.squads[5 - team];
  place(enemy, pt(0, -8 * sign));
  enemy.men[0].angle = Math.PI / 2;
  const view = {
    x: 0,
    z: 5 * sign,
    yaw: 0.1,
    zoom: 38,
    selected: [s.id],
    fog: new Uint8Array(worlds[world].fog ** 2),
  };
  return { g, s, enemy, view, sign };
}
