import assert from "node:assert/strict";
import test from "node:test";
import { placement } from "../src/coverPlan";
import { recruit, order, alive } from "../src/units";
import { tank } from "../src/armor";
import { pt, free } from "../src/map";
const wall = { x: 0, z: 8, w: 7, d: 0.6, kind: "wall", hp: 100 };
for (const team of [0, 1]) {
  test("formation preview and orders use the same wall slots " + team, () => {
    const s = recruit(team, 0, team ? 4 : 15, 0),
      before = structuredClone(s);
    const points = placement(s, wall, [wall], [])!;
    assert.deepEqual(s, before);
    assert.equal(points.length, 5);
    assert.ok(points.every((p) => p.quality === 0.62 && free(p.dest, [wall])));
    order(s, wall, [wall]);
    assert.deepEqual(
      alive(s).map((m) => m.route.at(-1)),
      points.map((p) => p.dest),
    );
  });
}
test("a flanking enemy negates wall protection and damage changes the estimate", () => {
  const s = recruit(0, 0, 15, 0);
  const plan = (hp: number, enemy = pt(0, 0)) =>
    placement(s, wall, [{ ...wall, hp }], [enemy])!;
  assert.ok(plan(100, pt(0, 13)).every((p) => p.quality === 0));
  assert.ok(plan(55).every((p) => p.quality === 0.39));
  assert.ok(plan(0).every((p) => p.quality <= 0.3));
});
test("preview omits casualties and rejects housing, vehicles and out of bounds orders", () => {
  const s = recruit(0, 0, 16, 0, true);
  s.men[0].hp = 0;
  assert.equal(placement(s, wall, [wall], [])?.length, 2);
  assert.equal(placement(s, wall, [{ ...wall, kind: "house" }], []), undefined);
  assert.equal(placement(tank(0, 4, 1, 2), wall, [wall], []), undefined);
  assert.equal(placement(s, pt(0, 39), [], []), undefined);
});
