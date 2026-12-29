import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { pt, dist } from "../src/map";
import { tank } from "../src/armor";
import { recruit, order, center } from "../src/units";
for (const army of [0, 1, 2] as const)
  for (const type of [
    "rifle",
    "mg",
    "armor",
    "scout",
    "carrier",
    "light",
    "destroyer",
    "heavy",
  ] as const) {
    if (
      (army === 0 && type === "heavy") ||
      (army === 1 && type === "destroyer")
    )
      continue;
    const g = new Battle(
      bindWorld(
        [{ x: -70, z: 70, w: 2, d: 2, hp: 300, kind: "house" }],
        "forest",
      ),
      0,
      0,
      Math.random,
      true,
      false,
      false,
      [army, 1],
    );
    g.next = 1e6;
    g.seed = 19440623;
    for (const s of g.squads)
      for (const m of s.men) {
        m.hp = 0;
        m.cool = 999;
      }
    for (const m of g.squads[3].men) {
      Object.assign(m, pt(-60, -60));
      m.hp = 100;
    }
    const s =
      type === "rifle" || type === "mg"
        ? recruit(0, 0, 15, 0, type === "mg", army)
        : tank(0, 4, 0, 15, type, army);
    g.squads[s.id] = s;
    for (const m of s.men) m.angle = 0;
    if (s.vehicle) s.vehicle.turret = 0;
    const goal = pt(0, 82);
    order(s, goal, g.blocks);
    let firstShot: number | null = null,
      shots = 0,
      firstDistance = 0;
    for (let tick = 0; tick < 500; tick++) {
      if (tick === 80) {
        const enemy = g.squads[2];
        for (const [i, m] of enemy.men.entries()) {
          Object.assign(m, pt(6 + (i % 2) * 0.6, 42 + Math.floor(i / 2) * 0.6));
          m.hp = 100;
          m.cool = 999;
        }
        enemy.goal = pt(6, 42);
      }
      g.step();
      const count = g.shots.filter(
        (f) =>
          f.age === 0 &&
          f.kind !== "impact" &&
          f.kind !== "bounce" &&
          s.men.some((m) => dist(m, f.from) < 1.5),
      ).length;
      if (count) {
        shots += count;
        if (firstShot == null) {
          firstShot = g.time;
          firstDistance = dist(center(s), goal);
        }
      }
    }
    console.log(
      JSON.stringify({
        army,
        type,
        firstShot: firstShot == null ? null : +firstShot.toFixed(2),
        firstDistance: +firstDistance.toFixed(2),
        shots,
        remaining: +dist(center(s), goal).toFixed(2),
        winner: g.winner,
      }),
    );
  }
