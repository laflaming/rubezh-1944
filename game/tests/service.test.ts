import { addRepairCrew } from "./repairCrewFixture";
import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, pt, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { costs, request, bases } from "../src/supply";
import { snapshot, restore } from "../src/save";
function match(team: number) {
  const g = new Battle(village(), team, 1, Math.random, true, true);
  g.next = Infinity;
  g.time = 20;
  const bank = g.supply!.teams[team];
  bank.men = 0;
  bank.ammo = 0;
  bank.fuel = 12;
  const crew = addRepairCrew(g, g.squads[4 + team]);
  for (const m of crew.men) {
    m.x = 3.5;
    m.z = 15 * (team ? -1 : 1);
    m.route = [];
  }
  return { g, car: g.squads[4 + team], bank, sign: team ? -1 : 1 };
}
for (const team of [0, 1])
  for (const fault of ["engine", "tracks", "gun"] as const)
    test(`AI pays for ${fault} repair at high hull integrity on side ${team}`, () => {
      const { g, car, bank, sign } = match(team);
      Object.assign(car.men[0], pt(0, 15 * sign), { hp: 78 });
      car.vehicle![fault] = true;
      strategy(g, team);
      assert.equal(car.vehicle!.repair, true);
      assert.equal(bank.fuel, 0);
      const copy = restore(
        snapshot(g, {
          x: 0,
          z: 15 * sign,
          yaw: 0.2,
          zoom: 46,
          selected: [car.id],
          fog: new Uint8Array(96 * 96),
        }),
      );
      for (let i = 0; i < 220; i++) copy.step();
      assert.equal(copy.squads[car.id].men[0].hp, 100);
      assert.equal(copy.squads[car.id].vehicle![fault], false);
    });
test("engineer repair continues across depot loss and reconnection without another payment", () => {
  const { g, car, bank } = match(0);
  Object.assign(car.men[0], pt(0, 15), { hp: 60 });
  car.vehicle!.engine = true;
  bank.fuel = 38;
  assert.equal(request(g, 0, "repair", car), "");
  for (let i = 0; i < 40; i++) g.step();
  assert(car.men[0].hp > 64);
  g.supply!.nodes[0].owner = 1;
  g.supply!.nodes[0].progress = -1;
  g.step();
  assert.equal(car.vehicle!.repair, true);
  g.supply!.nodes[0].owner = 0;
  g.supply!.nodes[0].progress = 1;
  const fuel = bank.fuel;
  strategy(g, 0);
  assert.equal(car.vehicle!.repair, true);
  assert.equal(bank.fuel, fuel);
});
test("opening production retains fuel for a damaged system even above 70% hull", () => {
  const { g, car, bank } = match(0);
  g.time = 0;
  bank.men = 160;
  bank.ammo = 45;
  bank.fuel = 38;
  Object.assign(car.men[0], pt(0, 15), { hp: 78 });
  car.vehicle!.gun = true;
  // Choose the opening that would otherwise spend 35 fuel on a light tank.
  for (let seed = 1; seed < 100; seed++)
    if ((Math.imul(seed, 48271) >>> 0) % 3 === 1) {
      g.seed = seed;
      break;
    }
  strategy(g, 0);
  assert.equal(car.vehicle!.repair, true);
  assert(bank.fuel >= 0);
  assert.notEqual(bank.queue?.unit, "light");
});
test("a damaged system returns for repair when no local enemy is visible", () => {
  const { g, car, bank } = match(0);
  Object.assign(car.men[0], pt(0, 8), { hp: 78 });
  car.vehicle!.engine = true;
  strategy(g, 0);
  assert(dist(car.goal, g.supply!.nodes[0]) < 0.1);
  assert.equal(car.vehicle!.reverse, true);
  assert.equal(bank.fuel, 12);
  g.supply!.nodes[0].owner = 1;
  g.supply!.nodes[0].progress = -1;
  strategy(g, 0);
  assert(dist(car.goal, bases[0]) < 0.1);
});
test("component damage alone does not abandon a visible local engagement", () => {
  const { g, car } = match(0);
  Object.assign(car.men[0], pt(0, 8), { hp: 78 });
  car.vehicle!.engine = true;
  for (const m of g.squads[2].men) Object.assign(m, pt(0, -8));
  assert(g.contacts(0).some((s) => s.id === 2));
  strategy(g, 0);
  assert(dist(car.goal, g.supply!.nodes[0]) > 3);
  assert.equal(car.vehicle!.repair, false);
});
test("systems repair cannot start without the normal fuel payment", () => {
  const { g, car, bank } = match(0);
  Object.assign(car.men[0], pt(0, 15), { hp: 78 });
  car.vehicle!.tracks = true;
  bank.fuel = 0;
  strategy(g, 0);
  assert.equal(car.vehicle!.repair, false);
  assert.equal(bank.fuel, 0);
  g.step();
  assert.equal(car.men[0].hp, 78);
  assert.equal(car.vehicle!.tracks, true);
});
