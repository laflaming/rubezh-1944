import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { pt, dist } from "../src/map";
import { driveCorridor } from "../src/vehicleSteering";
import { vehicleObstacles } from "../src/mobility";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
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
      goal = pt(x + 0.13, z + 30.27);
    if (!driveCorridor(from, goal, vehicleObstacles(g.blocks, "light"), 1.83))
      continue;
    const s = tank(0, 4, from.x, from.z, "light", 2),
      wreck = tank(1, 5, from.x, from.z + 15, "heavy", 1);
    s.men[0].angle = 0;
    wreck.men[0].hp = 0;
    order(s, goal, g.blocks);
    const copy = structuredClone(s);
    for (let i = 0; i < 600; i++) drive(copy, g.blocks, [copy, wreck], 0.05);
    if (dist(copy.men[0], goal) > 0.75) continue;
    chosen = { s, wreck };
    break search;
  }
assert(chosen);
g.squads[4] = chosen.s;
g.squads[5] = chosen.wreck;
chosen.s.men[0].cool = 999;
const data = snapshot(g, {
  x: chosen.wreck.men[0].x,
  z: chosen.wreck.men[0].z - 2,
  yaw: 0.12,
  zoom: 44,
  selected: [4],
  fog: new Uint8Array(384 ** 2).fill(1),
});
writeFileSync(
  "reports/hull87-fixture.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
console.log(
  JSON.stringify({
    from: pt(chosen.s.men[0].x, chosen.s.men[0].z),
    goal: chosen.s.goal,
    wreck: pt(chosen.wreck.men[0].x, chosen.wreck.men[0].z),
  }),
);
