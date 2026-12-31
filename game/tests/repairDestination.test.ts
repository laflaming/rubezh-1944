import test from "node:test";
import assert from "node:assert/strict";
import { destinationScene } from "./repairDestinationFixture";
import { strategy } from "../src/strategy";
import { costs, supplied } from "../src/supply";
import { dist } from "../src/map";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";

for (const world of ["farmland", "railway"] as const)
  for (const team of [0, 1])
    for (const covered of [false, true])
      for (const isolated of [false, true])
        test(`AI uses real engineers beside the ${isolated ? "isolated friendly" : "captured"} field repair sector ${world}/${team}/covered=${covered}`, () => {
          const { g, car, bank, cut } = destinationScene(
            world,
            team,
            covered,
            isolated,
          );
          strategy(g, team);
          assert(
            car.vehicle!.repair,
            "a nearby engineer starts a field repair without a supply destination",
          );
          assert.equal(bank.fuel, 24 - costs.repair.fuel);
          const view = {
            x: car.men[0].x,
            z: car.men[0].z,
            yaw: 0,
            zoom: 38,
            selected: [car.id],
            fog: new Uint8Array(worlds[world].fog ** 2),
          };
          const copy = restore(snapshot(g, view));
          for (let tick = 0; tick < 400; tick++) {
            g.step();
            copy.step();
          }
          assert.equal(car.men[0].hp, 100);
          assert.equal(car.vehicle!.gun, false);
          assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
        });
