import test from "node:test";
import assert from "node:assert/strict";
import { fixture, cutBoth, place } from "./repairSupplyFixture";
import { request, costs, supplied } from "../src/supply";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";
import { cancelEngineering } from "../src/engineer";
for (const world of ["farmland", "railway"] as const)
  for (const team of [0, 1])
    test(`engineer field repairs remain independent of captured supply links ${world}/${team}`, () => {
      const f = fixture(world, team),
        { g, car } = f;
      cutBoth(f);
      assert(!supplied(g.supply!, team, car.men[0]));
      const bank = g.supply!.teams[team],
        fuel = bank.fuel;
      assert.equal(request(g, team, "repair", car), "");
      assert.equal(bank.fuel, fuel - costs.repair.fuel);
      const view = {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 30,
        selected: [car.id],
        fog: new Uint8Array(worlds[world].fog ** 2),
      };
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 60; i++) {
        g.step();
        copy.step();
      }
      assert(car.men[0].hp > 20);
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
      const worker = g.side(team).find((s) => s.engineer)!;
      cancelEngineering(g, worker);
      const hp = car.men[0].hp;
      for (let i = 0; i < 20; i++) g.step();
      assert.equal(car.men[0].hp, hp);
    });
