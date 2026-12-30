import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive } from "../src/units";
import { tank } from "../src/armor";
import { pt, dist, slot, free } from "../src/map";
import { moveMixed } from "../src/mixedMove";
import { snapshot, restore } from "../src/save";
import { request } from "../src/supply";

for (const map of ["valley", "farmland"] as const)
  for (const team of [0, 1])
    for (const x of worlds[map].bridges) {
      const sign = team ? -1 : 1;
      const g = new Battle(createMap(map), team, 1, Math.random, true, true);
      g.next = Infinity;
      g.seed = 19440606;
      g.score = [900, 900];
      const infantry = recruit(team, x, -sign * 6, 0);
      const car = tank(team, 1, x, -sign * 12, "armor", team ? 1 : 2);
      const enemy = recruit(1 - team, x, -sign * 22, 2);
      const reserved = [];
      for (const m of [...infantry.men, ...enemy.men]) {
        Object.assign(m, slot(m, g.blocks, reserved));
        reserved.push(pt(m.x, m.z));
        m.cool = 999;
      }
      car.men[0].cool = 999;
      g.squads = [infantry, car, enemy];
      assert.equal(
        request(g, 1 - team, "barrage", undefined, pt(x, -sign * 6)),
        "",
      );
      assert.equal(
        moveMixed([car, infantry], pt(x, sign * 18), g.blocks, g.squads, true),
        0,
      );
      const goals = [structuredClone(infantry.goal), structuredClone(car.goal)];
      const view = {
        x,
        z: 0,
        yaw: 0,
        zoom: 38,
        selected: [0, 1],
        fog: new Uint8Array(worlds[map].fog ** 2),
      };
      let copy: Battle | undefined;
      let compared = 0,
        impacts = 0;
      for (let tick = 0; tick < 1200 && g.winner < 0; tick++) {
        const shells = g.shells.length;
        g.step();
        impacts += Math.max(0, shells - g.shells.length);
        if (copy) {
          copy.step();
          assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
          compared++;
        }
        if (tick === 19) copy = restore(snapshot(g, view));
        for (const s of [infantry, car])
          if (alive(s).length) {
            assert.deepEqual(s.goal, goals[s.id]);
            assert.equal(s.marchContact, undefined);
            assert(s.forceMarch);
            assert(alive(s).every((m) => free(m, g.blocks, 0.12)));
          }
      }
      assert(impacts > 0);
      assert(compared > 100);
      assert(alive(infantry).length > 0);
      assert(dist(car.men[0], car.goal) < 0.4);
      assert(alive(infantry).every((m) => !m.route.length));
      console.log(
        JSON.stringify({
          map,
          team,
          x,
          impacts,
          compared,
          survivors: alive(infantry).length,
          hp: car.men[0].hp,
          time: g.time,
        }),
      );
    }
