import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { restore, snapshot } from "../src/save";
import { worlds } from "../src/worlds";
const payload = JSON.parse(readFileSync("reports/barrageSoak85.json", "utf8"));
payload.save.view.fog = new Uint8Array(payload.save.view.fog);
const g = restore(payload.save);
for (let i = 0; i < 1800; i++) g.step();
assert.equal(g.winner, -1);
assert(g.revision > 0);
assert(g.craters.length > 0);
const point = g.craters.at(-1)!;
Object.assign(g.squads[4].men[0], {
  x: point.x + 2,
  z: point.z + 2,
  hp: 0,
  route: [],
});
const data = snapshot(g, {
  x: point.x,
  z: point.z,
  yaw: 0.6,
  zoom: 26,
  selected: [0],
  fog: new Uint8Array(worlds[g.worldId].fog ** 2).fill(255),
});
writeFileSync(
  "reports/contextRestore85.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
console.log(
  JSON.stringify({
    time: g.time,
    revision: g.revision,
    craters: g.craters.length,
    focus: point,
  }),
);
