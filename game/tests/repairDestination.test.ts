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
        test(`AI bypasses the nearer ${isolated ? "isolated friendly" : "captured"} repair sector ${world}/${team}/covered=${covered}`, () => {
          const { g, car, bank, cut } = destinationScene(
            world,
            team,
            covered,
            isolated,
          );
          strategy(g, team);
          assert(supplied(g.supply!, team, car.goal));
          assert(dist(car.goal, g.supply!.nodes[cut]) > 5.4);
          assert(car.men[0].route.length);
          assert(dist(car.men[0].route.at(-1)!, car.goal) < 0.1);
          assert.equal(bank.fuel, 24, "planning does not charge for repair");
          assert.equal(!!car.vehicle!.coverMove?.service, covered && !isolated);
          for (let i = 0; i < 10; i++) g.step();
          const view = {
            x: car.goal.x,
            z: car.goal.z,
            yaw: 0,
            zoom: 38,
            selected: [car.id],
            fog: new Uint8Array(worlds[world].fog ** 2),
          };
          const copy = restore(snapshot(g, view));
          const payments: number[] = [];
          let repairing = false;
          for (let tick = 0; tick < 4000; tick++) {
            if (tick % 20 === 0) {
              const fuel = bank.fuel;
              const wasRepairing = !!car.vehicle!.repair;
              strategy(g, team);
              strategy(copy, team);
              if (!wasRepairing && car.vehicle!.repair)
                payments.push(fuel - bank.fuel);
            }
            g.step();
            copy.step();
            repairing ||= !!car.vehicle!.repair;
            if (car.men[0].hp === 100 && !car.vehicle!.repair) break;
          }
          assert(repairing, "tank actually reached supply and started repair");
          assert.equal(car.men[0].hp, 100);
          assert.equal(car.vehicle!.gun, false);
          assert.deepEqual(payments, [costs.repair.fuel]);
          assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
        });
