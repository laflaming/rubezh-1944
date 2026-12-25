import { sceneryCache } from "../src/scenery";
import { village } from "../src/map";
import test from "node:test";
import assert from "node:assert/strict";
test("Unchanged props survive nearby blasts and loading starts with fresh geometry", () => {
  const blocks = village(),
    wall = blocks.find((b) => b.kind === "wall")!,
    tree = blocks.find((b) => b.kind === "tree")!;
  const cached = sceneryCache((b) => ({ hp: b.hp }));
  const intact = cached(wall),
    foliage = cached(tree);
  wall.hp = 61;
  assert.equal(cached(wall), intact);
  wall.hp = 60;
  const half = cached(wall);
  assert.notEqual(half, intact);
  wall.hp = 0;
  assert.notEqual(cached(wall), half);
  assert.equal(cached(tree), foliage);
  assert.notEqual(cached({ ...tree }), foliage);
});
test("Roof disappears only when the house reaches the damaged stage", () => {
  const h = village().find((b) => b.kind === "house")!;
  const cached = sceneryCache((b) => ({ roof: b.hp > 130 }));
  h.hp = 131;
  assert.ok(cached(h).roof);
  h.hp = 130;
  assert.ok(!cached(h).roof);
  const damaged = cached(h);
  h.hp = 0;
  assert.notEqual(cached(h), damaged);
});
