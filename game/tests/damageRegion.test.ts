import { test } from "node:test";
import assert from "node:assert/strict";
import { Box3, Vector3, PerspectiveCamera } from "three";
import { projectRegion, receivers } from "../src/damageRegion";
const camera = new PerspectiveCamera(90, 1, 0.3, 100);
test("Wall silhouette includes old shadow down the slope without changing bounds", () => {
  const box = new Box3(new Vector3(1, -1, -10), new Vector3(2, 6, -9));
  const region = receivers(box, new Vector3(-1, 2, -1), 0.5);
  assert.ok(region.containsPoint(new Vector3(7, -4, -4)));
  assert.ok(region.containsBox(box));
  assert.equal(box.max.x, 2);
});
test("Clip to framebuffer and pad projected pixels", () => {
  const box = new Box3(new Vector3(-12, 0, -10), new Vector3(0, 5, -10));
  const rect = projectRegion(box, camera, 100, 100)!;
  assert.equal(rect.x, 0);
  assert.equal(rect.w, 52);
  assert.equal(rect.y, 48);
  assert.ok(rect.h >= 29 && rect.h <= 30);
  box.translate(new Vector3(26, 0, 0));
  assert.equal(projectRegion(box, camera, 100, 100)?.w, 0);
});
test("Fall back to full refresh if the projected region touches the near plane", () => {
  assert.equal(
    projectRegion(
      new Box3(new Vector3(-1, -1, -10), new Vector3(0, 0, -0.2)),
      camera,
      100,
      100,
    ),
    undefined,
  );
});
