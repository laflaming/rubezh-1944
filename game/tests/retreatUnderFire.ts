import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive } from "../src/units";
import { tank } from "../src/armor";
import { pt, dist, slot } from "../src/map";
import { moveMixed } from "../src/mixedMove";
import { snapshot, restore } from "../src/save";

for (const map of ["farmland", "railway"] as const)
  for (const team of [0, 1]) {
    const sign = team ? -1 : 1;
    const g = new Battle(createMap(map), team, 1, Math.random, true);
    g.next = Infinity;
    g.seed = 19440606;
    g.score = [900, 900];
    const z = sign * (worlds[map].base - 25);
    const inf = recruit(team, 0, z, 0);
    const car = tank(team, 1, 0, z - sign * 5, "armor", team ? 1 : 2);
    const enemy = recruit(1 - team, 0, z - sign * 12, 2);
    const parked = [];
    for (const man of [...inf.men, ...enemy.men]) {
      Object.assign(man, slot(man, g.blocks, parked));
      parked.push(pt(man.x, man.z));
    }
    g.squads = [inf, car, enemy];
    assert.equal(
      moveMixed(
        [car, inf],
        pt(0, sign * (worlds[map].base - 5)),
        g.blocks,
        g.squads,
        true,
      ),
      0,
    );
    const goals = g.squads.slice(0, 2).map((s) => ({ ...s.goal }));
    const view = {
      x: 0,
      z,
      zoom: 38,
      yaw: 0,
      selected: [0, 1],
      fog: new Uint8Array(worlds[map].fog ** 2),
    };
    let copy: Battle | undefined;
    let compared = 0,
      shots = 0;
    for (let tick = 0; tick < 600 && g.winner < 0; tick++) {
      g.step();
      shots += g.shots.filter(
        (shot) => shot.age === 0 && shot.from.z * sign < z * sign - 5,
      ).length;
      if (copy) {
        copy.step();
        assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
        compared++;
      }
      if (tick === 39) copy = restore(snapshot(g, view));
      for (const unit of [inf, car]) {
        assert(unit.forceMarch);
        assert.equal(unit.marchContact, undefined);
        assert.deepEqual(unit.goal, goals[unit.id]);
      }
    }
    assert(shots > 0);
    assert(compared > 100);
    assert(alive(inf).length);
    assert(dist(car.men[0], car.goal) < 0.4);
    assert(alive(inf).every((m) => !m.route.length));
    console.log(
      JSON.stringify({
        map,
        team,
        shots,
        compared,
        survivors: alive(inf).length,
        hp: car.men[0].hp,
        time: g.time,
      }),
    );
  }
