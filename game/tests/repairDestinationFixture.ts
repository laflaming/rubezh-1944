import { addRepairCrew } from "./repairCrewFixture";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { pt, dist } from "../src/map";
import { basesOf, connected, supplied } from "../src/supply";
import { worlds } from "../src/worlds";
import { place } from "./repairSupplyFixture";

export function destinationScene(
  world: "farmland" | "railway",
  team: number,
  covered: boolean,
  isolated = false,
) {
  const g = new Battle(
    createMap(world),
    1 - team,
    covered ? 2 : 1,
    Math.random,
    true,
    true,
    false,
    [2, 1],
  );
  g.seed = 19440822;
  g.next = Infinity;
  g.time = 20;
  const map = g.supply!,
    car = g.squads[4 + team],
    sign = team ? -1 : 1;
  for (const s of g.squads) {
    if (!s.vehicle) place(s, basesOf(map)[s.team]);
    else if (s !== car) for (const m of s.men) m.hp = 0;
  }
  const cut = isolated ? 2 : team ? 8 : 5;
  Object.assign(map.nodes[cut], {
    owner: isolated ? team : 1 - team,
    progress: (isolated ? team : 1 - team) ? -1 : 1,
  });
  place(
    car,
    isolated
      ? pt(map.nodes[cut].x + 10, sign * 12)
      : pt(-24, sign * (worlds[world].hub - 24)),
  );
  Object.assign(car.men[0], {
    hp: covered ? 55 : 20,
    angle: Math.atan2(24, sign * 24) + (covered ? 0 : Math.PI),
  });
  car.vehicle!.gun = true;
  if (covered)
    car.vehicle!.coverMove = {
      point: { ...car.goal },
      block: 0,
      until: g.time + 60,
    };
  const crew = addRepairCrew(g, car);
  const bank = map.teams[team];
  bank.men = bank.ammo = 0;
  bank.fuel = 24;
  assert(!connected(map, team, cut));
  assert(connected(map, team, team));
  assert(dist(car.men[0], map.nodes[cut]) < dist(car.men[0], map.nodes[team]));
  assert(!supplied(map, team, car.men[0]));
  return { g, car, bank, cut };
}
