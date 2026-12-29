import { tank, drive, wrap } from "../src/armor";
import { order } from "../src/units";
import { pt, dist, type Block } from "../src/map";
import { bindWorld } from "../src/worlds";
import { hullRadius, type Chassis } from "../src/weapons";
import { writeFileSync } from "node:fs";
const rows = [];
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
    for (const east of [false, true])
      for (const reverseOrder of [false, true]) {
        const center = pt(25, 35),
          local = (x: number, z: number) =>
            pt(center.x + (east ? z : x), center.z + (east ? x : z)),
          blocks = bindWorld(
            [-1, 1].map((side) => ({
              ...local(side * 10, 0),
              w: east ? 20 : 15,
              d: east ? 15 : 20,
              hp: 300,
              kind: "house",
            })),
            "forest",
          );
        const a = tank(0, 4, local(0, 16).x, local(0, 16).z, kind, army),
          b = tank(0, 6, local(0, -16).x, local(0, -16).z, kind, army),
          all = [a, b];
        a.men[0].angle = east ? -Math.PI / 2 : Math.PI;
        b.men[0].angle = east ? Math.PI / 2 : 0;
        order(a, local(0, -16), blocks);
        order(b, local(0, 16), blocks);
        let seconds = 0,
          minGap = 100,
          yaw = 0,
          yielded = false;
        for (let i = 0; i < 2400; i++) {
          for (const s of reverseOrder ? [...all].reverse() : all) {
            const angle = s.men[0].angle;
            drive(s, blocks, all, 0.05);
            yaw += Math.abs(wrap(s.men[0].angle - angle));
            yielded ||= !!s.vehicle!.traffic;
          }
          seconds += 0.05;
          minGap = Math.min(
            minGap,
            dist(a.men[0], b.men[0]) - 2 * hullRadius(kind),
          );
          if (
            all.every(
              (s) =>
                !s.men[0].route.length &&
                Math.abs(s.vehicle!.speed) < 0.05 &&
                dist(s.men[0], s.goal) < 0.75,
            )
          )
            break;
        }
        const row = {
          army,
          kind,
          east,
          reverseOrder,
          seconds: +seconds.toFixed(2),
          minGap,
          yaw: +yaw.toFixed(2),
          yielded,
          distances: all.map((s) => dist(s.men[0], s.goal)),
        };
        rows.push(row);
        console.log(JSON.stringify(row));
      }
  }
writeFileSync(
  process.argv.find((a) => a.startsWith("--out="))?.slice(6) ??
    "reports/traffic88-before.json",
  JSON.stringify(rows, null, 2),
);
