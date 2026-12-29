import { performance } from "node:perf_hooks";
import { writeFileSync } from "node:fs";
import { resourceGuardScene } from "./resourceGuardScene";
import { guardResource } from "../src/resourceGuard";
import { createMap } from "../src/maps";
import { bindWorld } from "../src/worlds";
import { center } from "../src/units";
import { dist } from "../src/map";
const result = [];
for (const blocked of [false, true]) {
  const samples = [];
  let planned = 0,
    blocks = 0;
  for (let i = 0; i < 16; i++) {
    const { g, s, enemy, node, index } = resourceGuardScene();
    g.blocks = bindWorld(
      createMap("railway").filter((b) => dist(b, node) > 35),
      "railway",
    );
    if (blocked) {
      const c = center(s);
      for (const [x, z, w, d] of [
        [0, -3, 8, 1],
        [0, 3, 8, 1],
        [-3, 0, 1, 8],
        [3, 0, 1, 8],
      ])
        g.blocks.push({ x: c.x + x, z: c.z + z, w, d, hp: 300, kind: "wall" });
    }
    blocks = g.blocks.length;
    const start = performance.now(),
      ok = guardResource(g, s, [enemy], index),
      elapsed = performance.now() - start;
    if (i >= 2) {
      samples.push(elapsed);
      if (ok) planned++;
    }
  }
  samples.sort((a, b) => a - b);
  result.push({
    blocked,
    blocks,
    planned,
    n: samples.length,
    medianMs: samples[7],
    maxMs: samples.at(-1),
  });
}
writeFileSync(
  "reports/resourceGuard84-budget.json",
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result));
