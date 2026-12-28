import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
import { population, popCap } from "../src/supply";
import { vehicles } from "../src/weapons";

// Diagnostic control only. Normal runs use the unmodified game configuration.
const equalMedium = process.argv.includes("--equal-medium");
if (equalMedium)
  Object.assign(vehicles[1], { ...vehicles[0], name: vehicles[1].name });
const rows: {
  seed: number;
  level: number;
  player: number;
  first: number;
  winner: number;
  seconds: number;
  score: number[];
  population: number[];
}[] = [];
for (const level of [1, 2])
  for (const player of [0, 1])
    for (const first of [0, 1])
      for (let i = 1; i <= 12; i++) {
        const seed = 19440606 + i * 48271,
          g = new Battle(village(), player, level, Math.random, true, true),
          interval = level === 1 ? 50 : 25;
        g.seed = seed;
        g.next = Infinity;
        for (let tick = 0; tick < 4800 && g.winner < 0; tick++) {
          if (tick % interval === 0) {
            strategy(g, first);
            strategy(g, 1 - first);
          }
          g.step();
          for (const team of [0, 1]) assert(population(g, team) <= popCap);
        }
        const row = {
          seed,
          level,
          player,
          first,
          winner: g.winner,
          seconds: +g.time.toFixed(2),
          score: g.score.map((n) => +n.toFixed(2)),
          population: [population(g, 0), population(g, 1)],
        };
        rows.push(row);
        console.log(JSON.stringify({ kind: "match", equalMedium, ...row }));
      }
for (const level of [1, 2])
  for (const first of [0, 1]) {
    const subset = rows.filter((r) => r.level === level && r.first === first);
    console.log(
      JSON.stringify({
        kind: "summary",
        equalMedium,
        level,
        first,
        n: subset.length,
        usa: subset.filter((r) => r.winner === 0).length,
        germany: subset.filter((r) => r.winner === 1).length,
        draws: subset.filter((r) => r.winner === 2).length,
        unfinished: subset.filter((r) => r.winner < 0).length,
        seconds: subset.reduce((n, r) => n + r.seconds, 0) / subset.length,
      }),
    );
  }
// A presentation-side preference must not affect two explicitly driven bots.
for (const row of rows.filter((r) => r.player === 0)) {
  const pair = rows.find(
    (r) =>
      r.player === 1 &&
      r.seed === row.seed &&
      r.level === row.level &&
      r.first === row.first,
  )!;
  const { player: a, ...left } = row,
    { player: b, ...right } = pair;
  assert.deepEqual(left, right);
}
