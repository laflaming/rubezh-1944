import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
const runs = Number(process.argv[2] ?? 8);
for (let level = 0; level < 3; level++) {
  let won = [0, 0, 0, 0],
    seconds = 0,
    units = 0,
    flags = 0;
  for (let i = 1; i <= runs; i++) {
    let seed = i * 217;
    const g = new Battle(
      village(),
      i % 2,
      level,
      () => (seed = (seed * 16807) % 2147483647) / 2147483647,
      true,
      true,
      process.argv.includes("--breakthrough"),
    );
    g.seed = i * 217;
    let t = 0;
    while (g.time < 300 && g.winner < 0) {
      if (g.time >= t) {
        strategy(g, g.player);
        t = g.time + [5, 2.5, 1.25][level];
      }
      g.step();
    }
    won[g.winner < 0 ? 3 : g.winner]++;
    seconds += g.time;
    for (let bank of g.supply!.teams) {
      units += bank.produced;
      flags += bank.captured;
    }
  }
  console.log({ level, won, mean: seconds / runs, units, flags });
}
