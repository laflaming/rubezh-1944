import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { createMap } from "../src/maps";
import { worlds, type WorldId } from "../src/worlds";
import type { Army } from "../src/armies";
import { strategy } from "../src/strategy";
import { population, popCap } from "../src/supply";
import { vehicles } from "../src/weapons";

// Diagnostic control only. Normal runs use the unmodified game configuration.
const equalMedium = process.argv.includes("--equal-medium");
const worldId = (process.argv.find((a) => a.startsWith("--world="))?.slice(8) ??
  "crossing") as WorldId;
assert(worlds[worldId], "Неизвестная карта");
const alliedArmy: Army = process.argv.includes("--soviet") ? 2 : 0;
if (equalMedium)
  Object.assign(vehicles[1], {
    ...vehicles[alliedArmy],
    name: vehicles[1].name,
  });
const rows: {
  seed: number;
  level: number;
  player: number;
  first: number;
  winner: number;
  seconds: number;
  score: number[];
  population: number[];
  resourceTasks: number;
}[] = [];
const levels = process.argv.includes("--veteran") ? [2] : [1, 2];
const seeds = Number(
  process.argv.find((a) => a.startsWith("--seeds="))?.slice(8) ?? 12,
);
assert(Number.isInteger(seeds) && seeds > 0 && seeds <= 100);
for (const level of levels)
  for (const player of [0, 1])
    for (const first of [0, 1])
      for (let i = 1; i <= seeds; i++) {
        const seed = 19440606 + i * 48271,
          g: Battle = new Battle(
            worldId === "crossing" ? village() : createMap(worldId),
            player,
            level,
            Math.random,
            true,
            true,
            false,
            [alliedArmy, 1],
          ),
          interval = level === 1 ? 50 : 25;
        g.seed = seed;
        g.next = Infinity;
        const tasks = new Map<number, number>();
        let resourceTasks = 0;
        for (
          let tick = 0;
          tick < (worldId === "crossing" ? 4800 : 12000) && g.winner < 0;
          tick++
        ) {
          if (tick % interval === 0) {
            strategy(g, first);
            strategy(g, 1 - first);
            for (const s of g.squads)
              if (
                s.fordTask &&
                s.fordTask.index >= 5 &&
                tasks.get(s.id) !== s.fordTask.until
              ) {
                resourceTasks++;
                tasks.set(s.id, s.fordTask.until);
              }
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
          resourceTasks,
        };
        rows.push(row);
        console.log(
          JSON.stringify({
            kind: "match",
            worldId,
            alliedArmy,
            equalMedium,
            ...row,
          }),
        );
      }
for (const level of levels)
  for (const first of [0, 1]) {
    const subset = rows.filter((r) => r.level === level && r.first === first);
    console.log(
      JSON.stringify({
        kind: "summary",
        equalMedium,
        worldId,
        alliedArmy,
        level,
        first,
        n: subset.length,
        allies: subset.filter((r) => r.winner === 0).length,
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
for (const row of rows.filter((r) => r.first === 0)) {
  const pair = rows.find(
    (r) =>
      r.first === 1 &&
      r.seed === row.seed &&
      r.level === row.level &&
      r.player === row.player,
  )!;
  const { first: a, ...left } = row,
    { first: b, ...right } = pair;
  assert.deepEqual(left, right);
}
