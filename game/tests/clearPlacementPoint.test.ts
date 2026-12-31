import test from "node:test";
import assert from "node:assert/strict";
import {
  clearPlacementPoint,
  type ScreenRect,
} from "../src/clearPlacementPoint";
const view = { width: 568, height: 320 },
  preferred = { x: 284, y: 160 },
  footprint = { width: 72, height: 58 };
test("clear centre stays fixed and inputs stay unchanged", () => {
  const rectangles: ScreenRect[] = [
    { left: 14, right: 150, top: 12, bottom: 56 },
  ];
  const before = JSON.stringify({ view, preferred, footprint, rectangles });
  assert.deepEqual(
    clearPlacementPoint(view, preferred, footprint, rectangles),
    preferred,
  );
  assert.equal(
    JSON.stringify({ view, preferred, footprint, rectangles }),
    before,
  );
});
test("landscape command dock moves the whole footprint left with an 8px gap", () => {
  const dock = { left: 262, right: 554, top: 100, bottom: 308 };
  assert.deepEqual(clearPlacementPoint(view, preferred, footprint, [dock]), {
    x: 218,
    y: 160,
  });
});
test("portrait layout clears the bottom dock and minimap without hiding either", () => {
  const p = clearPlacementPoint(
    { width: 320, height: 568 },
    { x: 160, y: 440 },
    { width: 80, height: 70 },
    [
      { left: 14, right: 306, top: 350, bottom: 500 },
      { left: 14, right: 140, top: 70, bottom: 195 },
    ],
  );
  assert.deepEqual(p, { x: 160, y: 307 });
});
test("a corner candidate clears two overlapping panels", () => {
  const p = clearPlacementPoint(
    { width: 200, height: 200 },
    { x: 100, y: 100 },
    { width: 20, height: 20 },
    [
      { left: 80, right: 200, top: 80, bottom: 200 },
      { left: 0, right: 90, top: 0, bottom: 90 },
    ],
    4,
  );
  assert(p);
  assert((p.x === 104 && p.y === 66) || (p.x === 66 && p.y === 104));
});
test("oversized or completely obstructed view has no fabricated free point", () => {
  assert.equal(
    clearPlacementPoint(view, preferred, { width: 800, height: 60 }, []),
    undefined,
  );
  assert.equal(
    clearPlacementPoint(view, preferred, footprint, [
      { left: 0, right: 568, top: 0, bottom: 320 },
    ]),
    undefined,
  );
  assert.equal(
    clearPlacementPoint(view, preferred, { width: NaN, height: 60 }, []),
    undefined,
  );
});
test("near an edge it preserves the full footprint and ignores empty hidden rectangles", () => {
  const p = clearPlacementPoint(view, { x: -20, y: 400 }, footprint, [
    { left: 0, right: 0, top: 0, bottom: 0 },
  ]);
  assert.deepEqual(p, { x: 44, y: 283 });
});
test("boundary search finds an optimum at least as close as every feasible integer point", () => {
  const obstacles = [
    { left: 20, right: 49, top: 20, bottom: 55 },
    { left: 45, right: 75, top: 45, bottom: 85 },
  ];
  const origin = { x: 40, y: 50 };
  const p = clearPlacementPoint(
    { width: 100, height: 100 },
    origin,
    { width: 12, height: 10 },
    obstacles,
    3,
  );
  assert(p);
  const distance = (q: { x: number; y: number }) =>
    (q.x - origin.x) ** 2 + (q.y - origin.y) ** 2;
  for (let x = 9; x <= 91; x++)
    for (let y = 8; y <= 92; y++)
      if (
        !obstacles.some(
          (r) =>
            x + 9 > r.left &&
            x - 9 < r.right &&
            y + 8 > r.top &&
            y - 8 < r.bottom,
        )
      )
        assert(distance(p) <= distance({ x, y }));
});
