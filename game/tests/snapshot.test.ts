import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";
import { village, pt } from "../src/map";
import { order } from "../src/units";
import { request } from "../src/supply";
function fixture() {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.seed = 735;
  request(g, 0, "infantry");
  order(g.squads[0], pt(0, 0), g.blocks);
  const view = {
    x: 1,
    z: 12,
    yaw: 0.4,
    zoom: 46,
    selected: [0],
    groups: [[0, 1]],
    reports: [{ id: 2, x: 0, z: -10, time: 0, vehicle: false }],
    fog: new Uint8Array(96 * 96),
  };
  return { g, view };
}
test("snapshot stays at its capture tick while source battle and view continue", () => {
  const { g, view } = fixture();
  const saved = snapshot(g, view),
    expected = structuredClone(saved);
  for (let i = 0; i < 240; i++) g.step();
  view.selected.push(1);
  view.groups[0].pop();
  view.reports[0].x = 18;
  view.fog[0] = 255;
  assert.deepEqual(saved, expected);
  assert.notEqual(g.supply!.teams[0].queue, saved.state.supply!.teams[0].queue);
  assert.notEqual(g.squads[0].men[0].z, saved.state.squads[0].men[0].z);
});
test("loading and advancing one copy cannot change its saved source or another load", () => {
  const { g, view } = fixture(),
    saved = snapshot(g, view),
    expected = structuredClone(saved);
  const first = restore(saved),
    second = restore(saved);
  for (let i = 0; i < 300; i++) first.step();
  assert.deepEqual(saved, expected);
  assert.notEqual(first.squads[0].men[0].z, second.squads[0].men[0].z);
  const fresh = restore(saved);
  for (let i = 0; i < 300; i++) {
    second.step();
    fresh.step();
  }
  assert.equal(JSON.stringify(second), JSON.stringify(fresh));
  assert.equal(JSON.stringify(first), JSON.stringify(second));
});
