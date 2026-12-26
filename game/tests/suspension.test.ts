import { test } from "node:test";
import assert from "node:assert/strict";
import { runningGear, surface } from "../src/suspension";
import { linkPose, loopLength } from "../src/treads";
import { height } from "../src/map";
import { Euler, Vector3 } from "three";
const near = (a: number, b: number) =>
  assert.ok(Math.abs(a - b) < 1e-8, a + " vs " + b);
for (const kind of [
  "armor",
  "light",
  "destroyer",
  "heavy",
  "scout",
  "carrier",
] as const) {
  test(
    kind +
      " conforms to an inclined plane in any direction without compressing individual wheels",
    () => {
      for (const yaw of [0, 0.4, 1.5, 2.4, -3.14]) {
        const g = runningGear(
          2,
          3,
          yaw,
          kind,
          (x, z) => 0.16 * x - 0.13 * z + 1,
        );
        near(g.y, 0.93);
        const normal = new Vector3(0, 1, 0).applyEuler(
          new Euler(g.pitch, yaw, g.roll, "YXZ"),
        );
        near(normal.distanceTo(new Vector3(-0.16, 1, 0.13).normalize()), 0);
        for (const side of [-1, 1])
          for (const z of [-2, -1, 0, 1, 2]) near(g.offset(side, z), 0);
      }
    },
  );
}
test("Bridge raises the support plane continuously and does not lift vehicles at the ford", () => {
  near(surface(0, 0), 0.1);
  near(surface(23, 0), height(23, 0));
  near(runningGear(0, 0, 0).y, 0.1);
  let prev = runningGear(0, 0, 0);
  for (let i = 1; i <= 700; i++) {
    const current = runningGear(0, i / 100, 0);
    assert.ok(Math.abs(current.y - prev.y) < 0.002);
    assert.ok(Math.abs(current.pitch - prev.pitch) < 0.002);
    prev = current;
  }
});
test("A bump under one side lifts lower links, leaving the return run unchanged", () => {
  const g = runningGear(0, 0, 0, "armor", (x, z) =>
    x > 0 && Math.abs(z) < 0.1 ? 0.12 : 0,
  );
  const low = linkPose(2.16),
    high = linkPose(2.16 + loopLength / 2);
  g.flex(1, low);
  g.flex(1, high);
  near(low.y, 0.07 + g.offset(1, 0));
  near(high.y, 1.01);
  assert.ok(g.offset(1, 0) > 0.09);
  near(g.offset(-1, 0), 0);
});
test("Suspension travel stays bounded beyond either sprocket", () => {
  const g = runningGear(0, 0, 0, "heavy", (_, z) =>
    Math.abs(z) < 0.1 ? 3 : 0,
  );
  near(g.offset(-1, 0), 0.14);
  near(g.offset(1, 10), -0.14);
});
