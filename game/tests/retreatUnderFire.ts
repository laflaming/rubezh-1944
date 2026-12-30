import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive, order } from "../src/units";
import { tank } from "../src/armor";
import { pt, dist, slot } from "../src/map";
import { moveMixed } from "../src/mixedMove";
import { snapshot, restore } from "../src/save";

const pursuit = process.argv.includes("--pursuit");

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
    const enemy = pursuit
      ? tank(1 - team, 2, 0, z - sign * 14, "armor", team ? 2 : 1)
      : recruit(1 - team, 0, z - sign * 12, 2);
    const enemyStart = { ...enemy.men[0] };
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
      if (pursuit && tick % 25 === 0) {
        for (const battle of copy ? [g, copy] : [g]) {
          const pursuer = battle.squads[2];
          if (alive(pursuer).length) {
            order(pursuer, battle.squads[1].men[0], battle.blocks);
            pursuer.target = 1;
          }
        }
      }
      g.step();
      shots += g.shots.filter(
        (shot) =>
          shot.age === 0 &&
          (pursuit
            ? dist(shot.from, enemy.men[0]) < 0.1
            : shot.from.z * sign < z * sign - 5),
      ).length;
      if (copy) {
        copy.step();
        assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
        compared++;
      }
      if (tick === 39) copy = restore(snapshot(g, view));
      for (const unit of [inf, car]) {
        if (!alive(unit).length) continue;
        assert(unit.forceMarch);
        assert.equal(unit.marchContact, undefined);
        assert.deepEqual(unit.goal, goals[unit.id]);
      }
    }
    assert(shots > 0);
    assert(compared > 100);
    if (!pursuit) assert(alive(inf).length);
    if (!pursuit && car.men[0].hp > 0) assert(dist(car.men[0], car.goal) < 0.4);
    if (pursuit) assert(dist(enemyStart, enemy.men[0]) > 5);
    if (!pursuit) assert(alive(inf).every((m) => !m.route.length));
    console.log(
      JSON.stringify({
        pursuit,
        map,
        team,
        shots,
        compared,
        survivors: alive(inf).length,
        hp: car.men[0].hp,
        remaining: dist(car.men[0], car.goal),
        engine: car.vehicle!.engine,
        tracks: car.vehicle!.tracks,
        activeRoute: car.men[0].route.length,
        winner: g.winner,
        time: g.time,
      }),
    );
  }
