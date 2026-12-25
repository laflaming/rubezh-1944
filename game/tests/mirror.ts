import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
const runs = Number(process.argv[2] ?? 16);
for (const level of [0, 1, 2]) {
  const wins = [0, 0, 0, 0],
    byFirst = [0, 0];
  let crews = 0,
    strikes = 0,
    swaps = 0,
    previous = -1;
  for (let i = 1; i <= runs; i++)
    for (const first of [0, 1]) {
      const g = new Battle(
        village(),
        first,
        level,
        Math.random,
        true,
        true,
        process.argv.includes("--breakthrough"),
      );
      g.seed = 4567 * i + 127;
      g.next = Infinity;
      let next = 0;
      while (g.time < 300 && g.winner < 0) {
        if (g.time >= next) {
          for (const team of [first, 1 - first]) {
            const bank = g.supply!.teams[team];
            const before = bank.nextBarrage;
            strategy(g, team);
            if (bank.nextBarrage > before) strikes++;
          }
          next = g.time + [5, 2.5, 1.25][level];
        }
        g.step();
      }
      if (first === 1 && previous !== g.winner) {
        swaps++;
        console.log({
          level,
          seed: 4567 * i + 127,
          previous,
          winner: g.winner,
        });
      }
      previous = g.winner;
      crews += g.squads.filter((s) => s.mg).length;
      wins[g.winner < 0 ? 3 : g.winner]++;
      if (g.winner < 2 && g.winner >= 0) byFirst[Number(g.winner !== first)]++;
    }
  console.log({ level, wins, byFirst, strikes, crews, swaps });
}
