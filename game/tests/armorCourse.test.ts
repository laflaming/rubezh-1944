import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { beginCourse, courseCommand, coursePoint } from "../src/armorCourse";
import { faceHull } from "../src/armor";
import { bombard } from "../src/destruction";
import { village, pt, dist } from "../src/map";
import { order } from "../src/units";
import { snapshot, restore } from "../src/save";
function setup(player: number) {
  const g = new Battle(village(), player, 2, Math.random, true);
  beginCourse(g);
  return g;
}
function wait(g: Battle, step: number) {
  for (let i = 0; i < 1400 && g.armorCourse!.step !== step; i++) g.step();
  assert.equal(g.armorCourse!.step, step);
}
for (const side of [0, 1])
  test(`tank lesson completes through real simulation for side ${side}`, () => {
    let g = setup(side);
    const enemy = structuredClone(g.side(1 - side).map((s) => s.goal));
    for (let i = 0; i < 200; i++) g.step();
    assert.deepEqual(
      g.side(1 - side).map((s) => s.goal),
      enemy,
    );
    assert.equal(g.armorCourse!.step, 0);
    g.armorCourse!.step = 1;
    let s = g.squads[g.armorCourse!.unit];
    const hull = coursePoint(g, "hull");
    assert(faceHull(s, hull));
    courseCommand(g, s.id, "hull", hull);
    assert.equal(g.armorCourse!.step, 2);
    wait(g, 3);
    const back = coursePoint(g, "reverse");
    order(s, back, g.blocks);
    s.vehicle!.reverse = true;
    courseCommand(g, s.id, "reverse", back);
    for (let i = 0; i < 30; i++) g.step();
    assert.equal(g.armorCourse!.step, 4);
    g = restore(
      structuredClone(
        snapshot(g, {
          x: 0,
          z: 14,
          yaw: 0,
          zoom: 46,
          selected: [s.id],
          fog: new Uint8Array(96 * 96),
        }),
      ),
    );
    s = g.squads[g.armorCourse!.unit];
    wait(g, 5);
    assert(dist(s.men[0], back) < 0.8);
    const target = coursePoint(g, "fire");
    assert(bombard(s, target, g.blocks));
    courseCommand(g, s.id, "fire", target);
    wait(g, 7);
    assert(g.shells.length > 0);
    assert.equal(g.tutorial, 2);
    g.step();
    assert(g.side(1 - side).some((s, i) => dist(s.goal, enemy[i]) > 1));
  });
test("wrong tank, wrong point and unrelated command cannot advance a lesson", () => {
  const g = setup(0),
    c = g.armorCourse!;
  c.step = 1;
  courseCommand(g, 5, "hull", coursePoint(g, "hull"));
  courseCommand(g, c.unit, "hull", pt(30, 30));
  courseCommand(g, c.unit, "fire", coursePoint(g, "fire"));
  assert.equal(c.step, 1);
});
test("cancelled turn, reverse and shot return to their actionable steps", () => {
  const g = setup(0),
    c = g.armorCourse!,
    s = g.squads[c.unit];
  c.step = 2;
  g.step();
  assert.equal(c.step, 1);
  c.step = 4;
  g.step();
  assert.equal(c.step, 3);
  c.step = 6;
  g.step();
  assert.equal(c.step, 5);
  assert.equal(g.tutorial, 0);
});
