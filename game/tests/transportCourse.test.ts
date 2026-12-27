import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, dist } from "../src/map";
import { beginTransportCourse, transportPoint } from "../src/transportCourse";
import { pickup, drop } from "../src/transport";
import { order, alive } from "../src/units";
import { snapshot, restore } from "../src/save";
function start(team = 0) {
  const g = new Battle(village(), team, 2, Math.random, true);
  beginTransportCourse(g);
  g.transportCourse!.step = 1;
  return g;
}
function wait(g: Battle, step: number) {
  for (let i = 0; i < 1800 && g.transportCourse!.step !== step; i++) g.step();
  assert.equal(g.transportCourse!.step, step);
}
function board(g: Battle) {
  const c = g.transportCourse!,
    car = g.squads[c.carrier],
    inf = g.squads[c.infantry];
  assert.equal(pickup(g, car, inf), "");
  wait(g, 3);
  return { car, inf };
}
for (const team of [0, 1])
  test(`transport lesson boards, cancels, saves, arrives and unloads for side ${team}`, () => {
    let g = start(team),
      c = g.transportCourse!;
    const enemyGoals = structuredClone(g.side(1 - team).map((s) => s.goal));
    let car = g.squads[c.carrier],
      inf = g.squads[c.infantry];
    assert.equal(pickup(g, car, inf), "");
    g.step();
    assert.equal(c.step, 2);
    inf.boarding = undefined;
    inf.men.forEach((m) => (m.route = []));
    g.step();
    assert.equal(c.step, 1);
    board(g);
    assert.equal(inf.carrier, car.id);
    order(car, transportPoint(g), g.blocks);
    for (let i = 0; i < 30; i++) g.step();
    assert.equal(c.step, 4);
    assert(drop(g, car));
    g = restore(
      snapshot(g, {
        x: 0,
        z: 10,
        yaw: 0.3,
        zoom: 46,
        selected: [car.id],
        fog: new Uint8Array(96 * 96),
      }),
    );
    c = g.transportCourse!;
    car = g.squads[c.carrier];
    inf = g.squads[c.infantry];
    wait(g, 5);
    assert(dist(car.men[0], transportPoint(g)) < 0.8);
    assert.deepEqual(
      g.side(1 - team).map((s) => s.goal),
      enemyGoals,
    );
    assert.equal(drop(g, car), "");
    wait(g, 6);
    assert.equal(inf.carrier, undefined);
    assert.equal(alive(inf).length, 5);
    assert.equal(g.tutorial, 2);
    g.step();
    assert(g.side(1 - team).some((s, i) => dist(s.goal, enemyGoals[i]) > 1));
  });
test("another passenger and early unloading cannot complete the lesson", () => {
  const g = start(),
    c = g.transportCourse!,
    car = g.squads[c.carrier];
  assert.equal(pickup(g, car, g.squads[1]), "");
  for (let i = 0; i < 500 && car.vehicle!.passenger == null; i++) g.step();
  assert.equal(car.vehicle!.passenger, 1);
  assert.equal(c.step, 1);
  assert.equal(drop(g, car), "");
  board(g);
  assert.equal(drop(g, car), "");
  g.step();
  assert.equal(c.step, 1);
  assert.equal(g.tutorial, 0);
});
test("stopping before the marker returns to the movement step", () => {
  const g = start(),
    { car } = board(g);
  order(car, transportPoint(g), g.blocks);
  g.step();
  assert.equal(g.transportCourse!.step, 4);
  car.men[0].route = [];
  car.vehicle!.speed = 0;
  g.step();
  assert.equal(g.transportCourse!.step, 3);
});
test("emergency evacuation from a destroyed half-track is not a completed lesson", () => {
  const g = start(),
    { car } = board(g);
  order(car, transportPoint(g), g.blocks);
  g.step();
  car.men[0].hp = 0;
  g.step();
  assert.notEqual(g.transportCourse!.step, 6);
  assert.equal(g.tutorial, 0);
});
