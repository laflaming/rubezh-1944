import test from "node:test";
import assert from "node:assert/strict";
import { gunPose } from "../src/carry";
import { bipodFoot } from "../src/bipod";
import { deploy, setupTime } from "../src/support";
import { recruit } from "../src/units";

test("Both arms reach their grips without stretching through stride, kick, reload and setup", () => {
  const m = recruit(0, 0, 0, 0, true).men[0];
  for (const pose of [0, 0.55, 1, 1.5, 2])
    for (const reload of [0, 1.3, 2.6])
      for (const kick of [0, 1])
        for (let i = 0; i <= 32; i++) {
          Object.assign(m, {
            pose,
            reload,
            kick,
            walk: 2.85,
            phase: (i * Math.PI) / 8,
          });
          const gun = gunPose(m, i * 0.05, 1.4, 0.12);
          for (const side of [-1, 1]) {
            const { elbow: e, hand: h } = gun.arm(side);
            for (const d of [
              Math.hypot(e.x - side * 0.2, e.y - 1.4, e.z - 0.12),
              Math.hypot(e.x - h.x, e.y - h.y, e.z - h.z),
            ])
              assert.ok(Math.abs(d - 0.343) < 1e-8, String(d));
          }
        }
});
test("Folded bipod travels with the barrel, held flat before deployment", () => {
  const m = recruit(0, 0, 0, 0, true).men[0];
  m.walk = 3;
  let min = 1,
    max = 0;
  for (let i = 0; i < 20; i++) {
    m.phase = (i * Math.PI) / 10;
    const gun = gunPose(m, 0, 1.4, 0.1);
    min = Math.min(min, gun.lower);
    max = Math.max(max, gun.lower);
    const h = gun.point(0.8, -0.025),
      f = bipodFoot(m, 1, 0, h.y, h.z, gun.lower);
    assert.ok(
      Math.abs(Math.hypot(f.y - h.y, f.z - h.z) - Math.hypot(0.32, 0.055)) <
        1e-8,
    );
    assert.ok(gun.point(1.18).y > 0.8);
  }
  assert.ok(max - min > 0.08);
  assert.equal(gunPose(m, 0.38 * setupTime, 1, 0.1).lower, 0);
  m.port = { index: 0, sign: 1, floor: 1 };
  assert.equal(gunPose(m, 0, 1, 0.1).lower, 0);
});
test("Reload reaches the ammunition box while firing hand stays on grip", () => {
  const m = recruit(1, 0, 0, 0, true).men[0];
  m.pose = 2;
  const still = gunPose(m, setupTime, 0.34, 0.2);
  m.reload = 1.3;
  const loading = gunPose(m, setupTime, 0.34, 0.2);
  assert.deepEqual(still.arm(1), loading.arm(1));
  assert.ok(loading.arm(-1).hand.x < 0);
  assert.ok(loading.arm(-1).hand.z < still.arm(-1).hand.z);
  assert.deepEqual(loading.point(1.18), still.point(1.18));
});
test("Replacement gunner picks up a folded weapon and sets up again", () => {
  const s = recruit(1, 0, 0, 0, true);
  s.setup = setupTime;
  s.men[0].hp = 0;
  assert.equal(deploy(s, 0.05), undefined);
  assert.equal(s.gunner, 1);
  const m = s.men[s.gunner];
  assert.ok(gunPose(m, s.setup, 1, 0.1).lower > 0.2);
  assert.equal(deploy(s, setupTime), m);
  assert.equal(gunPose(m, s.setup, 1, 0.1).lower, 0);
});
