import { tank, drive, wrap } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
for (const army of [0, 1, 2] as const)
  for (const kind of [
    "armor",
    "light",
    "scout",
    "carrier",
    "heavy",
    "destroyer",
  ] as const)
    for (const course of ["straight", "diagonal", "offset", "corner"]) {
      const s = tank(0, 4, 0.13, 12.27, kind, army),
        m = s.men[0];
      m.angle = course === "diagonal" ? Math.PI / 4 : 0;
      const goal =
        course === "diagonal"
          ? pt(16, 28)
          : course === "offset"
            ? pt(3, 30)
            : course === "corner"
              ? pt(10, 26)
              : pt(0, 30);
      order(s, goal, []);
      if (course === "corner") m.route = [pt(0, 18), pt(0, 26), goal];
      let yaw = 0,
        pivot = 0,
        back = 0,
        done = 0;
      for (let i = 0; i < 1200; i++) {
        const a = m.angle,
          p = { x: m.x, z: m.z };
        drive(s, [], [s], 0.05);
        const da = Math.abs(wrap(m.angle - a));
        yaw += da;
        if (da > 0.001 && dist(m, p) < 0.01) pivot += 0.05;
        if (
          da > 0.001 &&
          Math.cos(a - Math.atan2(goal.x - p.x, goal.z - p.z)) < -0.2
        )
          back++;
        if (!m.route.length && Math.abs(s.vehicle!.speed) < 0.05) {
          done = (i + 1) * 0.05;
          break;
        }
      }
      console.log(
        JSON.stringify({
          army,
          kind,
          course,
          yaw: +yaw.toFixed(2),
          pivot: +pivot.toFixed(2),
          back,
          done,
          distance: +dist(m, goal).toFixed(3),
        }),
      );
    }
