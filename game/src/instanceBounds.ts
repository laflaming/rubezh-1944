import {
  Box3,
  Sphere,
  type BufferGeometry,
  type Matrix4,
  type Vector3,
} from "three";

export function geometryBounds(
  parts: ReadonlyMap<BufferGeometry, readonly { matrix: Matrix4 }[]>,
) {
  const result = new Map<BufferGeometry, Box3>(),
    temp = new Box3();
  for (const [geometry, pieces] of parts) {
    if (!pieces.length) continue;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const bounds = new Box3();
    for (const piece of pieces)
      bounds.union(temp.copy(geometry.boundingBox!).applyMatrix4(piece.matrix));
    result.set(geometry, bounds);
  }
  return result;
}

// Keep the old center: Three also uses it to sort opaque draws at depth ties.
export function centeredSphere(
  bounds: Box3,
  center: Vector3,
  target = new Sphere(),
) {
  target.center.copy(center);
  target.radius =
    Math.hypot(
      Math.max(
        Math.abs(bounds.min.x - center.x),
        Math.abs(bounds.max.x - center.x),
      ),
      Math.max(
        Math.abs(bounds.min.y - center.y),
        Math.abs(bounds.max.y - center.y),
      ),
      Math.max(
        Math.abs(bounds.min.z - center.z),
        Math.abs(bounds.max.z - center.z),
      ),
    ) + 0.0001; // Cover Float32 instance-matrix rounding at the world boundary.
  return target;
}
