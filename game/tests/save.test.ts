import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";
import { village, pt } from "../src/map";
import { order } from "../src/units";
import { request } from "../src/supply";
import { blast } from "../src/destruction";
import test from "node:test";
import assert from "node:assert/strict";
test("serialized battle repeats same next 15 seconds", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.seed = 738;
  request(g, 0, "infantry");
  blast(g, pt(-6, 6));
  order(g.squads[0], pt(0, 0), g.blocks);
  for (let i = 0; i < 120; i++) g.step();
  const data = structuredClone(
    snapshot(g, {
      x: 4,
      z: 8,
      yaw: 0.5,
      zoom: 41,
      selected: [0],
      fog: new Uint8Array(96 * 96),
    }),
  );
  const copy = restore(data);
  assert(copy.revision > 0);
  assert(copy.supply!.teams[0].queue);
  for (let i = 0; i < 300; i++) {
    g.step();
    copy.step();
  }
  assert.equal(JSON.stringify(g), JSON.stringify(copy));
});
test("annihilation ignores score and ends on final kill", () => {
  const g = new Battle(village());
  g.annihilation = true;
  g.zone = 1;
  g.score[1] = 0.01;
  g.step();
  assert.equal(g.winner, -1);
  g.side(1).forEach((s) => s.men.forEach((m) => (m.hp = 0)));
  g.step();
  assert.equal(g.winner, 0);
});
test("orders retain their coordinates when the supplied target object changes", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  for (const s of [g.squads[0], g.squads[4]]) {
    const target = { ...g.supply!.nodes[0] };
    order(s, target, g.blocks);
    target.x += 8;
    target.contested = true;
    target.owner = 1;
    assert.deepEqual(s.goal, pt(0, 15));
  }
});
