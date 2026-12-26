import {
  Box3,
  Vector3,
  type OrthographicCamera,
  type PerspectiveCamera,
} from "three";

// Include receivers down to below the river bed. Expand for filtered shadow taps.
export function receivers(bounds: Box3, sun: Vector3, margin: number) {
  const result = bounds.clone();
  const delta = sun
    .clone()
    .multiplyScalar(-Math.max(0, bounds.max.y + 4) / sun.y);
  return result.union(bounds.clone().translate(delta)).expandByScalar(margin);
}

// WebGL scissor coordinates start at the lower left. Fall back to a full pass
// if perspective division would cross the near plane.
export function projectRegion(
  box: Box3,
  camera: OrthographicCamera | PerspectiveCamera,
  width: number,
  height: number,
) {
  const min = box.min,
    max = box.max,
    p = new Vector3();
  let left = width,
    bottom = height,
    right = 0,
    top = 0;
  for (const x of [min.x, max.x])
    for (const y of [min.y, max.y])
      for (const z of [min.z, max.z]) {
        p.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
        if (p.z >= -camera.near) return;
        p.applyMatrix4(camera.projectionMatrix);
        const u = ((p.x + 1) * width) / 2,
          v = ((p.y + 1) * height) / 2;
        left = Math.min(left, Math.floor(u) - 2);
        bottom = Math.min(bottom, Math.floor(v) - 2);
        right = Math.max(right, Math.ceil(u) + 2);
        top = Math.max(top, Math.ceil(v) + 2);
      }
  left = Math.max(0, left);
  bottom = Math.max(0, bottom);
  return {
    x: left,
    y: bottom,
    w: Math.max(0, Math.min(width, right) - left),
    h: Math.max(0, Math.min(height, top) - bottom),
  };
}
