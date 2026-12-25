import test from "node:test";
import assert from "node:assert/strict";
import { clear, pt, path, village, free } from "../src/map";
test("river routes", () => {
  for (let x of [-23, 0, 23]) {
    let blocks = village(),
      end = pt(x, -5),
      steps = path(pt(x, 5), end, blocks);
    assert.deepEqual(steps.at(-1), end);
    assert(steps.every((p) => free(p, blocks)));
  }
});
test("opaque buildings", () =>
  assert(!clear(pt(-12, 4), pt(-12, 15), village())));
import { recruit, order, march, center } from "../src/units";
test("march across bridge", () => {
  let s = recruit(0, 0, 10, 0),
    blocks = village();
  order(s, pt(0, -9), blocks);
  for (let i = 0; i < 240; i++) march([s], blocks, 0.05);
  assert(center(s).z < -7);
});
import { cover, Battle } from "../src/combat";
test("wall protects from front only", () => {
  let b = village();
  assert(cover(pt(-6, 7), pt(-6, 2), b) > 0.5);
  assert.equal(cover(pt(-6, 7), pt(-6, 10), b), 0);
});
test("AI wins against idle opponent", () => {
  for (let t of [0, 1]) {
    let g = new Battle(village(), t, 1, () => 0.51);
    for (let i = 0; i < 3600 && g.winner < 0; i++) g.step();
    assert.equal(g.winner, 1 - t);
  }
});
import { reveal, explored } from "../src/fog";
test("fog retains exploration after units leave", () => {
  explored.fill(0);
  reveal([recruit(0, 0, 5, 0)], village());
  assert.equal(explored[48 * 96 + 48], 255);
  assert.equal(explored[0], 48);
  reveal([], village());
  assert.equal(explored[48 * 96 + 48], 108);
});
test("vacant bridge drains score on both sides", () => {
  for (let player of [0, 1]) {
    let game = new Battle(village(), player);
    game.next = Infinity;
    order(game.side(player)[0], pt(0, 0), game.blocks);
    for (let i = 0; i < 2600 && game.winner < 0; i++) game.step();
    assert.equal(game.winner, player);
    assert.equal(game.score[1 - player], 0);
  }
});
test("last shot schedules one reload and recoil ends first", () => {
  const g = new Battle([], 0, 0, () => 0.9);
  g.next = Infinity;
  const m = g.squads[0].men[0];
  Object.assign(m, pt(0, 0), { ammo: 1, cool: 0 });
  Object.assign(g.squads[2].men[0], pt(0, -9));
  g.step();
  assert.equal(m.kick, 1);
  assert.equal(m.reload, 2.6);
  assert.equal(m.ammo, 8);
  for (let i = 0; i < 7; i++) g.step();
  assert.equal(m.kick, 0);
  assert(m.reload > 2);
});
