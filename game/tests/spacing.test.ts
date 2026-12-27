import test from "node:test";
import assert from "node:assert/strict";
import { village, pt, dist, occupied } from "../src/map";
import { recruit, march, alive } from "../src/units";
import { moveGroup, placement, reservations } from "../src/coverPlan";
import { tank } from "../src/armor";
for (const team of [0, 1]) {
  const sign = team ? -1 : 1;
  for (const steps of [0, 250])
    test("successive orders at a wall " + [team, steps], () => {
      const b = village(),
        a = recruit(team, 0, 19 * sign, 0),
        d = recruit(team, -5 * sign, 22 * sign, 1),
        all = [a, d],
        p = pt(-6 * sign, 6 * sign);
      moveGroup([a], p, b, all);
      for (let i = 0; i < steps; i++) march(all, b, 0.05);
      const plan = placement(d, p, b, [], all)!;
      assert.ok(plan.every((r) => r.dest.z === 8 * sign));
      moveGroup([d], p, b, all);
      assert.deepEqual(
        alive(d).map((m) => m.route.at(-1)),
        plan.map((r) => r.dest),
      );
      for (let i = 0; i < 440; i++) march(all, b, 0.05);
      const men = all.flatMap(alive);
      assert.equal(
        new Set(men.map((m) => Math.round(m.x) + "/" + Math.round(m.z))).size,
        10,
      );
      assert.ok(men.every((m) => !m.route.length));
    });
}
test("reservations reflect cancellations, casualties and boarding without reading the enemy", () => {
  const a = recruit(0, 0, 20, 0),
    b = recruit(0, 0, 10, 1),
    enemy = recruit(1, 0, -10, 2),
    all = [a, b, enemy];
  moveGroup([b], pt(0, 0), [], all);
  const pos = b.men[0].route.at(-1)!;
  assert.ok(occupied(pos, reservations([a], all)));
  b.men[0].route = [];
  assert.ok(!occupied(pos, reservations([a], all)));
  b.men[1].hp = 0;
  assert.equal(reservations([a], all).length, 4);
  b.carrier = 3;
  assert.equal(reservations([a], all).length, 0);
});
test("friendly vehicles and their wrecks keep infantry off the hull", () => {
  const a = recruit(0, 0, 20, 0),
    car = tank(0, 4, 0, 8);
  for (const hp of [100, 0]) {
    car.men[0].hp = hp;
    const plan = placement(a, pt(0, 8), [], [], [a, car])!;
    assert.ok(plan.every((r) => dist(r.dest, car.men[0]) >= 2));
  }
});

test("an arbitrary stationary soldier position is reserved without grid rounding", () => {
  const a = recruit(0, 0, 20, 0),
    b = recruit(0, 0, 10, 1);
  b.men.forEach((m) => (m.hp = 0));
  Object.assign(b.men[0], { hp: 100, x: 0.49, z: 8.49 });
  const plan = placement(a, pt(0, 8), [], [], [a, b])!;
  assert.ok(plan.every((r) => dist(r.dest, b.men[0]) >= 0.82));
});
