import { Battle } from "../src/combat";
import { bindWorld, worlds, type WorldId } from "../src/worlds";
import { recruitEngineer } from "../src/engineer";
import type { Army } from "../src/armies";
import { place } from "./repairSupplyFixture";
import { pt } from "../src/map";
export function engineerScene(
  army: Army = 2,
  team = 0,
  world: WorldId = "crossing",
) {
  const sign = team ? -1 : 1,
    z = (worlds[world].hub + 1) * sign;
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
  g.seed = 19440825;
  g.next = Infinity;
  g.time = 10;
  for (const s of g.squads) {
    place(
      s,
      pt((s.id % 2 ? 1 : -1) * 24, (s.team ? -1 : 1) * (worlds[world].hub + 7)),
    );
    if (s.vehicle && s.team !== team) s.men[0].hp = 0;
  }
  const s = recruitEngineer(team, 0, z, g.squads.length, army);
  g.squads.push(s);
  s.men.forEach((m) => (m.cool = 999));
  const car = g.squads[4 + team];
  place(car, pt(4.5, z));
  car.men[0].hp = 40;
  Object.assign(car.vehicle!, { engine: true, tracks: true, gun: true });
  const bank = g.supply!.teams[team];
  bank.men = 500;
  bank.ammo = 0;
  bank.fuel = 48;
  bank.produced = 1;
  const point = pt(0, z - sign * 4);
  const view = {
    x: 1,
    z: z - sign,
    yaw: 0.1,
    zoom: 25,
    selected: [s.id],
    fog: new Uint8Array(worlds[world].fog ** 2),
  };
  return { g, s, car, bank, point, view, sign };
}
