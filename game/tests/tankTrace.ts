import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
import { armyOf } from "../src/armies";
import { armorSide } from "../src/armor";
import { clear, dist } from "../src/map";
import { spec } from "../src/weapons";
for (const world of ["crossing", "valley", "forest"] as const) {
  const g = new Battle(
    createMap(world),
    0,
    2,
    Math.random,
    true,
    true,
    false,
    [2, 1],
  );
  g.seed = 19488877;
  g.next = Infinity;
  const counters = [0, 1].map(() => ({
    observed: 0,
    moving: 0,
    sideExposed: 0,
    stationary: 0,
  }));
  for (let tick = 0; tick < 6000 && g.winner < 0; tick++) {
    if (tick % 25 === 0) for (const t of [0, 1]) strategy(g, t);
    g.step();
    for (const t of [0, 1]) {
      const s = g.squads[4 + t],
        m = s.men[0],
        v = s.vehicle!,
        f = g.squads[5 - t];
      if (
        m.hp <= 0 ||
        f.men[0].hp <= 0 ||
        !g.seen(f, t) ||
        !clear(m, f.men[0], g.blocks) ||
        dist(m, f.men[0]) > spec(armyOf(s), v.kind).range
      )
        continue;
      const c = counters[t];
      c.observed++;
      if (v.speed > 1) c.moving++;
      if (armorSide(m, f.men[0]) !== 0) c.sideExposed++;
      if (Math.abs(v.speed) < 0.1) c.stationary++;
    }
  }
  console.log(
    JSON.stringify({ world, time: g.time, winner: g.winner, counters }),
  );
}
