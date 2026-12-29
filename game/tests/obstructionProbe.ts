import { tank, drive, wrap } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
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
    for (const hull of ["heavy", "scout", "carrier"] as Chassis[])
      for (const axis of [0, Math.PI / 4, Math.PI / 2])
        for (const offset of [0, 0.25, 0.5, 0.75]) {
          const blocks = bindWorld(
              [{ x: -70, z: -70, w: 2, d: 2, hp: 300, kind: "house" }],
              "forest",
            ),
            s = tank(0, 4, 5.13, 15.27, kind, army),
            m = s.men[0];
          m.angle = axis;
          const forward = pt(Math.sin(axis), Math.cos(axis)),
            side = pt(Math.cos(axis), -Math.sin(axis)),
            goal = pt(m.x + forward.x * 30, m.z + forward.z * 30),
            wreck = tank(
              0,
              5,
              m.x + forward.x * 15 + side.x * offset,
              m.z + forward.z * 15 + side.z * offset,
              hull,
              2,
            );
          wreck.men[0].hp = 0;
          order(s, goal, blocks);
          let seconds = 0,
            yaw = 0,
            least = 100;
          for (let i = 0; i < 1600; i++) {
            let a = m.angle;
            drive(s, blocks, [s, wreck], 0.05);
            seconds += 0.05;
            yaw += Math.abs(wrap(m.angle - a));
            least = Math.min(least, dist(m, wreck.men[0]));
            if (
              !m.route.length &&
              Math.abs(s.vehicle!.speed) < 0.05 &&
              dist(m, goal) < 0.75
            )
              break;
          }
          const row = {
            army,
            kind,
            hull,
            axis,
            offset,
            seconds: +seconds.toFixed(2),
            yaw: +yaw.toFixed(2),
            distance: dist(m, goal),
            gap: least - hullRadius(kind) - hullRadius(hull),
          };
          rows.push(row);
        }
  }
writeFileSync(
  process.argv.find((a) => a.startsWith("--out="))?.slice(6) ??
    "reports/obstruction87-probe.json",
  JSON.stringify(rows, null, 2),
);
console.log(
  JSON.stringify({
    cases: rows.length,
    failed: rows.filter((x) => x.distance > 0.75),
    maxYaw: Math.max(...rows.map((x) => x.yaw)),
  }),
);
