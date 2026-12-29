import { tank, drive, wrap } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
import { bindWorld } from "../src/worlds";
import { hullRadius, charge, type Chassis } from "../src/weapons";
import { writeFileSync } from "node:fs";
const rows = [];
for (const army of [0, 1, 2] as const)
  for (const east of [false, true])
    for (const reversed of [false, true]) {
      const kinds: Chassis[] =
        army === 0
          ? ["armor", "armor", "scout", "carrier"]
          : ["heavy", "armor", "scout", "carrier"];
      const local = (x: number, z: number) =>
          pt(25 + (east ? z : x), 35 + (east ? x : z)),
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
      const all = kinds.map((kind, i) => {
        const sign = i % 2 ? -1 : 1,
          p = local(0, sign * (18 + Math.floor(i / 2) * 8)),
          s = tank(0, 4 + i, p.x, p.z, kind, army);
        s.men[0].angle = east
          ? sign > 0
            ? -Math.PI / 2
            : Math.PI / 2
          : sign > 0
            ? Math.PI
            : 0;
        order(s, local(0, -sign * (18 + Math.floor(i / 2) * 8)), blocks);
        return s;
      });
      let seconds = 0,
        minGap = 100,
        yaw = 0;
      for (let i = 0; i < 3600; i++) {
        for (const s of reversed ? [...all].reverse() : all) {
          const a = s.men[0].angle;
          drive(s, blocks, all, 0.05);
          yaw += Math.abs(wrap(s.men[0].angle - a));
        }
        seconds += 0.05;
        for (let j = 0; j < 4; j++)
          for (let k = j + 1; k < 4; k++)
            minGap = Math.min(
              minGap,
              dist(all[j].men[0], all[k].men[0]) -
                hullRadius(all[j].vehicle!.kind) -
                hullRadius(all[k].vehicle!.kind),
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
        east,
        reversed,
        pop: kinds.reduce((n, k) => n + charge[k], 0),
        seconds: +seconds.toFixed(2),
        minGap,
        yaw: +yaw.toFixed(2),
        distances: all.map((s) => dist(s.men[0], s.goal)),
      };
      rows.push(row);
      console.log(JSON.stringify(row));
    }
writeFileSync(
  process.argv.find((a) => a.startsWith("--out="))?.slice(6) ??
    "reports/column88-after.json",
  JSON.stringify(rows, null, 2),
);
