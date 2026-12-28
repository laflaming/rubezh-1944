import test from "node:test";
import assert from "node:assert/strict";
import { bindWorld } from "../src/worlds";
import { pt, path, dist, free, type Point } from "../src/map";
import { vehiclePath } from "../src/mobility";
import { engageArmor } from "../src/engagement";
import { Battle } from "../src/combat";
const cost = (start: Point, route: Point[]) =>
  route.reduce((a, p, i) => a + dist(i ? route[i - 1] : start, p), 0);
test("bounded navigation reaches a nearby point with the same route as ordinary A*", () => {
  const b = bindWorld([], "forest"),
    a = pt(0, 0),
    z = pt(12, 7),
    route = path(a, z, b, 1.64, 16);
  assert.deepEqual(route.at(-1), z);
  assert(cost(a, route) <= 16);
  assert.deepEqual(route, path(a, z, b, 1.64));
});
test("a local budget cannot disguise a long wall detour as a complete path", () => {
  const b = bindWorld(
      [{ x: 0, z: 0, w: 2, d: 16, hp: 105, kind: "wall" }],
      "forest",
    ),
    a = pt(-5, 0),
    z = pt(5, 0);
  const full = path(a, z, b, 1.64),
    short = path(a, z, b, 1.64, 16);
  assert.deepEqual(full.at(-1), z);
  assert(cost(a, full) > 16);
  assert.notDeepEqual(short.at(-1), z);
  assert(cost(a, short) <= 16);
});
test("vehicle filters keep a finite tactical budget and the world boundary", () => {
  const b = bindWorld([], "forest"),
    a = pt(50, 50),
    z = pt(90, 90);
  const short = vehiclePath(a, z, b, "armor", 1.64, 24),
    full = vehiclePath(a, z, b, "armor", 1.64);
  assert.notDeepEqual(short.at(-1), z);
  assert.deepEqual(full.at(-1), z);
  assert(short.every((p) => free(p, b, 1.64)));
});
test("the finite budget includes entry from a fractional position into the grid", () => {
  const b = bindWorld([], "forest"),
    a = pt(0.49, 0),
    z = pt(1, 0),
    r = path(a, z, b, 1.64, 1);
  assert.notDeepEqual(r.at(-1), z);
  assert(cost(a, r) <= 1);
  assert.deepEqual(path(a, z, b, 1.64, 0.2), []);
});
test("a cover plan can use a short corner route whose direct segment is blocked", () => {
  const b = bindWorld(
      [{ x: 7, z: 15, w: 6, d: 6, hp: 300, kind: "house" }],
      "forest",
    ),
    g = new Battle(b, 0, 2, Math.random, true, true, false, [2, 1]);
  for (const s of g.squads.slice(0, 4)) for (const m of s.men) m.hp = 0;
  const s = g.squads[4],
    f = g.squads[5];
  Object.assign(s.men[0], pt(0, 18), { angle: Math.PI });
  Object.assign(f.men[0], pt(0, 0), { angle: 0 });
  s.goal = pt(20, 18);
  assert(engageArmor(g, s, [f]));
  const p = s.vehicle!.coverMove!.point,
    r = s.men[0].route;
  assert(cost(s.men[0], r) <= 24);
  assert(r.every((q) => free(q, b, 1.64)));
  assert(
    Array.from({ length: 40 }, (_, i) =>
      pt((p.x * (i + 1)) / 40, 18 + ((p.z - 18) * (i + 1)) / 40),
    ).some((q) => !free(q, b, 1.64)),
  );
  assert(
    s.vehicle!.reverse,
    "The first retreat leg selects reverse even when the final bearing differs",
  );
});
