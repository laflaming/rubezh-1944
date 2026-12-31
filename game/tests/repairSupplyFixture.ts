import { addRepairCrew } from "./repairCrewFixture";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { supplied } from "../src/supply";
import { center, type Squad } from "../src/units";
import type { Point } from "../src/map";

export function place(s: Squad, p: Point) {
  s.men.forEach((m, i) =>
    Object.assign(m, {
      x: p.x + (s.vehicle ? 0 : (i % 3) * 0.3),
      z: p.z + (s.vehicle ? 0 : Math.floor(i / 3) * 0.3),
      route: [],
      cool: 999,
    }),
  );
  s.goal = { x: p.x, z: p.z };
}
export function fixture(worldId: "farmland" | "railway", team: number) {
  const g = new Battle(
    createMap(worldId),
    team,
    0,
    Math.random,
    true,
    true,
    false,
    [2, 1],
  );
  g.next = Infinity;
  g.seed = 19440821;
  for (const s of g.squads) for (const m of s.men) m.cool = 999;
  const supply = g.supply!,
    a = team ? 7 : 5,
    b = team ? 8 : 6;
  for (const i of [team, a, b, 3])
    Object.assign(supply.nodes[i], { owner: team, progress: team ? -1 : 1 });
  const car = g.squads[4 + team];
  place(car, supply.nodes[3]);
  car.men[0].hp = 20;
  Object.assign(car.vehicle!, { engine: true, tracks: true, gun: true });
  addRepairCrew(g, car);
  const enemies = g.squads.filter((s) => s.team !== team && !s.vehicle);
  place(enemies[0], supply.nodes[a]);
  return { g, car, a, b, enemies };
}
export function advance(g: Battle, condition: () => boolean, max = 250) {
  for (let i = 0; i < max && !condition(); i++) g.step();
  if (!condition()) throw new Error("Условие сценария не достигнуто");
}
export function cutBoth(f: ReturnType<typeof fixture>) {
  const { g, car, a, b, enemies } = f;
  advance(g, () => g.supply!.nodes[a].owner !== car.team);
  place(enemies[1], g.supply!.nodes[b]);
  advance(g, () => !supplied(g.supply!, car.team, center(car)));
}
export function reconnect(f: ReturnType<typeof fixture>) {
  const { g, car, b, enemies } = f;
  for (const [i, enemy] of enemies.entries())
    place(enemy, { x: (i ? 1 : -1) * 90, z: (car.team ? 1 : -1) * 90 });
  const infantry = g.squads.find((s) => s.team === car.team && !s.vehicle)!;
  place(infantry, g.supply!.nodes[b]);
  advance(g, () => supplied(g.supply!, car.team, center(car)));
}
