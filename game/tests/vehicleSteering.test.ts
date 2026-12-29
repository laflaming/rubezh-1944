import test from "node:test";
import assert from "node:assert/strict";
import { tank, drive, wrap, faceHull } from "../src/armor";
import { order } from "../src/units";
import { pt, dist, free, village, type Block } from "../src/map";
import { hullRadius, spec, type Chassis } from "../src/weapons";
import { vehicleObstacles, vehiclePath } from "../src/mobility";
import { driveCorridor } from "../src/vehicleSteering";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";

const kinds: Chassis[] = [
  "armor",
  "light",
  "scout",
  "carrier",
  "heavy",
  "destroyer",
];
for (const army of [0, 1, 2] as const)
  for (const kind of kinds) {
    if (
      (army === 0 && kind === "heavy") ||
      (army === 1 && kind === "destroyer")
    )
      continue;
    for (const diagonal of [false, true])
      test(`driving avoids grid zigzags and pursuit of passed nodes ${army}/${kind}/${diagonal}`, () => {
        const s = tank(0, 4, 0.13, 12.27, kind, army),
          m = s.men[0];
        m.angle = diagonal ? Math.PI / 4 : 0;
        order(s, diagonal ? pt(16, 28) : pt(3, 30), []);
        let yaw = 0,
          pivot = 0,
          done = false;
        for (let i = 0; i < 180; i++) {
          const angle = m.angle,
            previous = pt(m.x, m.z);
          drive(s, [], [s], 0.05);
          const turn = Math.abs(wrap(m.angle - angle));
          yaw += turn;
          if (turn > 0.001 && dist(previous, m) < 0.01) pivot += 0.05;
          assert.ok(Math.abs(s.vehicle!.speed) <= spec(army, kind).speed);
          if (!m.route.length && Math.abs(s.vehicle!.speed) < 0.05) {
            done = true;
            break;
          }
        }
        assert.ok(done, "destination reached within nine seconds");
        assert.ok(dist(m, s.goal) < 0.25);
        assert.ok(yaw < (diagonal ? 0.8 : 2), `excessive yaw ${yaw}`);
        assert.ok(pivot < 0.5, `repeated stationary turns ${pivot}`);
      });
  }
for (const reverse of [false, true])
  test(`fractional position rejoins a ford without cutting its corner ${reverse}`, () => {
    const s = tank(0, 4, -24.85986585597115, 3.773716975399795, "scout"),
      blocks = village(),
      m = s.men[0];
    m.angle = 2.5871120878879013 + (reverse ? 0 : Math.PI);
    order(s, pt(-27, 5), blocks);
    s.vehicle!.reverse = reverse;
    for (let i = 0; i < 500; i++) {
      const previous = pt(m.x, m.z);
      drive(s, blocks, [s], 0.05);
      assert.ok(
        driveCorridor(
          previous,
          m,
          vehicleObstacles(blocks, "scout"),
          hullRadius("scout") - 0.12,
        ),
      );
      assert.ok(
        free(m, vehicleObstacles(blocks, "scout"), hullRadius("scout") - 0.12),
      );
    }
    assert.ok(dist(m, s.goal) < 0.3, JSON.stringify(m));
    assert.equal(m.route.length, 0);
  });
test("shortcuts reject tiny bank crossings, wall corners and blocked hull corridors", () => {
  assert.equal(
    driveCorridor(
      pt(-24.85986585597115, 3.773716975399795),
      pt(-25, 4),
      [],
      1.14,
    ),
    false,
  );
  const wall: Block[] = [{ x: 0, z: 15, w: 1, d: 1, kind: "wall", hp: 100 }];
  assert.equal(driveCorridor(pt(-2, 15.49), pt(2, 15.49), wall, 0.01), false);
  assert.equal(driveCorridor(pt(-2, 17), pt(2, 17), wall, 0.01), true);
  const s = tank(0, 4, 0, 12, "scout"),
    wreck = tank(0, 6, 0, 19, "heavy");
  wreck.men[0].hp = 0;
  order(s, pt(0, 29), []);
  for (let i = 0; i < 900; i++) {
    drive(s, [], [s, wreck], 0.05);
    assert.ok(
      dist(s.men[0], wreck.men[0]) >=
        hullRadius("scout") + hullRadius("heavy") + 0.1,
    );
  }
  assert.ok(dist(s.men[0], s.goal) < 0.3);
});
test("manual hull facing remains a finite stationary turn", () => {
  const s = tank(0, 4, 0, 15),
    p = pt(0, 15);
  faceHull(s, pt(10, 15));
  for (let i = 0; i < 120; i++) drive(s, [], [s], 0.05);
  assert.ok(dist(s.men[0], p) < 1e-10);
  assert.ok(Math.abs(wrap(s.men[0].angle - Math.PI / 2)) < 1e-10);
  assert.equal(s.vehicle!.facing, undefined);
});
test("save during a smooth reverse turn continues deterministically", () => {
  const g = new Battle(
      [{ x: -30, z: 30, w: 1, d: 1, kind: "wall", hp: 100 }],
      0,
      0,
      () => 0.5,
      true,
    ),
    s = tank(0, 4, 0.13, 12.27, "scout", 2);
  g.squads = [s];
  order(s, pt(9, 29), g.blocks);
  s.vehicle!.reverse = true;
  for (let i = 0; i < 40; i++) drive(s, g.blocks, g.squads, 0.05);
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 15,
        yaw: 0,
        zoom: 40,
        selected: [4],
        fog: new Uint8Array(96 * 96),
      }),
    ),
  );
  for (let i = 0; i < 300; i++) {
    drive(s, g.blocks, g.squads, 0.05);
    drive(copy.squads[0], copy.blocks, copy.squads, 0.05);
  }
  assert.deepEqual(copy.squads, g.squads);
});

test("safe grid entry does not extend an AI route budget", () => {
  const from = pt(-24.85986585597115, 3.773716975399795),
    to = pt(-25, 4);
  assert.deepEqual(vehiclePath(from, to, [], "scout", 1.26, 0.28), []);
  const route = vehiclePath(from, to, [], "scout", 1.26, 0.4);
  assert.equal(route.length, 2);
  assert.deepEqual(route.at(-1), to);
});
