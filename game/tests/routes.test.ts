import { pt, dist, village, free } from "../src/map";
import { order, recruit, march } from "../src/units";
import test from "node:test";
import assert from "node:assert/strict";
for (let [x, z] of [
  [-12, 9],
  [-23, -9],
  [23, -9],
  [-6, 6],
  [0, -8],
  [7, 10],
  [11, 0],
])
  test("formation reaches " + x + "," + z, () => {
    let b = village(),
      s = recruit(0, 0, 19, 0);
    order(s, pt(x, z), b);
    for (let i = 0; i < 700; i++) march([s], b, 0.05);
    for (let m of s.men) {
      assert(!m.route.length && free(m, b, 0.2));
      assert(dist(m, pt(x, z)) < 7);
      assert(s.men.every((n) => n === m || dist(m, n) > 0.74));
    }
  });
import { tank } from "../src/armor";
test("infantry bypasses a wreck on the bridge", () => {
  const b = village(),
    s = recruit(0, 0, 6, 0),
    wreck = tank(1, 1, 0, 0);
  wreck.men[0].hp = 0;
  order(s, pt(0, -8), b);
  for (let i = 0; i < 500; i++) march([s, wreck], b, 0.05);
  assert.ok(
    s.men.every((m) => m.z < -4 && m.route.length === 0),
    JSON.stringify(s.men.map((m) => [m.x, m.z, m.route.length])),
  );
});
import { Battle } from "../src/combat";
test("a weaker gun takes the ford unless already threatened in range", () => {
  const g = new Battle(village(), 1, 1, Math.random, true);
  g.annihilation = true;
  g.think(0);
  assert.equal(g.squads[4].goal.x, 23);
  Object.assign(g.squads[4].men[0], { x: 0, z: 6 });
  Object.assign(g.squads[5].men[0], { x: 0, z: -5 });
  g.think(0);
  assert.equal(g.squads[4].vehicle!.reverse, true);
  assert.equal(g.squads[4].goal.x, 0);
  assert(g.squads[4].goal.z > 6 && g.squads[4].goal.z <= 12);
  assert.equal(g.squads[4].target, 5);
});
