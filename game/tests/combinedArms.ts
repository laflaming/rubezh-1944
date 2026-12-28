import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { createMap } from "../src/maps";
import { worlds, type WorldId } from "../src/worlds";
import { strategy } from "../src/strategy";
import { population, popCap } from "../src/supply";
import { snapshot, restore } from "../src/save";

// Automated opponents exercise the same economy, damage, repairs and artillery
// as a normal battle. Simulation time is independent of graphics and wall time.
const worldId = (process.argv.find((a) => a.startsWith("--world="))?.slice(8) ??
  "crossing") as WorldId;
for (const seed of [19440606, 19441011, 19441012]) {
  const g = new Battle(
    worldId === "crossing" ? village() : createMap(worldId),
    0,
    2,
    Math.random,
    true,
    true,
    false,
    [process.argv.includes("--soviet") ? 2 : 0, 1],
  );
  g.seed = seed;
  g.next = Infinity;
  const view = {
    x: 0,
    z: 0,
    zoom: 38,
    yaw: 0.27,
    selected: [0],
    fog: new Uint8Array(worlds[worldId].fog ** 2),
  };
  let loaded: Battle | undefined,
    compared = 0,
    maxSquads = 0,
    maxShells = 0,
    maxRevision = 0;
  const begin = performance.now();
  for (
    let tick = 0;
    tick < (worldId === "crossing" ? 3600 : 12000) && g.winner < 0;
    tick++
  ) {
    if (tick % 25 === 0)
      for (const team of [0, 1]) {
        strategy(g, team);
        if (loaded) strategy(loaded, team);
      }
    g.step();
    if (loaded) {
      loaded.step();
      assert.deepEqual(snapshot(loaded, view).state, snapshot(g, view).state);
      compared++;
    }
    for (const team of [0, 1]) assert(population(g, team) <= popCap);
    for (const s of g.squads)
      for (const m of s.men) assert(Number.isFinite(m.x + m.z + m.hp));
    maxSquads = Math.max(maxSquads, g.squads.length);
    maxShells = Math.max(maxShells, g.shells.length);
    maxRevision = Math.max(maxRevision, g.revision);
    if (tick === 799 && g.winner < 0) loaded = restore(snapshot(g, view));
    // Compare 15 seconds of continuation, then keep just the original match.
    if (compared === 300) loaded = undefined;
  }
  console.log(
    JSON.stringify({
      seed,
      worldId,
      armies: g.armies,
      simulatedSeconds: g.time,
      winner: g.winner,
      compared,
      maxSquads,
      maxShells,
      maxRevision,
      survivors: [population(g, 0), population(g, 1)],
      elapsedMs: performance.now() - begin,
    }),
  );
}
