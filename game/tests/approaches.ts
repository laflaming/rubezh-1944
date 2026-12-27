import { village, pt, dist } from "../src/map";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
for (const team of [0, 1])
  for (const kind of ["armor", "destroyer", "heavy"] as const)
    for (const x of [-23, 23]) {
      const sign = team ? -1 : 1,
        b = village(),
        s = tank(team, 4, 4 * sign, 20 * sign, kind),
        target = pt(x, 6 * sign);
      order(s, target, b);
      const n = s.men[0].route.length;
      let steps = 0,
        crossed = false;
      while (
        steps < 1800 &&
        (s.men[0].route.length || dist(s.men[0], target) > 0.5)
      ) {
        drive(s, b, [s], 0.05);
        steps++;
        if (s.men[0].z * sign < 0) crossed = true;
      }
      console.log(
        JSON.stringify({
          team,
          kind,
          x,
          n,
          seconds: steps * 0.05,
          arrived: dist(s.men[0], target) < 0.5,
          crossed,
          destroyed: b.filter((o) => o.hp === 0).length,
        }),
      );
    }
