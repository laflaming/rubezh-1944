import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { recruit, order } from "../src/units";
import { village, pt } from "../src/map";
import { deploy, setupTime } from "../src/support";
import { check, request, logistics, population } from "../src/supply";
import { restore, snapshot } from "../src/save";
import { nearestHouse, occupy, leave } from "../src/garrison";
import { strategy } from "../src/strategy";
for (const t of [0, 1]) {
  test("Crew order, reserve cap, replace and transport " + t, () => {
    const g = new Battle(village(), t, 1, Math.random, true, true);
    assert.equal(request(g, t, "mg"), "");
    assert.equal(population(g, t), 22);
    g.time = 11;
    logistics(g, 0.05);
    const s = g.squads[6];
    assert.ok(s.mg);
    assert.equal(s.men.length, 3);
    assert.ok(check(g, t, "replace", s));
    s.men[0].hp = 0;
    assert.equal(request(g, t, "replace", s), "");
    assert.equal(s.strength, 3);
    s.carrier = 4;
    assert.equal(population(g, t), 22);
    assert.equal(deploy(s, 2), undefined);
  });
  test("Window deployment and exit " + t, () => {
    const g = new Battle(village(), t);
    g.next = Infinity;
    const s = (g.squads[t * 2] = recruit(t, 0, t ? -19 : 19, t * 2, true));
    assert.equal(occupy(g, s, nearestHouse(g, s)!), "");
    for (let i = 0; i < 350 && !s.inside; i++) g.step();
    assert.ok(s.inside);
    assert.equal(deploy(s, 2), s.men[0]);
    leave(s, g.blocks);
    assert.equal(s.setup, 0);
  });
}
function fixture() {
  const g = new Battle([], 0, 1, () => 0.99);
  g.next = Infinity;
  const s = recruit(0, 0, 10, 0, true),
    enemy = recruit(1, 0, -10, 1);
  g.squads = [s, enemy];
  return { s, enemy, g };
}
test("Four round burst suppresses at range even on misses, then pauses", () => {
  const { g, s, enemy } = fixture();
  for (let i = 0; i < 31; i++) g.step();
  assert.equal(s.belt, 24);
  for (let i = 0; i < 14; i++) g.step();
  assert.equal(s.belt, 20);
  assert.ok(enemy.stress > 0.3);
  assert.equal(enemy.men[0].hp, 100);
  for (let i = 0; i < 20; i++) g.step();
  assert.equal(s.belt, 20);
  order(s, pt(3, 10), []);
  assert.equal(s.setup, 0);
});
test("New operator sets up again, last survivor loses automatic fire", () => {
  const { s } = fixture();
  deploy(s, 2);
  s.men[0].hp = 0;
  assert.equal(deploy(s, 0.1), undefined);
  assert.equal(deploy(s, setupTime), s.men[1]);
  s.men[1].hp = 0;
  assert.equal(deploy(s, 2), undefined);
});
test("Burst resumes from saved belt and reloads after 24 rounds", () => {
  const { g, s } = fixture();
  for (let i = 0; i < 33; i++) g.step();
  g.blocks = village().filter((b) => Math.abs(b.x) > 20);
  const b = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 30,
        selected: [0],
        fog: new Uint8Array(9216),
      }),
    ),
  );
  assert.equal(b.squads[0].burst, 1);
  b.random = () => 0.99;
  for (let i = 0; i < 300 && !s.men[0].reload; i++) {
    g.step();
    b.step();
  }
  assert.equal(s.belt, 24);
  assert.ok(s.men[0].reload > 0);
  assert.deepEqual(s, b.squads[0]);
});
test("AI orders gun only on spotted infantry and stops to deploy", () => {
  const g = new Battle([], 0, 1, Math.random, true, true);
  g.supply!.teams[0].produced = 1;
  g.supply!.teams[0].fuel = 0;
  g.squads[2] = recruit(1, 0, 0, 2);
  strategy(g, 0);
  assert.equal(g.supply!.teams[0].queue?.unit, "mg");
  const s = recruit(0, 0, 15, 6, true);
  g.squads.push(s);
  order(s, pt(0, 2), [], true);
  strategy(g, 0);
  assert.ok(!s.bounding && s.men.every((m) => !m.route.length));
});
