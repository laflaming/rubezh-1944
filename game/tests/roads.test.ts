import test from "node:test";
import assert from "node:assert/strict";
import { drive, tank } from "../src/armor";
import { village, pt, dist, free, path } from "../src/map";
import { order } from "../src/units";
import { hullRadius } from "../src/weapons";
for (const side of [0, 1]) {
  const sign = side ? -1 : 1;
  test(
    "Heavy reinforcements leave headquarters by the main road " + side,
    () => {
      const blocks = village(),
        car = tank(side, 4, 0, 30 * sign, "heavy"),
        m = car.men[0],
        dest = pt(0, 0);
      order(car, dest, blocks);
      assert.equal(m.route.length, 30);
      for (let i = 0; i < 220; i++) {
        drive(car, blocks, [car], 0.05);
        assert.ok(free(m, blocks, hullRadius("heavy") - 0.12));
        assert.ok(Math.abs(m.x) < 0.1);
      }
      assert.ok(dist(m, dest) < 0.25);
    },
  );
  test(
    "A long detour on an old save ends at the ford instead of the bank " + side,
    () => {
      const blocks = village();
      for (const b of blocks)
        if (b.kind === "wall" && Math.abs(b.z) === 23) b.x = 3 * Math.sign(b.z);
      const dest = pt(-23 * sign, 0);
      const route = path(pt(0, 30 * sign), dest, blocks, hullRadius("heavy"));
      assert.deepEqual(route.at(-1), dest);
      assert.ok(route.every((p) => free(p, blocks, hullRadius("heavy"))));
    },
  );
}
