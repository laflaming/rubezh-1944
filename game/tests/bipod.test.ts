import test from "node:test";
import assert from "node:assert/strict";
import { recruit, order } from "../src/units";
import { height, pt, type Block } from "../src/map";
import { face, deploy, setupTime } from "../src/support";
import { posture } from "../src/posture";
import { bipodFoot } from "../src/bipod";
function pose(s: ReturnType<typeof recruit>, blocks: Block[] = []) {
  for (let i = 0; i < 36; i++) {
    for (const m of s.men) posture(m, s, blocks, 0.05);
    deploy(s, 0.05);
  }
  return s.men[0].pose;
}
for (const t of [0, 1]) {
  test("Only the first number goes prone when deployed " + t, () => {
    const s = recruit(t, 0, 12, 0, true);
    assert.equal(pose(s), 2);
    assert.equal(s.men[1].pose, 0);
    order(s, pt(0, 17), []);
    assert.equal(s.setup, 0);
    assert.ok(pose(s) < 1);
  });
}
test("Gun setup respects walls, windows, manual kneeling and a cramped flank", () => {
  const s = recruit(0, 0, 12, 0, true),
    m = s.men[0];
  const wall = { x: m.x, z: 11, d: 0.4, w: 5, hp: 100, kind: "wall" };
  assert.equal(pose(s, [wall]), 1);
  s.inside = true;
  assert.equal(pose(s), 1);
  s.inside = false;
  s.stance = 1;
  assert.equal(pose(s), 1);
  s.stance = 0;
  assert.ok(face(s, pt(m.x + 6, m.z)));
  assert.equal(pose(s), 1);
  s.men[1].hp = 0;
  s.men[2].hp = 0;
  s.strength = 1;
  assert.equal(pose(s), 0);
});
test("Bipod unfolds steadily and contacts the slope on both feet", () => {
  const m = recruit(0, -18, 14, 0, true).men[0];
  for (const side of [-1, 1])
    for (const a of [-2.3, 0, 1.1, Math.PI]) {
      m.angle = a;
      let last = 0;
      for (let i = 0; i <= 32; i++) {
        const foot = bipodFoot(m, side, i * 0.05, 0.33, 1.05);
        assert.ok(foot.opened >= last && foot.opened <= 1);
        last = foot.opened;
      }
      const f = bipodFoot(m, side, setupTime, 0.33, 1.05);
      assert.equal(f.opened, 1);
      const x = m.x + f.x * Math.cos(a) + f.z * Math.sin(a),
        z = m.z - f.x * Math.sin(a) + f.z * Math.cos(a);
      assert.ok(
        Math.abs(height(m.x, m.z) + 0.05 + f.y - height(x, z) - 0.02) < 1e-8,
      );
    }
});
