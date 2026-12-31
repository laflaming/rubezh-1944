import { worldOf, worlds, type World } from "./worlds";
import { MinHeap } from "./heap";
export type Point = { x: number; z: number };
export const pt = (x: number, z: number) => ({ x, z });
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
export function height(x: number, z: number) {
  return (
    Math.min(1, Math.max(0, (Math.abs(z) - 3) / 7)) *
    (0.55 * Math.sin(x * 0.19) * Math.sin(z * 0.22) +
      2 * Math.exp(-((x + 22) ** 2 + (z - 18) ** 2) / 130))
  );
}
export function water(
  x: number,
  z: number,
  r = 0,
  world: World = worlds.crossing,
) {
  return (
    world.river &&
    Math.abs(z) < 2.7 + r &&
    !world.crossings.some(
      (cx) => Math.abs(x - cx) <= (world.bridges.includes(cx) ? 3.4 : 3) - r,
    )
  );
}
export type Block = Point & {
  w: number;
  d: number;
  kind: string;
  hp: number;
  fieldwork?: number;
  fieldOwner?: number;
  fieldType?: import("./fieldEngineering").FieldKind;
  maxHp?: number;
  upgrade?: "mg" | "medical" | "reinforce";
  nextShot?: number;
  facility?: import("./base").FacilityKind;
  owner?: number;
  unfinished?: boolean;
};
export function floorHeight(b: Block) {
  let top = height(b.x, b.z);
  for (const x of [-1, 0, 1])
    for (const z of [-1, 0, 1])
      top = Math.max(top, height(b.x + (x * b.w) / 2, b.z + (z * b.d) / 2));
  return top + 0.12;
}
export function village() {
  let blocks: Block[] = [];
  function add(
    kind: string,
    x: number,
    z: number,
    w: number,
    d: number,
    hp: number,
  ) {
    blocks.push({ kind, x, z, w, d, hp });
  }
  for (let s of [-1, 1]) {
    add("fence", 14 * s, 20 * s, 8, 0.32, 42);
    add("fence", -12 * s, 20 * s, 5, 0.32, 42);
    for (let [x, z, w, d] of [
      [-12, 9, 7, 6],
      [13, 16, 8, 6],
      [-21, 24, 9, 6],
      [28, 9, 6, 6],
      [8, 31, 7, 6],
    ])
      add("house", x * s, z * s, w, d, 300);
    for (let [x, z, w, d] of [
      [-6, 6, 6, 0.6],
      [7, 10, 6, 0.6],
      [-6, 18, 7, 0.6],
      [17, 8, 4, 0.6],
      [5, 23, 6, 0.6],
      [-18, 13, 5, 0.6],
      [17, 24, 0.6, 7],
    ])
      add("wall", x * s, z * s, w, d, 105);
    for (let [x, z] of [
      [-18, 10],
      [12, 9],
      [20, 14],
      [-10, 15],
      [-15, 17],
      [27, 20],
      [26, 22],
      [-29, 9],
      [7, 19],
      [-27, 17],
      [-26, 18],
      [-28, 17],
      [30, 14],
      [-32, 10],
    ])
      add("tree", x * s, z * s, 1, 1, 65);
  }
  return blocks;
}
export const inside = (a: Point, b: Block, r = 0) =>
  Math.abs(a.x - b.x) < b.w / 2 + r && Math.abs(a.z - b.z) < b.d / 2 + r;
export function clear(a: Point, b: Point, blocks: Block[]) {
  const aPort = (a as Point & { port?: { index: number; sign: number } }).port,
    bPort = (b as Point & { port?: { index: number; sign: number } }).port;
  // Clip the sight segment to each opaque footprint, including grazing shots.
  const dx = b.x - a.x,
    dz = b.z - a.z;
  for (const o of blocks) {
    if (
      o.hp <= 0 ||
      o.kind === "wall" ||
      o.kind === "fence" ||
      o.fieldType === "tankTrap"
    )
      continue;
    if (
      aPort &&
      blocks[aPort.index] === o &&
      (b.z - a.z) * aPort.sign > 0 &&
      Math.abs(b.x - a.x) < 3 * Math.abs(b.z - a.z)
    )
      continue;
    if (
      bPort &&
      blocks[bPort.index] === o &&
      (a.z - b.z) * bPort.sign > 0 &&
      Math.abs(a.x - b.x) < 3 * Math.abs(a.z - b.z)
    )
      continue;
    const x = o.x - a.x,
      z = o.z - a.z,
      rx = o.w / 2,
      rz = o.d / 2;
    if ((!dx && Math.abs(x) >= rx) || (!dz && Math.abs(z) >= rz)) continue;
    const enterX = dx ? (x - Math.sign(dx) * rx) / dx : 0;
    const exitX = dx ? (x + Math.sign(dx) * rx) / dx : 1;
    const enterZ = dz ? (z - Math.sign(dz) * rz) / dz : 0;
    const exitZ = dz ? (z + Math.sign(dz) * rz) / dz : 1;
    if (Math.max(0, enterX, enterZ) < Math.min(1, exitX, exitZ)) return false;
  }
  // Outside the western hill, terrain amplitude is below eye height.
  if (Math.min(a.x, b.x) > -7 || Math.max(a.z, b.z) < 3) return true;
  const n = Math.ceil(dist(a, b) * 2),
    h = height(a.x, a.z) + 1.5,
    k = height(b.x, b.z) + 1.5;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    if (height(a.x + t * dx, a.z + t * dz) > h + (k - h) * t) return false;
  }
  return true;
}
// Footprints stay fixed. Each bucket holds live references, including ruins.
const grids = new WeakMap<
  Block[],
  { length: number; cells: Map<number, Block[]> }
