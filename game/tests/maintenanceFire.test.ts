import { addRepairCrew } from "./repairCrewFixture";
import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, pt, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { request, costs } from "../src/supply";
import { dangerRadius } from "../src/weapons";
import { resolve } from "../src/armor";
import { snapshot, restore } from "../src/save";
function setup(team: number, level = 1) {
  const g = new Battle(village(), team, level, Math.random, true, true);
  g.time = 20;
  g.next = Infinity;
  const car = g.squads[4 + team],
    sign = team ? -1 : 1;
  for (const s of g.squads) for (const m of s.men) m.cool = 999;
  Object.assign(car.men[0], pt(0, 15 * sign), { hp: 70 });
  car.goal = pt(0, 15 * sign);
  car.vehicle!.engine = true;
  const bank = g.supply!.teams[team];
  bank.men = bank.ammo = 0;
  bank.fuel = 38;
  addRepairCrew(g, car);
  assert.equal(request(g, team, "repair", car), "");
  const warning = {
    team: 1 - team,
    kind: "barrage" as const,
    age: 0.5,
    from: pt(0, 16 * sign),
    to: pt(0, 16 * sign),
    duration: 4,
  };
  return { g, car, bank, warning };
}
for (const team of [0, 1])
  for (const level of [1, 2])
    for (const friendly of [false, true])
      test(`repair yields to ${friendly ? "friendly" : "enemy"} artillery on side ${team}, level ${level}`, () => {
        const { g, car, bank, warning } = setup(team, level);
        warning.team = friendly ? team : 1 - team;
        g.shells.push(warning);
        const fuel = bank.fuel;
        strategy(g, team);
        assert.equal(car.vehicle!.repair, false);
        assert(car.men[0].route.length > 0);
        assert(dist(car.goal, warning.from) > dangerRadius);
        assert.equal(bank.fuel, fuel);
        const goal = { ...car.goal };
        strategy(g, team);
        assert.deepEqual(car.goal, goal);
        assert.equal(car.vehicle!.repair, false);
        assert.equal(bank.fuel, fuel);
        const view = {
          x: 0,
          z: 0,
          yaw: 0.2,
          zoom: 46,
          selected: [car.id],
          fog: new Uint8Array(96 * 96),
        };
        const copy = restore(snapshot(g, view));
        for (let i = 0; i < 60; i++) {
          g.step();
          copy.step();
        }
        assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
      });
for (const reason of ["unannounced", "distant", "cannon"] as const)
  test(`repair continues without a nearby artillery warning: ${reason}`, () => {
    const { g, car, bank, warning } = setup(1);
    if (reason === "unannounced") warning.age = 0;
    if (reason === "distant") warning.from = pt(25, -15);
    g.shells.push(
      reason === "cannon" ? { ...warning, kind: "armor" } : warning,
    );
    strategy(g, 1);
    assert.equal(car.vehicle!.repair, true);
    assert.equal(bank.fuel, 26);
    assert.equal(car.men[0].route.length, 0);
  });
test("an interrupted repair does not consume another payment under the remaining salvo", () => {
  const { g, car, bank, warning } = setup(0);
  resolve(g, { ...warning, to: pt(0, 15) });
  assert.equal(car.vehicle!.repair, false);
  g.shells.push(warning);
  strategy(g, 0);
  assert.equal(car.vehicle!.repair, false);
  assert.equal(bank.fuel, 26);
  assert(car.men[0].route.length > 0);
  g.shells = [];
  car.men[0].hit = 0;
  Object.assign(car.men[0], pt(0, 15));
  strategy(g, 0);
  assert.equal(
    car.vehicle!.repair,
    false,
    "the engineer is also still hit by the blast",
  );
  for (let i = 0; i < 5; i++) g.step();
  bank.fuel = 26;
  strategy(g, 0);
  assert.equal(car.vehicle!.repair, true);
  assert.equal(bank.fuel, 26 - costs.repair.fuel);
});
test("escaping a salvo does not require more fuel after paying for repair", () => {
  const { g, car, bank, warning } = setup(1);
  bank.fuel = 0;
  g.shells.push(warning);
  strategy(g, 1);
  assert.equal(car.vehicle!.repair, false);
  assert(car.men[0].route.length > 0);
  assert.equal(bank.fuel, 0);
});
