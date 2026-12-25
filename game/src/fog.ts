import { sight } from "./weapons";
import { type Block, pt, inside, height } from "./map";
import { type Squad, type Man, alive } from "./units";
export const size = 96;
export const explored = new Uint8Array(size * size);
const heights = Float64Array.from({ length: size * size }, (_, i) =>
  height((i % size) - 48, Math.floor(i / size) - 48),
);
const rays = Array.from({ length: 192 }, (_, i) => [
  Math.sin((i * Math.PI) / 96),
  Math.cos((i * Math.PI) / 96),
]);
const mask = new Uint8Array(size * size);
// Cache only exact observer positions. A changed occluder mask invalidates every footprint.
const previousMask = new Uint8Array(mask.length);
let generation = 0;
const footprints = new WeakMap<
  Man,
  {
    x: number;
    z: number;
    sign: number;
    range: number;
    generation: number;
    cells: Uint16Array;
  }
>();
const traced = new Uint16Array(mask.length);
const marked = new Uint8Array(mask.length);
export function reveal(own: Squad[], blocks: Block[]) {
  mask.fill(0);
  for (const b of blocks) {
    if (b.hp <= 0 || b.kind === "wall" || b.kind === "fence") continue;
    for (
      let z = Math.max(-48, Math.ceil(b.z - b.d / 2));
      z < 48 && z < b.z + b.d / 2;
      z++
    )
      for (
        let x = Math.max(-48, Math.ceil(b.x - b.w / 2));
        x < 48 && x < b.x + b.w / 2;
        x++
      )
        if (inside(pt(x, z), b)) mask[x + 48 + size * (z + 48)] = 1;
  }
  if (mask.some((v, i) => v !== previousMask[i])) {
    generation++;
    previousMask.set(mask);
  }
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
      marked.fill(0);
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
          if (x < -48 || x >= 48 || z < -48 || z >= 48) break;
          let k = x + 48 + size * (z + 48);
          if (!marked[k]) {
            marked[k] = 1;
            traced[count++] = k;
            explored[k] = 255;
          }
          if ((mask[k] && (!m.port || j > 1)) || heights[k] > origin + 1.55)
            break;
        }
      }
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
