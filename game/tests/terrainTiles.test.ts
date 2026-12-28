import test from "node:test";
import assert from "node:assert/strict";
import { PlaneGeometry, Vector3, BufferGeometry } from "three";
import { terrainTiles } from "../src/terrainTiles";
import { height } from "../src/map";
function grid(w: number, h: number) {
  const g = new PlaneGeometry(80, 60, w, h);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  return g;
}
function triangles(g: BufferGeometry) {
  const a = g.index!;
  return Array.from({ length: a.count / 3 }, (_, i) =>
    [a.getX(i * 3), a.getX(i * 3 + 1), a.getX(i * 3 + 2)].join("/"),
  ).sort();
}
test("partition retains every oriented triangle of an uneven grid exactly once", () => {
  const g = grid(7, 5),
    tiles = terrainTiles(g, 7, 5, 3);
  assert.equal(tiles.length, 6);
  assert.deepEqual(tiles.flatMap(triangles).sort(), triangles(g));
});
test("tiles share original normals, UVs and heights without edge resampling", () => {
  const g = grid(8, 6);
  for (const t of terrainTiles(g, 8, 6, 2))
    for (const name of ["position", "normal", "uv"])
      assert.equal(t.getAttribute(name), g.getAttribute(name));
});
test("bounds contain all indexed vertices and exclude the rest of the map", () => {
  const g = grid(8, 8),
    p = g.attributes.position;
  for (const t of terrainTiles(g, 8, 8, 2)) {
    assert(t.boundingSphere!.radius < 20);
    for (let i = 0; i < t.index!.count; i++) {
      const point = new Vector3().fromBufferAttribute(p, t.index!.getX(i));
      assert(t.boundingBox!.containsPoint(point));
      assert(t.boundingSphere!.distanceToPoint(point) < 1e-6);
    }
  }
});
test("one large tile preserves the full grid", () => {
  const g = grid(4, 3),
    tiles = terrainTiles(g, 4, 3, 16);
  assert.equal(tiles.length, 1);
  assert.deepEqual(triangles(tiles[0]), triangles(g));
});
test("invalid segmentation and incompatible geometry fail before producing tiles", () => {
  const g = grid(4, 3);
  for (const args of [
    [0, 3, 2],
    [4, 3, 0],
    [4.5, 3, 2],
    [4, 3, 1.5],
    [5, 3, 2],
  ])
    assert.throws(() => terrainTiles(g, ...(args as [number, number, number])));
  assert.throws(() => terrainTiles(g.toNonIndexed(), 4, 3));
});
