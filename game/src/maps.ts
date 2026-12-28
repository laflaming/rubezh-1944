import { village, pt, inside, type Block } from "./map";
import { worlds, bindWorld, type WorldId, type Road } from "./worlds";

export function roadDistance(x: number, z: number, [ax, az, bx, bz]: Road) {
  const dx = bx - ax,
    dz = bz - az,
    t = Math.max(
      0,
      Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)),
    );
  return Math.hypot(x - ax - t * dx, z - az - t * dz);
}
export function createMap(id: WorldId = "crossing") {
  if (id === "crossing") return bindWorld(village(), id);
  const w = worlds[id],
    blocks: Block[] = bindWorld([], id);
  let seed = id === "valley" ? 19440714 : 19440623;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const nearRoad = (x: number, z: number, r = 4.5) =>
    w.roads.some((s) => roadDistance(x, z, s) < r);
  const important = (x: number, z: number) =>
    (Math.abs(x) < 12 && Math.abs(z) > w.hub - 4 && Math.abs(z) < w.base + 2) ||
    Math.hypot(x, z - w.hub) < 8 ||
    Math.hypot(x, z + w.hub) < 8 ||
    Math.hypot(x, z - w.base) < 10 ||
    Math.hypot(x, z + w.base) < 10 ||
    w.crossings.some((cx) => Math.hypot(x - cx, z) < 7);
  const add = (
    kind: string,
    x: number,
    z: number,
    width: number,
    depth: number,
    hp: number,
  ) => blocks.push({ ...pt(x, z), kind, w: width, d: depth, hp });
  for (const [cx, cz] of w.villages) {
    for (const [dx, dz] of [
      [-7, -7],
      [7, -6],
      [-7, 7],
      [7, 7],
    ]) {
      const x = cx + dx,
        z = cz + dz;
      if (
        nearRoad(x, z, 7) ||
        important(x, z) ||
        Math.max(Math.abs(x), Math.abs(z)) > w.bound - 7
      )
        continue;
      add(
        "house",
        x,
        z,
        6 + Math.floor(rand() * 3),
        5 + Math.floor(rand() * 3),
        300,
      );
      if (!nearRoad(x, z + 6, 3)) add("wall", x, z + 6, 6, 0.6, 105);
      if (!nearRoad(x - 6, z, 3)) add("fence", x - 6, z, 0.32, 7, 42);
    }
  }
  const trees = id === "valley" ? 190 : 330;
  for (let n = 0, attempt = 0; n < trees && attempt < 8000; attempt++) {
    const x = Math.round((rand() * 2 - 1) * (w.bound - 3)),
      z = Math.round((rand() * 2 - 1) * (w.bound - 3));
    if (
      nearRoad(x, z) ||
      important(x, z) ||
      (w.river && Math.abs(z) < 7) ||
      blocks.some((b) => inside(pt(x, z), b, 2.4))
    )
      continue;
    add("tree", x, z, 1, 1, 65);
    n++;
  }
  return blocks;
}
