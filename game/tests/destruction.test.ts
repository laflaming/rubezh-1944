import { Battle, cover } from "../src/combat";
import { stage, blast, bombard, impactPoint } from "../src/destruction";
import { clear, free, path, pt, village } from "../src/map";
import test from "node:test";
import assert from "node:assert/strict";
test("building collapse opens sight and changes route", () => {
  let house = village().find((o) => o.kind === "house" && o.x === -12)!,
    game = new Battle([house]),
    a = pt(-12, 3),
    b = pt(-12, 16);
  const before = path(a, b, game.blocks);
  assert(!clear(a, b, game.blocks));
  blast(game, house);
  assert.equal(stage(house), 2);
  blast(game, house);
  assert.equal(stage(house), 1);
  blast(game, house);
  assert.equal(stage(house), 0);
  assert(clear(a, b, game.blocks));
  assert(path(a, b, game.blocks).length < before.length);
  assert.equal(game.revision, 2);
  assert.equal(game.craters.length, 1);
});
test("aimed shot removes wall and leaves light cover", () => {
  const wall = { ...pt(4, 10), kind: "wall", w: 6, d: 0.6, hp: 105 };
  let g = new Battle([wall], 0, 1, () => 0.5, true);
  g.next = Infinity;
  g.squads[5].men[0].hp = 0;
  let t = g.squads[4],
    p = pt(4, 11),
    q = pt(4, 6);
  assert(!free(wall, g.blocks));
  assert.equal(cover(p, q, g.blocks), 0.62);
  assert(!bombard(t, pt(-32, 23), g.blocks));
  assert(bombard(t, q, g.blocks));
  for (let i = 0; i < 16; i++) g.step();
  assert(free(wall, g.blocks));
  assert.equal(cover(p, q, g.blocks), 0.3);
  assert.equal(g.craters.length, 1);
});
test("first solid object intercepts a shot", () => {
  let b = village();
  const hit = impactPoint(pt(-12, 3), pt(-12, 18), b);
  assert(hit.z >= 5.9 && hit.z < 6.3);
});

test("Simultaneous elimination by artillery is a draw on the bridge", () => {
  const game = new Battle(village());
  game.next = 999;
  for (const s of game.squads) {
    for (const m of s.men) m.hp = 1;
    const { x, z } = s.men[0];
    game.shells.push({
      kind: "barrage",
      team: 1 - s.team,
      from: pt(x, z),
      to: pt(x, z),
      age: 0,
      duration: 0.05,
    });
  }
  game.step();
  assert.equal(game.side(0).length + game.side(1).length, 0);
  assert.equal(game.winner, 2);
});
