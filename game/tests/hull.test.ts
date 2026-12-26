import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import {
  tank,
  drive,
  faceHull,
  armorSide,
  wrap,
  penetrate,
} from "../src/armor";
import { pt } from "../src/map";
import { order } from "../src/units";
import { strategy } from "../src/strategy";
import { spec } from "../src/weapons";
for (const damaged of [false, true])
  test("pivot without translation, track damage " + damaged, () => {
    const s = tank(1, 5, 0, -10, "heavy"),
      m = s.men[0],
      v = s.vehicle!,
      p = pt(10, -10);
    v.tracks = damaged;
    assert.equal(armorSide(m, p), 1);
    assert.ok(faceHull(s, p));
    drive(s, [], [s], 0.05);
    assert.ok(
      Math.abs(m.angle - spec(1, "heavy").turn * 0.05 * (damaged ? 0.42 : 1)) <
        1e-8,
    );
    for (let i = 0; i < 130; i++) drive(s, [], [s], 0.05);
    assert.equal(armorSide(m, p), 0);
    assert.equal(v.facing, undefined);
    assert.deepEqual([m.x, m.z, v.turret], [0, -10, 0]);
  });
test("pivot across angle boundary takes short arc and new movement cancels it", () => {
  const s = tank(1, 5, 0, -10, "heavy"),
    m = s.men[0];
  m.angle = Math.PI - 0.1;
  assert.ok(faceHull(s, pt(-1, -20)));
  drive(s, [], [s], 0.05);
  assert.ok(wrap(m.angle - Math.PI) > -0.1);
  assert.ok(!faceHull(s, m));
  order(s, pt(0, -18), []);
  assert.equal(s.vehicle!.facing, undefined);
});
test("Tiger closes on visible M10 then turns armour to the threat", () => {
  const g = new Battle([], 0, 2, Math.random, true, true, true);
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 12));
  Object.assign(b.men[0], pt(0, -12));
  strategy(g, 1);
  assert.equal(b.target, a.id);
  assert.equal(b.goal.z, -5);
  Object.assign(a.men[0], pt(12, -12));
  strategy(g, 1);
  assert.equal(b.men[0].route.length, 0);
  assert.equal(b.vehicle!.facing, Math.PI / 2);
});
test("a building masks an M10 from hull facing", () => {
  const g = new Battle(
    [{ x: 0, z: 0, w: 8, d: 6, hp: 300, kind: "house" }],
    0,
    2,
    Math.random,
    true,
    true,
    true,
  );
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 12));
  Object.assign(b.men[0], pt(0, -12));
  strategy(g, 1);
  assert.equal(b.vehicle!.facing, undefined);
});
test("a median M10 shot bounces off frontal heavy armour but can penetrate the side", () => {
  const s = tank(1, 5, 0, 0, "heavy"),
    gun = spec(0, "destroyer");
  assert.equal(
    penetrate(s, pt(0, 12), gun.penetration, gun.damage, () => 0.5),
    false,
  );
  assert.equal(
    penetrate(s, pt(12, 0), gun.penetration, gun.damage, () => 0.5),
    true,
  );
});
