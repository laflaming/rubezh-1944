import test from "node:test";
import assert from "node:assert/strict";
import { canCrush } from "../src/mobility";
import { type Chassis, hullRadius } from "../src/weapons";
import { tank, drive } from "../src/armor";
import { order, march, alive } from "../src/units";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";
import { village, pt, dist, free } from "../src/map";

const kinds: Chassis[] = [
  "scout",
  "carrier",
  "light",
  "armor",
  "destroyer",
  "heavy",
];
for (const kind of kinds)
  for (const type of ["fence", "tree"]) {
    test(kind + " handles " + type + " according to its strength", () => {
      const b = [
        {
          x: 0,
          z: 10,
          w: type === "tree" ? 1 : 4,
          d: type === "tree" ? 1 : 0.3,
          kind: type,
          hp: 42,
        },
      ];
      const car = tank(0, 4, 0, 18, kind);
      order(car, pt(0, -5), b);
      assert.equal(b[0].hp, 42, "planning cannot destroy objects");
      let contact = 0;
      for (let i = 0; i < 500; i++) {
        for (const crushed of drive(car, b, [car], 0.05)) {
          assert.ok(canCrush(kind, crushed));
          assert.ok(dist(car.men[0], crushed) < hullRadius(kind) + 3);
          contact++;
        }
        assert.ok(free(car.men[0], b, hullRadius(kind) - 0.12));
      }
      assert.equal(contact, Number(canCrush(kind, b[0])));
      assert.ok(dist(car.men[0], pt(0, -5)) < 0.5);
    });
  }
test("stationary vehicles, walls, houses and large trees cannot be crushed", () => {
  const s = tank(0, 4, 0, 7, "heavy");
  const b = [{ x: 0, z: 6, w: 3, d: 0.5, kind: "fence", hp: 42 }];
  drive(s, b, [s], 0.05);
  assert.equal(b[0].hp, 42);
  for (const kind of ["wall", "house", "tree", "hull"]) {
    const o = { x: 0, z: 0, w: 3, d: 3, kind, hp: 100 };
    assert.equal(canCrush("heavy", o), false);
  }
});
test("reverse movement breaks fences too and wrecks retain them", () => {
  const s = tank(0, 4, 0, 8, "armor"),
    b = [{ x: 0, z: 12, w: 4, d: 0.3, kind: "fence", hp: 42 }];
  order(s, pt(0, 20), b);
  s.vehicle!.reverse = true;
  for (let i = 0; i < 200; i++) drive(s, b, [s], 0.05);
  assert.equal(b[0].hp, 0);
  b[0].hp = 42;
  s.men[0].hp = 0;
  march([s], b, 0.05);
  assert.equal(b[0].hp, 42);
});
for (const team of [0, 1])
  for (const kind of ["armor", "destroyer", "heavy"] as const)
    for (const x of [-23, 23]) {
      test("approach stays on its bank " + [team, kind, x], () => {
        const sign = team ? -1 : 1,
          b = village(),
          s = tank(team, 4, 4 * sign, 20 * sign, kind),
          goal = pt(x, sign * 6);
        order(s, goal, b);
        for (let i = 0; i < 800; i++) {
          drive(s, b, [s], 0.05);
          assert.ok(s.men[0].z * sign > 0);
          assert.ok(free(s.men[0], b, hullRadius(kind) - 0.12));
        }
        assert.ok(dist(s.men[0], goal) < 0.5);
      });
    }
test("crushing updates scene revision once and survives saving", () => {
  const blocks = [{ x: 0, z: 10, w: 4, d: 0.3, kind: "fence", hp: 42 }];
  const g = new Battle(blocks, 0, 0, () => 0.5, true);
  g.next = Infinity;
  for (const s of g.squads)
    if (s.team === 1)
      for (const m of s.men) Object.assign(m, { x: 30, z: -30 });
  const car = g.squads.find((s) => s.vehicle)!;
  Object.assign(car.men[0], pt(0, 18));
  order(car, pt(0, 4), blocks);
  for (let i = 0; i < 120; i++) g.step();
  assert.equal(blocks[0].hp, 0);
  assert.equal(g.revision, 1);
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 5,
        yaw: 0,
        zoom: 28,
        selected: [4],
        fog: new Uint8Array(96 * 96),
      }),
    ),
  );
  assert.equal(copy.blocks[0].hp, 0);
  assert.equal(copy.revision, 1);
});
