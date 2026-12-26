import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
const count = Number(process.argv[2] ?? 24);
const offset = Number(process.argv[3] ?? 0);
for (const level of [2, 1]) {
  for (let i = offset; i < offset + count; i++) {
    for (const first of process.argv.includes("--single") ? [i % 2] : [0, 1]) {
      const g = new Battle(village(), 0, level, Math.random, true, true, true);
      g.next = Infinity;
      g.seed = ((Math.imul(i + 1, 0x9e3779b1) >>> 0) % 2147483646) + 1;
      let next = 0;
      while (g.winner < 0 && g.time < 300) {
        if (g.time >= next) {
          for (const t of [first, 1 - first]) strategy(g, t);
          next = g.time + (level === 2 ? 1.25 : 2.5);
        }
        g.step();
      }
      console.log(
        [
          level,
          i,
          first,
          ...g.supply!.teams.map((t) => t.opening),
          g.winner,
          g.time.toFixed(2),
          g.seed,
          ...g.squads.slice(4, 6).map((s) => Math.round(s.men[0].hp)),
        ].join(" "),
      );
    }
  }
}
