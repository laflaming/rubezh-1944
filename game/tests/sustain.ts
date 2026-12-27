import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { strategy } from "../src/strategy";
import { population, popCap } from "../src/supply";
import { snapshot, restore } from "../src/save";
const runs = Number(process.argv[2] ?? 2);
assert(Number.isInteger(runs) && runs > 0 && runs <= 32);
const view = {
  x: 0,
  z: 0,
  yaw: 0.2,
  zoom: 46,
  selected: [],
  fog: new Uint8Array(96 * 96),
};
for (const breakthrough of [false, true])
  for (const level of [1, 2])
    for (let i = 0; i < runs; i++) {
      const g = new Battle(
        village(),
        i % 2,
        level,
        Math.random,
        true,
        true,
        breakthrough,
      );
      g.next = Infinity;
      g.seed = 19440917 + i * 104729;
      g.score = [600, 600];
      const first = i % 2,
        period = level === 2 ? 1.25 : 2.5,
        starts = [0, 0],
        completed = [0, 0],
        interrupted = [0, 0];
      const prior = new Map<number, boolean>();
      let maxRoster = g.squads.length,
        next = 0,
        replayed = false,
        ticks = 0;
      function observe() {
        maxRoster = Math.max(maxRoster, g.squads.length);
        for (const s of g.squads)
          if (s.vehicle) {
            const before = prior.get(s.id) ?? false,
              now = s.vehicle.repair;
            if (!before && now) starts[s.team]++;
            if (before && !now)
              (s.men[0].hp >= 100 ? completed : interrupted)[s.team]++;
            prior.set(s.id, now);
          }
      }
      function advance(game: Battle, due: number, watch?: () => void) {
        if (game.time >= due) {
          for (const team of [first, 1 - first]) strategy(game, team);
          due = game.time + period;
          watch?.();
        }
        game.step();
        watch?.();
        return due;
      }
      function valid() {
        for (const team of [0, 1]) {
          assert(population(g, team) <= popCap);
          const b = g.supply!.teams[team];
          for (const [amount, cap] of [
            [b.men, 480],
            [b.ammo, 180],
            [b.fuel, 150],
          ])
            assert(
              Number.isFinite(amount) && amount >= 0 && amount <= cap + 1e-8,
            );
          assert(
            Number.isFinite(g.score[team]) &&
              g.score[team] >= 0 &&
              g.score[team] <= 600,
          );
        }
        assert(
          g.craters.length <= 96 &&
            g.shots.length < 2000 &&
            g.shells.length < 2000,
        );
        for (const s of g.squads)
          for (const m of s.men)
            assert(
              Number.isFinite(m.x) &&
                Number.isFinite(m.z) &&
                Number.isFinite(m.hp) &&
                m.hp <= 100 &&
                Math.abs(m.x) < 48 &&
                Math.abs(m.z) < 48,
            );
      }
      while (g.winner < 0 && g.time < 900) {
        next = advance(g, next, observe);
        if (ticks++ % 20 === 0) valid();
        if (!replayed && g.time >= 60) {
          const copy = restore(snapshot(g, view));
          let copyNext = next;
          for (let j = 0; j < 200 && g.winner < 0; j++) {
            next = advance(g, next, observe);
            copyNext = advance(copy, copyNext);
          }
          assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
          replayed = true;
        }
      }
      valid();
      console.log(
        JSON.stringify({
          breakthrough,
          level,
          seed: 19440917 + i * 104729,
          winner: g.winner,
          seconds: +g.time.toFixed(2),
          maxRoster,
          starts,
          completed,
          interrupted,
          replayed,
        }),
      );
    }
