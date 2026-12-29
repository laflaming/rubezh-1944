import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  sovietHullGeometry,
  t34TurretGeometry,
  is2TurretGeometry,
  ba64HullGeometry,
  ba64TurretGeometry,
  t70TurretGeometry,
} from "../src/sovietArmorGeometry";

for (const [name, make] of [
  ["корпус", sovietHullGeometry],
  ["башня Т-34", t34TurretGeometry],
  ["башня ИС-2", is2TurretGeometry],
  ["корпус БА-64", ba64HullGeometry],
  ["башня БА-64", ba64TurretGeometry],
  ["башня Т-70", t70TurretGeometry],
] as const) {
  test(`${name}: замкнутая поверхность с наружной ориентацией`, () => {
    const g = make(),
      positions = g.getAttribute("position"),
      normals = g.getAttribute("normal");
    const points = Array.from({ length: positions.count }, (_, i) =>
      new Vector3().fromBufferAttribute(positions, i),
    );
    const indices = g.index
      ? Array.from(g.index.array)
      : points.map((_, i) => i);
    const edges = new Map<string, number>(),
      a = new Vector3(),
      b = new Vector3(),
      cross = new Vector3();
    let volume = 0;
    const key = (v: Vector3) =>
      v
        .toArray()
        .map((n) => n.toFixed(5))
        .join(",");
    for (let i = 0; i < indices.length; i += 3) {
      const tri = indices.slice(i, i + 3).map((j) => points[j]);
      a.subVectors(tri[1], tri[0]);
      b.subVectors(tri[2], tri[0]);
      cross.crossVectors(a, b);
      assert.ok(cross.lengthSq() > 1e-10, "Нет вырожденных граней");
      volume += tri[0].dot(new Vector3().crossVectors(tri[1], tri[2])) / 6;
      for (let j = 0; j < 3; j++) {
        const x = key(tri[j]),
          y = key(tri[(j + 1) % 3]);
        const edge = [x, y].sort().join("|");
        edges.set(edge, (edges.get(edge) ?? 0) + 1);
      }
    }
    assert.ok(volume > 0, "Положительный объём — наружный порядок вершин");
    assert.ok(
      [...edges.values()].every((n) => n === 2),
      "Каждое ребро принадлежит двум граням",
    );
    for (let i = 0; i < normals.count; i++) {
      const n = new Vector3().fromBufferAttribute(normals, i);
      assert.ok(Number.isFinite(n.length()) && Math.abs(n.length() - 1) < 1e-5);
    }
    for (const p of points)
      assert.ok(
        p.x >= -1.5 &&
          p.x <= 1.5 &&
          p.z >= -2.7 &&
          p.z <= 2.7 &&
          p.y > 0 &&
          p.y < 3,
      );
    assert.ok(g.boundingSphere && Number.isFinite(g.boundingSphere.radius));
    assert.ok(indices.length / 3 <= 128, "Бюджет одной геометрии ограничен");
    g.dispose();
  });
}
