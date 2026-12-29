import test from "node:test";
import assert from "node:assert/strict";
import { infantryGait } from "../src/infantryGait";

test("the stance foot remains down while the opposite foot advances", () => {
  for (const pose of [0, 0.55, 1, 1.6, 2]) {
    const start = infantryGait(0, 2, pose);
    const quarter = infantryGait(Math.PI / 2, 2, pose);
    const end = infantryGait(Math.PI, 2, pose);
    for (const side of [-1, 1]) {
      const samePhase = Object.values(start.leg(-side));
      Object.values(end.leg(side)).forEach((value, i) => {
        assert(Math.abs(value - samePhase[i]) < 1e-8);
      });
    }
    assert.equal(quarter.leg(1).footY, start.leg(1).footY);
    assert(quarter.leg(-1).footY > start.leg(-1).footY);
    const forward = start.leg(1).footZ - quarter.leg(1).footZ;
    const backward = quarter.leg(1).footZ - end.leg(1).footZ;
    assert(Math.abs(forward - backward) < 1e-8);
  }
  const step =
    infantryGait(0, 2.85, 0).leg(1).footZ -
    infantryGait(Math.PI, 2.85, 0).leg(1).footZ;
  assert(Math.abs(step - Math.PI / 4.1) < 0.01);
});

test("a stationary soldier has no gait regardless of saved movement phase", () => {
  for (const pose of [0, 0.55, 1, 1.6, 2]) {
    const rest = infantryGait(0, 0, pose);
    const stopped = infantryGait(31.7, 0, pose);
    assert.equal(stopped.hip, rest.hip);
    assert.equal(stopped.lean, 0);
    for (const side of [-1, 1])
      assert.deepEqual(stopped.leg(side), rest.leg(side));
  }
});
