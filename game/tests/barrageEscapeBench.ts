import { Battle } from "../src/combat";
import { tank } from "../src/armor";
import { village, pt, slot } from "../src/map";
import { hullRadius } from "../src/weapons";
import { vehicleObstacles } from "../src/mobility";
import { escapeBarrage, warnedZones } from "../src/barrageEscape";

const samples: number[] = [];
let moving = 0;
for (let repeat = 0; repeat < 12; repeat++)
  for (const kind of [
    "armor",
    "heavy",
    "destroyer",
    "light",
    "carrier",
    "scout",
  ] as const)
    for (const [x, z] of [
      [0, 34],
      [34, 34],
      [-34, -34],
      [6, 5],
      [23, 0],
      [-26, 18],
    ]) {
      const g = new Battle(village(), 0, 1, Math.random, true, true),
        start = slot(
          pt(x, z),
          vehicleObstacles(g.blocks, kind),
          [],
          hullRadius(kind),
        ),
        car = tank(0, 0, start.x, start.z, kind);
      g.squads = [car];
      g.shells.push({
        kind: "barrage",
        team: 1,
        age: 0.5,
        duration: 4,
        from: pt(start.x, start.z - 1),
        to: pt(start.x, start.z - 1),
      });
      const zones = warnedZones(g),
        begin = performance.now();
      escapeBarrage(g, car, zones);
      const elapsed = performance.now() - begin;
      if (repeat >= 2) samples.push(elapsed);
      moving += Number(car.men[0].route.length > 0);
    }
samples.sort((a, b) => a - b);
console.log(
  JSON.stringify({
    cases: 432,
    measured: samples.length,
    moving,
    median: samples[Math.floor(samples.length * 0.5)],
    p95: samples[Math.floor(samples.length * 0.95)],
    max: samples.at(-1),
    unit: "мс CPU Node.js",
  }),
);
