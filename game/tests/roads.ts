import { drive, tank } from "../src/armor";
import { village, dist, pt, free } from "../src/map";
import { order } from "../src/units";
import { hullRadius } from "../src/weapons";
const b = village();
for (const kind of [
  "heavy",
  "destroyer",
  "armor",
  "light",
  "carrier",
  "scout",
] as const) {
  let stuck = 0,
    passed = 0,
    unsafe = 0,
    invalid = 0,
    longest = 0;
  const slow = [];
  for (const side of [0, 1]) {
    const sign = side ? -1 : 1;
    for (const [x, z] of [
      [4, 20],
      [0, 30],
      [0, 26],
      [-5, 30],
      [-3, 26],
      [0, 15],
      [0, 10],
      [-23, 0],
      [23, 0],
    ]) {
      for (const [tx, tz] of [
        [-23, -5],
        [23, -5],
        [0, -6],
        [-23, 0],
        [23, 0],
        [0, 0],
      ]) {
        const a = tank(side, 4, x * sign, z * sign, kind),
          m = a.men[0],
          r = hullRadius(kind),
          dest = pt(tx * sign, tz * sign);
        if (!free(m, b, r - 0.12)) {
          invalid++;
          continue;
        }
        order(a, dest, b);
        let i = 0;
        for (; i < 1200 && dist(m, dest) > 1; i++) {
          drive(a, b, [a], 0.05);
          if (!free(m, b, r - 0.12)) unsafe++;
        }
        if (dist(m, dest) > 1) {
          stuck++;
          slow.push([
            side,
            x,
            z,
            tx,
            tz,
            +m.x.toFixed(1),
            +m.z.toFixed(1),
            m.route.length,
          ]);
        } else {
          passed++;
          longest = Math.max(longest, i * 0.05);
        }
      }
    }
  }
  console.log(
    JSON.stringify({ kind, passed, stuck, unsafe, invalid, longest, slow }),
  );
  if (stuck || unsafe || invalid) process.exitCode = 1;
}
