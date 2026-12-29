import assert from "node:assert/strict";
import { resourceGuardScene } from "./resourceGuardScene";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
import { alive } from "../src/units";
import { free, dist, clear } from "../src/map";
import { hullRadius, spec } from "../src/weapons";
import { armyOf } from "../src/armies";
import { writeFileSync } from "node:fs";
const rows = [];
for (const world of ["railway", "farmland"] as const)
  for (const team of [0, 1])
    for (const index of [5, 6, 7, 8]) {
      const { g, s, enemy, support } = resourceGuardScene(team, world, index);
      g.blocks = createMap(world);
      const valid =
        alive(s).every((m) => free(m, g.blocks)) &&
        [enemy, support].every((u) =>
          free(u.men[0], g.blocks, hullRadius(u.vehicle!.kind)),
        );
      const visible = g.contacts(team).some((u) => u.id === enemy.id);
      if (valid) strategy(g, team);
      const ends = alive(s).map((m) => ({ ...(m.route.at(-1) ?? m) }));
      const planned = !!s.fordTask;
      let safeAt: number | null = null;
      g.next = g.time;
      if (planned)
        for (let tick = 0; tick < 360; tick++) {
          g.step();
          if (
            alive(s).length === 5 &&
            alive(s).every(
              (m) =>
                dist(m, enemy.men[0]) >
                  spec(armyOf(enemy), enemy.vehicle!.kind).range + 1 ||
                !clear(m, enemy.men[0], g.blocks),
            )
          ) {
            safeAt ??= g.time;
          }
        }
      const arrived =
        !!s.fordTask && alive(s).every((m, i) => dist(m, ends[i]) < 0.7);
      const finalSafe =
        alive(s).length === 5 &&
        alive(s).every(
          (m) =>
            dist(m, enemy.men[0]) >
              spec(armyOf(enemy), enemy.vehicle!.kind).range + 1 ||
            !clear(m, enemy.men[0], g.blocks),
        );
      rows.push({
        world,
        team,
        index,
        valid,
        visible,
        planned,
        safeAt,
        finalSafe,
        arrived,
        distances: alive(s).map((m, i) => dist(m, ends[i])),
        positions: alive(s).map((m) => ({
          x: m.x,
          z: m.z,
          head: m.route[0],
          end: m.route.at(-1),
        })),
        supportPosition: { x: support.men[0].x, z: support.men[0].z },
        goal: s.goal,
        blocks: g.blocks.length,
      });
    }
writeFileSync(
  "reports/resourceGuard84-actual.json",
  JSON.stringify(rows, null, 2),
);
console.log(JSON.stringify(rows));

assert(
  rows.every(
    (r) =>
      r.valid && r.visible && r.planned && r.safeAt !== null && r.finalSafe,
  ),
);
