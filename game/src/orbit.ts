import { worldOf } from "./worlds";
import * as T from "three";
import { height, type Block } from "./map";

// Pre-light a compact silhouette mesh for the duration of a gesture.
const cube = new T.BoxGeometry(),
  crown = new T.IcosahedronGeometry(0.55);
const light = new T.Vector3(-32, 47, -18).normalize();
const material = new T.MeshBasicMaterial({ vertexColors: true });
export const silhouettes = new T.Mesh(new T.BufferGeometry(), material);
export function bake(blocks: Block[]) {
  const coords: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const vertex = new T.Vector3(),
    normal = new T.Vector3(),
    tint = new T.Color(),
    matrix = new T.Matrix4(),
    rotation = new T.Euler();
  function piece(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    angle = 0,
    g: T.BufferGeometry = cube,
  ) {
    const start = coords.length / 3;
    matrix.makeRotationFromEuler(rotation.set(angle, 0, 0));
    tint.setHex(color);
    const { position, normal: n } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);
      vertex.set(vertex.x * w, vertex.y * h, vertex.z * d).applyMatrix4(matrix);
      coords.push(vertex.x + x, vertex.y + y, vertex.z + z);
      normal.fromBufferAttribute(n, i).applyMatrix4(matrix);
      const f = 0.64 + 0.65 * Math.max(0, normal.dot(light));
      colors.push(tint.r * f, tint.g * f, tint.b * f);
    }
    for (let j = 0; j < (g.index?.count ?? position.count); j++)
      indices.push(start + (g.index?.getX(j) ?? j));
  }
  for (const { x, z, w, d, kind, hp } of blocks) {
    const y = height(x, z);
    if (hp <= 0) {
      if (kind !== "tree") piece(x, y + 0.12, z, w, 0.36, d, 0x706251);
      continue;
    }
    if (kind === "house") {
      piece(x, y + 1.74, z, w, 4.6, d, 0xbba98a);
      const roof =
        (((17123 + (x + 60) * 541 + (z + 60) * 173) * 16807) % 2147483647) /
          2147483647 >
        0.45
          ? 0x844933
          : 0x4c5050;
      for (const sign of [-1, 1]) {
        if (hp > 130)
          piece(
            x,
            y + 4.96,
            z + sign * 1.57,
            w + 0.65,
            0.22,
            4.05,
            roof,
            sign * 0.53,
          );
        for (let i = -1; i <= 1; i++)
          piece(
            x + i * w * 0.32,
            y + 2,
            z + (sign * d) / 2,
            1,
            2.7,
            0.13,
            0x494439,
          );
      }
    } else if (kind === "tree") {
      piece(x, y + 2.6, z, 0.45, 5.4, 0.45, 0x574330);
      piece(x, y + 6, z, 5, 7, 5, 0x566034, 0, crown);
    } else if (kind === "wall") {
      const h = hp > 60 ? 0.94 : 0.4;
      piece(x, y + h / 2 - 0.12, z, w, h, d, 0x968a73);
    } else
      piece(x, y + 0.62, z, d > w ? 0.14 : w, 0.64, d > w ? d : 0.14, 0x886e4c);
  }
  for (const cx of worldOf(blocks).bridges) {
    piece(cx, 0.035, 0, 6.9, 0.13, 7, 0x795d44);
    for (const sign of [-1, 1])
      piece(cx + sign * 3.46, 0.78, 0, 0.14, 0.16, 7, 0x514538);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  silhouettes.geometry.dispose();
  silhouettes.geometry = g;
}
