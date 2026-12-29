import * as T from "three";
import type { Squad } from "./units";

// A single transparent pass shared by visible vehicles. Opaque roofs and
// terrain already wrote depth, so the patch cannot darken objects above it.
const columns = 6,
  rows = 10,
  stride = (columns + 1) * (rows + 1);
function geometry(capacity: number) {
  const g = new T.BufferGeometry();
  const colors = [],
    index = [];
  for (let n = 0; n < capacity; n++)
    for (let r = 0; r <= rows; r++)
      for (let c = 0; c <= columns; c++) {
        const edge = Math.min(c, columns - c),
          end = Math.min(r, rows - r);
        const opacity = Math.min(1, edge / 1.5, end / 1.7);
        colors.push(0.012, 0.009, 0.006, opacity * 0.59);
        if (c < columns && r < rows) {
          const i = n * stride + r * (columns + 1) + c;
          index.push(
            i,
            i + columns + 1,
            i + 1,
            i + 1,
            i + columns + 1,
            i + columns + 2,
          );
        }
      }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 4));
  g.setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array(stride * capacity * 3), 3).setUsage(
      T.DynamicDrawUsage,
    ),
  );
  g.setIndex(index);
  return g;
}
export function vehicleShadows(scene: T.Scene) {
  let capacity = 8,
    count = 0;
  const patch = new T.Mesh(
    geometry(capacity),
    new T.MeshBasicMaterial({
      transparent: true,
      vertexColors: true,
      depthWrite: false,
      fog: false,
    }),
  );
  patch.frustumCulled = false;
  patch.renderOrder = -10;
  patch.name = "vehicle-contact";
  scene.add(patch);
  return {
    begin() {
      count = 0;
    },
    add(s: Squad, surface: (x: number, z: number) => number) {
      if (count === capacity) {
        const old = patch.geometry;
        patch.geometry = geometry((capacity *= 2));
        patch.geometry.attributes.position.array.set(
          old.attributes.position.array,
        );
        old.dispose();
      }
      const m = s.men[0],
        kind = s.vehicle!.kind;
      const dx = Math.sin(m.angle),
        dz = Math.cos(m.angle);
      const w =
        kind === "heavy"
          ? 2.42
          : kind === "scout" || kind === "carrier" || kind === "light"
            ? 1.76
            : 2.08;
      const d =
        kind === "heavy"
          ? 3.8
          : kind === "scout" || kind === "light"
            ? 2.8
            : 3.37;
      const p = patch.geometry.attributes.position;
      let i = count++ * stride;
      for (let r = 0; r <= rows; r++)
        for (let c = 0; c <= columns; c++) {
          const u = w * ((2 * c) / columns - 1),
            v = d * ((2 * r) / rows - 1);
          const x = m.x + u * dz + v * dx,
            z = m.z - u * dx + v * dz;
          p.setXYZ(i++, x, surface(x, z) + 0.034, z);
        }
    },
    finish() {
      patch.visible = count > 0;
      patch.geometry.setDrawRange(0, count * columns * rows * 6);
      if (!count) return;
      const p = patch.geometry.getAttribute("position") as T.BufferAttribute;
      p.clearUpdateRanges();
      p.addUpdateRange(0, count * stride * 3);
      p.needsUpdate = true;
    },
  };
}
