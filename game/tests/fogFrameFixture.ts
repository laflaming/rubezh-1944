import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { restore, snapshot, type Save } from "../src/save";
import { order } from "../src/units";
import { dist, pt } from "../src/map";

const { save } = JSON.parse(readFileSync("reports/barrageSoak91.json", "utf8"));
const data = {
  ...save,
  view: { ...save.view, fog: Uint8Array.from(save.view.fog) },
} as Save;
const g = restore(data);
g.next = 1e6;
g.shells = [];
data.view.x = 0;
data.view.z = 122;
const pack = () => {
  const value = snapshot(g, data.view);
  return { ...value, view: { ...value.view, fog: Array.from(value.view.fog) } };
};
const stationary = pack();
for (const s of g.side(0)) {
  const m = s.men[0];
  order(s, pt(m.x, 72), g.blocks);
  const end = m.route.at(-1);
  assert(end && dist(end, m) > 25);
}
const moving = pack();
for (const [name, state] of Object.entries({ stationary, moving })) {
  const test = restore({
    ...state,
    view: { ...state.view, fog: Uint8Array.from(state.view.fog) },
  });
  const before = test
    .side(0)
    .flatMap((s) => s.men.map((m) => ({ x: m.x, z: m.z })));
  for (let i = 0; i < 110; i++) test.step();
  const after = test.side(0).flatMap((s) => s.men);
  const changes = after.filter((m, i) => dist(m, before[i]) > 1).length;
  assert.equal(after.length, before.length);
  if (name === "moving") assert(changes > 0);
  else assert(after.every((m, i) => dist(m, before[i]) === 0));
  console.log(JSON.stringify({ name, observers: before.length, changes }));
}
writeFileSync(
  "reports/fogFrame99.json",
  JSON.stringify({ stationary, moving }),
);
