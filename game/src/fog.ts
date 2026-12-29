import { worldOf, worlds, type World } from "./worlds";
import { sight } from "./weapons";
import { type Block, pt, inside, height } from "./map";
import { type Squad, type Man, alive } from "./units";
export let size = 96;
let fogWorld = worlds.crossing.id;
export let explored = new Uint8Array(size * size);
let heights = Float64Array.from({ length: size * size }, (_, i) =>
  height((i % size) - 48, Math.floor(i / size) - 48),
);
const rays = Array.from({ length: 192 }, (_, i) => [
  Math.sin((i * Math.PI) / 96),
  Math.cos((i * Math.PI) / 96),
]);
let mask = new Uint8Array(size * size);
// Cache only exact observer positions. A changed occluder mask invalidates every footprint.
let previousMask = new Uint8Array(mask.length);
let generation = 0;
let maskBlocks: Block[] | undefined;
let maskRevision: number | undefined;
const footprints = new WeakMap<
  Man,
  {
    x: number;
    z: number;
    sign: number;
    range: number;
    generation: number;
    cells: Uint32Array;
  }
>();
let traced = new Uint32Array(mask.length);
let marked = new Uint8Array(mask.length);
export function configureFog(world: World) {
  if (fogWorld === world.id && size === world.fog) return;
  fogWorld = world.id;
  size = world.fog;
  explored = new Uint8Array(size * size);
  heights = Float64Array.from({ length: size * size }, (_, i) =>
    height((i % size) - size / 2, Math.floor(i / size) - size / 2),
  );
  mask = new Uint8Array(size * size);
  previousMask = new Uint8Array(size * size);
  traced = new Uint32Array(size * size);
  marked = new Uint8Array(size * size);
  maskBlocks = undefined;
  generation++;
}
function updateMask(blocks: Block[], half: number, revision?: number) {
  // Calls without a battle revision may edit the supplied blocks in place.
  if (
    revision !== undefined &&
    blocks === maskBlocks &&
    revision === maskRevision
  )
    return;
  maskBlocks = blocks;
  maskRevision = revision;
  mask.fill(0);
  for (const b of blocks) {
    if (b.hp <= 0 || b.kind === "wall" || b.kind === "fence") continue;
    for (
      let z = Math.max(-half, Math.ceil(b.z - b.d / 2));
      z < half && z < b.z + b.d / 2;
      z++
    )
      for (
        let x = Math.max(-half, Math.ceil(b.x - b.w / 2));
        x < half && x < b.x + b.w / 2;
        x++
      )
        if (inside(pt(x, z), b)) mask[x + half + size * (z + half)] = 1;
  }
  if (mask.some((v, i) => v !== previousMask[i])) {
    generation++;
    previousMask.set(mask);
  }
}
export function reveal(own: Squad[], blocks: Block[], revision?: number) {
  configureFog(worldOf(blocks));
  const half = size / 2;
  updateMask(blocks, half, revision);
  for (let i = 0; i < explored.length; i++) {
    explored[i] = explored[i] > 50 ? 108 : 48;
  }
  for (const s of own)
    for (let m of alive(s)) {
      const range = sight(s.vehicle?.kind),
        sign = m.port?.sign ?? 0;
      const cached = footprints.get(m);
      if (
        cached &&
        cached.x === m.x &&
        cached.z === m.z &&
        cached.sign === sign &&
        cached.range === range &&
        cached.generation === generation
      ) {
        for (let i = 0; i < cached.cells.length; i++)
          explored[cached.cells[i]] = 255;
        continue;
      }
      let count = 0;
      const origin = height(m.x, m.z);
      for (const [dx, dz] of rays) {
        if (
          m.port &&
          (dz * m.port.sign <= 0 || Math.abs(dx) >= 3 * Math.abs(dz))
        )
          continue;
        for (let j = 0; j < range; j++) {
          let x = Math.round(m.x + j * dx),
            z = Math.round(m.z + j * dz);
          if (x < -half || x >= half || z < -half || z >= half) break;
          let k = x + half + size * (z + half);
          if (!marked[k]) {
            marked[k] = 1;
            traced[count++] = k;
            explored[k] = 255;
          }
          if ((mask[k] && (!m.port || j > 1)) || heights[k] > origin + 1.55)
            break;
        }
      }
      // Reset only cells touched by this observer. Large maps exceed 65,535 indices.
      for (let i = 0; i < count; i++) marked[traced[i]] = 0;
      footprints.set(m, {
        x: m.x,
        z: m.z,
        range,
        sign,
        generation,
        cells: traced.slice(0, count),
      });
    }
}
