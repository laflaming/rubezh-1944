import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
const offset = Number(process.argv[3] ?? 0);
const runs = Number(process.argv[2] ?? 80);
if (!Number.isSafeInteger(runs) || runs < 2 || runs % 2)
  throw Error("Expected even number of games");
for (const level of [1, 2]) {
  const wins = [0, 0, 0, 0],
    plans: Record<string, number> = {};
  let duration = 0;
  for (let i = 0; i < runs; i++) {
    const first = i % 2,
      g = new Battle(village(), first, level, Math.random, true, true, true);
    g.next = Infinity;
    g.seed = ((Math.imul(offset + i + 1, 0x9e3779b1) >>> 0) % 2147483646) + 1;
    let next = 0;
    while (g.winner < 0 && g.time < 300) {
      if (g.time >= next) {
        for (const t of [first, 1 - first]) strategy(g, t);
        next = g.time + (level === 2 ? 1.25 : 2.5);
      }
      g.step();
    }
    const pair = g.supply!.teams.map((t) => t.opening).join("/");
    plans[pair] = (plans[pair] ?? 0) + 1;
    wins[g.winner < 0 ? 3 : g.winner]++;
    duration += g.time;
  }
  console.log(
    JSON.stringify({
      level,
      offset,
      runs,
      wins,
      plans,
      seconds: duration / runs,
    }),
  );
}
