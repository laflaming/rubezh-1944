import assert from "node:assert/strict";
import { bindWorld } from "../src/worlds";
import { pt, dist } from "../src/map";
import { vehiclePath } from "../src/mobility";
const b = bindWorld(
    [{ x: 0, z: 0, w: 2, d: 180, hp: 105, kind: "wall" }],
    "forest",
  ),
  a = pt(-6, 0),
  z = pt(6, 0);
const rows: {
  budget: number;
  ms: number;
  complete: boolean;
  length: number;
}[] = [];
for (let i = -2; i < 10; i++)
  for (const budget of [24, Infinity]) {
    const start = performance.now(),
      route = vehiclePath(a, z, b, "armor", 1.64, budget),
      ms = performance.now() - start;
    const complete = !!route.length && dist(route.at(-1)!, z) < 0.1;
    assert.equal(complete, budget === Infinity);
    const length = route.reduce(
      (n, p, j) => n + dist(j ? route[j - 1] : a, p),
      0,
    );
    if (i >= 0) rows.push({ budget, ms, complete, length });
  }
for (const budget of [24, Infinity]) {
  const r = rows.filter((x) => x.budget === budget).sort((a, b) => a.ms - b.ms);
  console.log(
    JSON.stringify({
      budget: budget === Infinity ? "unlimited" : budget,
      n: r.length,
      medianMs: r[5].ms,
      p95Ms: r[9].ms,
      minMs: r[0].ms,
      complete: r.every((x) => x.complete),
      length: r[0].length,
    }),
  );
}
