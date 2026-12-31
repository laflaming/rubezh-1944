import test from "node:test";
import assert from "node:assert/strict";
import { newMatch } from "../src/modes";
import { village, dist, pt } from "../src/map";
import { recoveryPoint } from "../src/recoveryCourse";
import { request, costs, supplied } from "../src/supply";
import { alive, order } from "../src/units";
import { restore, snapshot } from "../src/save";
import type { Battle } from "../src/combat";
function start(team = 0) {
  return newMatch(village(), team, 2, 4, "recovery");
}
function wait(g: Battle, step: number) {
  for (let i = 0; i < 2400 && g.recoveryCourse!.step !== step; i++) g.step();
  assert.equal(g.recoveryCourse!.step, step);
}
function infantryDepot(g: Battle) {
  const c = g.recoveryCourse!;
  c.step = 1;
  order(g.squads[c.infantry], recoveryPoint(g, "infantry"), g.blocks);
  wait(g, 3);
}
function readyRepair(g: Battle) {
  infantryDepot(g);
  const c = g.recoveryCourse!;
  assert.equal(request(g, g.player, "replace", g.squads[c.infantry]), "");
  wait(g, 4);
  c.step = 5;
  order(g.squads[c.armor], recoveryPoint(g, "armor"), g.blocks);
  wait(g, 7);
}
for (const team of [0, 1])
  test(`recovery lesson pays for real reinforcement and repair, saves and completes for side ${team}`, () => {
    let g = start(team),
      c = g.recoveryCourse!;
    const enemy = structuredClone(g.side(1 - team).map((s) => s.goal));
    assert.equal(alive(g.squads[c.infantry]).length, 4);
    assert.equal(g.squads[c.armor].men[0].hp, 60);
    assert(!supplied(g.supply!, team, g.squads[c.armor].men[0]));
    assert(request(g, team, "repair", g.squads[c.armor]));
    assert(request(g, team, "replace", g.squads[c.infantry]));
    infantryDepot(g);
    let bank = g.supply!.teams[team],
      men = bank.men;
    assert.equal(request(g, team, "replace", g.squads[c.infantry]), "");
    assert.equal(bank.men, men - costs.replace.men);
    men = bank.men;
    assert(request(g, team, "replace", g.squads[c.infantry]));
    assert.equal(bank.men, men);
    wait(g, 4);
    c.step = 5;
    order(g.squads[c.armor], recoveryPoint(g, "armor"), g.blocks);
    wait(g, 7);
    const fuel = bank.fuel;
    assert.equal(request(g, team, "repair", g.squads[c.armor]), "");
    assert.equal(bank.fuel, fuel - costs.repair.fuel);
    for (let i = 0; i < 30; i++) g.step();
    assert.equal(c.step, 8);
    assert(
      g.squads[c.armor].men[0].hp > 60 && g.squads[c.armor].men[0].hp < 100,
    );
    g = restore(
      snapshot(g, {
        x: 0,
        z: 15,
        yaw: 0.3,
        zoom: 46,
        selected: [c.armor],
        fog: new Uint8Array(96 * 96),
      }),
    );
    c = g.recoveryCourse!;
    wait(g, 9);
    assert.equal(g.squads[c.armor].men[0].hp, 100);
    assert.equal(g.squads[c.armor].vehicle!.engine, false);
    assert.equal(alive(g.squads[c.infantry]).length, 5);
    assert.equal(g.tutorial, 2);
    assert.deepEqual(
      g.side(1 - team).map((s) => s.goal),
      enemy,
    );
    g.step();
    assert(g.side(1 - team).some((s, i) => dist(s.goal, enemy[i]) > 1));
  });
test("cancelled repair preserves partial healing and requires the normal payment to restart", () => {
  const g = start();
  readyRepair(g);
  const c = g.recoveryCourse!,
    car = g.squads[c.armor];
  request(g, 0, "repair", car);
  for (let i = 0; i < 20; i++) g.step();
  const hp = car.men[0].hp;
  car.vehicle!.repair = false;
  g.step();
  assert.equal(c.step, 7);
  assert.equal(car.men[0].hp, hp);
  const fuel = g.supply!.teams[0].fuel;
  assert.equal(request(g, 0, "repair", car), "");
  assert.equal(g.supply!.teams[0].fuel, fuel - costs.repair.fuel);
  wait(g, 9);
});
test("a disconnected depot cannot reinforce, repair or complete the lesson", () => {
  const g = start();
  infantryDepot(g);
  const c = g.recoveryCourse!;
  g.supply!.nodes[0].owner = 1;
  g.supply!.nodes[0].progress = -1;
  assert(request(g, 0, "replace", g.squads[c.infantry]));
  g.step();
  assert.equal(c.step, 1);
  const h = start();
  readyRepair(h);
  const d = h.recoveryCourse!,
    car = h.squads[d.armor];
  h.supply!.nodes[0].owner = 1;
  h.supply!.nodes[0].progress = -1;
  assert.equal(request(h, 0, "repair", car), "");
  car.men[0].hp = 100;
  car.vehicle!.engine = false;
  d.repairStarted = true;
  h.step();
  assert.notEqual(d.step, 9);
  assert.equal(h.tutorial, 0);
});
test("reinforcing a different squad and buying training cannot replace the lesson task", () => {
  const g = start();
  infantryDepot(g);
  const c = g.recoveryCourse!,
    other = g.squads[1];
  other.men[0].hp = 0;
  order(other, pt(0, 30), g.blocks);
  for (let i = 0; i < 400; i++) g.step();
  assert.equal(request(g, 0, "replace", other), "");
  g.step();
  assert.equal(c.step, 3);
  assert.equal(request(g, 0, "drill"), "");
  g.step();
  assert.equal(c.step, 3);
});
