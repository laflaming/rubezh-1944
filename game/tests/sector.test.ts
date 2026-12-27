import test from "node:test";
import assert from "node:assert/strict";
import { deploy, face, withinArc, sectorEdge, setupTime } from "../src/support";
import { Battle } from "../src/combat";
import { pt, village, dist } from "../src/map";
import { recruit, order } from "../src/units";
import { strategy } from "../src/strategy";
import { restore, snapshot } from "../src/save";
test("Sector includes both boundaries and wraps at pi", () => {
  const p = pt(0, 0);
  for (const axis of [0, Math.PI, -Math.PI, Math.PI / 2, -2.9]) {
    for (const sign of [-1, 1]) {
      const at = (delta: number) =>
        pt(Math.sin(axis + sign * delta), Math.cos(axis + sign * delta));
      assert.ok(withinArc(axis, p, at(Math.PI / 4)));
      assert.ok(!withinArc(axis, p, at(Math.PI / 4 + 0.001)));
      assert.ok(!withinArc(axis, p, at(Math.PI)));
    }
  }
});
test("Flank cannot draw a burst until the gun turns and sets up again", () => {
  const g = new Battle([], 0, 1, () => 0.99);
  const s = recruit(0, 0, 10, 0, true),
    foe = recruit(1, 19, 10, 1);
  g.squads = [s, foe];
  g.next = 999;
  for (let i = 0; i < 45; i++) g.step();
  assert.equal(s.belt, 24);
  assert.equal(s.setup, setupTime);
  assert.ok(face(s, foe.men[0]));
  assert.equal(s.setup, 0);
  const start = s.men[0].angle;
  for (let i = 0; i < 16; i++) g.step();
  assert.ok(s.men[0].angle < start && s.men[0].angle > s.axis);
  assert.equal(s.belt, 24);
  for (let i = 0; i < 20; i++) g.step();
  assert.ok(s.belt < 24);
  assert.ok(s.burst > 0);
  face(s, pt(-20, 10));
  assert.equal(s.burst, 0);
});
test("Window rejects rear direction and house clips arc until destroyed", () => {
  const s = recruit(0, 1.35, 10, 0, true),
    m = s.men[0];
  const house = { ...pt(0, 0), hp: 150, kind: "house", w: 5, d: 4 };
  const axis = s.axis;
  assert.ok(Math.abs(dist(m, sectorEdge(m, axis, [house])[32]) - 8) < 0.05);
  house.hp = 0;
  assert.equal(dist(m, sectorEdge(m, axis, [house])[32]), 23);
  m.port = { index: 0, sign: -1, floor: 0 };
  s.inside = true;
  s.house = 0;
  deploy(s, 2);
  assert.ok(!face(s, pt(0, 14)));
  assert.equal(s.setup, setupTime);
  assert.ok(face(s, pt(5, 2)));
  assert.equal(s.setup, 0);
});
test("March aligns gun, automatic deployment and old saves retain heading", () => {
  const g = new Battle(village());
  const s = (g.squads[0] = recruit(0, 0, 19, 0, true));
  order(s, pt(5, 19), g.blocks);
  assert.ok(Math.abs(s.axis - Math.PI / 2) < 0.01);
  const data = snapshot(g, {
    x: 0,
    z: 0,
    zoom: 40,
    yaw: 0,
    selected: [0],
    fog: new Uint8Array(9216),
  });
  assert.equal(restore(structuredClone(data)).squads[0].axis, s.axis);
  const legacy = structuredClone(data);
  Reflect.deleteProperty(legacy.state.squads[0], "axis");
  legacy.state.squads[0].men[0].angle = -2.65;
  assert.equal(restore(legacy).squads[0].axis, -2.65);
});
test("AI turns to visible flank without constantly resetting setup", () => {
  const g = new Battle([], 0, 1, Math.random, true, true);
  const s = (g.squads[0] = recruit(0, 0, 10, 0, true));
  g.squads[2] = recruit(1, 18, 10, 2);
  deploy(s, 2);
  strategy(g, 0);
  assert.ok(withinArc(s.axis, s.men[0], g.squads[2].men[0]));
  assert.equal(s.setup, 0);
  deploy(s, 0.8);
  strategy(g, 0);
  assert.equal(s.setup, 0.8);
});
