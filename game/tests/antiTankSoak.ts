import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds, type WorldId } from "../src/worlds";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
import { population, popCap } from "../src/supply";
const map = process.argv[2] as WorldId;
assert(Object.hasOwn(worlds, map), "Укажите идентификатор карты");
const standard = process.argv.includes("--standard");
for (const seed of [19440606, 19441011, 19441012])
  for (const mirrored of standard ? [false, true] : [false])
    for (const player of standard ? [0, 1] : [seed % 2])
      run(seed, mirrored, player);

function run(seed: number, mirrored: boolean, player: number) {
  const g = new Battle(
    createMap(map),
    player,
    2,
    Math.random,
    true,
    true,
    false,
    mirrored ? [1, 2] : [2, 1],
  );
  g.seed = seed;
  g.next = Infinity;
  if (!standard) g.score = [450, 450];
  const view = {
    x: 0,
    z: 0,
    zoom: 42,
    yaw: 0.27,
    selected: [0],
    fog: new Uint8Array(worlds[map].fog ** 2),
  };
  let replay: Battle | undefined;
  let uses = 0,
    compared = 0,
    maxRoster = 0,
    maxShots = 0;
  const prior = new Map<number, number>();
  const begin = performance.now();
  for (let tick = 0; tick < 12000 && g.winner < 0; tick++) {
    if (tick % 25 === 0)
      for (const side of mirrored ? [1, 0] : [0, 1]) {
        strategy(g, side);
        if (replay) strategy(replay, side);
      }
    g.step();
    if (replay) {
      replay.step();
      assert.deepEqual(snapshot(replay, view).state, snapshot(g, view).state);
      if (++compared === 300) replay = undefined;
    }
    if (tick === 1199) replay = restore(snapshot(g, view));
    maxRoster = Math.max(maxRoster, g.squads.length);
    maxShots = Math.max(maxShots, g.shots.length);
    for (const s of g.squads) {
      const due = (s as typeof s & { nextAntiTank?: number }).nextAntiTank;
      if (due != null && due !== prior.get(s.id)) {
        uses++;
        prior.set(s.id, due);
      }
      for (const m of s.men) assert(Number.isFinite(m.x + m.z + m.hp));
    }
    for (const team of [0, 1]) {
      assert(population(g, team) <= popCap);
      const { ammo, fuel, men } = g.supply!.teams[team];
      assert(
        ammo >= 0 &&
          ammo <= 180 &&
          fuel >= 0 &&
          fuel <= 150 &&
          men >= 0 &&
          men <= 480,
      );
    }
  }
  console.log(
    JSON.stringify({
      map,
      seed,
      player: g.player,
      armies: g.armies,
      standard,
      time: +g.time.toFixed(2),
      winner: g.winner,
      score: g.score.map((x) => +x.toFixed(1)),
      uses,
      compared,
      maxRoster,
      maxShots,
      elapsedMs: Math.round(performance.now() - begin),
    }),
  );
}
