import { Battle } from "../src/combat";
import { recruit } from "../src/units";
import { village, free } from "../src/map";
import { snapshot } from "../src/save";
import { population, popCap } from "../src/supply";
import assert from "node:assert/strict";
export function full() {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.next = 999;
  g.seed = 19440606;
  g.squads = [];
  for (const [x, z] of [
    [-2, 4],
    [2, 5],
    [-6, 3.5],
    [6, 4],
    [-4, 8],
    [2, 8],
  ])
    for (const t of [0, 1]) {
      const d = t ? -1 : 1;
      const s = recruit(t, x * d, z * d, g.squads.length);
      for (const m of s.men) assert.ok(free(m, g.blocks));
      g.squads.push(s);
    }
  // Keep the two original rifle cards first on each side.
  g.squads = [0, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx, id) => ({
    ...g.squads[idx],
    id,
  }));
  for (const t of [0, 1]) assert.equal(population(g, t), popCap);
  return snapshot(g, {
    x: 0,
    z: 0,
    zoom: 36,
    yaw: 0.27,
    selected: [0],
    fog: new Uint8Array(9216),
  });
}