>();
const empty: Block[] = [];
export function nearby(p: Point, blocks: Block[], radius: number) {
  if (radius > 2 || blocks.length < 12) return blocks;
  let grid = grids.get(blocks);
  if (!grid || grid.length !== blocks.length) {
    const cells = new Map<number, Block[]>();
    for (const b of blocks) {
      for (
        let x = Math.floor((b.x - b.w / 2 - 2) / 6);
        x <= Math.floor((b.x + b.w / 2 + 2) / 6);
        x++
      )
        for (
          let z = Math.floor((b.z - b.d / 2 - 2) / 6);
          z <= Math.floor((b.z + b.d / 2 + 2) / 6);
          z++
        ) {
          const key = x + z * 256;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key)!.push(b);
        }
    }
    grid = { cells, length: blocks.length };
    grids.set(blocks, grid);
  }
  return (
    grid.cells.get(Math.floor(p.x / 6) + Math.floor(p.z / 6) * 256) ?? empty
  );
}
export function free(p: Point, blocks: Block[], r = 0.32) {
  return (
    Math.max(Math.abs(p.x), Math.abs(p.z)) <= worldOf(blocks).bound &&
    !water(p.x, p.z, r, worldOf(blocks)) &&
    !nearby(p, blocks, r).some(
      (o) =>
        o.hp > 0 && !(o.fieldType === "tankTrap" && r < 1) && inside(p, o, r),
    )
  );
}
export type Reservation = Point & { clearance?: number };
export function occupied(q: Point, reserved: Reservation[]) {
  return reserved.some((p) => dist(p, q) < (p.clearance ?? 0.95));
}
export function slot(
  dest: Point,
  blocks: Block[],
  reserved: Reservation[] = [],
  r = 0.32,
  prefer?: Point,
) {
  const cx = Math.round(dest.x),
    cz = Math.round(dest.z);
  for (let ring = 0; ring <= 10; ring++) {
    let best: Point | undefined;
    for (let i = -ring; i <= ring; i++)
      for (let j = -ring; j <= ring; j++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== ring) continue;
        const q = pt(cx + i, cz + j);
        if (
          free(q, blocks, r) &&
          !occupied(q, reserved) &&
          (!best ||
            dist(q, dest) < dist(best, dest) ||
            (prefer &&
              dist(q, dest) === dist(best, dest) &&
              dist(q, prefer) < dist(best, prefer)))
        )
          best = q;
      }
    if (best) return best;
  }
  return dest;
}
export function path(
  a: Point,
  b: Point,
  blocks: Block[],
  r = 0.32,
  maxCost = Infinity,
) {
  const key = (p: Point) => p.z * 1024 + p.x;
  const start = slot(a, blocks, [], r);
  const entryCost = maxCost === Infinity ? 0 : dist(a, start);
  if (entryCost > maxCost) return [];
  b = slot(b, blocks, [], r);
  const open = new MinHeap<{ p: Point; g: number; f: number }>(),
    prev = new Map<number, Point>(),
    cost = new Map([[key(start), entryCost]]);
  let best = start;
  open.push({ p: start, g: entryCost, f: entryCost });
  while (open.length) {
    const { p, g } = open.pop();
    if (g > cost.get(key(p))!) continue;
    if (dist(p, b) < dist(best, b)) best = p;
    if (
      dist(best, b) < 0.72 ||
      (r < 1 && g > dist(a, b) + 22 && dist(best, b) < 6)
    )
      break;
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++) {
        const q = pt(p.x + x, p.z + z),
          v = g + Math.hypot(x, z);
        if (
          (maxCost !== Infinity && v + dist(q, b) > maxCost) ||
          (cost.get(key(q)) ?? Infinity) <= v ||
          !free(q, blocks, r)
        )
          continue;
        if (
          x * z &&
          (!free(pt(p.x, q.z), blocks, r) || !free(pt(q.x, p.z), blocks, r))
        )
          continue;
        prev.set(key(q), p);
        cost.set(key(q), v);
        open.push({ p: q, g: v, f: v + dist(q, b) });
      }
  }
  let route: Point[] = [];
  while (prev.has(key(best))) {
    route.unshift(best);
    best = prev.get(key(best))!;
  }
  if (dist(a, start) > 0.42) route.unshift(start);
  return route;
}
