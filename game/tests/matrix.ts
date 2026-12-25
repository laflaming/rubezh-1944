import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
import { connected } from "../src/supply";
import { tank } from "../src/armor";
const plans = ["bridge", "screen", "flank"] as const;
const runs = Number(process.argv[2] ?? 16),
  base = Number(process.argv[3] ?? 430001);
if (
  !Number.isSafeInteger(runs) ||
  runs < 2 ||
  !Number.isSafeInteger(base) ||
  base < 1
)
  throw Error("Expected positive seed and at least two games per cell");
for (const standard of process.argv.includes("--special-only")
  ? [false]
  : [false, true]) {
  for (const us of plans)
    for (const de of plans) {
      const wins = [0, 0, 0, 0],
        lead = [0, 0, 0],
        early = [0, 0],
        held = [0, 0],
        results = [];
      let duration = 0;
      for (let i = 0; i < runs; i++) {
        const first = i % 2,
          g = new Battle(village(), first, 1, Math.random, true, true, true);
        g.next = Infinity;
        g.seed = ((base + i * 104729) % 2147483646) + 1;
        const map = g.supply!;
        map.teams[0].opening = us;
        map.teams[1].opening = de;
        if (standard) {
          for (const id of [4, 5]) {
            const s = g.squads[id],
              m = s.men[0];
            g.squads[id] = tank(s.team, id, m.x, m.z, "armor");
          }
        }
        let next = 0,
          leader = 2,
          step = 0;
        while (g.time < 300 && g.winner < 0) {
          if (g.time >= next) {
            for (const t of [first, 1 - first]) strategy(g, t);
            next = g.time + 2.5;
          }
          g.step();
          if (step++ % 10 === 0) {
            const counts = [0, 0];
            for (const t of [0, 1])
              for (const k of [2, 3, 4])
                if (connected(map, t, k)) {
                  counts[t]++;
                  held[t] += 0.5;
                  if (g.time <= 20) early[t] += 0.5;
                }
            if (leader === 2 && counts[0] !== counts[1])
              leader = Number(counts[1] > counts[0]);
          }
        }
        const winner = g.winner < 0 ? 3 : g.winner;
        results.push(winner);
        wins[winner]++;
        lead[leader]++;
        duration += g.time;
      }
      console.log(
        JSON.stringify({
          standard,
          us,
          de,
          base,
          runs,
          wins,
          lead,
          early,
          held,
          duration,
          results,
        }),
      );
    }
}
