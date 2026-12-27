import { performance } from "node:perf_hooks";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { recruit } from "../src/units";
import { population } from "../src/supply";
import { snapshot, restore } from "../src/save";
const g = new Battle(village(), 0, 1, Math.random, true, true);
for (const team of [0, 1])
  for (let i = 0; i < 2; i++)
    g.squads.push(recruit(team, -10 + i * 4, team ? -26 : 26, g.squads.length));
const view = {
  x: 0,
  z: 10,
  zoom: 46,
  yaw: 0.2,
  selected: [0],
  fog: new Uint8Array(96 * 96),
};
function measure(run: () => unknown) {
  for (let i = 0; i < 20; i++) run();
  const times = [];
  for (let i = 0; i < 200; i++) {
    const start = performance.now();
    run();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  return {
    medianMs: Number(times[100].toFixed(3)),
    p95Ms: Number(times[190].toFixed(3)),
    samples: times.length,
  };
}
const saved = snapshot(g, view);
console.log({
  population: [population(g, 0), population(g, 1)],
  capture: measure(() => snapshot(g, view)),
  restore: measure(() => restore(saved)),
});
