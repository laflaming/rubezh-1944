import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { recruit, alive } from "../src/units";
import { tank } from "../src/armor";
import { pt, free } from "../src/map";
import { population } from "../src/supply";
import { charge, battery, hullRadius } from "../src/weapons";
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
g.seed = 19440805;
g.score = [900, 900];
g.squads[5] = tank(1, 5, 4, -125, "heavy", 1);
for (const team of [0, 1]) {
  const sign = team ? -1 : 1;
  g.squads.push(
    recruit(
      team,
      12,
      sign * (worlds.railway.base - 2),
      g.squads.length,
      true,
      g.armies[team],
    ),
  );
}
g.squads.push(tank(0, g.squads.length, -10, 125, "destroyer", 2));
g.squads.push(tank(1, g.squads.length, -10, -125, "carrier", 1));
for (const s of g.squads) {
  assert(
    alive(s).every((m) =>
      free(m, g.blocks, s.vehicle ? hullRadius(s.vehicle.kind) : 0.32),
    ),
  );
}
assert.equal(population(g, 0), 30);
assert.equal(population(g, 1), 30);

// Test-only accelerated fire missions, ordinary shell damage and building rules.
// They are deliberately scheduled more often than the normal battery cooldown.
const targets = g.blocks.filter(
  (b) => ["house", "wall"].includes(b.kind) && Math.abs(b.z) < 100,
);
for (let mission = 0; mission < 40; mission++) {
  const target = targets[(mission * 7) % targets.length];
  for (let round = 0; round < battery.rounds; round++) {
    const angle = g.random() * 2 * Math.PI,
      radius = round ? Math.sqrt(g.random()) * battery.spread : 0;
    g.shells.push({
      team: mission % 2,
      kind: "barrage",
      from: pt(target.x, target.z),
      to: pt(
        target.x + Math.cos(angle) * radius,
        target.z + Math.sin(angle) * radius,
      ),
      age: -mission * 9,
      duration: battery.delay + round * battery.interval,
    });
  }
}
const data = snapshot(g, {
  x: 0,
  z: worlds.railway.hub - 4,
  yaw: 0.27,
  zoom: 46,
  selected: [0],
  fog: new Uint8Array(worlds.railway.fog ** 2),
});
const name =
  process.argv.find((a) => a.startsWith("--name="))?.slice(7) ??
  "barrageSoak85";
assert(/^[A-Za-z0-9-]+$/.test(name));
mkdirSync("reports", { recursive: true });
writeFileSync(
  `reports/${name}.json`,
  JSON.stringify({
    save: { ...data, view: { ...data.view, fog: Array.from(data.view.fog) } },
    charge,
  }),
);
console.log(
  JSON.stringify({
    population: [population(g, 0), population(g, 1)],
    squads: g.squads.length,
    shells: g.shells.length,
    blocks: g.blocks.length,
  }),
);
