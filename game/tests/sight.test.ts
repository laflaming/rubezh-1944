import test from "node:test";
import assert from "node:assert/strict";
import { tank } from "../src/armor";
import { shotPlan, bombard } from "../src/destruction";
import { pt } from "../src/map";
import { spec } from "../src/weapons";
for (const kind of ["heavy", "destroyer", "armor", "light", "scout"] as const) {
  test("preview matches accepted firing distances for " + kind, () => {
    const t = tank(0, 4, 0, 0, kind);
    const r = spec(0, kind).range;
    for (const [x, valid] of [
      [2.99, false],
      [3, true],
      [r, true],
      [r + 0.01, false],
    ] as const) {
      const p = pt(x, 0);
      const before = structuredClone(t);
      const plan = shotPlan(t, p, []);
      assert.deepEqual(t, before);
      assert.equal(plan?.valid, valid);
      assert.equal(bombard(t, p, []), valid);
      if (valid) assert.deepEqual(t.vehicle!.aim, plan?.hit);
    }
  });
}
test("preview and actual fire agree on obstruction, rubble and fences", () => {
  const t = tank(0, 4, 0, 0, "armor"),
    p = pt(14, 0);
  const wall = { x: 7, z: 0, w: 1, d: 4, kind: "wall", hp: 100 };
  const blocks = [wall, { ...wall, kind: "fence", x: 4 }];
  const plan = shotPlan(t, p, blocks)!;
  assert.ok(plan.blocked && plan.valid);
  assert.ok(plan.distance > 6 && plan.distance < 7);
  assert.ok(bombard(t, p, blocks));
  assert.deepEqual(t.vehicle!.aim, plan.hit);
  wall.hp = 0;
  assert.deepEqual(shotPlan(t, p, blocks), {
    hit: p,
    blocked: false,
    distance: 14,
    valid: true,
  });
});
test("preview refuses unsupported units and off-map orders", () => {
  const t = tank(0, 4, 0, 0, "carrier");
  assert.equal(shotPlan(t, pt(7, 0), []), undefined);
  t.vehicle!.kind = "armor";
  assert.equal(shotPlan(t, pt(36, 0), []), undefined);
  t.men[0].hp = 0;
  assert.equal(shotPlan(t, pt(7, 0), []), undefined);
});
