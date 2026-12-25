import assert from "node:assert/strict";
import test from "node:test";
import { Battle } from "../src/combat";
import { rank, accuracy, recover, resetBounds } from "../src/cohesion";
import { order, alive, center, march, recruit } from "../src/units";
import { village, pt, dist } from "../src/map";
import { snapshot, restore } from "../src/save";
import { request } from "../src/supply";
import { occupy, nearestHouse } from "../src/garrison";
test("Only the stationary team fires while bounding, then the teams exchange roles", () => {
  const g = new Battle([], 0, 0, () => 0.9);
  g.next = Infinity;
  const s = g.squads[0];
  g.squads = [s, g.squads[2]];
  for (const m of g.squads[1].men) {
    m.z = 5;
    m.cool = 20;
  }
  order(s, pt(0, 4), [], true);
  for (const m of s.men) m.cool = 0;
  g.step();
  assert.deepEqual(
    s.men.map((m) => m.ammo),
    [8, 7, 8, 7, 8],
  );
  assert.ok(s.men.every((m) => (m.covering ? m.walk === 0 : m.walk > 0)));
  for (let i = 0; i < 35; i++) g.step();
  assert.equal(s.wave, 1);
  assert.ok(s.men.every((m) => m.covering === !!(m.fireteam === 0)));
  assert.ok(s.men[0].ammo < 8);
});
for (const team of [0, 1])
  for (const flank of [0, 1])
    test("Lesson reaches cover and bridge " + team + "/" + flank, () => {
      const g = new Battle(village(), team, 0);
      g.tutorial = 1;
      g.seed = 89121;
      const s = g.squads[team * 2 + flank],
        sign = team ? -1 : 1;
      s.stance = 1;
      const wall = pt(-6 * sign, 6 * sign);
      order(s, wall, g.blocks, true);
      for (let i = 0; i < 420 && s.bounding; i++) g.step();
      assert.ok(!s.bounding && dist(center(s), wall) < 2.7);
      assert.ok(s.men.every((m) => m.route.length === 0 && !m.covering));
      order(s, pt(0, 0), g.blocks);
      g.tutorial = 2;
      for (let i = 0; i < 230 && g.tutorial === 2; i++) g.step();
      assert.equal(g.tutorial, 3);
    });
test("When one team dies the remaining members do not wait on it", () => {
  const s = recruit(0, 0, 18, 0);
  order(s, pt(0, 5), [], true);
  march([s], [], 0.05);
  for (const m of s.men) if (!m.covering) m.hp = 0;
  for (let i = 0; i < 150; i++) march([s], [], 0.05);
  assert.ok(!s.bounding && dist(center(s), pt(0, 5)) < 2);
});
test("Rejoin preserves movement, ordinary orders cancel the pending mode, garrison stops it", () => {
  const g = new Battle(village()),
    s = g.squads[0];
  order(s, pt(0, 5), g.blocks, true);
  march([s], g.blocks, 0.05);
  resetBounds(s);
  assert.ok(s.men.every((m) => m.route.length && !m.covering));
  s.byRush = true;
  order(s, pt(0, 18), g.blocks);
  assert.ok(!s.byRush && !s.bounding);
  order(s, pt(0, 4), g.blocks, true);
  assert.equal(occupy(g, s, nearestHouse(g, s)!), "");
  assert.ok(!s.bounding && !s.byRush);
});
test("Morale drops once per casualty, experience improves recovery and accuracy", () => {
  const rookie = recruit(0, 0, 0, 0),
    veteran = recruit(0, 0, 0, 1);
  veteran.xp = 5;
  assert.equal(rank(veteran), 1);
  veteran.xp = 12;
  assert.equal(rank(veteran), 2);
  for (const s of [rookie, veteran]) {
    s.men[0].hp = 0;
    s.stress = 0.5;
    recover(s, 0.05);
    const first = s.morale;
    recover(s, 0.05);
    assert.equal(s.morale, first);
    assert.ok(first < 1);
  }
  assert.ok(rookie.morale < veteran.morale);
  assert.ok(rookie.stress > veteran.stress);
  assert.ok(accuracy(rookie) < accuracy(veteran));
  rookie.stress = 0;
  for (let i = 0; i < 200; i++) recover(rookie, 0.05);
  assert.equal(rookie.morale, 1);
});
test("Supply rally and replacements restore morale without exceeding cap", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true),
    s = g.squads[0];
  for (const m of s.men) m.z = 15;
  s.men[1].hp = 0;
  s.morale = 0.2;
  s.stress = 0.8;
  recover(s, 0.05);
  const before = s.morale;
  assert.equal(request(g, 0, "replace", s), "");
  assert.equal(s.strength, 5);
  assert.ok(s.morale > before);
  assert.equal(request(g, 0, "rally"), "");
  assert.ok(s.morale > 0.4 && s.stress === 0);
  recover(s, 10, true);
  assert.equal(s.morale, 1);
});
test("Save and restore mid-bound preserves fire team, tutorial and morale", () => {
  const g = new Battle(village());
  g.tutorial = 1;
  g.lesson = 2;
  g.trainee = 0;
  const s = g.squads[0];
  s.morale = 0.52;
  order(s, pt(-6, 6), g.blocks, true);
  for (let i = 0; i < 41; i++) g.step();
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 40,
        selected: [0],
        fog: new Uint8Array(9216),
      }),
    ),
  );
  assert.equal(copy.lesson, 2);
  for (let i = 0; i < 65; i++) {
    copy.step();
    g.step();
  }
  assert.deepEqual(copy.squads[0], s);
});
