import {
  tank,
  penetrate,
  drive,
  armorSide,
  fire,
  intercept,
} from "../src/armor";
import { order, center, alive } from "../src/units";
import { Battle } from "../src/combat";
import { pt, village, free, dist } from "../src/map";
import test from "node:test";
import assert from "node:assert/strict";
for (let x of [0, 23, -23])
  test("tank crosses at " + x, () => {
    const t = tank(0, 4, x, 10),
      b = village();
    order(t, pt(x, -6), b);
    for (let i = 0; i < 700; i++) {
      drive(t, b, [t], 0.05);
      if (Math.abs(center(t).z) < 2.7) assert(Math.abs(center(t).x - x) < 2);
      assert(free(t.men[0], b, 1.5));
    }
    assert(dist(center(t), pt(x, -6)) < 1, JSON.stringify(center(t)));
  });
test("armor direction, ricochet, no crew self-repair, wreck", () => {
  const t = tank(0, 4, 0, 0),
    v = t.vehicle!;
  assert.equal(armorSide(t.men[0], pt(10, 0)), 1);
  assert(!penetrate(t, pt(0, -8), 60, 20, () => 0.1));
  assert(penetrate(t, pt(0, 8), 60, 20, () => 0.1));
  assert(v.engine);
  v.repair = true;
  const hp = t.men[0].hp;
  for (let i = 0; i < 130; i++) drive(t, [], [t], 0.05);
  assert(v.engine && t.men[0].hp === hp);
  penetrate(t, pt(0, 8), 100, 110, () => 0.3);
  assert.equal(alive(t).length, 0);
});
test("turret tracks before firing, shell damage delayed", () => {
  const g = new Battle([], 0, 1, () => 0.5, true);
  const a = g.squads[4],
    b = g.squads[5];
  Object.assign(b.men[0], pt(13, 9));
  a.target = b.id;
  fire(g, a, 0.05);
  assert.equal(g.shells.length, 0);
  for (let i = 0; i < 30; i++) fire(g, a, 0.05);
  assert.equal(g.shells.length, 1);
  assert.equal(b.men[0].hp, 100);
  g.next = Infinity;
  for (let i = 0; i < 10; i++) g.step();
  assert(b.men[0].hp < 100);
});
test("combined battle ends", () => {
  for (let side of [0, 1]) {
    let seed = 471;
    const g = new Battle(
      village(),
      side,
      1,
      () => (seed = (seed * 16807) % 2147483647) / 2147483647,
      true,
    );
    for (let i = 0; i < 3600 && g.winner < 0; i++) g.step();
    assert(g.winner >= 0);
  }
});
test("Cannon leads moving targets including reversing armour", () => {
  const origin = pt(0, 0),
    m = tank(1, 5, 0, 18).men[0];
  m.angle = Math.PI / 2;
  assert.deepEqual(intercept(origin, m), pt(0, 18));
  m.walk = 5;
  for (const reverse of [false, true]) {
    const aim = intercept(origin, m, reverse);
    const time = dist(origin, aim) / 55;
    assert.ok(Math.abs(aim.x - (reverse ? -5 : 5) * time) < 0.001);
    assert.equal(aim.z, 18);
  }
});
test("A ground order stays fixed while a target is moving", () => {
  const g = new Battle([], 0, 1, () => 0.5, true);
  const a = g.squads[4],
    m = g.squads[5].men[0];
  Object.assign(m, pt(4, 5), { angle: Math.PI / 2, walk: 5 });
  a.vehicle!.aim = pt(4, 6);
  fire(g, a, 0.05);
  assert.deepEqual(g.shells[0].to, pt(4, 6));
});
