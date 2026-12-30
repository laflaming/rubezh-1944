import test from "node:test";
import assert from "node:assert/strict";
import { fixture, advance, place, reconnect } from "./repairSupplyFixture";
import { request, costs, supplied } from "../src/supply";
import { center } from "../src/units";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";

for (const world of ["farmland", "railway"] as const)
  for (const team of [0, 1])
    test(`Repair survives an alternate link, stops after capture and resumes after recapture ${world}/${team}`, () => {
      const f = fixture(world, team),
        { g, car, a, b, enemies } = f;
      const bank = g.supply!.teams[team],
        before = bank.fuel;
      assert.equal(request(g, team, "repair", car), "");
      assert.equal(bank.fuel, before - costs.repair.fuel);
      advance(g, () => g.supply!.nodes[a].owner !== team);
      assert(
        supplied(g.supply!, team, center(car)),
        "the second link still supplies the tank",
      );
      assert(car.vehicle!.repair);
      assert(car.men[0].hp > 20);
      place(enemies[1], g.supply!.nodes[b]);
      advance(g, () => !supplied(g.supply!, team, center(car)));
      assert(!car.vehicle!.repair);
      const hp = car.men[0].hp;
      assert(hp < 100);
      for (let i = 0; i < 20; i++) g.step();
      assert.equal(car.men[0].hp, hp, "disconnected tank cannot heal");
      assert.equal(
        request(g, team, "repair", car),
        "Нужна база или связанный сектор",
      );
      const copy = restore(
        snapshot(g, {
          x: 0,
          z: 0,
          yaw: 0,
          zoom: 30,
          selected: [car.id],
          fog: new Uint8Array(worlds[world].fog ** 2),
        }),
      );
      for (let i = 0; i < 20; i++) {
        g.step();
        copy.step();
      }
      assert.deepEqual(
        copy.squads[car.id],
        car,
        "interrupted repair survives loading",
      );
      assert.deepEqual(copy.supply, g.supply);
      reconnect(f);
      assert.equal(
        car.men[0].hp,
        hp,
        "reconnection does not resume a paid order automatically",
      );
      const fuel = bank.fuel;
      assert.equal(request(g, team, "repair", car), "");
      assert.equal(bank.fuel, fuel - costs.repair.fuel);
      advance(g, () => !car.vehicle!.repair, 600);
      assert.equal(car.men[0].hp, 100);
      assert.equal(car.vehicle!.engine, false);
      assert.equal(car.vehicle!.tracks, false);
      assert.equal(car.vehicle!.gun, false);
    });
