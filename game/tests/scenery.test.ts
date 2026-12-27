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

test("immutable scenery reuses a complete restored village without retaining live blocks", () => {
  const blocks = village(),
    cached = sceneryCache((b) => ({ kind: b.kind, level: b.hp > 0 }), 256);
  const original = blocks.map(cached),
    copy = blocks.map((b) => ({ ...b }));
  assert.deepEqual(copy.map(cached), original);
  for (let i = 0; i < copy.length; i++)
    assert.equal(cached(copy[i]), original[i]);
  copy[0].hp = 0;
  assert.notEqual(cached(copy[0]), original[0]);
  assert.equal(blocks[0].hp, 42);
  assert.equal(cached(blocks[0]), original[0]);
});
test("shared scenery respects both damaged roofs and half-height walls across maps", () => {
  const blocks = village(),
    cached = sceneryCache((b) => ({ hp: b.hp }), 256);
  for (const [kind, hp] of [
    ["house", 130],
    ["wall", 60],
  ] as const) {
    const b = blocks.find((b) => b.kind === kind)!,
      intact = cached(b),
      damaged = { ...b, hp };
    assert.notEqual(cached(damaged), intact);
    assert.equal(cached({ ...damaged }), cached(damaged));
    const ruin = { ...b, hp: 0 };
    assert.notEqual(cached(ruin), cached(damaged));
    assert.equal(cached({ ...b }), intact);
  }
});
test("shared scenery separates position, dimensions, type and order-independent identity", () => {
  const b = village()[0],
    cached = sceneryCache((b) => ({ ...b }), 256),
    base = cached(b);
  for (const field of ["x", "z", "w", "d"] as const)
    assert.notEqual(cached({ ...b, [field]: b[field] + 1 }), base);
  assert.notEqual(cached({ ...b, kind: "wall" }), base);
  assert.equal(cached({ ...b, hp: b.hp - 1 }), base);
});
test("bounded scenery reuse evicts old maps while existing block caches remain valid", () => {
  let created = 0;
  const cached = sceneryCache(() => ({ id: ++created }), 2),
    a = village()[0],
    b = { ...a, x: a.x + 1 },
    c = { ...a, x: a.x + 2 };
  const first = cached(a);
  cached(b);
  cached({ ...a });
  cached(c);
  assert.equal(cached({ ...a }), first);
  assert.notEqual(cached({ ...b }), cached(b));
  assert.equal(cached(a), first);
  assert.equal(created, 4);
});
