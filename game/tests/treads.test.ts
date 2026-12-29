import test from "node:test";
import assert from "node:assert/strict";
import {
  treadTravel,
  lightTrack,
  linkPose,
  pitch,
  linkCount,
  loopLength,
} from "../src/treads";
test("Tread links form a closed loop through reverse and forward travel", () => {
  for (let i = -linkCount; i <= linkCount; i++) {
    const a = linkPose(i * pitch),
      b = linkPose(i * pitch + loopLength),
      c = linkPose((i + 1) * pitch);
    assert.ok(Math.hypot(a.z - b.z, a.y - b.y) < 1e-10);
    const separation = Math.hypot(a.z - c.z, a.y - c.y);
    assert.ok(separation > 0.98 * pitch && separation <= pitch + 1e-10);
  }
});
test("Ground contact is stationary during translation on both hull sizes", () => {
  for (const [sx, sz] of [
    [1, 1],
    [1.16, 1.14],
  ])
    for (const d of [-0.2, 0.2]) {
      const step = treadTravel(d, 0, 1, sx, sz);
      assert.ok(
        Math.abs((linkPose(2 + step).z - linkPose(2).z) * sz + d) < 1e-10,
      );
    }
});
test("Pivoting drives opposite tracks, turns preserve mean distance", () => {
  for (const d of [0, 2, -2]) {
    const l = treadTravel(d, 0.4, -1, 1, 1),
      r = treadTravel(d, 0.4, 1, 1, 1);
    assert.ok(l > r);
    assert.ok(Math.abs(l + r - 2 * d) < 1e-10);
  }
});

test("T-70 links wrap on both ends and follow actual travel in either direction", () => {
  for (let i = -lightTrack.count; i < lightTrack.count; i++) {
    const distance = i * lightTrack.pitch;
    const a = lightTrack.pose(distance);
    const b = lightTrack.pose(distance + lightTrack.length);
    const c = lightTrack.pose(distance + lightTrack.pitch);
    assert(Math.hypot(a.z - b.z, a.y - b.y) < 1e-10);
    const step = Math.hypot(a.z - c.z, a.y - c.y);
    assert(step > lightTrack.pitch * 0.98 && step <= lightTrack.pitch + 1e-10);
  }
  for (const d of [-0.2, 0.2])
    assert(
      Math.abs(lightTrack.pose(1 + d).z - lightTrack.pose(1).z + d) < 1e-10,
    );
  assert(lightTrack.pose(0).y < lightTrack.pose(lightTrack.length / 2).y);
});
