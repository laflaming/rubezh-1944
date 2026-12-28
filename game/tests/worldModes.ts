import assert from "node:assert/strict";
import { createMap } from "../src/maps";
import { newMatch } from "../src/modes";
import { alive } from "../src/units";
for (const world of ["valley", "forest"] as const)
  for (const mode of [0, 1, 3, 5]) {
    const g = newMatch(createMap(world), 2, 2, mode, "infantry");
    g.seed = 19440623;
    g.next = Infinity;
    const begin = performance.now();
    for (let tick = 0; tick < 16000 && g.winner < 0; tick++) {
      if (tick % 25 === 0) for (const t of [0, 1]) g.think(t);
      g.step();
      for (const s of g.squads)
        for (const m of alive(s)) assert(Number.isFinite(m.x + m.z + m.hp));
    }
    console.log(
      JSON.stringify({
        world,
        mode,
        seconds: g.time,
        winner: g.winner,
        survivors: [g.side(0).length, g.side(1).length],
        elapsedMs: performance.now() - begin,
      }),
    );
    assert(g.winner >= 0, "Бой должен завершиться до 800 с симуляции");
  }
