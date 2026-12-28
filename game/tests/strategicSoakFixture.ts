import { writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive } from "../src/units";
import { free } from "../src/map";
import { population, popCap } from "../src/supply";
import { charge } from "../src/weapons";
import { snapshot } from "../src/save";
const g = new Battle(
  createMap("railway"),
  0,
  2,
  Math.random,
  true,
  true,
  false,
  [2, 1],
);
g.seed = 19440723;
// Stress fixture only: longer victory clock, ordinary units, weapons and economy.
g.score = [900, 900];
for (const team of [0, 1])
  for (const x of [-8, 8]) {
    const s = recruit(
      team,
      x,
      (team ? -1 : 1) * (worlds.railway.base - 2),
      g.squads.length,
      false,
      g.armies[team],
    );
    assert(alive(s).every((m) => free(m, g.blocks)));
    g.squads.push(s);
  }
for (const team of [0, 1]) assert.equal(population(g, team), 28);
assert(population(g, 0) <= popCap);
const d = snapshot(g, {
  x: 0,
  z: worlds.railway.hub - 4,
  yaw: 0.27,
  zoom: 46,
  selected: [0],
  fog: new Uint8Array(384 ** 2),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/strategicSoak78.json",
  JSON.stringify({
    save: { ...d, view: { ...d.view, fog: Array.from(d.view.fog) } },
    charge,
  }),
);
