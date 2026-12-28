import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive } from "../src/units";
import { free } from "../src/map";
import { population, popCap } from "../src/supply";
import { snapshot } from "../src/save";
const g = new Battle(
  createMap("forest"),
  0,
  2,
  Math.random,
  true,
  true,
  false,
  [2, 1],
);
g.seed = 19440623;
for (const team of [0, 1])
  for (const [x, z] of [
    [-8, 80],
    [8, 84],
  ]) {
    const s = recruit(
      team,
      x,
      (team ? -1 : 1) * z,
      g.squads.length,
      false,
      g.armies[team],
    );
    assert(alive(s).every((m) => free(m, g.blocks)));
    g.squads.push(s);
  }
for (const team of [0, 1]) assert.equal(population(g, team), 28);
assert(population(g, 0) <= popCap);
const save = snapshot(g, {
  x: 0,
  z: worlds.forest.hub - 4,
  zoom: 46,
  yaw: 0.27,
  selected: [0],
  fog: new Uint8Array(256 ** 2),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/endurance71.json",
  JSON.stringify({
    ...save,
    view: { ...save.view, fog: Array.from(save.view.fog) },
  }),
);
