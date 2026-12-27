import test from "node:test";
import assert from "node:assert/strict";
import { pt, village, dist } from "../src/map";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { hullRadius } from "../src/weapons";
for (const kind of ["armor", "heavy"] as const)
  for (const n of [3, 4])
    for (const lane of [-23, 0, 23]) {
      test("queue completes without contact " + [kind, n, lane], () => {
        const blocks = village(),
          all = Array.from({ length: n }, (_, i) =>
            tank(
              0,
              4 + i,
              lane,
              (i % 2 ? -1 : 1) * (9 + Math.floor(i / 2) * 6),
              kind,
            ),
          );
        all.forEach((s, i) => {
          s.men[0].angle = i % 2 ? 0 : Math.PI;
          order(
            s,
            pt(lane, (i % 2 ? 1 : -1) * (9 + Math.floor(i / 2) * 6)),
            blocks,
          );
        });
        for (let i = 0; i < 2400; i++) {
          all.forEach((s) => drive(s, blocks, all, 0.05));
          for (let j = 0; j < n; j++)
            for (let k = j + 1; k < n; k++)
              assert.ok(
                dist(all[j].men[0], all[k].men[0]) >=
                  2 * hullRadius(kind) + 0.1,
              );
        }
        assert.ok(all.every((s) => dist(s.men[0], s.goal) < 0.5));
      });
    }
for (const lane of [-23, 0, 23])
  for (const wreck of [false, true]) {
    test("occupied bay is avoided " + [lane, wreck], () => {
      const blocks = village(),
        a = tank(0, 4, lane, 9, "heavy"),
        b = tank(0, 6, lane, -9, "heavy"),
        park = tank(0, 7, lane - 5, -5, "heavy"),
        all = [a, b, park];
      if (wreck) park.men[0].hp = 0;
      b.men[0].angle = 0;
      order(a, pt(lane, -15), blocks);
      order(b, pt(lane, 15), blocks);
      let used = false;
      for (let i = 0; i < 2400; i++) {
        for (const s of all.filter((s) => s.men[0].hp > 0)) {
          drive(s, blocks, all, 0.05);
          if (s.vehicle!.traffic) {
            used = true;
            assert.ok(
              dist(s.vehicle!.traffic.bay, park.men[0]) >=
                2 * hullRadius("heavy") + 0.3,
            );
          }
        }
      }
      assert.ok(used);
      assert.deepEqual([park.men[0].x, park.men[0].z], [lane - 5, -5]);
      assert.ok([a, b].every((s) => dist(s.men[0], s.goal) < 0.5));
    });
  }
