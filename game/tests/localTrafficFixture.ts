import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
import { vehicleObstacles } from "../src/mobility";
import { driveCorridor } from "../src/vehicleSteering";
import { snapshot } from "../src/save";
const g = new Battle(
  createMap("railway"),
  0,
  0,
  Math.random,
  true,
  false,
  false,
  [2, 1],
);
g.next = 1e6;
g.seed = 19440623;
for (const s of g.squads)
  for (const m of s.men) {
    m.hp = 0;
    m.cool = 999;
  }
Object.assign(g.squads[2].men[0], pt(110, -110), { hp: 100 });
g.squads[2].goal = pt(110, -110);
let chosen;
search: for (const z of [60, 80, 40])
  for (let x = -100; x < 100; x += 5) {
    const from = pt(x + 0.13, z + 0.27),
      to = pt(x + 0.13, z + 30.27);
    if (!driveCorridor(from, to, vehicleObstacles(g.blocks, "armor"), 1.64))
      continue;
    const a = tank(0, 4, from.x, from.z, "armor", 2),
      b = tank(0, 6, to.x, to.z, "armor", 2);
    a.men[0].angle = 0;
    b.men[0].angle = Math.PI;
    order(a, to, g.blocks);
    order(b, from, g.blocks);
    const copy = structuredClone([a, b]);
    let used = false;
    for (let i = 0; i < 1000; i++)
      for (const s of copy) {
        drive(s, g.blocks, copy, 0.05);
        used ||= !!s.vehicle!.traffic?.frame;
      }
    if (!used || copy.some((s) => dist(s.men[0], s.goal) > 0.75)) continue;
    chosen = { a, b };
    break search;
  }
assert(chosen);
g.squads[4] = chosen.a;
g.squads.push(chosen.b);
for (const s of [chosen.a, chosen.b]) s.men[0].cool = 999;
const data = snapshot(g, {
  x: chosen.a.men[0].x,
  z: (chosen.a.men[0].z + chosen.b.men[0].z) / 2,
  yaw: 0.12,
  zoom: 48,
  selected: [6],
  fog: new Uint8Array(384 ** 2).fill(1),
});
writeFileSync(
  "reports/local88-fixture.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
console.log(
  JSON.stringify({
    from: pt(chosen.a.men[0].x, chosen.a.men[0].z),
    to: pt(chosen.b.men[0].x, chosen.b.men[0].z),
  }),
);
