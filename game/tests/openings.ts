import { Battle } from "../src/combat";
import { village, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { alive } from "../src/units";
import { sectorRadius } from "../src/supply";
const runs = Number(process.argv[2] ?? 32);
const results = Array.from({ length: 3 }, () => ({
  firstEntry: [0, 0, 0],
  firstCapture: [0, 0, 0],
  seconds: [0, 0],
  samples: [0, 0],
}));
const wins = [0, 0, 0, 0];
for (let i = 1; i <= runs; i++) {
  const g = new Battle(village(), 0, 2, Math.random, true, true);
  g.seed =
    process.argv[3] === "wide"
      ? ((Math.imul(i, 0x9e3779b1) >>> 0) % 2147483646) + 1
      : 4567 * i + 127;
  g.next = Infinity;
  const points = g.supply!.nodes.slice(2);
  const arrival = points.map(() => [Infinity, Infinity]),
    owners = points.map(() => -1);
  let at = 0;
  while (g.winner < 0 && g.time < 300) {
    if (g.time >= at) {
      for (const t of [0, 1]) strategy(g, t);
      at = g.time + 1.25;
    }
    g.step();
    for (let j = 0; j < 3; j++) {
      const n = points[j];
      if (owners[j] === -1) owners[j] = n.owner;
      for (let t = 0; t < 2; t++)
        if (
          !isFinite(arrival[j][t]) &&
          g
            .side(t)
            .some((u) => alive(u).some((m) => dist(m, n) <= sectorRadius))
        )
          arrival[j][t] = g.time;
    }
  }
  wins[g.winner < 0 ? 3 : g.winner]++;
  results.forEach((r, j) => {
    const [a, b] = arrival[j];
    r.firstEntry[a === b ? 2 : a < b ? 0 : 1]++;
    r.firstCapture[owners[j] < 0 ? 2 : owners[j]]++;
    arrival[j].forEach((time, t) => {
      if (isFinite(time)) {
        r.seconds[t] += time;
        r.samples[t]++;
      }
    });
  });
}
console.log(
  JSON.stringify({
    wins,
    results: results.map((r) => ({
      ...r,
      seconds: r.seconds.map((v, t) => +(v / r.samples[t]).toFixed(2)),
    })),
  }),
);
