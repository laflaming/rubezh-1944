import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
const traced = process.argv.includes("--trace");
const maps = traced
  ? (["crossing"] as const)
  : (["crossing", "valley", "forest"] as const);
for (const world of maps)
  for (let i = 1; i <= (traced ? 1 : 12); i++) {
    const seed = 19440606 + i * 48271,
      g = new Battle(
        createMap(world),
        0,
        2,
        Math.random,
        true,
        true,
        false,
        [2, 1],
      );
    g.seed = seed;
    g.next = Infinity;
    let plans = 0,
      searches = 0,
      arrivals = 0;
    const known = new Map<number, number>(),
      arrived = new Set<string>();
    const previous = new Map<
      number,
      { point: { x: number; z: number }; until: number }
    >();
    for (let tick = 0; tick < 12000 && g.winner < 0; tick++) {
      if (tick % 25 === 0)
        for (const t of [0, 1]) {
          const before = g.squads.map((s) => s.vehicle?.coverAfter);
          strategy(g, t);
          g.squads.forEach((s, j) => {
            if (s.vehicle?.coverAfter !== before[j]) searches++;
          });
        }
      g.step();
      for (const s of g.squads) {
        const p = s.vehicle?.coverMove;
        if (traced && !p && previous.has(s.id)) {
          console.log(
            JSON.stringify({
              event: "cancel",
              time: g.time,
              id: s.id,
              hp: s.men[0].hp,
              engine: s.vehicle?.engine,
              tracks: s.vehicle?.tracks,
              gun: s.vehicle?.gun,
              repair: s.vehicle?.repair,
              traffic: !!s.vehicle?.traffic,
              goal: s.goal,
              plan: previous.get(s.id),
            }),
          );
          previous.delete(s.id);
        }
        if (!p) continue;
        if (known.get(s.id) !== p.until) {
          known.set(s.id, p.until);
          plans++;
          if (traced) {
            console.log(
              JSON.stringify({
                event: "start",
                time: g.time,
                id: s.id,
                hp: s.men[0].hp,
                from: { x: s.men[0].x, z: s.men[0].z },
                plan: p,
              }),
            );
            previous.set(s.id, p);
          }
        }
        const k = s.id + ":" + p.until;
        if (
          !arrived.has(k) &&
          Math.hypot(s.men[0].x - p.point.x, s.men[0].z - p.point.z) < 0.5
        ) {
          arrived.add(k);
          arrivals++;
        }
      }
    }
    console.log(
      JSON.stringify({
        world,
        seed,
        winner: g.winner,
        seconds: g.time,
        searches,
        plans,
        arrivals,
      }),
    );
  }
