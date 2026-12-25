import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
import { connected } from "../src/supply";
const n = Number(process.argv[2] ?? 64);
const seedBase = Number(process.argv[3] ?? 19440801);
if (
  !Number.isInteger(n) ||
  n < 1 ||
  !Number.isInteger(seedBase) ||
  seedBase <= 0
)
  throw Error("Expected count and positive seed");
for (const breakthrough of process.argv.includes("--breakthrough")
  ? [true]
  : [false, true]) {
  const wins = [0, 0, 0, 0],
    totals = [0, 1].map(() => ({
      flags: 0,
      west: 0,
      bridge: 0,
      east: 0,
      losses: 0,
      vehiclesLost: 0,
      produced: 0,
      replaced: 0,
      strikes: 0,
      crews: 0,
      firstFlags: 0,
    }));
  let elapsed = 0,
    changes = 0;
  const plans: Record<string, number[]> = {};
  for (let i = 0; i < n; i++) {
    const first = i % 2;
    const g = new Battle(
      village(),
      first,
      1,
      Math.random,
      true,
      true,
      breakthrough,
    );
    g.next = Infinity;
    g.seed = ((seedBase + i * 104729) % 2147483646) + 1;
    const map = g.supply!;
    let leader = -1,
      step = 0,
      firstFlag = false,
      next = 0;
    while (g.time < 300 && g.winner < 0) {
      if (g.time >= next) {
        for (const t of [first, 1 - first]) {
          const bank = map.teams[t],
            before = bank.nextBarrage;
          strategy(g, t);
          if (bank.nextBarrage > before) totals[t].strikes++;
        }
        next = g.time + 2.5;
      }
      g.step();
      if (step++ % 10 === 0) {
        const counts = [0, 0];
        for (const t of [0, 1]) {
          const total = totals[t];
          for (const [j, key] of (
            ["west", "bridge", "east"] as const
          ).entries())
            if (connected(map, t, j + 2)) {
              total[key] += 0.5;
              total.flags += 0.5;
              counts[t]++;
            }
        }
        if (counts[0] !== counts[1]) {
          const ahead = Number(counts[1] > counts[0]);
          if (leader !== -1 && leader !== ahead) changes++;
          leader = ahead;
        }
        if (!firstFlag && counts[0] !== counts[1]) {
          totals[Number(counts[1] > counts[0])].firstFlags++;
          firstFlag = true;
        }
      }
    }
    const key = map.teams.map((b) => b.opening ?? "default").join("/");
    const result = (plans[key] ??= [0, 0, 0, 0]);
    result[g.winner < 0 ? 3 : g.winner]++;
    elapsed += g.time;
    wins[g.winner < 0 ? 3 : g.winner]++;
    for (const t of [0, 1]) {
      const total = totals[t],
        bank = map.teams[t];
      total.produced += bank.produced;
      total.replaced += bank.replaced;
      total.losses += bank.replaced;
      for (const s of g.squads.filter((u) => u.team === t)) {
        if (s.vehicle) total.vehiclesLost += Number(s.men[0].hp <= 0);
        else total.losses += s.men.filter((m) => m.hp <= 0).length;
        if (s.mg) total.crews++;
      }
    }
  }
  const means = totals.map((row) =>
    Object.fromEntries(
      Object.entries(row).map(([k, v]) => [k, +(v / n).toFixed(3)]),
    ),
  );
  console.log(
    JSON.stringify({
      breakthrough,
      seedBase,
      n,
      wins,
      seconds: elapsed / n,
      means,
      changes: changes / n,
      plans,
    }),
  );
}
