import { performance } from "node:perf_hooks";
import { mkdirSync, writeFileSync } from "node:fs";
import { recoveryScene } from "./coverRecoveryScene";
import { recoverCoveredArmor } from "../src/coverRecovery";
const rows: {
  blocked: boolean;
  planned: boolean;
  ms: number;
  blocks: number;
}[] = [];
for (const blocked of [false, true])
  for (let i = 0; i < 16; i++) {
    const { g, s, f } = recoveryScene();
    for (let x = -90; x <= 90; x += 8)
      for (let z = -90; z <= 90; z += 8) {
        if (x > -4 && x < 26 && z > 12 && z < 48) continue;
        g.blocks.push({ x, z, w: 1.6, d: 1.6, kind: "tree", hp: 30 });
      }
    if (blocked)
      g.blocks.push({ x: 10, z: 28, w: 52, d: 4, kind: "house", hp: 300 });
    const start = performance.now(),
      planned = recoverCoveredArmor(g, s, [f]),
      ms = performance.now() - start;
    rows.push({ blocked, planned, ms, blocks: g.blocks.length });
  }
mkdirSync("reports", { recursive: true });
writeFileSync("reports/coverRecovery82-budget.json", JSON.stringify(rows));
for (const blocked of [false, true]) {
  const a = rows.filter((r) => r.blocked === blocked).slice(2),
    times = a.map((r) => r.ms).sort((a, b) => a - b);
  console.log(
    JSON.stringify({
      blocked,
      n: a.length,
      planned: a.filter((r) => r.planned).length,
      median: times[Math.floor(times.length / 2)],
      p95: times[Math.ceil(times.length * 0.95) - 1],
      max: times.at(-1),
      blocks: a[0].blocks,
    }),
  );
}
