import test from "node:test";
import assert from "node:assert/strict";
import {
  BoxGeometry,
  PlaneGeometry,
  Matrix4,
  Vector3,
  Quaternion,
  Box3,
  type BufferGeometry,
} from "three";
import { geometryBounds, centeredSphere } from "../src/instanceBounds";

test("wood and canopy retain independent bounds while their union encloses the whole prop", () => {
  const wood = new BoxGeometry(1, 8, 1),
    crown = new PlaneGeometry(10, 4);
  const parts = new Map<BufferGeometry, { matrix: Matrix4 }[]>([
    [wood, [{ matrix: new Matrix4().makeTranslation(3, 4, 2) }]],
    [crown, [{ matrix: new Matrix4().makeTranslation(3, 10, 2) }]],
  ]);
  const bounds = geometryBounds(parts);
  assert.deepEqual(
    bounds.get(wood)!.getSize(new Vector3()).toArray(),
    [1, 8, 1],
  );
  assert.deepEqual(
    bounds.get(crown)!.getSize(new Vector3()).toArray(),
    [10, 4, 0],
  );
  const all = new Box3();
  for (const b of bounds.values()) all.union(b);
  assert.deepEqual(all.min.toArray(), [-2, 0, 1.5]);
  assert.deepEqual(all.max.toArray(), [8, 12, 2.5]);
});
test("rotated and negatively scaled pieces stay inside their geometry bounds", () => {
  const geometry = new BoxGeometry(2, 4, 3),
    pieces = [-1, 1].map((sign) => ({
      matrix: new Matrix4().compose(
        new Vector3(sign * 14, 3, 8),
        new Quaternion().setFromAxisAngle(
          new Vector3(1, 2, 3).normalize(),
          0.83,
        ),
        new Vector3(sign * 2, 0.7, 1.3),
      ),
    }));
  const bounds = geometryBounds(new Map([[geometry, pieces]])).get(geometry)!;
  const positions = geometry.getAttribute("position");
  for (const piece of pieces)
    for (let i = 0; i < positions.count; i++)
      assert(
        bounds.containsPoint(
          new Vector3()
            .fromBufferAttribute(positions, i)
            .applyMatrix4(piece.matrix),
        ),
      );
  assert.deepEqual(geometry.boundingBox!.min.toArray(), [-1, -2, -1.5]);
});
test("a narrower sphere keeps the sorting center and encloses all eight corners", () => {
  const whole = new Box3(new Vector3(-20, -2, -20), new Vector3(20, 18, 20)),
    center = whole.getCenter(new Vector3());
  const small = new Box3(new Vector3(-1, 0, -1), new Vector3(1, 16, 1)),
    sphere = centeredSphere(small, center);
  assert.deepEqual(sphere.center.toArray(), center.toArray());
  assert.notEqual(sphere.center, center);
  assert(sphere.radius < whole.getBoundingSphere(sphere.clone()).radius);
  for (const x of [small.min.x, small.max.x])
    for (const y of [small.min.y, small.max.y])
      for (const z of [small.min.z, small.max.z])
        assert(sphere.containsPoint(new Vector3(x, y, z)));
});
test("padding includes Float32 transform rounding near the largest map boundary", () => {
  const g = new BoxGeometry(1, 2, 1),
    matrix = new Matrix4().makeTranslation(143.999999, 7.1234567, -141.876543),
    bounds = geometryBounds(new Map([[g, [{ matrix }]]])).get(g)!;
  const sphere = centeredSphere(bounds, bounds.getCenter(new Vector3())),
    gpuMatrix = new Matrix4().fromArray(new Float32Array(matrix.elements)),
    position = g.getAttribute("position");
  for (let i = 0; i < position.count; i++)
    assert(
      sphere.containsPoint(
        new Vector3().fromBufferAttribute(position, i).applyMatrix4(gpuMatrix),
      ),
    );
});
