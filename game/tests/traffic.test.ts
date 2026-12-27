import test from "node:test";
import assert from "node:assert/strict";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { pt, village, dist, free } from "../src/map";
import { hullRadius, type Chassis } from "../src/weapons";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";
import { cancelYield } from "../src/traffic";

function encounter(lane: number, kind: Chassis, northFirst = false) {
  const blocks = village();
  const a = tank(0, northFirst ? 6 : 4, lane, 9, kind),
    b = tank(0, northFirst ? 4 : 6, lane, -9, kind);
  b.men[0].angle = 0;
  order(a, pt(lane, -9), blocks);
  order(b, pt(lane, 9), blocks);
  return { blocks, all: [a, b] };
}
for (const kind of [
  "armor",
  "heavy",
  "destroyer",
  "light",
  "carrier",
  "scout",
] as const)
  for (const lane of [-23, 0, 23])
    for (const northFirst of [false, true])
      for (const reversed of [false, true]) {
        test(
          "allies pass locally " + [kind, lane, northFirst, reversed],
          () => {
            const { blocks, all } = encounter(lane, kind, northFirst);
            const startGoals = all.map((s) => ({ ...s.goal }));
            let yielded = false;
            for (let i = 0; i < 850; i++) {
              for (const s of reversed ? [...all].reverse() : all) {
                const prev = { ...s.men[0] };
                drive(s, blocks, all, 0.05);
                assert.ok(
                  dist(prev, s.men[0]) < 0.4,
                  "movement stays continuous",
                );
                assert.ok(free(s.men[0], blocks, hullRadius(kind) - 0.12));
                assert.ok(
                  Math.abs(s.men[0].x - lane) < 8,
                  "no other crossing used",
                );
              }
              yielded ||= all.some((s) => !!s.vehicle!.traffic);
              assert.ok(
                dist(all[0].men[0], all[1].men[0]) >=
                  2 * hullRadius(kind) + 0.1,
              );
            }
            assert.ok(yielded);
            assert.deepEqual(
              all.map((s) => s.goal),
              startGoals,
            );
            assert.ok(all.every((s) => dist(s.men[0], s.goal) < 0.5));
            assert.ok(all.every((s) => !s.vehicle!.traffic));
          },
        );
      }
test("enemy encounters, stationary vehicles and wrecks do not receive a yielding order", () => {
  for (const mode of ["enemy", "stationary", "wreck"]) {
    const { blocks, all } = encounter(0, "heavy");
    if (mode === "enemy") all[1].team = 1;
    else if (mode === "stationary") all[1].men[0].route = [];
    else all[1].men[0].hp = 0;
    for (let i = 0; i < 180; i++)
      for (const s of all.filter((s) => s.men[0].hp > 0))
        drive(s, blocks, all, 0.05);
    assert.ok(all.every((s) => !s.vehicle!.traffic));
  }
});
for (const mode of ["order", "stop"])
  test(mode + " overrides the yielding manoeuvre", () => {
    const { blocks, all } = encounter(0, "heavy");
    for (let i = 0; i < 120 && !all.some((s) => s.vehicle!.traffic); i++)
      all.forEach((s) => drive(s, blocks, all, 0.05));
    const s = all.find((s) => s.vehicle!.traffic)!;
    assert.ok(s);
    if (mode === "order") {
      order(s, pt(10, 12), blocks);
      assert.deepEqual(s.goal, pt(10, 12));
    } else {
      cancelYield(s);
      s.men[0].route = [];
      for (let i = 0; i < 60; i++) drive(s, blocks, all, 0.05);
      const p = { ...s.men[0] };
      for (let i = 0; i < 60; i++) drive(s, blocks, all, 0.05);
      assert.ok(dist(s.men[0], p) < 1e-6);
      assert.equal(s.men[0].route.length, 0);
    }
    assert.equal(s.vehicle!.traffic, undefined);
    assert.equal(s.vehicle!.reverse, false);
  });
test("a destroyed participant releases the waiting ally", () => {
  const { blocks, all } = encounter(0, "heavy");
  for (let i = 0; i < 120 && !all.some((s) => s.vehicle!.traffic); i++)
    all.forEach((s) => drive(s, blocks, all, 0.05));
  const back = all.find((s) => s.vehicle!.traffic)!,
    front = all.find((s) => s !== back)!;
  front.men[0].hp = 0;
  drive(back, blocks, all, 0.05);
  assert.equal(back.vehicle!.traffic, undefined);
});
test("saving mid-yield preserves the next movement", () => {
  const { blocks, all } = encounter(0, "heavy");
  for (let i = 0; i < 120 && !all.some((s) => s.vehicle!.traffic); i++)
    all.forEach((s) => drive(s, blocks, all, 0.05));
  const g = new Battle(blocks);
  g.squads = all;
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 40,
        selected: [4],
        fog: new Uint8Array(96 * 96),
      }),
    ),
  );
  for (let i = 0; i < 100; i++) {
    g.squads.forEach((s) => drive(s, g.blocks, g.squads, 0.05));
    copy.squads.forEach((s) => drive(s, copy.blocks, copy.squads, 0.05));
  }
  assert.deepEqual(copy.squads, g.squads);
});
