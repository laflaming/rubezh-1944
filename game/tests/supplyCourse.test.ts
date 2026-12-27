import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { beginSupplyCourse } from "../src/supplyCourse";
import { request, connected, income, costs } from "../src/supply";
import { village, pt, dist } from "../src/map";
import { order, alive } from "../src/units";
import { restore, snapshot } from "../src/save";
function game(player = 0) {
  const g = new Battle(village(), player, 2, Math.random, true, true);
  g.seed = 1457;
  beginSupplyCourse(g);
  return g;
}
function wait(g: Battle, step: number) {
  for (let i = 0; i < 2400 && g.supplyCourse!.step !== step; i++) g.step();
  assert.equal(g.supplyCourse!.step, step);
}
for (const player of [0, 1])
  test(`supply lesson pays, produces, captures and drains points for side ${player}`, () => {
    let g = game(player),
      c = g.supplyCourse!;
    const enemyGoals = structuredClone(g.side(1 - player).map((s) => s.goal));
    c.step = 1;
    const initial = g.supply!.teams[player].men;
    assert.equal(request(g, player, "infantry"), "");
    assert.equal(g.supply!.teams[player].men, initial - costs.infantry.men);
    g.step();
    assert.equal(c.step, 2);
    for (let i = 0; i < 50; i++) g.step();
    assert.equal(c.unit, -1);
    g = restore(
      structuredClone(
        snapshot(g, {
          x: 0,
          z: 10,
          yaw: 0,
          zoom: 46,
          selected: [player * 2],
          fog: new Uint8Array(96 * 96),
        }),
      ),
    );
    c = g.supplyCourse!;
    wait(g, 3);
    assert.equal(g.supply!.teams[player].produced, 1);
    assert.equal(g.squads[c.unit].team, player);
    assert.deepEqual(
      g.side(1 - player).map((s) => s.goal),
      enemyGoals,
    );
    c.step = 4;
    const flags = income(g.supply!, player).flags;
    order(g.squads[c.unit], pt(0, 0), g.blocks);
    wait(g, 7);
    assert(connected(g.supply!, player, 3));
    assert.equal(income(g.supply!, player).flags, flags + 1);
    assert(g.score[1 - player] < 119);
    assert.equal(g.tutorial, 2);
    assert(alive(g.squads[c.unit]).length > 0);
    g.step();
    assert(g.side(1 - player).some((s, i) => dist(s.goal, enemyGoals[i]) > 1));
  });
test("unrelated production cannot satisfy the rifle order", () => {
  const g = game();
  g.supplyCourse!.step = 1;
  request(g, 0, "mg");
  for (let i = 0; i < 250; i++) g.step();
  assert.equal(g.supplyCourse!.step, 1);
  assert.equal(g.supplyCourse!.unit, -1);
});
test("an isolated or contested bridge cannot complete the lesson", () => {
  const g = game(),
    c = g.supplyCourse!,
    s = g.supply!;
  c.unit = 0;
  c.step = 5;
  for (const m of g.squads[0].men) Object.assign(m, pt(0, 0));
  s.nodes[3].owner = 0;
  s.nodes[3].progress = 1;
  s.nodes[0].owner = 1;
  s.nodes[0].progress = -1;
  for (let i = 0; i < 30; i++) g.step();
  assert.equal(c.step, 5);
  assert.equal(g.tutorial, 0);
  s.nodes[0].owner = 0;
  s.nodes[0].progress = 1;
  for (const m of g.squads[2].men) Object.assign(m, pt(0, 0));
  for (let i = 0; i < 5; i++) g.step();
  assert(s.nodes[3].contested);
  assert.equal(c.step, 5);
});
