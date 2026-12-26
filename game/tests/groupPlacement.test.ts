import assert from "node:assert/strict";
import test from "node:test";
import { placement, moveGroup, canPlace } from "../src/coverPlan";
import { pt, village, dist, free } from "../src/map";
import { recruit, march, alive } from "../src/units";
import { tank } from "../src/armor";
for (const team of [0, 1]) {
  const sign = team ? -1 : 1;
  for (const p of [pt(-6 * sign, 6 * sign), pt(0, 0), pt(23, 0), pt(-23, 0)]) {
    test(
      "two squads arrive in distinct preview slots " + [team, p.x, p.z],
      () => {
        const b = village(),
          s = [
            recruit(team, 0, sign * 19, 0),
            recruit(team, -5 * sign, sign * 22, 1),
          ];
        const before = structuredClone(s);
        const plan = placement(s, p, b, [])!;
        assert.deepEqual(s, before);
        assert.equal(plan.length, 10);
        assert.equal(
          new Set(plan.map((r) => r.dest.x + "/" + r.dest.z)).size,
          10,
        );
        assert.ok(plan.every((r) => free(r.dest, b)));
        if (p.z) assert.ok(plan.every((r) => r.quality > 0.5));
        moveGroup(s, p, b);
        const men = s.flatMap(alive);
        assert.deepEqual(
          men.map((m) => m.route.at(-1)),
          plan.map((r) => r.dest),
        );
        for (let i = 0; i < 500; i++) march(s, b, 0.05);
        assert.ok(men.every((m, i) => dist(m, plan[i].dest) < 0.25));
      },
    );
  }
}
test("wall assignments respect casualties and gun crews", () => {
  const a = recruit(0, 0, 19, 0),
    b = recruit(0, -5, 22, 1, true);
  a.men[1].hp = 0;
  const plan = placement([a, b], pt(-6, 6), village(), [])!;
  assert.equal(plan.length, 7);
  assert.equal(new Set(plan.map((r) => r.dest.x + "/" + r.dest.z)).size, 7);
  assert.equal(canPlace([a, tank(0, 4, 4, 20)]), false);
  b.boarding = 4;
  assert.equal(canPlace([a, b]), false);
});
test("returning squads queue on their current bank", () => {
  const s = [recruit(0, 0, -15, 0), recruit(0, 2, -18, 1)];
  const plan = placement(s, pt(0, 0), village(), [])!;
  assert.ok(plan.filter((p) => p.squad === 1).every((p) => p.dest.z < 0));
});
