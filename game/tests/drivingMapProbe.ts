import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { tank, drive, wrap } from "../src/armor";
import { order } from "../src/units";
import { createMap } from "../src/maps";
import { worlds, type WorldId } from "../src/worlds";
import { pt, slot, dist, free } from "../src/map";
import { hullRadius, type Chassis } from "../src/weapons";
import { vehicleObstacles } from "../src/mobility";
const rows = [];
for (const world of Object.keys(worlds) as WorldId[])
  for (const army of [0, 1, 2] as const)
    for (const kind of [
      "armor",
      "light",
      "scout",
      "carrier",
      "heavy",
      "destroyer",
    ] as Chassis[]) {
      if (
        (army === 0 && kind === "heavy") ||
        (army === 1 && kind === "destroyer")
      )
        continue;
      const map = worlds[world];
      for (const lane of map.river
        ? map.crossings
        : [-map.hub / 2, 0, map.hub / 2]) {
        const blocks = createMap(world),
          obstacles = vehicleObstacles(blocks, kind),
          r = hullRadius(kind);
        const from = slot(pt(lane, map.hub), obstacles, [], r),
          goal = slot(pt(lane, -map.hub), obstacles, [], r),
          s = tank(0, 4, from.x, from.z, kind, army),
          m = s.men[0];
        order(s, goal, blocks);
        let seconds = 0,
          yaw = 0,
          pivot = 0,
          maxPivot = 0;
        for (let i = 0; i < 5000; i++) {
          const p = pt(m.x, m.z),
            a = m.angle;
          drive(s, blocks, [s], 0.05);
          seconds += 0.05;
          const turn = Math.abs(wrap(m.angle - a));
          yaw += turn;
          if (turn > 0.001 && dist(p, m) < 0.01) pivot += 0.05;
          else pivot = 0;
          maxPivot = Math.max(maxPivot, pivot);
          assert(
            free(m, obstacles, r - 0.12),
            JSON.stringify({ world, army, kind, lane, m }),
          );
          if (!m.route.length && Math.abs(s.vehicle!.speed) < 0.05) break;
        }
        const row = {
          world,
          army,
          kind,
          lane,
          seconds: +seconds.toFixed(2),
          distance: dist(m, goal),
          yaw: +yaw.toFixed(2),
          maxPivot: +maxPivot.toFixed(2),
        };
        rows.push(row);
        console.log(JSON.stringify(row));
      }
    }
writeFileSync("reports/driving86-maps.json", JSON.stringify(rows, null, 2));
assert(
  rows.every((r) => r.distance < 0.5),
  JSON.stringify(rows.filter((r) => r.distance >= 0.5)),
);
