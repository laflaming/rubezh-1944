import assert from "node:assert/strict";
import test from "node:test";
import { tank } from "../src/armor";
import { routeDisplay } from "../src/routeDisplay";
import { pt } from "../src/map";

test("the passing bay is drawn as the current path, with the original goal reserved", () => {
  const s = tank(0, 0, 1, 2);
  const bay = pt(5, 6),
    goal = pt(12, 14);
  s.men[0].route = [bay];
  s.vehicle!.traffic = {
    other: 1,
    lane: 0,
    sign: 1,
    reverse: false,
    goal,
    bay,
    phase: "back",
    elapsed: 0,
  };
  const display = routeDisplay(s);
  assert.deepEqual(display?.path, [bay]);
  assert.deepEqual(display?.goal, goal);
  assert.equal(display?.pending?.caption, "После разъезда");
  s.vehicle!.traffic.phase = "wait";
  s.men[0].route = [];
  assert.deepEqual(routeDisplay(s)?.goal, goal);
  assert.equal(routeDisplay(s)?.mover, undefined);
  s.men[0].hp = 0;
  assert.equal(routeDisplay(s), undefined);
});
